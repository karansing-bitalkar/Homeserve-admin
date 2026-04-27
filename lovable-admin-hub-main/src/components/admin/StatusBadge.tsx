import { cn } from '@/lib/utils';
import type { OrderStatus } from '@/types/admin';

interface StatusBadgeProps {
  status: OrderStatus;
}

const statusConfig: Record<OrderStatus, { label: string; className: string }> = {
  pending: {
    label: 'Pending',
    className: 'bg-status-pending-bg text-status-pending',
  },
  accepted: {
    label: 'Accepted',
    className: 'bg-status-accepted-bg text-status-accepted',
  },
  completed: {
    label: 'Completed',
    className: 'bg-status-completed-bg text-status-completed',
  },
  rejected: {
    label: 'Rejected',
    className: 'bg-status-rejected-bg text-status-rejected',
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
      config.className
    )}>
      {config.label}
    </span>
  );
}
