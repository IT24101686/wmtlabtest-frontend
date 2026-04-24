import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Itempage() {
    const [itemId, setItemId] = useState("");
    const [itemName, setItemName] = useState("");
    const [itemDescription, setItemDescription] = useState("");
    const [altNames, setAltNames] = useState("");

    const Itemsave = async () => {
        try {
            const response = await axios.post("http://localhost:3000/api/items/createitem", {
                id: itemId,
                name: itemName,
                description: itemDescription,
                altname: altNames
            });
            console.log("Item added successfully:", response.data);
            alert("Item added successfully!");
        } catch (error) {
            console.error("Error adding item:", error);
            alert("Failed to add item. Please try again.");
        }
    };

    return (
        <div className="item-page" style={{ padding: '20px' }}>
            <h2>Item Management</h2>
            
            <input type="text" placeholder="Item ID" value={itemId} onChange={(e) => setItemId(e.target.value)} />
            <br /><br />

            <input type="text" placeholder="Item Name" value={itemName} onChange={(e) => setItemName(e.target.value)} />
            <br /><br />

            <input type="text" placeholder="Item Description" value={itemDescription} onChange={(e) => setItemDescription(e.target.value)} />
            <br /><br />

            <input type="text" placeholder="Alt Names" value={altNames} onChange={(e) => setAltNames(e.target.value)} />
            <br /><br />

            <button onClick={Itemsave}>Add Item</button> 
            
            <button onClick={() => console.log("item delete success")}>Delete Item</button>
        </div>
    );
}