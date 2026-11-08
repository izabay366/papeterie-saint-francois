import { ProductItem, ServiceItem } from '@/types';
import { joyfulServices, papeterieProducts, papeterieServices } from '@/data/businessData';

const LOCAL_API_URL = import.meta.env.VITE_LOCAL_API_URL || 'http://127.0.0.1:5000/api';

function localServerUnavailable(): Error {
  return new Error('Cannot reach the local admin server. Start it in a separate terminal with "npm run server" and keep it running.');
}

export interface CustomerInquiry {
  id?: string;
  customerName: string;
  phone: string;
  email?: string;
  department: string;
  service: string;
  message: string;
  date?: string;
  status?: string;
}

export interface IdeaSubmission {
  id?: string;
  authorName: string;
  phone: string;
  category: string;
  text: string;
  date?: string;
  status?: string;
}

export interface AdminLoginResponse {
  success: boolean;
  token: string;
  user: { email: string; role: string; name: string };
}

async function adminRequest<T>(path: string, token: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${LOCAL_API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status}).`);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  // 1. Fetch Products
  async getProducts(category?: string, search?: string): Promise<ProductItem[]> {
    try {
      const params = new URLSearchParams();
      if (category && category !== 'all') params.append('category', category);
      if (search) params.append('search', search);

      const res = await fetch(`${LOCAL_API_URL}/products?${params.toString()}`);
      if (res.ok) {
        const products: ProductItem[] = await res.json();
        const defaultsById = new Map(papeterieProducts.map(product => [product.id, product]));
        return products.map(product => ({ ...defaultsById.get(product.id), ...product }));
      }
    } catch {
      // Local server not running; fall back to embedded data
    }

    let items = [...papeterieProducts];
    if (category && category !== 'all') {
      items = items.filter(p => p.category === category);
    }
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    return items;
  },

  async getServices(): Promise<ServiceItem[]> {
    try {
      const res = await fetch(`${LOCAL_API_URL}/services`);
      if (res.ok) {
        const catalog: { services: ServiceItem[]; initialized: boolean } = await res.json();
        if (catalog.initialized) return catalog.services;
      }
    } catch {
      // Local server not running; use embedded service data
    }
    return [...papeterieServices, ...joyfulServices];
  },

  async adminLogin(email: string, password: string): Promise<AdminLoginResponse> {
    let res: Response;
    try {
      res = await fetch(`${LOCAL_API_URL}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
    } catch {
      throw localServerUnavailable();
    }
    const result = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(result.error || `Sign-in failed (${res.status}).`);
    return result;
  },

  async adminLogout(token: string): Promise<void> {
    return adminRequest<void>('/admin/logout', token, { method: 'POST' });
  },

  async initializeServices(services: ServiceItem[], token: string): Promise<ServiceItem[]> {
    const catalog = await adminRequest<{ services: ServiceItem[] }>('/services/initialize', token, {
      method: 'POST',
      body: JSON.stringify({ services }),
    });
    return catalog.services;
  },

  async getAdminServices(token: string): Promise<{ services: ServiceItem[]; initialized: boolean }> {
    return adminRequest<{ services: ServiceItem[]; initialized: boolean }>('/services', token);
  },

  async createProduct(product: Omit<ProductItem, 'id'>, token: string): Promise<ProductItem> {
    return adminRequest<ProductItem>('/products', token, {
      method: 'POST',
      body: JSON.stringify(product),
    });
  },

  async updateProduct(product: ProductItem, token: string): Promise<ProductItem> {
    return adminRequest<ProductItem>(`/products/${encodeURIComponent(product.id)}`, token, {
      method: 'PATCH',
      body: JSON.stringify(product),
    });
  },

  async deleteProduct(id: string, token: string): Promise<void> {
    return adminRequest<void>(`/products/${encodeURIComponent(id)}`, token, { method: 'DELETE' });
  },

  async createService(service: Omit<ServiceItem, 'id'>, token: string): Promise<ServiceItem> {
    return adminRequest<ServiceItem>('/services', token, {
      method: 'POST',
      body: JSON.stringify(service),
    });
  },

  async updateService(service: ServiceItem, token: string): Promise<ServiceItem> {
    return adminRequest<ServiceItem>(`/services/${encodeURIComponent(service.id)}`, token, {
      method: 'PATCH',
      body: JSON.stringify(service),
    });
  },

  async deleteService(id: string, token: string): Promise<void> {
    return adminRequest<void>(`/services/${encodeURIComponent(id)}`, token, { method: 'DELETE' });
  },

  // 2. Submit Inquiry
  async submitInquiry(data: CustomerInquiry): Promise<{ success: boolean; inquiry?: CustomerInquiry }> {
    try {
      const res = await fetch(`${LOCAL_API_URL}/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Offline fallback: save to localStorage
    }

    const savedInquiries = JSON.parse(localStorage.getItem('sf_inquiries') || '[]');
    const newInq = {
      ...data,
      id: 'INQ-' + Math.floor(100 + Math.random() * 900),
      date: new Date().toISOString(),
      status: 'new'
    };
    savedInquiries.unshift(newInq);
    localStorage.setItem('sf_inquiries', JSON.stringify(savedInquiries));
    return { success: true, inquiry: newInq };
  },

  // 3. Get All Inquiries (Admin)
  async getInquiries(token: string): Promise<CustomerInquiry[]> {
    return adminRequest<CustomerInquiry[]>('/inquiries', token);
  },

  // 4. Update Inquiry Status
  async updateInquiryStatus(id: string, status: string, token: string): Promise<boolean> {
    await adminRequest(`/inquiries/${encodeURIComponent(id)}/status`, token, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    return true;
  },

  async deleteInquiry(id: string, token: string): Promise<void> {
    return adminRequest<void>(`/inquiries/${encodeURIComponent(id)}`, token, { method: 'DELETE' });
  },

  // 5. Submit Community Idea
  async submitIdea(data: IdeaSubmission): Promise<{ success: boolean; idea?: IdeaSubmission }> {
    try {
      const res = await fetch(`${LOCAL_API_URL}/ideas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Fallback
    }

    const savedIdeas = JSON.parse(localStorage.getItem('sf_ideas') || '[]');
    const newIdea = {
      ...data,
      id: 'IDEA-' + Math.floor(200 + Math.random() * 800),
      date: new Date().toISOString(),
      status: 'new'
    };
    savedIdeas.unshift(newIdea);
    localStorage.setItem('sf_ideas', JSON.stringify(savedIdeas));
    return { success: true, idea: newIdea };
  },

  // 6. Get All Ideas (Admin)
  async getIdeas(token: string): Promise<IdeaSubmission[]> {
    return adminRequest<IdeaSubmission[]>('/ideas', token);
  },

  async deleteIdea(id: string, token: string): Promise<void> {
    return adminRequest<void>(`/ideas/${encodeURIComponent(id)}`, token, { method: 'DELETE' });
  },

  // 7. Get Dashboard Stats
  async getAdminStats(): Promise<{ totalProducts: number; totalInquiries: number; newInquiries: number; totalIdeas: number; newIdeas: number }> {
    try {
      const res = await fetch(`${LOCAL_API_URL}/admin/stats`);
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Fallback
    }

    const inquiries = JSON.parse(localStorage.getItem('sf_inquiries') || '[]');
    const ideas = JSON.parse(localStorage.getItem('sf_ideas') || '[]');
    return {
      totalProducts: papeterieProducts.length,
      totalInquiries: inquiries.length,
      newInquiries: inquiries.filter((i: any) => i.status === 'new').length,
      totalIdeas: ideas.length,
      newIdeas: ideas.filter((i: any) => i.status === 'new').length,
    };
  }
};
