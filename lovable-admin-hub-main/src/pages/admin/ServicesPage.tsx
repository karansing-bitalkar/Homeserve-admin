import { useState } from 'react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { DataTable } from '@/components/admin/DataTable';
import { LocationFilter } from '@/components/admin/LocationFilter';
import { useServices, mockLocations, mockCategories } from '@/hooks/useMockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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
import { Plus, Pencil, Trash2, Filter, Check } from 'lucide-react';
import { format } from 'date-fns';
import type { Service } from '@/types/admin';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';

interface ServiceFormData {
  name: string;
  category: string;
  price: string;
  description: string;
  locations: string[];
  isActive: boolean;
}

const initialFormData: ServiceFormData = {
  name: '',
  category: '',
  price: '',
  description: '',
  locations: [],
  isActive: true,
};

export default function ServicesPage() {
  const [locationFilter, setLocationFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const { services, isLoading, addService, updateService, deleteService } = useServices(
    locationFilter,
    categoryFilter
  );
  const { toast } = useToast();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [formData, setFormData] = useState<ServiceFormData>(initialFormData);
  const [deleteConfirm, setDeleteConfirm] = useState<Service | null>(null);

  const openAddForm = () => {
    setEditingService(null);
    setFormData(initialFormData);
    setIsFormOpen(true);
  };

  const openEditForm = (service: Service) => {
    setEditingService(service);
    setFormData({
      name: service.name,
      category: service.category,
      price: service.price.toString(),
      description: service.description,
      locations: service.locations,
      isActive: service.isActive,
    });
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.category || !formData.price || formData.locations.length === 0) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    const serviceData = {
      name: formData.name,
      category: formData.category,
      price: parseFloat(formData.price),
      description: formData.description,
      locations: formData.locations,
      isActive: formData.isActive,
    };

    if (editingService) {
      updateService(editingService.id, serviceData);
      toast({
        title: 'Service updated',
        description: `${formData.name} has been updated successfully`,
      });
    } else {
      addService(serviceData);
      toast({
        title: 'Service added',
        description: `${formData.name} has been added successfully`,
      });
    }

    setIsFormOpen(false);
    setFormData(initialFormData);
  };

  const handleDelete = () => {
    if (deleteConfirm) {
      deleteService(deleteConfirm.id);
      toast({
        title: 'Service deleted',
        description: `${deleteConfirm.name} has been deleted`,
      });
      setDeleteConfirm(null);
    }
  };

  const toggleLocation = (location: string) => {
    setFormData((prev) => ({
      ...prev,
      locations: prev.locations.includes(location)
        ? prev.locations.filter((l) => l !== location)
        : [...prev.locations, location],
    }));
  };

  const columns = [
    {
      key: 'name',
      header: 'Service',
      render: (service: Service) => (
        <div>
          <p className="font-medium text-foreground">{service.name}</p>
          <p className="text-sm text-muted-foreground line-clamp-1">{service.description}</p>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      render: (service: Service) => (
        <Badge variant="secondary">{service.category}</Badge>
      ),
    },
    {
      key: 'price',
      header: 'Price',
      render: (service: Service) => (
        <span className="font-semibold text-foreground">₹{service.price.toLocaleString()}</span>
      ),
    },
    {
      key: 'locations',
      header: 'Available In',
      render: (service: Service) => (
        <div className="flex flex-wrap gap-1 max-w-[200px]">
          {service.locations.slice(0, 2).map((loc) => (
            <Badge key={loc} variant="outline" className="text-xs">
              {loc}
            </Badge>
          ))}
          {service.locations.length > 2 && (
            <Badge variant="outline" className="text-xs">
              +{service.locations.length - 2}
            </Badge>
          )}
        </div>
      ),
    },
    {
      key: 'isActive',
      header: 'Status',
      render: (service: Service) => (
        <Badge
          variant={service.isActive ? 'default' : 'secondary'}
          className={service.isActive ? 'bg-status-completed' : ''}
        >
          {service.isActive ? 'Active' : 'Inactive'}
        </Badge>
      ),
    },
    {
      key: 'createdAt',
      header: 'Created',
      render: (service: Service) => (
        <span className="text-sm text-muted-foreground">
          {format(new Date(service.createdAt), 'MMM d, yyyy')}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (service: Service) => (
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              openEditForm(service);
            }}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="text-destructive hover:text-destructive"
            onClick={(e) => {
              e.stopPropagation();
              setDeleteConfirm(service);
            }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen">
      <AdminHeader title="Services" subtitle="Manage your service offerings" />

      <div className="p-6 space-y-6">
        {/* Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 p-4 bg-card rounded-lg border border-border flex-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Filter className="h-4 w-4" />
              <span className="text-sm font-medium">Filters:</span>
            </div>

            <LocationFilter
              value={locationFilter}
              onChange={setLocationFilter}
              locations={mockLocations}
            />

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-44">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {mockCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {(locationFilter !== 'all' || categoryFilter !== 'all') && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setLocationFilter('all');
                  setCategoryFilter('all');
                }}
              >
                Clear filters
              </Button>
            )}
          </div>

          <Button onClick={openAddForm} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Service
          </Button>
        </div>

        {/* Services Table */}
        <DataTable
          columns={columns}
          data={services}
          isLoading={isLoading}
          emptyMessage="No services found"
        />
      </div>

      {/* Add/Edit Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingService ? 'Edit Service' : 'Add New Service'}</DialogTitle>
            <DialogDescription>
              {editingService
                ? 'Update the service details below'
                : 'Fill in the details for the new service'}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Service Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Deep Home Cleaning"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {mockCategories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price (₹) *</Label>
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="e.g., 2500"
                min="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the service..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>Available Locations *</Label>
              <div className="grid grid-cols-2 gap-2 p-3 border rounded-lg">
                {mockLocations.map((location) => (
                  <div key={location} className="flex items-center space-x-2">
                    <Checkbox
                      id={location}
                      checked={formData.locations.includes(location)}
                      onCheckedChange={() => toggleLocation(location)}
                    />
                    <label
                      htmlFor={location}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {location}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="isActive"
                checked={formData.isActive}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, isActive: checked as boolean })
                }
              />
              <label
                htmlFor="isActive"
                className="text-sm font-medium leading-none cursor-pointer"
              >
                Service is active
              </label>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                <Check className="h-4 w-4 mr-2" />
                {editingService ? 'Update' : 'Add'} Service
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Service</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <strong>{deleteConfirm?.name}</strong>? This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
