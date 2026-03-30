import {Modal} from "./Modal.tsx";
import {useState} from "react";
import Navbar from "./Navbar.tsx";

export default function App() {
    const [showModal, setShowModal] = useState(false);


    return (
    <div>
        <button onClick={() => setShowModal(true)}>Open Modal</button>
        <Navbar/>
        <Modal
            isOpen={showModal}
            onClose={() => setShowModal(false)}
            title="Confirm Action"
        >
            <p>Are you sure you want to proceed?</p>
        </Modal>
    </div>

    );
}
