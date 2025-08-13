// Custom fetch function to handle browser extension conflicts
export const apiFetch = async (url, options = {}) => {
  const defaultOptions = {
    mode: 'cors',
    credentials: 'omit',
    cache: 'no-cache',
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const fetchOptions = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  try {
    console.log(`Making API request to: ${url}`);
    const response = await fetch(url, fetchOptions);
    
    console.log(`Response status: ${response.status}`);
    
    // Check if response is ok
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('API Error:', errorData);
      throw new Error(errorData.error || errorData.message || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('API Response:', data);
    return data;
  } catch (error) {
    console.error('API Fetch Error:', error);
    
    // Handle specific error types
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Network error. Please check if the backend server is running on port 5000.');
    }
    
    // Re-throw the error with more context
    throw error;
  }
};

// API endpoints
export const API_ENDPOINTS = {
  REGISTER: 'http://localhost:5000/api/auth/register',
  LOGIN: 'http://localhost:5000/api/auth/login',
  VERIFY_EMAIL: 'http://localhost:5000/api/auth/verify-email',
  RESEND_VERIFICATION: 'http://localhost:5000/api/auth/resend-verification',
  PROFILE: 'http://localhost:5000/api/auth/profile',
  UPDATE_PROFILE: 'http://localhost:5000/api/auth/profile',
  SUBMIT_PLATFORM: 'http://localhost:5000/api/auth/platform/submit',
  VERIFY_PLATFORM: 'http://localhost:5000/api/auth/platform/verify',
  REFRESH_PLATFORM: 'http://localhost:5000/api/auth/platform/refresh',
}; 