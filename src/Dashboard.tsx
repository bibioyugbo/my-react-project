export default function Dashboard() {
    const stats = [
        { label: 'Total Users',   value: '12,430', color: '#6366f1' },
        { label: 'Revenue',       value: '$84,200', color: '#22c55e' },
        { label: 'Active Sessions', value: '1,293', color: '#f59e0b' },
        { label: 'Errors Today',  value: '3',       color: '#ef4444' },
    ];

    return (
        <div style={{ padding: '3rem', maxWidth: '700px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📊 Dashboard</h1>
            <p style={{ color: '#888', marginBottom: '2rem' }}>
                This page was <strong>lazily loaded</strong> — its chunk was fetched from
                the server only when you navigated here.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {stats.map((stat) => (
                    <div key={stat.label} style={{
                        padding: '1.5rem',
                        borderRadius: '10px',
                        border: `2px solid ${stat.color}22`,
                        background: `${stat.color}11`,
                    }}>
                        <div style={{ fontSize: '0.85rem', color: '#888', marginBottom: '0.5rem' }}>
                            {stat.label}
                        </div>
                        <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: stat.color }}>
                            {stat.value}
                        </div>
                    </div>
                ))}
            </div>

            <div style={{
                marginTop: '2rem',
                padding: '1rem',
                background: '#fefce8',
                border: '1px solid #fde047',
                borderRadius: '8px',
                fontSize: '0.9rem',
                color: '#555'
            }}>
                ⚡ <strong>Dashboard.chunk.js</strong> was downloaded only when you clicked
                this route — not during the initial page load.
            </div>
        </div>
    );
}