import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import api from "../api/axios";

export default function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        password: "",
        role: "volunteer"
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

            await api.post("/auth/register", formData);

            alert("Registration Successful");

            navigate("/login");

        } catch (err) {

            alert(err.response?.data?.message || "Registration Failed");

        }

    };

    return (

        <div className="min-h-screen flex justify-center items-center">

            <form
                onSubmit={handleSubmit}
                className="bg-slate-800 p-8 rounded-lg w-full max-w-md space-y-4"
            >

                <h1 className="text-3xl font-bold text-center">
                    Register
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

                <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-slate-700"
                >

                    <option value="victim">Victim</option>
                    <option value="volunteer">Volunteer</option>
                    <option value="ngo">NGO</option>
                    <option value="hospital">Hospital</option>
                    <option value="government">Government</option>
                    <option value="donor">Donor</option>

                </select>

                <button
                    className="w-full bg-blue-600 p-3 rounded hover:bg-blue-700"
                >
                    Register
                </button>

                <p className="text-center">

                    Already have an account?

                    <Link
                        to="/login"
                        className="text-blue-400 ml-2"
                    >
                        Login
                    </Link>

                </p>

            </form>

        </div>

    );

}