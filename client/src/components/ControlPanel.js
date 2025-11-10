import React from 'react';

const ControlPanel = ({ chatMode, setChatMode, targetUser, setTargetUser, room, handleJoinRoom, handleLogout }) => {
    return (
        <aside>
            <div className="card">
                <h3 style={{ margin: 0 }}>Controls</h3>
                <label htmlFor="chatMode">Chat Mode:</label>
                <select id="chatMode" value={chatMode} onChange={e => setChatMode(e.target.value)}>
                    <option value="broadcast">Broadcast (All Users)</option>
                    <option value="multicast">Multicast (Room)</option>
                    <option value="unicast">Unicast (Private)</option>
                </select>

                {chatMode === 'unicast' && (
                    <input type="text" value={targetUser} onChange={e => setTargetUser(e.target.value)} placeholder="Target Username" />
                )}

                {chatMode === 'multicast' && (
                    <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                        <p style={{ margin: 0 }}>Current Room: <strong>{room}</strong></p>
                        <button className="outline" onClick={handleJoinRoom}>Switch Room</button>
                    </div>
                )}
                
                <button className="contrast" onClick={handleLogout} style={{ marginTop: '1.5rem' }}>Logout</button>
            </div>
        </aside>
    );
};

export default ControlPanel;