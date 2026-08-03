import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import api from "../api/axios";

export default function ReportIncident() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const [formData, setFormData] = useState({

        title: "",

        description: "",

        location: "",

        peopleAffected: "",

        reportedBy: user._id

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

            await api.post("/incidents", {

                ...formData,

                peopleAffected: Number(formData.peopleAffected)

            });

            navigate("/incidents");

        } catch (err) {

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

                    Report Incident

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

                <input
                    name="location"
                    placeholder="Location"
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-slate-700"
                />

                <input
                    name="peopleAffected"
                    type="number"
                    placeholder="People Affected"
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-slate-700"
                />

                <button
                    className="w-full bg-blue-600 p-3 rounded"
                >
                    Submit
                </button>

            </form>

        </div>

        </>

    );

}