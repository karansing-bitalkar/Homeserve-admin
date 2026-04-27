export type OrderStatus = 'pending' | 'accepted' | 'rejected' | 'completed';

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  serviceName: string;
  serviceCategory: string;
  location: string;
  address: string;
  status: OrderStatus;
  price: number;
  createdAt: string;
  scheduledDate: string;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  locations: string[];
  isActive: boolean;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  totalOrders: number;
  joinedAt: string;
}

export interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalCustomers: number;
  totalServices: number;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'admin';
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: AdminUser;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
