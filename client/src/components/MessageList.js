import React, { useEffect, useRef } from 'react';

const MessageList = ({ messages }) => {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const formatMessage = (msg, index) => {
        const messageStyle = {
            padding: '0.5em 1em',
            borderRadius: 'var(--border-radius)',
            marginBottom: '0.5em',
            maxWidth: '85%',
        };
        const senderStyle = { fontWeight: 'bold', display: 'block', marginBottom: '0.25em' };

        let containerStyle = { display: 'flex' };
        let finalStyle = {};

        // This is a placeholder for sent vs received logic.
        // For now, all messages are styled as received.
        containerStyle.justifyContent = 'flex-start';
        finalStyle = { ...messageStyle, background: 'var(--card-background-color)', border: '1px solid var(--card-border-color)' };

        switch (msg.type) {
            case 'unicast':
                return <article style={finalStyle} key={index}><strong style={senderStyle}>[Private from {msg.sender}]</strong>{msg.content}</article>;
            case 'multicast':
                return <article style={finalStyle} key={index}><strong style={senderStyle}>[{msg.room}] {msg.sender}</strong>{msg.content}</article>;
            default: // broadcast
                return <article style={finalStyle} key={index}><strong style={senderStyle}>[Broadcast] {msg.sender}</strong>{msg.content}</article>;
        }
    };

    return (
        <div className="message-list">
            {messages.map((msg, index) => formatMessage(msg, index))}
            <div ref={messagesEndRef} />
        </div>
    );
};

export default MessageList;