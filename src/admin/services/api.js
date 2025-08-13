import axios from 'axios'

// Create axios instance for admin API
export const adminApi = axios.create({
  baseURL: 'http://localhost:5000/api/admin',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Response interceptor for handling errors
adminApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('adminToken')
      localStorage.removeItem('adminData')
      window.location.href = '/admin/login'
    }
    return Promise.reject(error)
  }
)

// Admin API functions
export const adminService = {
  // Dashboard stats
  getDashboardStats: () => adminApi.get('/dashboard/stats'),

  // User management
  getPendingRequests: () => adminApi.get('/users/pending'),
  getAllUsers: (params) => adminApi.get('/users', { params }),
  approveUser: (userId) => adminApi.put(`/users/${userId}/approve`),
  rejectUser: (userId, reason) => adminApi.put(`/users/${userId}/reject`, { reason }),
  bulkApproveUsers: (userIds) => adminApi.post('/users/bulk-approve', { userIds }),
}

// Regular API for public endpoints
export const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})
