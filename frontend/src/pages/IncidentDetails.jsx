import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import Navbar from "../components/Navbar";

import api from "../api/axios";

export default function IncidentDetails() {

    const { id } = useParams();

    const user = JSON.parse(localStorage.getItem("user"));

    const [incident, setIncident] = useState(null);

    useEffect(() => {

        fetchIncident();

    }, []);

    const fetchIncident = async () => {

        try {

            const response = await api.get(`/incidents/${id}`);

            setIncident(response.data.data);

        } catch (err) {

            console.log(err);

        }

    };

    if (!incident) {

        return <h1>Loading...</h1>;

    }

    return (

        <>

            <Navbar />

            <div className="min-h-screen bg-slate-900 text-white p-8">

                <div className="max-w-4xl mx-auto bg-slate-800 rounded-lg p-8">

                    <h1 className="text-4xl font-bold">
                        {incident.title}
                    </h1>

                    <p className="mt-5">
                        {incident.description}
                    </p>

                    <p className="mt-5">
                        <strong>Location:</strong> {incident.location}
                    </p>

                    <p>
                        <strong>People Affected:</strong> {incident.peopleAffected}
                    </p>

                    <p>
                        <strong>Status:</strong> {incident.status}
                    </p>

                    {/* Role Specific Information */}

                    {
                        user.role === "volunteer" && (

                            <div className="mt-6 bg-slate-700 p-4 rounded-lg">

                                <h2 className="text-xl font-semibold mb-2">
                                    Volunteer Information
                                </h2>

                                <p>
                                    Join available tasks to assist with rescue,
                                    food distribution and shelter operations.
                                </p>

                            </div>

                        )
                    }

                    {
                        user.role === "hospital" && (

                            <div className="mt-6 bg-slate-700 p-4 rounded-lg">

                                <h2 className="text-xl font-semibold mb-2">
                                    Hospital Information
                                </h2>

                                <p>
                                    Review medical tasks and deploy doctors,
                                    nurses and medical supplies.
                                </p>

                            </div>

                        )
                    }

                    {
                        user.role === "donor" && (

                            <div className="mt-6 bg-slate-700 p-4 rounded-lg">

                                <h2 className="text-xl font-semibold mb-2">
                                    Donor Information
                                </h2>

                                <p>
                                    Contribute towards food, shelter and medical
                                    relief for this incident.
                                </p>

                            </div>

                        )
                    }

                    {
                        user.role === "victim" && (

                            <div className="mt-6 bg-slate-700 p-4 rounded-lg">

                                <h2 className="text-xl font-semibold mb-2">
                                    Victim Information
                                </h2>

                                <p>
                                    Relief operations are being coordinated.
                                    Stay updated through the task progress.
                                </p>

                            </div>

                        )
                    }

                    {
                        user.role === "government" && (

                            <div className="mt-6 bg-slate-700 p-4 rounded-lg">

                                <h2 className="text-xl font-semibold mb-2">
                                    Government Information
                                </h2>

                                <p>
                                    Monitor the overall relief effort and
                                    coordinate with NGOs, hospitals and donors.
                                </p>

                            </div>

                        )
                    }

                    <div className="mt-8 flex gap-4">

                        <Link
                            to={`/tasks/${incident._id}`}
                            className="bg-blue-600 px-5 py-3 rounded"
                        >
                            View Tasks
                        </Link>

                        {
                            user.role === "ngo" && (

                                <Link
                                    to={`/create-task/${incident._id}`}
                                    className="bg-green-600 px-5 py-3 rounded"
                                >
                                    Create Task
                                </Link>

                            )
                        }

                    </div>

                </div>

            </div>

        </>

    );

}