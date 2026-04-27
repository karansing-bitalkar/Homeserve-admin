/**
 * Mock Data Hook
 * 
 * This hook provides mock data for development and demo purposes.
 * Replace API calls with actual endpoints when backend is ready.
 * 
 * To disable mock data, set VITE_USE_MOCK_DATA=false in your .env file
 */

import { useState, useEffect } from 'react';
import type { Order, Service, Customer, DashboardStats } from '@/types/admin';

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA !== 'false';

// Mock Locations
export const mockLocations = [
  'Mumbai',
  'Delhi',
  'Bangalore',
  'Hyderabad',
  'Chennai',
  'Pune',
  'Kolkata',
  'Ahmedabad',
];

// Mock Categories
export const mockCategories = [
  'Cleaning',
  'Plumbing',
  'Electrical',
  'Painting',
  'Carpentry',
  'Appliance Repair',
  'Pest Control',
  'AC Service',
];

// Mock Orders
const mockOrders: Order[] = [
  {
    id: '1',
    customerName: 'Rahul Sharma',
    customerEmail: 'rahul@example.com',
    serviceName: 'Deep Home Cleaning',
    serviceCategory: 'Cleaning',
    location: 'Mumbai',
    address: '42 Marine Drive, Mumbai',
    status: 'pending',
    price: 2500,
    createdAt: '2024-01-15T10:30:00Z',
    scheduledDate: '2024-01-20T09:00:00Z',
  },
  {
    id: '2',
    customerName: 'Priya Patel',
    customerEmail: 'priya@example.com',
    serviceName: 'AC Installation',
    serviceCategory: 'AC Service',
    location: 'Delhi',
    address: '15 Connaught Place, Delhi',
    status: 'accepted',
    price: 3500,
    createdAt: '2024-01-14T14:20:00Z',
    scheduledDate: '2024-01-18T11:00:00Z',
  },
  {
    id: '3',
    customerName: 'Amit Kumar',
    customerEmail: 'amit@example.com',
    serviceName: 'Pipe Leakage Repair',
    serviceCategory: 'Plumbing',
    location: 'Bangalore',
    address: '78 MG Road, Bangalore',
    status: 'completed',
    price: 1200,
    createdAt: '2024-01-10T09:00:00Z',
    scheduledDate: '2024-01-12T14:00:00Z',
  },
  {
    id: '4',
    customerName: 'Sneha Reddy',
    customerEmail: 'sneha@example.com',
    serviceName: 'Full House Painting',
    serviceCategory: 'Painting',
    location: 'Hyderabad',
    address: '23 Banjara Hills, Hyderabad',
    status: 'pending',
    price: 15000,
    createdAt: '2024-01-16T16:45:00Z',
    scheduledDate: '2024-01-25T08:00:00Z',
  },
  {
    id: '5',
    customerName: 'Vijay Singh',
    customerEmail: 'vijay@example.com',
    serviceName: 'Electrical Wiring',
    serviceCategory: 'Electrical',
    location: 'Chennai',
    address: '56 Anna Nagar, Chennai',
    status: 'rejected',
    price: 4500,
    createdAt: '2024-01-13T11:30:00Z',
    scheduledDate: '2024-01-17T10:00:00Z',
  },
  {
    id: '6',
    customerName: 'Meera Iyer',
    customerEmail: 'meera@example.com',
    serviceName: 'Pest Control',
    serviceCategory: 'Pest Control',
    location: 'Pune',
    address: '89 Koregaon Park, Pune',
    status: 'pending',
    price: 1800,
    createdAt: '2024-01-17T08:15:00Z',
    scheduledDate: '2024-01-22T15:00:00Z',
  },
];

// Mock Services
const mockServices: Service[] = [
  {
    id: '1',
    name: 'Deep Home Cleaning',
    category: 'Cleaning',
    price: 2500,
    description: 'Complete deep cleaning of your entire home including kitchen, bathrooms, and all rooms.',
    locations: ['Mumbai', 'Delhi', 'Bangalore'],
    isActive: true,
    createdAt: '2023-06-15T00:00:00Z',
  },
  {
    id: '2',
    name: 'AC Installation',
    category: 'AC Service',
    price: 3500,
    description: 'Professional AC installation with copper piping and gas charging.',
    locations: ['Delhi', 'Mumbai', 'Hyderabad'],
    isActive: true,
    createdAt: '2023-07-20T00:00:00Z',
  },
  {
    id: '3',
    name: 'Pipe Leakage Repair',
    category: 'Plumbing',
    price: 1200,
    description: 'Fix any pipe leakage with quality parts and warranty.',
    locations: ['Bangalore', 'Chennai', 'Pune'],
    isActive: true,
    createdAt: '2023-08-10T00:00:00Z',
  },
  {
    id: '4',
    name: 'Full House Painting',
    category: 'Painting',
    price: 15000,
    description: 'Complete interior and exterior painting with premium paints.',
    locations: ['Hyderabad', 'Mumbai', 'Delhi'],
    isActive: true,
    createdAt: '2023-09-05T00:00:00Z',
  },
  {
    id: '5',
    name: 'Electrical Wiring',
    category: 'Electrical',
    price: 4500,
    description: 'Complete rewiring or new wiring installation for homes.',
    locations: ['Chennai', 'Kolkata', 'Ahmedabad'],
    isActive: false,
    createdAt: '2023-10-12T00:00:00Z',
  },
];

// Mock Customers
const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    phone: '+91 98765 43210',
    address: '42 Marine Drive',
    city: 'Mumbai',
    totalOrders: 5,
    joinedAt: '2023-03-15T00:00:00Z',
  },
  {
    id: '2',
    name: 'Priya Patel',
    email: 'priya@example.com',
    phone: '+91 87654 32109',
    address: '15 Connaught Place',
    city: 'Delhi',
    totalOrders: 3,
    joinedAt: '2023-05-20T00:00:00Z',
  },
  {
    id: '3',
    name: 'Amit Kumar',
    email: 'amit@example.com',
    phone: '+91 76543 21098',
    address: '78 MG Road',
    city: 'Bangalore',
    totalOrders: 8,
    joinedAt: '2023-01-10T00:00:00Z',
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    email: 'sneha@example.com',
    phone: '+91 65432 10987',
    address: '23 Banjara Hills',
    city: 'Hyderabad',
    totalOrders: 2,
    joinedAt: '2023-08-25T00:00:00Z',
  },
  {
    id: '5',
    name: 'Vijay Singh',
    email: 'vijay@example.com',
    phone: '+91 54321 09876',
    address: '56 Anna Nagar',
    city: 'Chennai',
    totalOrders: 4,
    joinedAt: '2023-04-18T00:00:00Z',
  },
];

// Mock Dashboard Stats
const mockStats: DashboardStats = {
  totalOrders: 156,
  pendingOrders: 23,
  completedOrders: 118,
  totalCustomers: 89,
  totalServices: 24,
};

// Hooks
export function useDashboardStats() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (USE_MOCK_DATA) {
      setTimeout(() => {
        setStats(mockStats);
        setIsLoading(false);
      }, 500);
    }
  }, []);

  return { stats, isLoading };
}

export function useOrders(locationFilter?: string, statusFilter?: string) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (USE_MOCK_DATA) {
      setTimeout(() => {
        let filtered = [...mockOrders];
        if (locationFilter && locationFilter !== 'all') {
          filtered = filtered.filter(o => o.location === locationFilter);
        }
        if (statusFilter && statusFilter !== 'all') {
          filtered = filtered.filter(o => o.status === statusFilter);
        }
        setOrders(filtered);
        setIsLoading(false);
      }, 500);
    }
  }, [locationFilter, statusFilter]);

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  return { orders, isLoading, updateOrderStatus };
}

export function useServices(locationFilter?: string, categoryFilter?: string) {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (USE_MOCK_DATA) {
      setTimeout(() => {
        let filtered = [...mockServices];
        if (locationFilter && locationFilter !== 'all') {
          filtered = filtered.filter(s => s.locations.includes(locationFilter));
        }
        if (categoryFilter && categoryFilter !== 'all') {
          filtered = filtered.filter(s => s.category === categoryFilter);
        }
        setServices(filtered);
        setIsLoading(false);
      }, 500);
    }
  }, [locationFilter, categoryFilter]);

  const addService = (service: Omit<Service, 'id' | 'createdAt'>) => {
    const newService: Service = {
      ...service,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setServices(prev => [newService, ...prev]);
    return newService;
  };

  const updateService = (id: string, updates: Partial<Service>) => {
    setServices(prev =>
      prev.map(service =>
        service.id === id ? { ...service, ...updates } : service
      )
    );
  };

  const deleteService = (id: string) => {
    setServices(prev => prev.filter(service => service.id !== id));
  };

  return { services, isLoading, addService, updateService, deleteService };
}

export function useCustomers(cityFilter?: string) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (USE_MOCK_DATA) {
      setTimeout(() => {
        let filtered = [...mockCustomers];
        if (cityFilter && cityFilter !== 'all') {
          filtered = filtered.filter(c => c.city === cityFilter);
        }
        setCustomers(filtered);
        setIsLoading(false);
      }, 500);
    }
  }, [cityFilter]);

  return { customers, isLoading };
}

export function useCustomerOrders(customerId: string) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (USE_MOCK_DATA && customerId) {
      setTimeout(() => {
        const customer = mockCustomers.find(c => c.id === customerId);
        if (customer) {
          const customerOrders = mockOrders.filter(
            o => o.customerEmail === customer.email
          );
          setOrders(customerOrders);
        }
        setIsLoading(false);
      }, 500);
    }
  }, [customerId]);

  return { orders, isLoading };
}
