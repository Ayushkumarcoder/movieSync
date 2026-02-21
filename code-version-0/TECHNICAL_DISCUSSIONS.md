# Technical Architecture & UX Discussion - Alert Management Dashboard

This document addresses key architectural and user experience decisions made during the development of the Alert Management Dashboard, specifically focusing on the frontend constraints, large datasets, component reusability, and rule configuration.

---

## 1. Real-Time Data Strategy

### How does the dashboard receive live alert updates?
In a robust fleet management system, alerts (like Harsh Braking or Speeding) are highly time-sensitive. We need a strategy to display these instantly. 

#### Polling vs WebSocket
- **Polling (REST API):** The client sends an HTTP request every $N$ seconds asking "Are there any new alerts?".
  - *Pros:* Simple to implement; works behind strict firewalls; easy to scale via standard CDNs and load balancers.
  - *Cons:* Inefficient. If set to 1s, it spams the server with 60 requests/minute per client, often receiving empty payloads. If set to 30s, critical alerts are delayed by up to 30 seconds.
- **WebSockets:** A persistent, bi-directional TCP connection where the server pushes data to the client exactly when an event occurs.
  - *Pros:* Extremely low latency (milliseconds); low overhead per message (no HTTP headers repeated); ideal for pushing live GPS points and urgent alerts.
  - *Cons:* Harder to scale horizontally (requires sticky sessions or a pub/sub backplane like Redis); connection management is complex.

**Justification:** For this Command Center, **WebSockets** are the optimal choice. Fleet operators require instant notification of critical alerts (e.g., Fuel Theft or Accidents) to minimize reaction time and financial loss. The dashboard utilizes a persistent connection to receive targeted "push" events.

#### Handling Dropped WebSocket Connections
Networks are unreliable. If the WebSocket connection drops, our strategy relies on **Reconnection with State Synchronization (Catch-up)**:
1. **Exponential Backoff:** The client automatically attempts to reconnect immediately, then waits 2s, 4s, 8s, etc., to avoid DDoSing our own server during an outage.
2. **Visual Feedback:** A visual indicator (like the "Live" pulse dot turning into an amber offline warning or a toast notification) informs the operator that data might be stale.
3. **Catch-up REST Call:** Once the socket reconnects, we cannot assume we received all alerts during the downtime. The frontend triggers aREST `/api/alerts/sync?since={last_known_timestamp}` to fetch any alerts that triggered while the socket was severed, merging them into the Zustand store before resuming normal push-updates.

---

## 2. Large Dataset Performance

### Handling Thousands of Alert Rows
Fleet operations generate thousands of alerts daily. Rendering 10,000 DOM nodes in a React table will freeze the browser main thread and cause excessive memory consumption.

#### Strategy
1. **Virtual Scrolling (Client-Side Rendering Optimization)**
   If the user needs to scroll through thousands of rows rapidly, **Virtualization** (e.g., `react-window` or `react-virtuoso`) is essential. Instead of rendering 10,000 `<tr>` elements, virtualization only renders the ~20 rows currently visible in the user's viewport, plus a small buffer. As the user scrolls, these DOM nodes are recycled and repopulated with new data. 
   - *Impact:* The DOM stays lightweight ($\sim 100$ nodes), ensuring 60FPS scroll performance regardless of dataset size.

2. **Server-Side Pagination & Filtering (Network Optimization)**
   While virtualization solves DOM bloating, downloading 10,000 heavy JSON objects on initial load is still a bottleneck.
   - We utilize **Server-Side Pagination**. The dashboard only requests `page=1&limit=50`.
   - Operations like sorting by "Severity" or searching for "Marcus" are offloaded to the database (`ORDER BY severity DESC LIMIT 50`). The client only receives what it needs to show *right now*.

3. **Client-Side Caching (UX Optimization)**
   To prevent loading spinners every time the user swaps pages or changes a filter, we use intelligent caching (e.g., React Query). 
   - Once `Page 1` is fetched, it is cached in memory. If the user goes to `Page 2`, and back to `Page 1`, it resolves instantly from the cache while a background re-fetch ensures the data isn't stale.
   - Live WebSocket updates mutate this cache directly.

---

## 3. Component Composition

### Designing Reusable Generic Components
A scalable React application relies on highly reusable, decoupled components across pages (Dashboard vs. Analytics vs. Rule Config).

1. **The `Badge` Component (`src/components/ui/Badge/Badge.tsx`)**
   - *Design:* It accepts a `variant` prop (`critical`, `warning`, `info`, `success`, `muted`). 
   - *Reusability:* It does not know *what* an alert is. It only takes a text string and a variant. We use it inside the Analytics cards, inside the main `AlertTable`, and inside the `TimelineView` to denote states consistently across the app.

2. **The Table Logic (`RuleList.tsx` & `AlertTable.tsx`)**
   - *Design:* Both tables share a consistent visual language defined via global CSS and Tailwind classes (`table w-full text-left text-sm`). 
   - *Composition:* By mapping an array of data, the structural table headers and row hover effects remain identical, while the cell contents map flexibly to either `Rule` objects or `Alert` objects. If we scale further, extracting a headless `<DataTable data={...} columns={...} />` component would completely decouple the data structure from the visual rendering.

3. **Timeline Views (`TimelineView.tsx`)**
   - *Design:* Maps over abstract `TimelineEvent` interfaces containing a `state`, `description`, and `timestamp`.
   - *Reusability:* Because it relies on generic event shapes rather than specific `Alert` properties, the same `<TimelineView>` can be used to track the lifecycle of an Alert, the maintenance history of a Vehicle, or the shift log of a Driver.

---

## 4. Form Validation & UX for Rule Editing

### Preventing Invalid configurations
In `RuleEditModal.tsx`, administrators have the power to alter automated triggers. A misconfiguration (e.g., setting a threshold of -5, or 0 minutes) could break the escalation engine or cause an infinite loop of auto-close actions.

1. **Strict Input Constraints:**
   - HTML attributes `min="1"` limit keyboard input natively.
   - React `onChange` handlers apply programmatic floor limits: `Math.max(1, parseInt(e.target.value) || 1)`. This guarantees the State never temporarily holds a negative number or NaN, preventing the user from submitting a fundamentally impossible rule payload to the backend.

2. **The "Diff/Preview" Safety Step:**
   - Instead of instantly saving when clicking "Save", the admin must click **"Review Changes"**.
   - *UX Feedback:* The modal replaces the inputs with a "Before & After" tabular diff, highlighting the exact properties that were altered and striking through the old values.
   - *Warning Banner:* An amber warning banner clearly states: *"Please review the proposed changes before saving. This will immediately affect live alert processing."* 
   - *Why?* This intentional friction prevents accidental catastrophic changes. It forces the admin to verify that changing the Speeding threshold from 3 to 15 is genuinely what they intended.

3. **Status Confirmation (Toast Notifications):**
   - Upon successful execution via the Zustand store, a non-blocking UI Toast is dispatched via `useUIStore`.
   - This provides absolute certainty that the system registered the command, allowing the admin to confidently close the workflow without hovering over the table to double-check.
