import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Badge } from './Badge';
import { Severity, AlertStatus } from '../../../types/enums';

describe('Badge Component', () => {
  it('renders correctly with given text', () => {
    render(<Badge variant={Severity.CRITICAL}>Critical Error</Badge>);
    expect(screen.getByText('Critical Error')).toBeInTheDocument();
  });

  it('applies the correct CSS class for a severity variant', () => {
    render(<Badge variant={Severity.WARNING}>Warning Issue</Badge>);
    const badgeElement = screen.getByText('Warning Issue');
    expect(badgeElement).toHaveClass('badge-warning');
  });

  it('renders a dot when the dot prop is true', () => {
    const { container } = render(<Badge variant={Severity.INFO} dot>Info Alert</Badge>);
    // Look for the dot span inside the badge
    const dotSpan = container.querySelector('span > span');
    expect(dotSpan).toBeInTheDocument();
  });

  it('falls back to default styles when an unknown variant is passed', () => {
    render(<Badge variant={'unknown' as any}>Unknown Issue</Badge>);
    const badgeElement = screen.getByText('Unknown Issue');
    expect(badgeElement).toHaveClass('badge-muted');
  });
});
