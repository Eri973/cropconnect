const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5000/api';

const api = {
    async get(endpoint) {
        const response = await fetch(`${API_BASE_URL}${endpoint}`);
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
    },

    async post(endpoint, data) {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Something went wrong');
        }
        return response.json();
    },

    // Auth helpers
    async login(phone, password) {
        return this.post('/auth/login', { phone, password });
    },

    async signup(userData) {
        return this.post('/auth/signup', userData);
    },

    async updateProfile(userId, updates) {
        // We use a PUT request here. Since we only have 'post' helper, let's use fetch directly or add put helper.
        // Or simpler, just reuse existing pattern if we had put. Let's add put/update support or just do fetch here.
        const response = await fetch(`${API_BASE_URL}/auth/profile/${userId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updates)
        });
        if (!response.ok) throw new Error('Failed to update profile');
        return response.json();
    },

    // Product helpers
    async getProducts() {
        return this.get('/products');
    },

    async getProductById(id) {
        return this.get(`/products/${id}`);
    },

    // Farmer helpers
    async getFarmers() {
        return this.get('/farmers');
    },

    async getFarmerById(id) {
        return this.get(`/farmers/${id}`);
    },

    // Order helpers
    async placeOrder(orderData) {
        return this.post('/orders', orderData);
    },

    async getUserOrders(phone) {
        return this.get(`/orders/user/${phone}`);
    },

    async getFarmerOrders(farmerId) {
        return this.get(`/orders/farmer/${farmerId}`);
    },

    async updateOrderStatus(orderId, status) {
        const response = await fetch(`${API_BASE_URL}/orders/${orderId}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        });
        if (!response.ok) throw new Error('Failed to update order status');
        return response.json();
    },

    // Message helpers
    async sendMessage(messageData) {
        return this.post('/messages', messageData);
    },

    async getMessages(phone) {
        return this.get(`/messages/user/${phone}`);
    },

    async markMessagesAsRead(data) {
        const response = await fetch(`${API_BASE_URL}/messages/read`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return response.json();
    },

    // Review helpers
    async getReviews(productId) {
        return this.get(`/products/${productId}/reviews`);
    },

    async addReview(productId, reviewData) {
        return this.post(`/products/${productId}/reviews`, reviewData);
    }
};

export default api;
