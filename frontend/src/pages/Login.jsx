import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import api from "../api/axios";

export default function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post("/auth/login", formData);

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.data)
            );

            navigate("/incidents");

        } catch (err) {

            alert(err.response?.data?.message || "Login Failed");

        }

    };

    return (

        <div className="min-h-screen flex justify-center items-center">

            <form
                onSubmit={handleSubmit}
                className="bg-slate-800 p-8 rounded-lg w-full max-w-md space-y-4"
            >

                <h1 className="text-3xl font-bold text-center">
                    Login
                </h1>

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-slate-700"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-slate-700"
                />

                <button
                    className="w-full bg-blue-600 p-3 rounded hover:bg-blue-700"
                >
                    Login
                </button>

                <p className="text-center">

                    Don't have an account?

                    <Link
                        to="/register"
                        className="text-blue-400 ml-2"
                    >
                        Register
                    </Link>

                </p>

            </form>

        </div>

    );

}