import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const CartContext = createContext();

export const useCart = () => {
    return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [orders, setOrders] = useState([]);
    const [allProducts, setAllProducts] = useState([]);
    const [farmers, setFarmers] = useState([]);
    const [savedFarmers, setSavedFarmers] = useState([]); // Array of farmer IDs
    const [withdrawals, setWithdrawals] = useState([]); // Array of withdrawal records
    const [messages, setMessages] = useState([]); // Array of message objects
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Initial load
    useEffect(() => {
        const loadInitialData = async () => {
            setIsLoading(true);
            try {
                // Load from local storage
                const storedCart = localStorage.getItem('cart');
                if (storedCart) setCart(JSON.parse(storedCart));

                const storedSaved = localStorage.getItem('savedFarmers');
                if (storedSaved) setSavedFarmers(JSON.parse(storedSaved));

                const storedWithdrawals = localStorage.getItem('withdrawals');
                if (storedWithdrawals) setWithdrawals(JSON.parse(storedWithdrawals));

                const storedMessages = localStorage.getItem('messages');
                if (storedMessages) setMessages(JSON.parse(storedMessages));

                // Fetch from API
                const [productsData, farmersData] = await Promise.all([
                    api.getProducts(),
                    api.getFarmers()
                ]);

                setAllProducts(productsData);
                setFarmers(farmersData);

                // Fetch orders and messages if logged in
                const phone = localStorage.getItem('userPhone');
                const role = localStorage.getItem('userRole');
                const farmerId = localStorage.getItem('farmerId');

                if (phone) {
                    let ordersData = [];
                    let messagesData = [];

                    // Fetch orders based on role
                    if (role === 'farmer' && farmerId) {
                        [ordersData, messagesData] = await Promise.all([
                            api.getFarmerOrders(farmerId),
                            api.getMessages(phone)
                        ]);
                    } else {
                        [ordersData, messagesData] = await Promise.all([
                            api.getUserOrders(phone),
                            api.getMessages(phone)
                        ]);
                    }

                    setOrders(ordersData);
                    setMessages(messagesData);
                }
            } catch (error) {
                console.error('Error loading data from backend:', error);
            } finally {
                setIsLoading(false);
            }
        };

        loadInitialData();

        // Listen for login to refresh data
        window.addEventListener('userLoggedIn', loadInitialData);

        // Poll for new messages and orders every 2 seconds
        const pollInterval = setInterval(async () => {
            const phone = localStorage.getItem('userPhone');
            const role = localStorage.getItem('userRole');
            const farmerId = localStorage.getItem('farmerId');

            if (phone) {
                try {
                    let ordersData = [];
                    let messagesData = [];

                    // Fetch based on role
                    if (role === 'farmer' && farmerId) {
                        [messagesData, ordersData] = await Promise.all([
                            api.getMessages(phone),
                            api.getFarmerOrders(farmerId)
                        ]);
                    } else {
                        [messagesData, ordersData] = await Promise.all([
                            api.getMessages(phone),
                            api.getUserOrders(phone)
                        ]);
                    }

                    setMessages(prev => {
                        // Check if content actually changed to trigger re-render
                        if (JSON.stringify(prev) !== JSON.stringify(messagesData)) {
                            return messagesData;
                        }
                        return prev;
                    });

                    setOrders(prev => {
                        if (JSON.stringify(prev) !== JSON.stringify(ordersData)) {
                            return ordersData;
                        }
                        return prev;
                    });

                } catch (e) {
                    // silent fail
                }
            }
        }, 2000);

        return () => {
            window.removeEventListener('userLoggedIn', loadInitialData);
            clearInterval(pollInterval);
        };
    }, []);

    // Save to local storage whenever state changes
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        localStorage.setItem('orders', JSON.stringify(orders));
    }, [orders]);

    useEffect(() => {
        localStorage.setItem('allProducts', JSON.stringify(allProducts));
    }, [allProducts]);

    useEffect(() => {
        localStorage.setItem('savedFarmers', JSON.stringify(savedFarmers));
    }, [savedFarmers]);

    useEffect(() => {
        localStorage.setItem('withdrawals', JSON.stringify(withdrawals));
    }, [withdrawals]);

    useEffect(() => {
        localStorage.setItem('messages', JSON.stringify(messages));
    }, [messages]);

    const addProduct = async (product) => {
        try {
            const newProduct = await api.post('/products', product);
            setAllProducts(prev => [...prev, newProduct]);
        } catch (error) {
            console.error('Failed to add product:', error);
            alert('Failed to add product. Please try again.');
        }
    };

    const toggleSavedFarmer = (farmerId) => {
        setSavedFarmers(prev => {
            if (prev.includes(farmerId)) {
                return prev.filter(id => id !== farmerId);
            }
            return [...prev, farmerId];
        });
    };

    const updateProduct = async (updatedProduct) => {
        // We'll just update local state for now as our toy API doesn't have a PUT yet, 
        // but in a real app we'd call api.put
        setAllProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    };

    const deleteProduct = async (productId) => {
        // Similarly for delete
        setAllProducts(prev => prev.filter(p => p.id !== productId));
    };

    const addToCart = (product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) {
            removeFromCart(productId);
            return;
        }
        setCart(prevCart =>
            prevCart.map(item =>
                item.id === productId
                    ? { ...item, quantity: newQuantity }
                    : item
            )
        );
    };

    const clearCart = () => {
        setCart([]);
    };

    const addOrder = (order) => {
        setOrders(prev => [order, ...prev]);
    };

    const updateOrderStatus = async (orderId, newStatus) => {
        try {
            // Optimistic update
            setOrders(prev => prev.map(order =>
                order.id === orderId ? { ...order, status: newStatus } : order
            ));

            await api.updateOrderStatus(orderId, newStatus);
        } catch (error) {
            console.error('Failed to update order status:', error);
            alert('Failed to update order status. Please try again.');
            // Revert would go here in a robust app
        }
    };

    const requestWithdrawal = (withdrawal) => {
        setWithdrawals(prev => [withdrawal, ...prev]);
    };

    const getFarmerWithdrawnAmount = (farmerId) => {
        return withdrawals
            .filter(w => w.farmerId === Number(farmerId) && w.status !== 'Failed')
            .reduce((sum, w) => sum + w.amount, 0);
    };

    const sendMessage = async (message) => {
        try {
            // Optimistic Update
            const tempMessage = { ...message, id: Date.now(), timestamp: new Date().toISOString() };
            setMessages(prev => [...prev, tempMessage]);

            const newMessage = await api.sendMessage(message);
            // Replace with real message or let polling handle it (polling is safer for ID sync)
            // But to avoid flicker, we can just replace the temp one if we tracked it, 
            // or just rely on the fact that polling will overwrite it with the "official" list soon.
            // Since we use polling, let's just let polling sync the official list, but this gives instant feedback.
            return newMessage;
        } catch (error) {
            console.error('Failed to send message:', error);
            // Rollback if needed, but for now just alert
            alert('Failed to send message. Please try again.');
        }
    };

    const markAsRead = async (partnerId, partnerPhone) => {
        const userPhone = localStorage.getItem('userPhone');
        if (!userPhone) return;

        try {
            await api.markMessagesAsRead({ userPhone, partnerId, partnerPhone });
            // Update local state optimistically
            setMessages(prev => prev.map(m => {
                const isFromPartner = (partnerId && m.senderId === partnerId) || (partnerPhone && m.senderPhone === partnerPhone);
                const isToMe = m.receiverPhone === userPhone || m.receiverId === userPhone;
                if (isToMe && isFromPartner) return { ...m, read: true };
                return m;
            }));
        } catch (e) {
            console.error('Failed to mark messages as read', e);
        }
    };

    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

    return (
        <CartContext.Provider value={{
            cart,
            orders,
            allProducts,
            farmers,
            savedFarmers,
            withdrawals,
            messages,
            isCartOpen,
            setIsCartOpen,
            isLoading,
            addProduct,
            updateProduct,
            deleteProduct,
            toggleSavedFarmer,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            addOrder,
            updateOrderStatus,
            requestWithdrawal,
            getFarmerWithdrawnAmount,
            sendMessage,
            markAsRead,
            cartTotal,
            cartCount,
            unreadMessagesCount: (messages || []).filter(m => {
                const phone = localStorage.getItem('userPhone');
                const farmerId = localStorage.getItem('farmerId');
                return (m.receiverPhone === phone || (farmerId && String(m.receiverId) === String(farmerId))) && !m.read;
            }).length
        }}>
            {children}
        </CartContext.Provider>
    );
};
