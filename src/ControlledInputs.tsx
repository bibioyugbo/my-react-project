import { type ChangeEvent, useState } from "react";

export default function ProfileCard() {

    const [username, setUsername] = useState("");
    const [bio, setBio] = useState("");
    const [role, setRole] = useState("Student");

    function handleUsernameChange(e: ChangeEvent<HTMLInputElement>) {
        setUsername(e.target.value);
    }

    function handleBioChange(e: ChangeEvent<HTMLTextAreaElement>) {
        setBio(e.target.value);
    }

    function handleRoleChange(e: ChangeEvent<HTMLSelectElement>) {
        setRole(e.target.value);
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
            {/*<p>Your name: {name}</p>*/}

            {/*<input*/}
            {/*    type="text"*/}
            {/*    value={name}*/}
            {/*    onChange={(e) => setName(e.target.value)}*/}
            {/*    placeholder="Enter name"*/}
            {/*/>*/}

            <h2>Create Profile</h2>

            {/* Form */}
            <div>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={handleUsernameChange}
                />

                <textarea
                    placeholder="Bio"
                    value={bio}
                    onChange={handleBioChange}
                />

                <select value={role} onChange={handleRoleChange}>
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
                <h4>{username || "Your Name"}</h4>
                <p>{bio || "Your bio will appear here..."}</p>
                <strong>{role}</strong>
            </div>
        </div>
    );
}