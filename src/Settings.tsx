import { useState } from 'react';

export default function Settings() {
    const [darkMode,       setDarkMode]       = useState(false);
    const [notifications,  setNotifications]  = useState(true);
    const [autoSave,       setAutoSave]       = useState(true);

    const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
        <div
            onClick={onChange}
            style={{
                width: '44px', height: '24px',
                borderRadius: '12px',
                background: value ? '#6366f1' : '#d1d5db',
                cursor: 'pointer',
                position: 'relative',
                transition: 'background 0.2s',
                flexShrink: 0,
            }}
        >
            <div style={{
                position: 'absolute',
                top: '2px',
                left: value ? '22px' : '2px',
                width: '20px', height: '20px',
                borderRadius: '50%',
                background: 'white',
                transition: 'left 0.2s',
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
            }} />
        </div>
    );

    const settings = [
        { label: 'Dark Mode',      sub: 'Switch to dark theme',          value: darkMode,      toggle: () => setDarkMode(v => !v) },
        { label: 'Notifications',  sub: 'Receive push notifications',    value: notifications, toggle: () => setNotifications(v => !v) },
        { label: 'Auto Save',      sub: 'Save changes automatically',    value: autoSave,      toggle: () => setAutoSave(v => !v) },
    ];

    return (
        <div style={{ padding: '3rem', maxWidth: '500px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⚙️ Settings</h1>
            <p style={{ color: '#888', marginBottom: '2rem' }}>
                Another <strong>lazily loaded</strong> page — fetched only when you arrived here.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {settings.map((s) => (
                    <div key={s.label} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '1rem 1.25rem',
                        border: '1px solid #e5e7eb',
                        borderRadius: '10px',
                    }}>
                        <div>
                            <div style={{ fontWeight: '600' }}>{s.label}</div>
                            <div style={{ fontSize: '0.85rem', color: '#888' }}>{s.sub}</div>
                        </div>
                        <Toggle value={s.value} onChange={s.toggle} />
                    </div>
                ))}
            </div>

            <div style={{
                marginTop: '2rem',
                padding: '1rem',
                background: '#fef2f2',
                border: '1px solid #fca5a5',
                borderRadius: '8px',
                fontSize: '0.9rem',
                color: '#555'
            }}>
                ⚡ <strong>Settings.chunk.js</strong> was downloaded only when you navigated here.
            </div>
        </div>
    );
}