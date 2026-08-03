import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Navbar from "../components/Navbar";

import api from "../api/axios";

export default function CreateTask() {

    const { incidentId } = useParams();

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        title: "",

        description: "",

        category: "food",

        volunteersNeeded: 1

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

            await api.post("/tasks", {

                ...formData,

                incident: incidentId,

                volunteersNeeded: Number(formData.volunteersNeeded)

            });

            navigate(`/tasks/${incidentId}`);

        }

        catch (err) {

            alert(err.response?.data?.message);

        }

    };

    return (

        <>
        
        <Navbar/>

        <div className="min-h-screen flex justify-center items-center">

            <form
                onSubmit={handleSubmit}
                className="bg-slate-800 p-8 rounded-lg w-full max-w-lg space-y-4"
            >

                <h1 className="text-3xl font-bold text-center">

                    Create Task

                </h1>

                <input
                    name="title"
                    placeholder="Title"
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-slate-700"
                />

                <textarea
                    name="description"
                    placeholder="Description"
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-slate-700"
                />

                <select
                    name="category"
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-slate-700"
                >

                    <option value="food">Food</option>

                    <option value="medical">Medical</option>

                    <option value="shelter">Shelter</option>

                    <option value="rescue">Rescue</option>

                    <option value="other">Other</option>

                </select>

                <input
                    type="number"
                    name="volunteersNeeded"
                    placeholder="Volunteers Needed"
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-slate-700"
                />

                <button
                    className="w-full bg-blue-600 p-3 rounded"
                >
                    Create Task
                </button>

            </form>

        </div>

        </>

    );

}