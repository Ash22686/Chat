import React, { useState, useEffect, useRef } from 'react';
import ControlPanel from './ControlPanel';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import '../App.css'; // We will use this for custom styles

const Chat = ({ setToken }) => {
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [chatMode, setChatMode] = useState('broadcast');
    const [targetUser, setTargetUser] = useState('');
    const [room, setRoom] = useState('general');
    const ws = useRef(null);

    useEffect(() => {
        const token = localStorage.getItem('authToken');
        if (!token) {
            handleLogout();
            return;
        }

        ws.current = new WebSocket(`ws://localhost:5000?token=${token}`);
        ws.current.onopen = () => {
            console.log('WebSocket connection established');
            ws.current.send(JSON.stringify({ type: 'join_room', room: 'general' }));
        };
        ws.current.onmessage = (event) => {
            setMessages(prev => [...prev, JSON.parse(event.data)]);
        };
        ws.current.onclose = () => console.log('WebSocket connection closed');
        ws.current.onerror = (error) => console.error("WebSocket Error: ", error);

        return () => ws.current?.close();
    }, []);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim() || ws.current?.readyState !== WebSocket.OPEN) return;
        ws.current.send(JSON.stringify({
            type: chatMode,
            content: newMessage,
            target: targetUser,
            room: room,
        }));
        setNewMessage('');
    };

    const handleJoinRoom = () => {
        const newRoom = prompt("Enter room name to join:");
        if (newRoom?.trim()) {
            setRoom(newRoom.trim());
            ws.current.send(JSON.stringify({ type: 'join_room', room: newRoom.trim() }));
            alert(`Switched to room: ${newRoom.trim()}`);
        }
    };

    const handleLogout = () => {
        setToken(null);
        localStorage.removeItem('authToken');
    };

    return (
        <main className="container chat-container">
            <ControlPanel
                chatMode={chatMode}
                setChatMode={setChatMode}
                targetUser={targetUser}
                setTargetUser={setTargetUser}
                room={room}
                handleJoinRoom={handleJoinRoom}
                handleLogout={handleLogout}
            />
            <section className="chat-area">
                <MessageList messages={messages} />
                <MessageInput
                    newMessage={newMessage}
                    setNewMessage={setNewMessage}
                    handleSendMessage={handleSendMessage}
                />
            </section>
        </main>
    );
};

export default Chat;