
import { useState } from "react";
import { registerUser } from "../api";

function Register() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await registerUser(form);

            alert(response.message);

            setForm({
                name: "",
                email: "",
                password: ""
            });

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Error registering user"
            );
        }
    };

    return (
        <div>
            <h2>Register User</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    minLength={6}
                />

                <button type="submit">
                    Register
                </button>

            </form>
        </div>
    );
}

export default Register;
