export default function Home() {
    return (
        <div style={{ padding: '3rem', maxWidth: '600px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>🏠 Home Page</h1>
            <p style={{ lineHeight: 1.7, color: '#555' }}>
                This page was <strong>statically imported</strong> — its code was bundled
                into the main chunk and was available instantly, no extra network request needed.
            </p>
            <p style={{ lineHeight: 1.7, color: '#555', marginTop: '1rem' }}>
                Navigate to <strong>Dashboard</strong> or <strong>Settings</strong> using
                the navbar above. Open your browser's <strong>Network tab</strong> (DevTools → Network)
                and watch for new <code>.js</code> chunk files appearing as you navigate.
            </p>
            <div style={{
                marginTop: '2rem',
                padding: '1rem',
                background: '#f0fdf4',
                border: '1px solid #86efac',
                borderRadius: '8px'
            }}>
                <strong>💡 How to see lazy loading in action:</strong>
                <ol style={{ marginTop: '0.5rem', paddingLeft: '1.2rem', lineHeight: 2 }}>
                    <li>Open DevTools (F12)</li>
                    <li>Go to the Network tab</li>
                    <li>Filter by JS</li>
                    <li>Click Dashboard in the navbar</li>
                    <li>Watch a new chunk file get fetched</li>
                </ol>
            </div>
        </div>
    );
}