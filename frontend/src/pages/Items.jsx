
import  { useEffect, useState } from 'react';
import API from "../api";
function Items() {
    const [items, setItems] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        itemName: '',
        description: '',
        category: '',
        location: '',
        date: '',
        type: 'Lost',
        status: 'Pending',
        contact: ''
    });

    // READ
    const fetchItems = async () => {
        try {
            const response = await API.get('/items');
            setItems(response.data);
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to fetch items');
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    // FORM INPUT
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // CREATE AND UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId) {
                await API.put(`/items/${editingId}`, form);
                alert('Item updated successfully');
            } else {
                await API.post('/items', form);
                alert('Item added successfully');
            }

            resetForm();
            fetchItems();
        } catch (error) {
            alert(error.response?.data?.message || 'Operation failed');
        }
    };

    // DELETE
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this item?')) {
            return;
        }

        try {
            await API.delete(`/items/${id}`);
            alert('Item deleted successfully');
            fetchItems();
        } catch (error) {
            alert(error.response?.data?.message || 'Delete failed');
        }
    };

    // EDIT
    const handleEdit = (item) => {
        setEditingId(item._id);

        setForm({
            itemName: item.itemName,
            description: item.description,
            category: item.category,
            location: item.location,
            date: item.date.slice(0, 10),
            type: item.type,
            status: item.status,
            contact: item.contact
        });
    };

    const resetForm = () => {
        setEditingId(null);

        setForm({
            itemName: '',
            description: '',
            category: '',
            location: '',
            date: '',
            type: 'Lost',
            status: 'Pending',
            contact: ''
        });
    };

    return (
        <div style={{ padding: '25px' }}>
            <h1>Lost and Found Portal</h1>

            <h2>{editingId ? 'Update Item' : 'Add New Item'}</h2>

            <form onSubmit={handleSubmit}>
                <input
                    name="itemName"
                    placeholder="Item Name"
                    value={form.itemName}
                    onChange={handleChange}
                    required
                />

                <input
                    name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={handleChange}
                    required
                />

                <input
                    name="category"
                    placeholder="Category"
                    value={form.category}
                    onChange={handleChange}
                    required
                />

                <input
                    name="location"
                    placeholder="Location"
                    value={form.location}
                    onChange={handleChange}
                    required
                />

                <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                />

                <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                >
                    <option value="Lost">Lost</option>
                    <option value="Found">Found</option>
                </select>

                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                >
                    <option value="Pending">Pending</option>
                    <option value="Claimed">Claimed</option>
                    <option value="Returned">Returned</option>
                </select>

                <input
                    name="contact"
                    placeholder="Contact"
                    value={form.contact}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {editingId ? 'Update Item' : 'Add Item'}
                </button>

                {editingId && (
                    <button type="button" onClick={resetForm}>
                        Cancel
                    </button>
                )}
            </form>

            <h2>All Items</h2>

            {items.map((item) => (
                <div
                    key={item._id}
                    style={{
                        border: '1px solid gray',
                        padding: '15px',
                        margin: '10px 0'
                    }}
                >
                    <h3>{item.itemName}</h3>
                    <p>Description: {item.description}</p>
                    <p>Category: {item.category}</p>
                    <p>Location: {item.location}</p>
                    <p>Date: {item.date.slice(0, 10)}</p>
                    <p>Type: {item.type}</p>
                    <p>Status: {item.status}</p>
                    <p>Contact: {item.contact}</p>

                    <button onClick={() => handleEdit(item)}>
                        Edit
                    </button>

                    <button onClick={() => handleDelete(item._id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default Items;
