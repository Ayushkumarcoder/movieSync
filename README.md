# FleetGuard: Enterprise Alert Management Dashboard 🚀

![FleetGuard Dashboard](./code-version-0/public/dashboard-preview.png)

## 📌 Project Overview
**FleetGuard** is a high-performance, enterprise-grade alert management dashboard built to monitor, analyze, and resolve system anomalies across high-density environments. It acts as a unified **Command Center**, reducing cognitive load for operations teams while maximizing information throughput.

Designed with scalability and operational efficiency in mind, this project demonstrates advanced front-end architecture, state management optimization, and comprehensive testing strategies. 

---

## 🛠 Tech Stack
- **Core:** React 18, TypeScript, Vite
- **Styling UI:** Tailwind CSS, CLSX, Lucide React (Icons)
- **State Management:** Zustand (Global Store), React Query (Data Fetching)
- **Data Visualization:** Recharts
- **Forms & Validation:** React Hook Form, Zod
- **Real-time Updates:** Socket.io-client
- **Testing:** Vitest (Unit Tests), Playwright (E2E Tests), React Testing Library
- **Deployment:** Vercel

---

## ✨ Key Features

### 1. Unified Command Center
- Consolidates alerts from multiple simulated sources (CloudWatch, Datadog, PagerDuty) into a single view.
- **Alert Table** supporting advanced filtering, text-based search, multi-column sorting (severity, time, status), and pagination. 

### 2. High-Performance Data Handling
- Implemented `useMemo` optimizations in the core operational tables to ensure performant recalculations (filtering $\rightarrow$ searching $\rightarrow$ sorting $\rightarrow$ paginating) for large datasets without blocking the main text rendering thread.
- Custom business logic prioritizes sorting by **Severity** (Critical $\rightarrow$ Warning $\rightarrow$ Info) rather than simple lexical order.

### 3. Analytics & Trend Visualization
- Interactive trend charts built with Recharts, enabling users to visualize alert volumes over time.
- Categorization modules mapping anomalies to their respective impact topologies.

### 4. Alert Lifecycle Management
- **Auto-Closed Panel:** Visualizes alerts that have been automatically mitigated or self-healed, minimizing alert exhaustion.
- Detailed modal views tracking an alert's lifecycle from detection through acknowledgment to resolution.

---

## 🧭 Navigation & User Journey 

1. **Landing Page:** 
   Showcases the product pitch, features, and value proposition. Includes a prominent CTA to enter the application.
2. **Dashboard View (`/app`):** 
   The primary workspace. Real-time metrics are displayed at the top, followed by interactive trend charts indicating system health.
3. **Alerts Table:** 
   Users can monitor the incoming stream of alerts. Clicking on a row opens a detailed view/modal of the alert.
4. **Interactions:**
   - Use the **Search Bar** to find specific error codes or services.
   - Click column headers (e.g., Severity, Status) to change the sorting array.
   - Toggle **Filters** to drill down into specific environments or regions.

---

## 🚀 Local Project Setup

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Ayushkumarcoder/movieSync.git
   cd movieSync/code-version-0
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   *The application will be available at `http://localhost:5173` (or the port specified by Vite).*

4. **Production Build:**
   ```bash
   npm run build
   npm run preview
   ```

---

## 🧪 Testing Strategy

Quality assurance is an integral part of this project, combining unit and end-to-end testing to ensure system reliability.

### Unit & Integration Testing (Vitest + React Testing Library)
Tests individual component rendering, isolated utility functions, and complex customized hooks (e.g., store updates and filter derivations).
```bash
npm run test
# For watch mode:
npm run test:watch
```

### End-to-End (E2E) Testing (Playwright)
Simulates real user behavior, traversing through the application to ensure critical workflows (e.g., searching an alert and viewing details, paginating) operate correctly against the DOM layout changes.
```bash
npm run test:e2e
```

---

## 💡 Design & Architectural Decisions
- **Separation of Concerns:** Components are modularly broken down into logical directories (`Dashboard`, `AlertTable`, `Analytics`, `Landing`). 
- **Memoization Strategy:** Computations regarding data grids (filtering & sorting) are heavily memoized to sustain 60 FPS under continuous updates.
- **Predictable State:** Zustand handles cross-component global variables (like active alerts to be addressed), preventing prop drilling.

---

## 👨‍💻 Prepared for Placement Presentations
*Note for evaluators:* This project has been structured to showcase my ability to build **enterprise-ready React applications**. It emphasizes clean architectural patterns, performance optimization considerations, and adherence to modern testing methodologies—skills immediately applicable to production environments.
