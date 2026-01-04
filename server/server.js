import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'db.json');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_key';

app.use(cors());
app.use(express.json({ limit: '10mb' })); // Increased limit for base64 images
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Health Check for Deployment
app.get('/health', (req, res) => res.json({ status: 'healthy', timestamp: new Date() }));

// Helpers for Database (Simple JSON file approach for reliability)
const readDB = async () => {
    try {
        const data = await fs.readFile(DB_PATH, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        return { users: [], products: [], farmers: [], orders: [], messages: [], reviews: [] };
    }
};

const writeDB = async (data) => {
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
};

// Initial Data Load (Migration from src/data.js)
const initializeDB = async () => {
    try {
        await fs.access(DB_PATH);
    } catch {
        // Data from src/data.js (simplified version for the DB)
        const initialData = {
            users: [
                {
                    id: 1,
                    phone: "08012345678",
                    password: await bcrypt.hash("password123", 10),
                    name: "Admin User",
                    role: "buyer",
                    location: "Lagos, Nigeria"
                }
            ],
            farmers: [
                { id: 1, name: "Green Valley Farms", location: "Ibadan, Oyo", coords: [7.3775, 3.9470], description: "Specializing in root crops and staples.", image: "https://images.unsplash.com/photo-1595855709940-5776ee4a4a1f?auto=format&fit=crop&w=800&q=80" },
                { id: 2, name: "Sunny Side Orchard", location: "Jos, Plateau", coords: [9.8965, 8.8583], description: "Fresh fruits and temperate crops.", image: "https://images.unsplash.com/photo-1621447504864-d8686e12698c?auto=format&fit=crop&w=800&q=80" },
                { id: 3, name: "Niger Delta Coop", location: "Warri, Delta", coords: [5.5167, 5.7500], description: "Fishery and palm oil production.", image: "https://images.unsplash.com/photo-1528659556157-1e5b17478d35?auto=format&fit=crop&w=800&q=80" },
                { id: 4, name: "Savannah Agro", location: "Kano, Kano", coords: [12.0022, 8.5920], description: "Grains, livestock and cash crops.", image: "https://images.unsplash.com/photo-1473177027534-53d906e9abcf?auto=format&fit=crop&w=800&q=80" },
                { id: 5, name: "Surulere Urban Greens", location: "Surulere, Lagos", coords: [6.5000, 3.3500], description: "Hydroponic vegetables in the heart of Lagos.", image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80&w=800" },
                { id: 6, name: "Ikeja Poultry Hub", location: "Ikeja, Lagos", coords: [6.6018, 3.3515], description: "Fresh eggs and poultry products.", image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=800" },
                { id: 7, name: "Lekki Fish Farm", location: "Lekki, Lagos", coords: [6.4485, 3.5222], description: "Premium catfish and tilapia from the Atlantic coast.", image: "https://images.unsplash.com/photo-1522880056973-2e21b777a82b?auto=format&fit=crop&q=80&w=800" }
            ],
            products: [
                { id: 101, farmerId: 1, name: "Cassava Tubers", price: 1500, unit: "bundle", category: "Food Crops", image: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&w=800&q=80" },
                { id: 102, farmerId: 1, name: "Yam", price: 2500, unit: "tuber", category: "Food Crops", image: "https://images.unsplash.com/photo-1627308731388-348cd259e86c?auto=format&fit=crop&w=800&q=80" },
                { id: 103, farmerId: 4, name: "White Maize", price: 8000, unit: "bag", category: "Food Crops", image: "https://images.unsplash.com/photo-1464306208223-e0b4495a5553?auto=format&fit=crop&q=80&w=800" },
                { id: 104, farmerId: 4, name: "Local Rice", price: 35000, unit: "bag", category: "Food Crops", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800" },
                { id: 202, farmerId: 2, name: "Tomatoes", price: 3000, unit: "basket", category: "Vegetables", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80" },
                { id: 301, farmerId: 2, name: "Plantain", price: 2000, unit: "bunch", category: "Fruits", image: "https://images.unsplash.com/photo-1603052875302-d376b7c0638a?auto=format&fit=crop&w=800&q=80" },
                { id: 402, farmerId: 3, name: "Palm Oil", price: 12000, unit: "25L Keg", category: "Cash Crops", image: "https://images.unsplash.com/photo-1628766723225-b461872111d4?auto=format&fit=crop&w=800&q=80" },
                { id: 601, farmerId: 6, name: "Live Chicken", price: 4000, unit: "each", category: "Livestock", image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=800&q=80" },
                { id: 605, farmerId: 7, name: "Catfish", price: 1800, unit: "kg", category: "Livestock", image: "https://images.unsplash.com/photo-1522880056973-2e21b777a82b?auto=format&fit=crop&w=800&q=80" }
            ],
            orders: [],
            messages: [],
            reviews: []
        };
        await writeDB(initialData);
    }
};

initializeDB();

// --- Auth Routes ---
app.post('/api/auth/signup', async (req, res) => {
    const { phone, password, name, role, details } = req.body;
    const db = await readDB();

    if (db.users.find(u => u.phone === phone)) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
        id: Date.now(),
        phone,
        password: hashedPassword,
        name,
        role,
        ...details
    };

    db.users.push(newUser);

    // If farmer, also add to farmers table
    if (role === 'farmer') {
        db.farmers.push({
            id: newUser.id,
            name: newUser.name,
            location: details.location || 'Unknown',
            description: details.bio || '',
            image: details.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=200&h=200',
            crops: details.crops || []
        });
    }

    await writeDB(db);

    const token = jwt.sign({ id: newUser.id, role: newUser.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: newUser.id, name: newUser.name, role: newUser.role, phone: newUser.phone } });
});

app.post('/api/auth/login', async (req, res) => {
    const { phone, password } = req.body;
    const db = await readDB();
    const user = db.users.find(u => u.phone === phone);

    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, name: user.name, role: user.role, phone: user.phone, location: user.location } });
});

app.put('/api/auth/profile/:id', async (req, res) => {
    const userId = parseInt(req.params.id);
    const updates = req.body;
    const db = await readDB();

    const userIndex = db.users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
    }

    // Update user
    db.users[userIndex] = { ...db.users[userIndex], ...updates };

    // If farmer, update farmer record too
    if (db.users[userIndex].role === 'farmer') {
        const farmerIndex = db.farmers.findIndex(f => f.id === userId);
        if (farmerIndex !== -1) {
            db.farmers[farmerIndex] = {
                ...db.farmers[farmerIndex],
                name: updates.name || db.farmers[farmerIndex].name,
                location: updates.location || db.farmers[farmerIndex].location,
                description: updates.bio || db.farmers[farmerIndex].description,
                image: updates.avatar || db.farmers[farmerIndex].image
            };
        }
    }

    await writeDB(db);
    // Return full updated user profile
    const updatedUser = db.users[userIndex];
    // Map backend fields to frontend expected fields if necessary (already mostly matching)
    res.json(updatedUser);
});

// --- Product Routes ---
app.get('/api/products', async (req, res) => {
    const db = await readDB();
    res.json(db.products);
});

app.get('/api/products/:id', async (req, res) => {
    const db = await readDB();
    const product = db.products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
});

app.post('/api/products', async (req, res) => {
    // In a real app, verify token and farmer role here
    const product = req.body;
    const db = await readDB();
    const newProduct = { ...product, id: Date.now() };
    db.products.push(newProduct);
    await writeDB(db);
    res.status(201).json(newProduct);
});

// --- Review Routes ---
app.get('/api/products/:productId/reviews', async (req, res) => {
    const db = await readDB();
    const productId = parseInt(req.params.productId);
    const reviews = (db.reviews || []).filter(r => r.productId === productId);
    res.json(reviews);
});

app.post('/api/products/:productId/reviews', async (req, res) => {
    const productId = parseInt(req.params.productId);
    const { userName, rating, comment, userPhone } = req.body;

    if (!userName || !rating) {
        return res.status(400).json({ message: 'Name and rating are required' });
    }

    const db = await readDB();
    if (!db.reviews) db.reviews = [];

    // Check if verified purchase
    const isVerified = db.orders.some(o =>
        o.customerPhone === userPhone &&
        o.items.some(item => item.id === productId)
    );

    const newReview = {
        id: Date.now(),
        productId,
        userName,
        userPhone,
        rating: parseInt(rating),
        comment,
        date: new Date().toISOString(),
        verified: isVerified
    };

    db.reviews.push(newReview);
    await writeDB(db);
    res.status(201).json(newReview);
});

// --- Farmer Routes ---
app.get('/api/farmers', async (req, res) => {
    const db = await readDB();
    res.json(db.farmers);
});

app.get('/api/farmers/:id', async (req, res) => {
    const db = await readDB();
    const farmer = db.farmers.find(f => f.id === parseInt(req.params.id));
    if (!farmer) return res.status(404).json({ message: 'Farmer not found' });
    res.json(farmer);
});

// --- Order Routes ---
app.post('/api/orders', async (req, res) => {
    const order = req.body;
    const db = await readDB();
    const newOrder = { ...order, id: Date.now(), date: new Date().toISOString() };
    db.orders.push(newOrder);
    await writeDB(db);
    res.status(201).json(newOrder);
});

app.get('/api/orders/user/:phone', async (req, res) => {
    const db = await readDB();
    const userOrders = db.orders.filter(o => o.customerPhone === req.params.phone);
    res.json(userOrders);
});

app.get('/api/orders/farmer/:farmerId', async (req, res) => {
    const db = await readDB();
    const farmerId = parseInt(req.params.farmerId);
    const farmerOrders = db.orders.filter(o =>
        o.items && o.items.some(item => item.farmerId === farmerId)
    );
    res.json(farmerOrders);
});

app.put('/api/orders/:id/status', async (req, res) => {
    const orderId = parseInt(req.params.id);
    const { status } = req.body;
    const db = await readDB();

    const orderIndex = db.orders.findIndex(o => o.id === orderId);
    if (orderIndex === -1) {
        return res.status(404).json({ message: 'Order not found' });
    }

    // Update status
    db.orders[orderIndex].status = status;
    await writeDB(db);

    // Return updated order
    res.json(db.orders[orderIndex]);
});

// --- Message Routes ---
app.get('/api/messages/user/:phone', async (req, res) => {
    const db = await readDB();
    const phone = req.params.phone;

    // Find the user to get their ID (important for farmers/receivers identified by ID)
    const user = db.users.find(u => u.phone === phone);
    const userId = user ? user.id : null;

    const userMessages = (db.messages || []).filter(m =>
        m.senderPhone === phone ||
        m.receiverPhone === phone ||
        (userId && m.receiverId === userId) ||
        (userId && m.senderId === userId)
    );
    res.json(userMessages);
});

app.post('/api/messages', async (req, res) => {
    const message = req.body;
    const db = await readDB();
    if (!db.messages) db.messages = [];

    const newMessage = {
        ...message,
        id: Date.now(),
        timestamp: new Date().toISOString(),
        read: false
    };
    db.messages.push(newMessage);
    await writeDB(db);
    res.status(201).json(newMessage);
});

app.put('/api/messages/read', async (req, res) => {
    const { userPhone, partnerId, partnerPhone } = req.body;
    const db = await readDB();

    let updated = false;
    db.messages = db.messages.map(m => {
        // If I am the receiver and message is from this partner, mark as read
        const isFromPartner = (partnerId && m.senderId === partnerId) || (partnerPhone && m.senderPhone === partnerPhone);
        const isToMe = (userPhone && m.receiverPhone === userPhone) || (userPhone && m.receiverId === userPhone); // Fallback logic

        if (isToMe && isFromPartner && !m.read) {
            updated = true;
            return { ...m, read: true };
        }
        return m;
    });

    if (updated) {
        await writeDB(db);
    }
    res.json({ success: true });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://127.0.0.1:${PORT}`);
});
