import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8000/api", // Assuming the backend is running on port 8000
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Mock mode flag - set to true to use mock data without backend
const USE_MOCK_MODE = true;

// Check if backend is available
let backendAvailable = false;

// Try to check backend availability
const checkBackend = async () => {
  try {
    await axios.get("http://localhost:8000/api/health", { timeout: 1000 });
    backendAvailable = true;
  } catch (_error) {
    backendAvailable = false;
  }
};

// Check backend on initialization (non-blocking)
checkBackend();

// Mock data storage helpers
const mockStorage = {
  getUsers: () => JSON.parse(localStorage.getItem("mockUsers") || "[]"),
  saveUsers: (users) => localStorage.setItem("mockUsers", JSON.stringify(users)),
  getCurrentUser: () => JSON.parse(localStorage.getItem("currentUser") || "null"),
  setCurrentUser: (user) => {
    localStorage.setItem("currentUser", JSON.stringify(user));
    localStorage.setItem("user", JSON.stringify(user)); // Also save to 'user' for sidebar
  },
  clearCurrentUser: () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("user");
  },
};

// Mock API handlers
const mockAPI = {
  register: (data) => {
    const users = mockStorage.getUsers();
    
    // Check if user already exists
    if (users.some(u => u.email === data.email || u.username === data.username)) {
      throw {
        response: {
          data: { message: "User with this email or username already exists" }
        }
      };
    }
    
    // Create new user with role
    // First user is admin, others are regular users
    const isFirstUser = users.length === 0;
    const newUser = {
      id: Date.now(),
      ...data,
      role: isFirstUser ? "admin" : "user", // First user becomes admin
      createdAt: new Date().toISOString(),
    };
    
    users.push(newUser);
    mockStorage.saveUsers(users);
    mockStorage.setCurrentUser(newUser);
    
    console.log(`✅ User registered as: ${newUser.role}`);
    
    return {
      data: {
        message: "Registration successful",
        user: newUser,
      }
    };
  },

  login: (data) => {
    const users = mockStorage.getUsers();
    const user = users.find(
      u => u.email === data.email && u.password === data.password
    );
    
    if (!user) {
      throw {
        response: {
          data: { message: "Invalid email or password" }
        }
      };
    }
    
    mockStorage.setCurrentUser(user);
    
    return {
      data: {
        message: "Login successful",
        user,
      }
    };
  },

  logout: () => {
    mockStorage.clearCurrentUser();
    return {
      data: { message: "Logout successful" }
    };
  },
};

// Enhanced apiClient with mock fallback
const enhancedApiClient = {
  get: (url, config) => {
    if (USE_MOCK_MODE && !backendAvailable) {
      console.log("🔶 Using MOCK mode for GET:", url);
      // For now, just return empty data for GET requests
      return Promise.resolve({ data: [] });
    }
    return apiClient.get(url, config);
  },

  post: async (url, data, config) => {
    if (USE_MOCK_MODE && !backendAvailable) {
      console.log("🔶 Using MOCK mode for POST:", url);
      
      // Handle different endpoints
      if (url === "/register") {
        return await Promise.resolve(mockAPI.register(data));
      } else if (url === "/login") {
        return await Promise.resolve(mockAPI.login(data));
      } else if (url === "/logout") {
        return await Promise.resolve(mockAPI.logout());
      }
      
      // Default response for other endpoints
      return await Promise.resolve({ data: { message: "Success (mock)" } });
    }
    
    try {
      return await apiClient.post(url, data, config);
    } catch (error) {
      // If backend fails and mock mode is enabled, try mock
      if (USE_MOCK_MODE) {
        console.log("🔶 Backend failed, falling back to MOCK mode");
        backendAvailable = false;
        return enhancedApiClient.post(url, data, config);
      }
      throw error;
    }
  },

  put: (url, data, config) => {
    if (USE_MOCK_MODE && !backendAvailable) {
      console.log("🔶 Using MOCK mode for PUT:", url);
      return Promise.resolve({ data: { message: "Success (mock)" } });
    }
    return apiClient.put(url, data, config);
  },

  delete: (url, config) => {
    if (USE_MOCK_MODE && !backendAvailable) {
      console.log("🔶 Using MOCK mode for DELETE:", url);
      return Promise.resolve({ data: { message: "Success (mock)" } });
    }
    return apiClient.delete(url, config);
  },
};

export default enhancedApiClient;
