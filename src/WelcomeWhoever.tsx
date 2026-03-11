type UserStatusProps = {
    userStatus?: "active" | "inactive"
    status: "guest" | "user" | "admin"; // only 3 possible values
};

function WelcomeWhoever({ status }: UserStatusProps) {
    if (status === "guest") {
        return <p>Welcome, please log in 👋</p>;
    } else if (status === "user") {
        return <p>Hello user! You can browse the site.</p>;
    } else if (status === "admin") {
        return <p>Admin access granted 🔑</p>;
    } else {
        return null; // safety fallback
    }
}

export default WelcomeWhoever;