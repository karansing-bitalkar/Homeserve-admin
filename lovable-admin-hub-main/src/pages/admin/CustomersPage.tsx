import { useState } from 'react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { DataTable } from '@/components/admin/DataTable';
import { LocationFilter } from '@/components/admin/LocationFilter';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { useCustomers, useCustomerOrders, mockLocations } from '@/hooks/useMockData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Filter, Eye, Mail, Phone, MapPin, Calendar, ShoppingBag } from 'lucide-react';
import { format } from 'date-fns';
import type { Customer, Order } from '@/types/admin';

export default function CustomersPage() {
  const [cityFilter, setCityFilter] = useState('all');
  const { customers, isLoading } = useCustomers(cityFilter);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const columns = [
    {
      key: 'name',
      header: 'Customer',
      render: (customer: Customer) => (
        <div>
          <p className="font-medium text-foreground">{customer.name}</p>
          <p className="text-sm text-muted-foreground">{customer.email}</p>
        </div>
      ),
    },
    {
      key: 'phone',
      header: 'Phone',
      render: (customer: Customer) => (
        <span className="text-foreground">{customer.phone}</span>
      ),
    },
    {
      key: 'city',
      header: 'City',
      render: (customer: Customer) => (
        <Badge variant="outline">{customer.city}</Badge>
      ),
    },
    {
      key: 'totalOrders',
      header: 'Orders',
      render: (customer: Customer) => (
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium text-foreground">{customer.totalOrders}</span>
        </div>
      ),
    },
    {
      key: 'joinedAt',
      header: 'Joined',
      render: (customer: Customer) => (
        <span className="text-sm text-muted-foreground">
          {format(new Date(customer.joinedAt), 'MMM d, yyyy')}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (customer: Customer) => (
        <Button
          size="sm"
          variant="outline"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedCustomer(customer);
          }}
        >
          <Eye className="h-4 w-4 mr-1" />
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="min-h-screen">
      <AdminHeader title="Customers" subtitle="View and manage customer information" />

      <div className="p-6 space-y-6">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 p-4 bg-card rounded-lg border border-border">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Filter className="h-4 w-4" />
            <span className="text-sm font-medium">Filters:</span>
          </div>

          <LocationFilter
            value={cityFilter}
            onChange={setCityFilter}
            locations={mockLocations}
            placeholder="All Cities"
          />

          {cityFilter !== 'all' && (
            <Button variant="ghost" size="sm" onClick={() => setCityFilter('all')}>
              Clear filters
            </Button>
          )}
        </div>

        {/* Customers Table */}
        <DataTable
          columns={columns}
          data={customers}
          isLoading={isLoading}
          emptyMessage="No customers found"
        />
      </div>

      {/* Customer Details Dialog */}
      <CustomerDetailsDialog
        customer={selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
      />
    </div>
  );
}

function CustomerDetailsDialog({
  customer,
  onClose,
}: {
  customer: Customer | null;
  onClose: () => void;
}) {
  const { orders, isLoading } = useCustomerOrders(customer?.id || '');

  if (!customer) return null;

  return (
    <Dialog open={!!customer} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-xl">{customer.name}</DialogTitle>
          <DialogDescription>Customer details and order history</DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-6 pr-2">
          {/* Customer Info */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Mail className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm font-medium">{customer.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Phone className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="text-sm font-medium">{customer.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Address</p>
                <p className="text-sm font-medium">
                  {customer.address}, {customer.city}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Calendar className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Member Since</p>
                <p className="text-sm font-medium">
                  {format(new Date(customer.joinedAt), 'MMMM d, yyyy')}
                </p>
              </div>
            </div>
          </div>

          {/* Order History */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" />
              Order History ({customer.totalOrders})
            </h3>

            {isLoading ? (
              <div className="text-center py-8 text-muted-foreground">Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground bg-muted/30 rounded-lg">
                No orders found for this customer
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order: Order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/20 transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-foreground">{order.serviceName}</p>
                        <StatusBadge status={order.status} />
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {order.location} • {format(new Date(order.createdAt), 'MMM d, yyyy')}
                      </p>
                    </div>
                    <p className="font-semibold text-foreground">₹{order.price.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
