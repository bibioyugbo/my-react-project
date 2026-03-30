
export default function Navbar() {
    return (
        <nav style={{
            display: 'flex',
            gap: '2rem',
            padding: '1rem 2rem',
            background: '#1e1e2e',
            color: 'white',
        }}>
            <div>About</div>
            <div>Home</div>
            <div>Pricing</div>
        </nav>
    );
}