import { useState } from 'react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { DataTable } from '@/components/admin/DataTable';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { LocationFilter } from '@/components/admin/LocationFilter';
import { useOrders, mockLocations } from '@/hooks/useMockData';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Check, X, CheckCircle2, Filter } from 'lucide-react';
import { format } from 'date-fns';
import type { Order, OrderStatus } from '@/types/admin';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function OrdersPage() {
  const [locationFilter, setLocationFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const { orders, isLoading, updateOrderStatus } = useOrders(locationFilter, statusFilter);
  const { toast } = useToast();
  
  const [confirmAction, setConfirmAction] = useState<{
    orderId: string;
    action: 'accept' | 'reject' | 'complete';
    customerName: string;
  } | null>(null);

  const handleAction = (orderId: string, action: 'accept' | 'reject' | 'complete', customerName: string) => {
    setConfirmAction({ orderId, action, customerName });
  };

  const confirmStatusChange = () => {
    if (!confirmAction) return;

    const statusMap: Record<string, OrderStatus> = {
      accept: 'accepted',
      reject: 'rejected',
      complete: 'completed',
    };

    updateOrderStatus(confirmAction.orderId, statusMap[confirmAction.action]);
    
    toast({
      title: 'Order updated',
      description: `Order has been ${statusMap[confirmAction.action]}`,
    });
    
    setConfirmAction(null);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'Customer',
      render: (order: Order) => (
        <div>
          <p className="font-medium text-foreground">{order.customerName}</p>
          <p className="text-sm text-muted-foreground">{order.customerEmail}</p>
        </div>
      ),
    },
    {
      key: 'serviceName',
      header: 'Service',
      render: (order: Order) => (
        <div>
          <p className="font-medium text-foreground">{order.serviceName}</p>
          <p className="text-sm text-muted-foreground">{order.serviceCategory}</p>
        </div>
      ),
    },
    {
      key: 'location',
      header: 'Location',
      render: (order: Order) => (
        <div>
          <p className="font-medium text-foreground">{order.location}</p>
          <p className="text-sm text-muted-foreground truncate max-w-[200px]">{order.address}</p>
        </div>
      ),
    },
    {
      key: 'price',
      header: 'Price',
      render: (order: Order) => (
        <span className="font-semibold text-foreground">₹{order.price.toLocaleString()}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (order: Order) => <StatusBadge status={order.status} />,
    },
    {
      key: 'createdAt',
      header: 'Date',
      render: (order: Order) => (
        <div className="text-sm">
          <p className="text-foreground">{format(new Date(order.createdAt), 'MMM d, yyyy')}</p>
          <p className="text-muted-foreground">{format(new Date(order.createdAt), 'h:mm a')}</p>
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (order: Order) => (
        <div className="flex items-center gap-2">
          {order.status === 'pending' && (
            <>
              <Button
                size="sm"
                variant="outline"
                className="h-8 text-status-completed border-status-completed hover:bg-status-completed-bg"
                onClick={(e) => {
                  e.stopPropagation();
                  handleAction(order.id, 'accept', order.customerName);
                }}
              >
                <Check className="h-4 w-4 mr-1" />
                Accept
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="h-8 text-destructive border-destructive hover:bg-destructive/10"
                onClick={(e) => {
                  e.stopPropagation();
                  handleAction(order.id, 'reject', order.customerName);
                }}
              >
                <X className="h-4 w-4 mr-1" />
                Reject
              </Button>
            </>
          )}
          {order.status === 'accepted' && (
            <Button
              size="sm"
              className="h-8 bg-status-completed hover:bg-status-completed/90"
              onClick={(e) => {
                e.stopPropagation();
                handleAction(order.id, 'complete', order.customerName);
              }}
            >
              <CheckCircle2 className="h-4 w-4 mr-1" />
              Complete
            </Button>
          )}
          {(order.status === 'completed' || order.status === 'rejected') && (
            <span className="text-sm text-muted-foreground">No actions</span>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen">
      <AdminHeader 
        title="Orders" 
        subtitle="Manage and track all service orders"
      />

      <div className="p-6 space-y-6">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 p-4 bg-card rounded-lg border border-border">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Filter className="h-4 w-4" />
            <span className="text-sm font-medium">Filters:</span>
          </div>
          
          <LocationFilter
            value={locationFilter}
            onChange={setLocationFilter}
            locations={mockLocations}
          />

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="accepted">Accepted</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>

          {(locationFilter !== 'all' || statusFilter !== 'all') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setLocationFilter('all');
                setStatusFilter('all');
              }}
            >
              Clear filters
            </Button>
          )}
        </div>

        {/* Orders Table */}
        <DataTable
          columns={columns}
          data={orders}
          isLoading={isLoading}
          emptyMessage="No orders found"
        />
      </div>

      {/* Confirmation Dialog */}
      <AlertDialog open={!!confirmAction} onOpenChange={() => setConfirmAction(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {confirmAction?.action === 'accept' && 'Accept Order'}
              {confirmAction?.action === 'reject' && 'Reject Order'}
              {confirmAction?.action === 'complete' && 'Complete Order'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to {confirmAction?.action} the order from{' '}
              <strong>{confirmAction?.customerName}</strong>?
              {confirmAction?.action === 'reject' && (
                <span className="block mt-2 text-destructive">
                  This action cannot be undone.
                </span>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmStatusChange}
              className={
                confirmAction?.action === 'reject'
                  ? 'bg-destructive hover:bg-destructive/90'
                  : confirmAction?.action === 'complete'
                  ? 'bg-status-completed hover:bg-status-completed/90'
                  : ''
              }
            >
              {confirmAction?.action === 'accept' && 'Accept'}
              {confirmAction?.action === 'reject' && 'Reject'}
              {confirmAction?.action === 'complete' && 'Complete'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
