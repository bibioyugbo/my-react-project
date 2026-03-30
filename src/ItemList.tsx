import  { useState } from "react";

const ItemList = () => {
    const [items, setItems] = useState([
        { id: 1, name: "Anu" },
        { id: 2, name: "Aweto" },
        { id: 3, name: "Fk" },
        { id: 4, name: "Chidike" },
        { id: 5, name: "Chidera" },
        { id: 6, name: "Tobi" },
    ]);

    // DELETE handler
    const handleDelete = (id:number) => {
        // Remove the item with the given id from the list
        const newItems = items.filter(item => item.id !== id);
        setItems(newItems);
    };
    // const handleDeleteWithSplice = (index:number) => {
    //     // Use splice to remove the item at the given index
    //     const newTodos = [...items];
    //     newTodos.splice(index, 1);
    //     setItems(newTodos);
    // };

    return (
        <div>
            <h2>Student List</h2>
            <ul>
                {items.map((item) => (
                    <li key={item.id}>
                        {item.name}
                        {/* Add the Delete button here and pass item.id to handler */}
                        <button onClick={() => handleDelete(item.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ItemList;