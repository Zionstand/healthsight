// API configuration and utilities for connecting to the Nest.js backend

const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`;

// API response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Location types
export interface District {
  id: string;
  name: string;
}

export interface LGA {
  id: string;
  name: string;
  districtId: number;
}

export interface PHC {
  id: string;
  name: string;
  lgaId: number;
  districtId: number;
}

// Assessment types
export interface Assessment {
  id: string;
  question: string;
  type: 'yes_no' | 'text' | 'multiple_choice';
  section: string;
  order: number;
  parent_id?: string;
}

export interface AssessmentResponse {
  question_id: string;
  answer: string;
}

export interface AssessmentSubmission {
  phc_id: string;
  district_id: string;
  lga_id: string;
  quarter: string;
  year: string;
  responses: AssessmentResponse[];
}

// User types
export interface User {
  id: string;
  fullName: string;
  email: string;
  role: Role;
  roleId?: number;
  district_id?: string;
  lga_id?: string;
  phc_id?: string;
  status?: 'pending' | 'approved' | 'rejected';
  created_at?: string;
}

// Permission types
export interface Permission {
  id: number;
  name: string;
  resource: string;
  action: string;
  scope: string;
  description?: string;
}

export interface PermissionGroup {
  resource: string;
  label: string;
  permissions: Permission[];
}

// Role types
export interface Role {
  id: string;
  name: string;
  description?: string;
  isSystem?: boolean;
  userCount?: number;
  permissions?: string[];  // Array of permission names
  permissionDetails?: Permission[];  // Full permission objects
  createdAt?: string;
  updatedAt?: string;
}

// Generic API client
class ApiClient {
  private baseURL: string;
  private defaultHeaders: HeadersInit;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseURL}${endpoint}`;
      const config: RequestInit = {
        ...options,
        headers: {
          ...this.defaultHeaders,
          ...options.headers,
        },
      };

      // Add auth token if available
      const token = localStorage.getItem('auth_token');
      if (token) {
        config.headers = {
          ...config.headers,
          'Authorization': `Bearer ${token}`,
        };
      }

      const response = await fetch(url, config);

      if (!response.ok) {
        // Handle 401 Unauthorized - redirect to login
        if (response.status === 401) {
          // Clear auth token
          localStorage.removeItem('auth_token');

          // Redirect to login page
          if (typeof window !== 'undefined') {
            window.location.href = '/auth/signin';
          }

          return {
            success: false,
            error: 'Unauthorized. Please sign in again.',
          };
        }

        const errorData = await response.json().catch(() => ({}));
        return {
          success: false,
          error: errorData.message || `HTTP ${response.status}: ${response.statusText}`,
        };
      }

      const data = await response.json();
      return {
        success: true,
        data,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error',
      };
    }
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async patch<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

// Create API client instance
export const apiClient = new ApiClient(String(API_BASE_URL));

// Location API functions
export const locationApi = {
  // District operations
  getDistricts: () => apiClient.get<District[]>('/locations/districts'),
  getDistrict: (id: string) => apiClient.get<District>(`/locations/districts/${id}`),
  createDistrict: (districtData: Partial<District>) =>
    apiClient.post<District>('/locations/districts', districtData),
  updateDistrict: (id: string, districtData: Partial<District>) =>
    apiClient.patch<District>(`/locations/districts/${id}`, districtData),
  deleteDistrict: (id: string) => apiClient.delete(`/locations/districts/${id}`),

  // LGA operations
  getLGAs: (districtId: string) => apiClient.get<LGA[]>(`/locations/districts/${districtId}/lgas`),
  getAllLGAs: () => apiClient.get<LGA[]>('/locations/lgas'),
  getLGA: (id: string) => apiClient.get<LGA>(`/locations/lgas/${id}`),
  createLGA: (lgaData: Partial<LGA>) => apiClient.post<LGA>('/locations/lgas', lgaData),
  updateLGA: (id: string, lgaData: Partial<LGA>) =>
    apiClient.patch<LGA>(`/locations/lgas/${id}`, lgaData),
  deleteLGA: (id: string) => apiClient.delete(`/locations/lgas/${id}`),

  // PHC operations
  getPHCs: (lgaId: string) => apiClient.get<PHC[]>(`/locations/lgas/${lgaId}/phcs`),
};

// Assessment API functions
export const assessmentApi = {
  getAssessments: () => apiClient.get<Assessment[]>('/assessments'),
  getAssessmentsByRole: (role: string) => apiClient.get<Assessment[]>(`/assessments/role/${role}`),
  submitAssessment: (submission: AssessmentSubmission) =>
    apiClient.post<{ success: boolean }>('/assessments/submit', submission),
  getAssessmentHistory: (phcId: string) =>
    apiClient.get<any[]>(`/assessments/history/${phcId}`),
  getQuestion: (id: string) => apiClient.get<Assessment>(`/assessments/questions/${id}`),
  createQuestion: (questionData: Partial<Assessment>) =>
    apiClient.post<Assessment>('/assessments/questions', questionData),
  updateQuestion: (id: string, questionData: Partial<Assessment>) =>
    apiClient.put<Assessment>(`/assessments/questions/${id}`, questionData),
  deleteQuestion: (id: string) => apiClient.delete(`/assessments/questions/${id}`),
};

// SafeCare types
export interface SafeCareAssessment {
  id?: string;
  user_id?: string;
  district_id: string;
  lga_id: string;
  phc_id: string;
  assessment_date: string;
  total_questions: number;
  fully_compliant_count: number;
  partially_compliant_count: number;
  not_compliant_count: number;
  not_applicable_count: number;
  compliance_percentage: string;
  quarter?: string;
  year?: number;
  [key: string]: any; // For all the specific question fields
}

// Quality Improvement API functions
export const qualityApi = {
  getSafecareAssessment: (params: { district_id: string; lga_id: string; phc_id: string }) =>
    apiClient.get<Assessment[]>(`/quality-improvement/safecare?${new URLSearchParams(params)}`),
  submitSafecareAssessment: (data: SafeCareAssessment) =>
    apiClient.post<{ success: boolean; assessment: SafeCareAssessment }>('/safecare-assessments', data),
  getSafecareHistory: (phcId?: string, quarter?: string, year?: string) => {
    const params = new URLSearchParams();
    if (phcId) params.append('phc_id', phcId);
    if (quarter) params.append('quarter', quarter);
    if (year) params.append('year', year);
    return apiClient.get<SafeCareAssessment[]>(`/safecare-assessments?${params}`);
  },
  getAssessmentHistory: (phcId: string, quarter: string, year: string) =>
    apiClient.get<any[]>(`/quality-improvement/history/${phcId}?quarter=${quarter}&year=${year}`),
};

// Authentication API functions
export const authApi = {
  login: (email: string, password: string) =>
    apiClient.post<{ user: User; access_token: string }>('/auth/login', { username: email, password }),
  register: (userData: Partial<User> & { password: string }) =>
    apiClient.post<{ user: User; access_token: string }>('/auth/register', userData),
  logout: () => apiClient.post('/auth/logout'),
  getCurrentUser: () => apiClient.get<User>('/auth/profile'),
  refreshToken: () => apiClient.post<{ token: string }>('/auth/refresh'),
};

// User management API functions
export const userApi = {
  getUsers: (params?: { status?: string }) => {
    const query = params ? `?${new URLSearchParams(params)}` : '';
    return apiClient.get<User[]>(`/users${query}`);
  },
  getUser: (id: string) => apiClient.get<User>(`/users/${id}`),
  createUser: (userData: Partial<User>) => apiClient.post<User>('/users', userData),
  updateUser: (id: string, userData: Partial<User>) =>
    apiClient.put<User>(`/users/${id}`, userData),
  deleteUser: (id: string) => apiClient.delete(`/users/${id}`),
  approveUser: (id: string) => apiClient.post(`/users/${id}/approve`),
  rejectUser: (id: string) => apiClient.post(`/users/${id}/reject`),
  resetPassword: (id: string) => apiClient.post(`/users/${id}/reset-password`),
};

// Role management API functions
export const roleApi = {
  getRoles: () => apiClient.get<Role[]>('/roles'),
  getRole: (id: string) => apiClient.get<Role>(`/roles/${id}`),
  createRole: (roleData: { name: string; description?: string; permissionIds?: number[] }) =>
    apiClient.post<Role>('/roles', roleData),
  updateRole: (id: string, roleData: { name?: string; description?: string; permissionIds?: number[] }) =>
    apiClient.patch<Role>(`/roles/${id}`, roleData),
  deleteRole: (id: string) => apiClient.delete(`/roles/${id}`),
  assignPermissions: (id: string, permissionIds: number[]) =>
    apiClient.post<Role>(`/roles/${id}/permissions`, { permissionIds }),
};

// Permission management API functions
export const permissionApi = {
  getPermissions: (grouped?: boolean) => {
    const query = grouped ? '?grouped=true' : '';
    return apiClient.get<Permission[] | PermissionGroup[]>(`/permissions${query}`);
  },
  getPermissionsByResource: (resource: string) =>
    apiClient.get<Permission[]>(`/permissions/resource/${resource}`),
  getResources: () => apiClient.get<string[]>('/permissions/resources'),
};

// PHC management API functions
export const phcApi = {
  getPHCs: (lgaId?: string) => {
    const query = lgaId ? `?lga_id=${lgaId}` : '';
    return apiClient.get<PHC[]>(`/locations/phcs${query}`);
  },
  getPHC: (id: string) => apiClient.get<PHC>(`/locations/phcs/${id}`),
  createPHC: (phcData: Partial<PHC>) => apiClient.post<PHC>('/locations/phcs', phcData),
  updatePHC: (id: string, phcData: Partial<PHC>) =>
    apiClient.patch<PHC>(`/locations/phcs/${id}`, phcData),
  deletePHC: (id: string) => apiClient.delete(`/locations/phcs/${id}`),
};

// Reports API functions
export const reportsApi = {
  getAssessmentReports: (params: { district_id?: string; lga_id?: string; quarter?: string; year?: string }) =>
    apiClient.get<any>(`/reports/assessments?${new URLSearchParams(params)}`),
  getQualityReports: (params: { district_id?: string; lga_id?: string; quarter?: string; year?: string }) =>
    apiClient.get<any>(`/reports/quality?${new URLSearchParams(params)}`),
  exportReports: (type: 'assessment' | 'quality', format: 'pdf' | 'excel', params: any) =>
    apiClient.get<Blob>(`/reports/export/${type}?format=${format}&${new URLSearchParams(params)}`),
};

// Utility functions
export const setAuthToken = (token: string) => {
  localStorage.setItem('auth_token', token);
};

export const removeAuthToken = () => {
  localStorage.removeItem('auth_token');
};

export const getAuthToken = () => {
  return localStorage.getItem('auth_token');
};

// Error handling utility
export const handleApiError = (response: ApiResponse<any>, defaultMessage = 'An error occurred') => {
  if (!response.success) {
    const errorMessage = response.error || defaultMessage;
    console.error('API Error:', errorMessage);
    // You can integrate with toast notifications here
    return errorMessage;
  }
  return null;
};