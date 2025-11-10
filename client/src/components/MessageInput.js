import React from 'react';

const MessageInput = ({ newMessage, setNewMessage, handleSendMessage }) => {
    return (
        <form onSubmit={handleSendMessage}>
            <div className="grid">
                <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    aria-label="Message Input"
                />
                <button type="submit">Send</button>
            </div>
        </form>
    );
};

export default MessageInput;