import { AdminHeader } from '@/components/admin/AdminHeader';
import { StatCard } from '@/components/admin/StatCard';
import { useDashboardStats, useOrders } from '@/hooks/useMockData';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { 
  ClipboardList, 
  Clock, 
  CheckCircle2, 
  Users, 
  Wrench,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

export default function DashboardPage() {
  const { stats, isLoading: statsLoading } = useDashboardStats();
  const { orders, isLoading: ordersLoading } = useOrders();

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="min-h-screen">
      <AdminHeader 
        title="Dashboard" 
        subtitle="Welcome back! Here's your business overview"
      />

      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard
            title="Total Orders"
            value={statsLoading ? '...' : stats?.totalOrders || 0}
            icon={ClipboardList}
            colorClass="bg-stat-orders"
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard
            title="Pending Orders"
            value={statsLoading ? '...' : stats?.pendingOrders || 0}
            icon={Clock}
            colorClass="bg-stat-pending"
          />
          <StatCard
            title="Completed"
            value={statsLoading ? '...' : stats?.completedOrders || 0}
            icon={CheckCircle2}
            colorClass="bg-stat-completed"
            trend={{ value: 8, isPositive: true }}
          />
          <StatCard
            title="Customers"
            value={statsLoading ? '...' : stats?.totalCustomers || 0}
            icon={Users}
            colorClass="bg-stat-customers"
            trend={{ value: 5, isPositive: true }}
          />
          <StatCard
            title="Services"
            value={statsLoading ? '...' : stats?.totalServices || 0}
            icon={Wrench}
            colorClass="bg-stat-services"
          />
        </div>

        {/* Recent Orders */}
        <Card className="animate-fade-in" style={{ animationDelay: '200ms' }}>
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-lg font-semibold">Recent Orders</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin/orders" className="flex items-center gap-1">
                View all
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {ordersLoading ? (
              <div className="flex items-center justify-center py-8 text-muted-foreground">
                Loading orders...
              </div>
            ) : (
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3">
                        <p className="font-medium text-foreground truncate">
                          {order.customerName}
                        </p>
                        <StatusBadge status={order.status} />
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {order.serviceName} • {order.location}
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="font-semibold text-foreground">
                        ₹{order.price.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(order.createdAt), 'MMM d, yyyy')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="hover:shadow-card-hover transition-shadow animate-fade-in" style={{ animationDelay: '300ms' }}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <ClipboardList className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">Manage Orders</h3>
                  <p className="text-sm text-muted-foreground">
                    {stats?.pendingOrders || 0} pending orders
                  </p>
                </div>
                <Button variant="ghost" size="icon" asChild>
                  <Link to="/admin/orders">
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-card-hover transition-shadow animate-fade-in" style={{ animationDelay: '400ms' }}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Wrench className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">Add Service</h3>
                  <p className="text-sm text-muted-foreground">
                    Create new service listing
                  </p>
                </div>
                <Button variant="ghost" size="icon" asChild>
                  <Link to="/admin/services">
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-card-hover transition-shadow animate-fade-in" style={{ animationDelay: '500ms' }}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-stat-customers/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-stat-customers" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">View Customers</h3>
                  <p className="text-sm text-muted-foreground">
                    {stats?.totalCustomers || 0} registered users
                  </p>
                </div>
                <Button variant="ghost" size="icon" asChild>
                  <Link to="/admin/customers">
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
