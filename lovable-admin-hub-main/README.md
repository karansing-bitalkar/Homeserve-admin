# HomeServe Admin Panel

A professional admin dashboard for managing home services, orders, customers, and service listings.

## Features

- 🔐 **Authentication** - Secure login with JWT token support
- 📊 **Dashboard** - Overview stats with order summaries
- 📋 **Order Management** - Accept, reject, and complete orders
- 🔧 **Service Management** - Full CRUD operations for services
- 👥 **Customer Management** - View customers and order history
- 📍 **Location Filtering** - Filter data by city/area
- 📱 **Responsive Design** - Works on desktop and mobile

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router v6
- Shadcn/ui Components
- TanStack Query (React Query)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Connecting to Backend API

### Configuration

Set the API base URL in your environment:

```env
# .env or .env.local
VITE_API_BASE_URL=https://your-api-domain.com/api

# To disable mock data and use real API
VITE_USE_MOCK_DATA=false
```

### API Endpoints Required

The admin panel expects the following REST API endpoints:

#### Authentication
```
POST /api/auth/login
  Body: { email: string, password: string }
  Response: { token: string, user: { id, email, name, role } }

POST /api/auth/logout
GET /api/auth/me
  Response: { user: { id, email, name, role } }
```

#### Dashboard
```
GET /api/dashboard/stats
  Response: { totalOrders, pendingOrders, completedOrders, totalCustomers, totalServices }
```

#### Orders
```
GET /api/orders?status=pending&location=Mumbai
  Response: { orders: Order[] }

GET /api/orders/:id
PATCH /api/orders/:id/accept
PATCH /api/orders/:id/reject
PATCH /api/orders/:id/complete
```

#### Services
```
GET /api/services?category=Cleaning&location=Delhi
  Response: { services: Service[] }

GET /api/services/:id
POST /api/services
  Body: { name, category, price, description, locations, isActive }

PUT /api/services/:id
DELETE /api/services/:id
```

#### Customers
```
GET /api/customers?city=Mumbai
  Response: { customers: Customer[] }

GET /api/customers/:id
GET /api/customers/:id/orders
  Response: { orders: Order[] }
```

#### Locations
```
GET /api/locations
  Response: { locations: string[] }
```

### Authentication

All protected endpoints require the `Authorization` header:

```
Authorization: Bearer <token>
```

The token is stored in `localStorage` under the key `adminToken`.

### Data Types

```typescript
interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  serviceName: string;
  serviceCategory: string;
  location: string;
  address: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  price: number;
  createdAt: string;
  scheduledDate: string;
}

interface Service {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  locations: string[];
  isActive: boolean;
  createdAt: string;
}

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  totalOrders: number;
  joinedAt: string;
}
```

## Folder Structure

```
src/
├── components/
│   ├── admin/           # Admin-specific components
│   │   ├── AdminHeader.tsx
│   │   ├── AdminLayout.tsx
│   │   ├── AdminSidebar.tsx
│   │   ├── DataTable.tsx
│   │   ├── LocationFilter.tsx
│   │   ├── ProtectedRoute.tsx
│   │   ├── StatCard.tsx
│   │   └── StatusBadge.tsx
│   └── ui/              # Shadcn UI components
├── contexts/
│   └── AuthContext.tsx  # Authentication context
├── hooks/
│   └── useMockData.ts   # Mock data hooks (for demo)
├── pages/
│   └── admin/           # Admin pages
│       ├── CustomersPage.tsx
│       ├── DashboardPage.tsx
│       ├── LoginPage.tsx
│       ├── OrdersPage.tsx
│       └── ServicesPage.tsx
├── services/
│   └── api.ts           # API service wrapper
├── types/
│   └── admin.ts         # TypeScript interfaces
└── App.tsx              # Main app with routing
```

## Demo Mode

By default, the app runs with mock data for demonstration. To switch to real API:

1. Set `VITE_USE_MOCK_DATA=false` in your `.env` file
2. Set `VITE_API_BASE_URL` to your backend URL
3. Restart the development server

## License

MIT
