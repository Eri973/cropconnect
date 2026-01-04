import React, { useState, useEffect, useRef } from 'react';
import { Send, X, User, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ChatModal.css';

const ChatModal = ({ isOpen, onClose, partnerId, partnerName }) => {
    const { messages, sendMessage, markAsRead, farmers } = useCart();
    const [newMessage, setNewMessage] = useState('');
    const scrollRef = useRef(null);

    const currentUserPhone = localStorage.getItem('userPhone');
    const currentUserName = localStorage.getItem('userName') || 'User';
    const currentUserRole = localStorage.getItem('userRole') || 'buyer';
    const currentUserId = localStorage.getItem('userRole') === 'farmer'
        ? localStorage.getItem('farmerId')
        : (JSON.parse(localStorage.getItem('currentUser') || '{}').id);

    useEffect(() => {
        if (isOpen && partnerId) {
            markAsRead(partnerId);
        }
    }, [isOpen, partnerId, messages.length]);

    // Filter messages for this conversation (robust check for IDs and Phones)
    const conversation = (messages || []).filter(msg => {
        if (!msg) return false;

        const isMeSender = (msg.senderPhone === currentUserPhone) || (currentUserId && String(msg.senderId) === String(currentUserId));
        const isMeReceiver = (msg.receiverPhone === currentUserPhone) || (currentUserId && String(msg.receiverId) === String(currentUserId));

        const isPartnerSender = (partnerId && String(msg.senderId) === String(partnerId)) || (partnerId && String(msg.senderPhone) === String(partnerId));
        const isPartnerReceiver = (partnerId && String(msg.receiverId) === String(partnerId)) || (partnerId && String(msg.receiverPhone) === String(partnerId));

        return (isMeSender && isPartnerReceiver) || (isMeReceiver && isPartnerSender);
    });

    // Group messages by date
    const groupedMessages = conversation.reduce((groups, message) => {
        const date = new Date(message.timestamp).toLocaleDateString();
        if (!groups[date]) {
            groups[date] = [];
        }
        groups[date].push(message);
        return groups;
    }, {});

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [conversation.length]);

    if (!isOpen) return null;

    const handleSend = async (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const messageData = {
            senderId: currentUserId,
            senderPhone: currentUserPhone,
            senderName: currentUserName,
            receiverId: partnerId,
            receiverName: partnerName,
            text: newMessage,
            type: currentUserRole === 'farmer' ? 'from_farmer' : 'from_buyer',
            timestamp: new Date().toISOString()
        };

        // If buyer is sending to farmer, we might need receiverPhone if we have it
        const farmer = (farmers || []).find(f => f.id === partnerId || f.id === parseInt(partnerId));
        if (farmer && farmer.phone) {
            messageData.receiverPhone = farmer.phone;
        }

        await sendMessage(messageData);
        setNewMessage('');
    };

    return (
        <div className="chat-modal-overlay" onClick={onClose}>
            <div className="chat-modal-content" onClick={e => e.stopPropagation()}>
                <div className="chat-header">
                    <div className="chat-user-info">
                        <div className="avatar-glow">
                            <img
                                src={`https://ui-avatars.com/api/?name=${partnerName}&background=00b894&color=fff`}
                                alt=""
                                style={{ width: '100%', borderRadius: '50%' }}
                            />
                        </div>
                        <div>
                            <h4>{partnerName}</h4>
                            <div className="status-indicator">
                                <span className="dot"></span>
                                <span>Always available for fresh talk</span>
                            </div>
                        </div>
                    </div>
                    <button className="close-btn" onClick={onClose}><X size={20} /></button>
                </div>

                <div className="chat-messages" ref={scrollRef}>
                    {Object.keys(groupedMessages).length > 0 ? (
                        Object.entries(groupedMessages).map(([date, msgs]) => (
                            <React.Fragment key={date}>
                                <div className="date-separator">
                                    <span>{date === new Date().toLocaleDateString() ? 'Today' : date}</span>
                                </div>
                                {msgs.map((msg, idx) => (
                                    <div key={idx} className={`message-bubble ${msg.senderPhone === currentUserPhone ? 'sent' : 'received'} animate-pop-in`}>
                                        <p>{msg.text}</p>
                                        <span className="time">
                                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                ))}
                            </React.Fragment>
                        ))
                    ) : (
                        <div className="empty-chat">
                            <div className="empty-chat-icon">
                                <MessageCircle size={40} />
                            </div>
                            <h3>Start Chatting!</h3>
                            <p>Ask {partnerName} anything about their products or delivery.</p>
                        </div>
                    )}
                </div>

                <form className="chat-input-area" onSubmit={handleSend}>
                    <input
                        type="text"
                        placeholder="Type your message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        autoFocus
                    />
                    <button type="submit" className="send-btn" disabled={!newMessage.trim()}>
                        <Send size={18} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChatModal;
