/**
 * API Service - REST API Wrapper
 * 
 * Configure BASE_URL to point to your backend API.
 * All requests automatically include the auth token from localStorage.
 */

// const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';
const BASE_URL = 'http://13.60.231.82:5000/api';


class ApiService {
  private getAuthToken(): string | null {
    return localStorage.getItem('adminToken');
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    const token = this.getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    return headers;
  }

  async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${BASE_URL}${endpoint}`;
    
    const config: RequestInit = {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      
      if (response.status === 401) {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        window.location.href = '/admin/login';
        throw new Error('Unauthorized');
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API Error [${endpoint}]:`, error);
      throw error;
    }
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async patch<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

export const api = new ApiService();

// Auth endpoints
export const authApi = {
  login: (credentials: { email: string; password: string }) =>
    api.post<{ token: string; user: { id: string; email: string; name: string; role: string } }>('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
  me: () => api.get<{ user: { id: string; email: string; name: string; role: string } }>('/auth/me'),
};

// Dashboard endpoints
export const dashboardApi = {
  getStats: () => api.get<{
    totalOrders: number;
    pendingOrders: number;
    completedOrders: number;
    totalCustomers: number;
    totalServices: number;
  }>('/dashboard/stats'),
};

// Orders endpoints
export const ordersApi = {
  getAll: (params?: { status?: string; location?: string }) => {
    const query = params ? `?${new URLSearchParams(params as Record<string, string>).toString()}` : '';
    return api.get<{ orders: Array<{
      id: string;
      customerName: string;
      customerEmail: string;
      serviceName: string;
      serviceCategory: string;
      location: string;
      address: string;
      status: string;
      price: number;
      createdAt: string;
      scheduledDate: string;
    }> }>(`/orders${query}`);
  },
  getById: (id: string) => api.get<{ order: unknown }>(`/orders/${id}`),
  accept: (id: string) => api.patch(`/orders/${id}/accept`),
  reject: (id: string) => api.patch(`/orders/${id}/reject`),
  complete: (id: string) => api.patch(`/orders/${id}/complete`),
};

// Services endpoints
export const servicesApi = {
  getAll: (params?: { category?: string; location?: string }) => {
    const query = params ? `?${new URLSearchParams(params as Record<string, string>).toString()}` : '';
    return api.get<{ services: Array<{
      id: string;
      name: string;
      category: string;
      price: number;
      description: string;
      locations: string[];
      isActive: boolean;
      createdAt: string;
    }> }>(`/services${query}`);
  },
  getById: (id: string) => api.get<{ service: unknown }>(`/services/${id}`),
  create: (data: {
    name: string;
    category: string;
    price: number;
    description: string;
    locations: string[];
  }) => api.post('/services', data),
  update: (id: string, data: Partial<{
    name: string;
    category: string;
    price: number;
    description: string;
    locations: string[];
    isActive: boolean;
  }>) => api.put(`/services/${id}`, data),
  delete: (id: string) => api.delete(`/services/${id}`),
};

// Customers endpoints
export const customersApi = {
  getAll: (params?: { city?: string }) => {
    const query = params ? `?${new URLSearchParams(params as Record<string, string>).toString()}` : '';
    return api.get<{ customers: Array<{
      id: string;
      name: string;
      email: string;
      phone: string;
      address: string;
      city: string;
      totalOrders: number;
      joinedAt: string;
    }> }>(`/customers${query}`);
  },
  getById: (id: string) => api.get<{ customer: unknown }>(`/customers/${id}`),
  getOrderHistory: (id: string) => api.get<{ orders: unknown[] }>(`/customers/${id}/orders`),
};

// Locations endpoint (for filters)
export const locationsApi = {
  getAll: () => api.get<{ locations: string[] }>('/locations'),
};
