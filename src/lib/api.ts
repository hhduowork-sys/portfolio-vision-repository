const API_BASE = '/api';

class ApiClient {
  private token: string | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('admin_token');
    }
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('admin_token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('admin_token');
  }

  getToken() {
    return this.token || localStorage.getItem('admin_token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const headers: HeadersInit = {
      ...options.headers,
    };

    if (!(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
    }

    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data?: unknown): Promise<T> {
    const body = data instanceof FormData ? data : JSON.stringify(data);
    return this.request<T>(endpoint, { method: 'POST', body });
  }

  async put<T>(endpoint: string, data?: unknown): Promise<T> {
    const body = data instanceof FormData ? data : JSON.stringify(data);
    return this.request<T>(endpoint, { method: 'PUT', body });
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  async login(email: string, password: string) {
    const response = await this.post<{ token: string; message: string }>('/admin/login', {
      email,
      password,
    });
    this.setToken(response.token);
    return response;
  }

  async verifyToken() {
    try {
      const response = await this.get<{ valid: boolean }>('/admin/verify');
      return response.valid;
    } catch {
      this.clearToken();
      return false;
    }
  }

  logout() {
    this.clearToken();
  }

  async getProjects() {
    return this.get<Project[]>('/projects');
  }

  async getCategories() {
    return this.get<Category[]>('/categories');
  }

  async getCategory(id: string) {
    return this.get<Category>(`/categories/${id}`);
  }

  async getServices() {
    return this.get<Service[]>('/services');
  }

  async getTestimonials() {
    return this.get<Testimonial[]>('/testimonials');
  }

  async getHeroSettings() {
    return this.get<HeroSettings>('/hero-settings');
  }

  async getContactMessages() {
    return this.get<ContactMessage[]>('/admin/contact-messages');
  }

  async getDashboardStats() {
    return this.get<DashboardStats>('/admin/dashboard-stats');
  }

  async getActivityLog() {
    return this.get<ActivityLog[]>('/admin/activity-log');
  }

  async createProject(data: FormData) {
    return this.post<Project>('/admin/projects', data);
  }

  async updateProject(id: string, data: FormData) {
    return this.put<Project>(`/admin/projects/${id}`, data);
  }

  async deleteProject(id: string) {
    return this.delete(`/admin/projects/${id}`);
  }

  async createService(data: FormData) {
    return this.post<Service>('/admin/services', data);
  }

  async updateService(id: string, data: FormData) {
    return this.put<Service>(`/admin/services/${id}`, data);
  }

  async deleteService(id: string) {
    return this.delete(`/admin/services/${id}`);
  }

  async createCategory(data: FormData) {
    return this.post<Category>('/admin/categories', data);
  }

  async updateCategory(id: string, data: FormData) {
    return this.put<Category>(`/admin/categories/${id}`, data);
  }

  async deleteCategory(id: string) {
    return this.delete(`/admin/categories/${id}`);
  }

  async createTestimonial(data: FormData) {
    return this.post<Testimonial>('/admin/testimonials', data);
  }

  async updateTestimonial(id: string, data: FormData) {
    return this.put<Testimonial>(`/admin/testimonials/${id}`, data);
  }

  async deleteTestimonial(id: string) {
    return this.delete(`/admin/testimonials/${id}`);
  }

  async updateHeroSettings(data: FormData) {
    return this.put<HeroSettings>('/admin/hero-settings', data);
  }

  async markMessageRead(id: string) {
    return this.put(`/admin/contact-messages/${id}/read`);
  }

  async deleteMessage(id: string) {
    return this.delete(`/admin/contact-messages/${id}`);
  }

  async submitContact(data: ContactFormData) {
    return this.post<{ message: string }>('/contact', data);
  }

  async getTeamMembers() {
    return this.get<TeamMember[]>('/team');
  }

  async createTeamMember(data: FormData) {
    return this.post<TeamMember>('/admin/team', data);
  }

  async updateTeamMember(id: string, data: FormData) {
    return this.put<TeamMember>(`/admin/team/${id}`, data);
  }

  async deleteTeamMember(id: string) {
    return this.delete(`/admin/team/${id}`);
  }
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  tech_stack: string[];
  live_link?: string;
  github_link?: string;
  images: string[];
  featured?: boolean;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon?: string;
  features?: string[];
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  features?: string[];
  images?: string[];
  templates?: Template[];
  created_at: string;
  updated_at: string;
}

export interface Template {
  name: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  review: string;
  image?: string;
  company?: string;
  role?: string;
  rating?: number;
  created_at: string;
  updated_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio?: string;
  image?: string;
  skills?: string[];
  created_at: string;
  updated_at: string;
}

export interface HeroSettings {
  id?: string;
  headline: string;
  subheadline?: string;
  animation_file?: string;
  cta_buttons?: { text: string; link: string }[];
  created_at?: string;
  updated_at?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  phone?: string;
  read: boolean;
  created_at: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject?: string;
  message: string;
  phone?: string;
}

export interface DashboardStats {
  projects: number;
  services: number;
  categories: number;
  messages: number;
  unreadMessages: number;
  testimonials: number;
}

export interface ActivityLog {
  id: string;
  action: string;
  details?: string;
  ip_address?: string;
  created_at: string;
}

export const api = new ApiClient();
