import { type ChangeEvent, useState } from "react";

export default function ProfileCard() {

    const [form, setForm] = useState({
        name: "",
        username: "",
        bio: "",
        role: "Student",
    });

    function handleChange(
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    return (
        <div
            style={{
        display: "flex",
            margin: "0 auto",
            alignItems: "center",
            flexDirection: "column",
            width: "50%",
    }}
>
    <p>Your name: {form.name}</p>

    <input
    type="text"
    name="name"
    value={form.name}
    onChange={handleChange}
    placeholder="Enter name"
        />

        <h2>Create Profile</h2>

    {/* Form */}
    <div>
        <input
            type="text"
    name="username"
    placeholder="Username"
    value={form.username}
    onChange={handleChange}
    />

    <textarea
    name="bio"
    placeholder="Bio"
    value={form.bio}
    onChange={handleChange}
    />

    <select
    name="role"
    value={form.role}
    onChange={handleChange}
    >
    <option value="Student">Student</option>
        <option value="Developer">Developer</option>
        <option value="Designer">Designer</option>
        </select>
        </div>

    {/* Live Preview */}
    <h3>Profile Preview</h3>

    <div
    style={{
        border: "1px solid gray",
            padding: "16px",
            width: "250px",
            marginTop: "10px",
    }}
>
    <h4>{form.username || "Your Name"}</h4>
    <p>{form.bio || "Your bio will appear here..."}</p>
    <strong>{form.role}</strong>
    </div>
    </div>
);
}