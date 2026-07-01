import axios from "axios";
import productDatabase from "../data/products"; // Your 65 products

// Backend API Base URL - Fixed for Vite
// In Vite, environment variables are accessed via import.meta.env
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8081/api";

// Create axios instance with configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 second timeout
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor for authentication token
apiClient.interceptors.request.use(
  (config) => {
    const user = localStorage.getItem("homemart_user");
    if (user) {
      try {
        const userData = JSON.parse(user);
        if (userData.token) {
          config.headers.Authorization = `Bearer ${userData.token}`;
        }
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ============================================
// 📂 CATEGORY API
// ============================================
export const categoryAPI = {
  // ➕ Add Category - POST /api/categories/add
  add: async (data) => {
    try {
      const response = await apiClient.post("/categories/add", data);
      console.log("✅ Category added to backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.error("❌ Backend unavailable: Cannot add category");
      throw error;
    }
  },

  // 📄 Get All Categories - GET /api/categories
  getAll: async () => {
    try {
      const response = await apiClient.get("/categories");
      console.log("✅ Categories loaded from backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Using static categories (backend unavailable)");
      // Fallback to static categories
      const staticCategories = [
        {
          id: 1,
          name: "Mobile",
          description: "Smartphones and mobile devices",
        },
        { id: 2, name: "Laptops", description: "Laptops and computers" },
        {
          id: 3,
          name: "Electronics",
          description: "Electronic items and gadgets",
        },
        {
          id: 4,
          name: "Home Appliances",
          description: "Home and kitchen appliances",
        },
        { id: 5, name: "Watches", description: "Smartwatches and wearables" },
      ];
      return { data: staticCategories, source: "static" };
    }
  },

  // 🔍 Get Category by ID - GET /api/categories/{id}
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/categories/${id}`);
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log(`📦 Using static category ${id}`);
      const categories = [
        {
          id: 1,
          name: "Mobile",
          description: "Smartphones and mobile devices",
        },
        { id: 2, name: "Laptops", description: "Laptops and computers" },
        {
          id: 3,
          name: "Electronics",
          description: "Electronic items and gadgets",
        },
        {
          id: 4,
          name: "Home Appliances",
          description: "Home and kitchen appliances",
        },
        { id: 5, name: "Watches", description: "Smartwatches and wearables" },
      ];
      const category = categories.find((c) => c.id === parseInt(id));
      return { data: category, source: "static" };
    }
  },

  // ✏️ Update Category - PUT /api/categories/update/{id}
  update: async (id, data) => {
    try {
      const response = await apiClient.put(`/categories/update/${id}`, data);
      console.log("✅ Category updated on backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.error("❌ Backend unavailable: Cannot update category");
      throw error;
    }
  },

  // ❌ Delete Category - DELETE /api/categories/delete/{id}
  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/categories/delete/${id}`);
      console.log("✅ Category deleted from backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.error("❌ Backend unavailable: Cannot delete category");
      throw error;
    }
  },
};

// ============================================
// 📦 PRODUCT API
// ============================================
export const productAPI = {
  // ➕ Add Product - POST /api/products/add/{categoryId}
  add: async (categoryId, data) => {
    try {
      const response = await apiClient.post(
        `/products/add/${categoryId}`,
        data
      );
      console.log("✅ Product added to backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.error("❌ Backend unavailable: Cannot add product");
      throw error;
    }
  },

  // 📄 Get All Products - GET /api/products
  getAll: async () => {
    try {
      const response = await apiClient.get("/products");
      console.log("✅ Products loaded from backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Using static products (65 products)");
      // Fallback to your 65 products from productDatabase
      const staticProducts = Object.values(productDatabase);
      return { data: staticProducts, source: "static" };
    }
  },

  // 🔍 Get Product by ID - GET /api/products/{id}
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/products/${id}`);
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log(`📦 Using static product ${id}`);
      const product = productDatabase[id];
      return { data: product, source: "static" };
    }
  },

  // ✏️ Update Product - PUT /api/products/update/{id}
  update: async (id, data) => {
    try {
      const response = await apiClient.put(`/products/update/${id}`, data);
      console.log("✅ Product updated on backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.error("❌ Backend unavailable: Cannot update product");
      throw error;
    }
  },

  // ❌ Delete Product - DELETE /api/products/delete/{id}
  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/products/delete/${id}`);
      console.log("✅ Product deleted from backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.error("❌ Backend unavailable: Cannot delete product");
      throw error;
    }
  },
};

// ============================================
// 🖼️ GALLERY API
// ============================================
export const galleryAPI = {
  // ➕ Add Gallery Image - POST /api/gallery/add/{productId}
  add: async (productId, data) => {
    try {
      const response = await apiClient.post(`/gallery/add/${productId}`, data);
      console.log("✅ Gallery image added to backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.error(" Backend unavailable: Cannot add gallery image");
      throw error;
    }
  },

  // 📄 Get All Gallery Images - GET /api/gallery/all
  getAll: async () => {
    try {
      const response = await apiClient.get("/gallery/all");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Using static gallery");
      return { data: [], source: "static" };
    }
  },

  // 📦 Get Gallery by Product ID - GET /api/gallery/product/{productId}
  getByProductId: async (productId) => {
    try {
      const response = await apiClient.get(`/gallery/product/${productId}`);
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log(`📦 Using static images for product ${productId}`);
      // Fallback to product images from productDatabase
      const product = productDatabase[productId];
      const galleryImages =
        product?.images?.map((url, index) => ({
          id: index + 1,
          imageUrl: url,
          productId: productId,
        })) || [];
      return { data: galleryImages, source: "static" };
    }
  },

  // ✏️ Update Gallery Image - PUT /api/gallery/update/{id}
  update: async (id, data) => {
    try {
      const response = await apiClient.put(`/gallery/update/${id}`, data);
      console.log("✅ Gallery image updated on backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.error("❌ Backend unavailable: Cannot update gallery image");
      throw error;
    }
  },

  // ❌ Delete Gallery Image - DELETE /api/gallery/delete/{id}
  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/gallery/delete/${id}`);
      console.log("✅ Gallery image deleted from backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.error("❌ Backend unavailable: Cannot delete gallery image");
      throw error;
    }
  },
};

// ============================================
// 👤 USER API
// ============================================
export const userAPI = {
  // ➕ Add/Register User - POST /api/users/add
  add: async (data) => {
    try {
      const response = await apiClient.post("/users/add", data);
      console.log("✅ User registered on backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Saving user to localStorage (backend unavailable)");
      // Fallback to localStorage
      const newUser = {
        id: Date.now(),
        ...data,
        role: data.role || "USER",
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("homemart_user", JSON.stringify(newUser));
      return { data: newUser, source: "static" };
    }
  },

  // 📄 Get All Users - GET /api/users
  getAll: async () => {
    try {
      const response = await apiClient.get("/users");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Using localStorage for users");
      const user = localStorage.getItem("homemart_user");
      return { data: user ? [JSON.parse(user)] : [], source: "static" };
    }
  },

  // 🔍 Get User by ID - GET /api/users/{id}
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/users/${id}`);
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log(`📦 Using localStorage for user ${id}`);
      const user = localStorage.getItem("homemart_user");
      return { data: user ? JSON.parse(user) : null, source: "static" };
    }
  },

  // ✏️ Update User - PUT /api/users/update/{id}
  update: async (id, data) => {
    try {
      const response = await apiClient.put(`/users/update/${id}`, data);
      console.log("✅ User updated on backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Updating user in localStorage");
      const user = JSON.parse(localStorage.getItem("homemart_user") || "{}");
      const updatedUser = { ...user, ...data };
      localStorage.setItem("homemart_user", JSON.stringify(updatedUser));
      return { data: updatedUser, source: "static" };
    }
  },

  // ❌ Delete User - DELETE /api/users/delete/{id}
  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/users/delete/${id}`);
      console.log("✅ User deleted from backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Removing user from localStorage");
      localStorage.removeItem("homemart_user");
      return {
        data: { message: "User removed from localStorage" },
        source: "static",
      };
    }
  },

  // 🔐 Login User (Custom method - not in backend doc)
  login: async (email, password) => {
    try {
      const response = await apiClient.post("/users/login", {
        email,
        password,
      });
      console.log("✅ User logged in via backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Checking localStorage for user");
      // Fallback to localStorage check
      const user = localStorage.getItem("homemart_user");
      if (user) {
        const userData = JSON.parse(user);
        if (userData.email === email && userData.password === password) {
          return { data: userData, source: "static" };
        }
      }
      throw new Error("Invalid credentials");
    }
  },
};

// ============================================
// 🛒 ORDER API
// ============================================
export const orderAPI = {
  // ➕ Create Order - POST /api/orders/add
  create: async (data) => {
    try {
      const response = await apiClient.post("/orders/add", data);
      console.log("✅ Order created on backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Saving order to localStorage");
      const orders = JSON.parse(
        localStorage.getItem("homemart_orders") || "[]"
      );
      const newOrder = {
        orderId: Date.now(),
        orderDate: new Date().toISOString().split("T")[0],
        ...data,
        status: data.status || "PLACED",
      };
      orders.push(newOrder);
      localStorage.setItem("homemart_orders", JSON.stringify(orders));
      return { data: newOrder, source: "static" };
    }
  },

  // 📄 Get All Orders - GET /api/orders
  getAll: async () => {
    try {
      const response = await apiClient.get("/orders");
      console.log("✅ Orders loaded from backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Using localStorage for orders");
      const orders = localStorage.getItem("homemart_orders");
      return { data: orders ? JSON.parse(orders) : [], source: "static" };
    }
  },

  // 🔍 Get Order by ID - GET /api/orders/{id}
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/orders/${id}`);
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log(`📦 Using localStorage for order ${id}`);
      const orders = JSON.parse(
        localStorage.getItem("homemart_orders") || "[]"
      );
      const order = orders.find((o) => o.orderId === parseInt(id));
      return { data: order || null, source: "static" };
    }
  },

  // ✏️ Update Order - PUT /api/orders/update/{id}
  update: async (id, data) => {
    try {
      const response = await apiClient.put(`/orders/update/${id}`, data);
      console.log("✅ Order updated on backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Updating order in localStorage");
      const orders = JSON.parse(
        localStorage.getItem("homemart_orders") || "[]"
      );
      const index = orders.findIndex((o) => o.orderId === parseInt(id));
      if (index !== -1) {
        orders[index] = { ...orders[index], ...data };
        localStorage.setItem("homemart_orders", JSON.stringify(orders));
        return { data: orders[index], source: "static" };
      }
      throw new Error("Order not found");
    }
  },

  // ❌ Delete Order - DELETE /api/orders/delete/{id}
  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/orders/delete/${id}`);
      console.log("✅ Order deleted from backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Deleting order from localStorage");
      let orders = JSON.parse(localStorage.getItem("homemart_orders") || "[]");
      orders = orders.filter((o) => o.orderId !== parseInt(id));
      localStorage.setItem("homemart_orders", JSON.stringify(orders));
      return { data: { message: "Order deleted" }, source: "static" };
    }
  },
};

// ============================================
// 💳 PAYMENT API
// ============================================
export const paymentAPI = {
  // 💰 Process Payment - POST /api/payments/process
  process: async (data) => {
    try {
      const response = await apiClient.post("/payments/process", data);
      console.log("✅ Payment processed on backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Saving payment to localStorage");
      const payments = JSON.parse(
        localStorage.getItem("homemart_payments") || "[]"
      );
      const newPayment = {
        paymentId: Date.now(),
        paymentDate: new Date().toISOString(),
        status: "SUCCESS",
        ...data,
      };
      payments.push(newPayment);
      localStorage.setItem("homemart_payments", JSON.stringify(payments));
      return { data: newPayment, source: "static" };
    }
  },

  // 🔍 Get Payment by ID - GET /api/payments/{id}
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/payments/${id}`);
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log(`📦 Using localStorage for payment ${id}`);
      const payments = JSON.parse(
        localStorage.getItem("homemart_payments") || "[]"
      );
      const payment = payments.find((p) => p.paymentId === parseInt(id));
      return { data: payment || null, source: "static" };
    }
  },
};

// ============================================
// 🚚 SHIPPING API
// ============================================
export const shippingAPI = {
  // ➕ Save Shipping - POST /api/shipping/save?orderId={orderId}
  save: async (orderId, data) => {
    try {
      const response = await apiClient.post(
        `/shipping/save?orderId=${orderId}`,
        data
      );
      console.log("✅ Shipping saved on backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Saving shipping to localStorage");
      const shipping = JSON.parse(
        localStorage.getItem("homemart_shipping") || "[]"
      );
      const newShipping = {
        shippingId: Date.now(),
        orderId: parseInt(orderId),
        ...data,
        status: data.status || "DELIVERING",
      };
      shipping.push(newShipping);
      localStorage.setItem("homemart_shipping", JSON.stringify(shipping));
      return { data: newShipping, source: "static" };
    }
  },

  // ✏️ Update Shipping - PUT /api/shipping/update/{id}
  update: async (id, data) => {
    try {
      const response = await apiClient.put(`/shipping/update/${id}`, data);
      console.log("✅ Shipping updated on backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Updating shipping in localStorage");
      const shipping = JSON.parse(
        localStorage.getItem("homemart_shipping") || "[]"
      );
      const index = shipping.findIndex((s) => s.shippingId === parseInt(id));
      if (index !== -1) {
        shipping[index] = { ...shipping[index], ...data };
        localStorage.setItem("homemart_shipping", JSON.stringify(shipping));
        return { data: shipping[index], source: "static" };
      }
      throw new Error("Shipping not found");
    }
  },

  // 📄 Get All Shipping - GET /api/shipping
  getAll: async () => {
    try {
      const response = await apiClient.get("/shipping");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Using localStorage for shipping");
      const shipping = localStorage.getItem("homemart_shipping");
      return { data: shipping ? JSON.parse(shipping) : [], source: "static" };
    }
  },

  // 🔍 Get Shipping by ID - GET /api/shipping/{id}
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/shipping/${id}`);
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log(`📦 Using localStorage for shipping ${id}`);
      const shipping = JSON.parse(
        localStorage.getItem("homemart_shipping") || "[]"
      );
      const item = shipping.find((s) => s.shippingId === parseInt(id));
      return { data: item || null, source: "static" };
    }
  },

  // 🔍 Get Shipping by Order ID - GET /api/shipping/order/{orderId}
  getByOrderId: async (orderId) => {
    try {
      const response = await apiClient.get(`/shipping/order/${orderId}`);
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log(`📦 Using localStorage for order shipping ${orderId}`);
      const shipping = JSON.parse(
        localStorage.getItem("homemart_shipping") || "[]"
      );
      const item = shipping.find((s) => s.orderId === parseInt(orderId));
      return { data: item || null, source: "static" };
    }
  },

  // ❌ Delete Shipping - DELETE /api/shipping/{id}
  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/shipping/${id}`);
      console.log("✅ Shipping deleted from backend");
      return { data: response.data, source: "backend" };
    } catch (error) {
      console.log("📦 Deleting shipping from localStorage");
      let shipping = JSON.parse(
        localStorage.getItem("homemart_shipping") || "[]"
      );
      shipping = shipping.filter((s) => s.shippingId !== parseInt(id));
      localStorage.setItem("homemart_shipping", JSON.stringify(shipping));
      return { data: { message: "Shipping deleted" }, source: "static" };
    }
  },
};

// Export API base URL for reference
export { API_BASE_URL };

// Export default axios instance
export default apiClient;
