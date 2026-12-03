
import axios from "axios";

const API_URL = "http://localhost:5000/api";

const API = axios.create({
    baseURL: API_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});

// GET - Get all items
export const getItems = async () => {
    const response = await API.get("/items");
    return response.data;
};

// POST - Add a new item
export const addItem = async (item) => {
    const response = await API.post("/items", item);
    return response.data;
};

// PUT - Update an item by ID
export const updateItem = async (id, item) => {
    const response = await API.put(`/items/${id}`, item);
    return response.data;
};

// DELETE - Delete an item by ID
export const deleteItem = async (id) => {
    const response = await API.delete(`/items/${id}`);
    return response.data;
};

// POST - Register a new user
export const registerUser = async (user) => {
    const response = await API.post(`${API_URL}/users/register`, user);
    return response.data;
};

// POST - Login user
export const loginUser = async (user) => {
    const response = await API.post(`${API_URL}/users/login`, user,{withCredentials: true});
    return response.data;
};

// GET - Get user profile
export const getProfile = async () => {
    const response = await API.get(`${API_URL}/users/profile`,{withCredentials:true});
    return response.data;
};



export default API;
