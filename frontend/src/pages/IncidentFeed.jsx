import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";

import api from "../api/axios";

export default function IncidentFeed() {

    const [incidents, setIncidents] = useState([]);

    useEffect(() => {

        fetchIncidents();

    }, []);

    const fetchIncidents = async () => {

        try {

            const response = await api.get("/incidents");

            setIncidents(response.data.data);

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <>

            <Navbar />

            <div className="min-h-screen bg-slate-900 text-white p-8">

                <div className="max-w-5xl mx-auto">

                    <div className="flex justify-between items-center mb-8">

                        <h1 className="text-4xl font-bold">

                            Incident Feed

                        </h1>

                        <Link
                            to="/report-incident"
                            className="bg-blue-600 px-5 py-2 rounded"
                        >
                            Report Incident
                        </Link>

                    </div>

                    {
                        incidents.length === 0 && (

                            <h2 className="text-center text-xl text-gray-400 mb-6">

                                No incidents reported yet.

                            </h2>

                        )
                    }

                    <div className="space-y-5">

                        {

                            incidents.map((incident) => (

                                <Link
                                    key={incident._id}
                                    to={`/incidents/${incident._id}`}
                                    className="block bg-slate-800 p-5 rounded-lg hover:bg-slate-700"
                                >

                                    <h2 className="text-2xl font-semibold">

                                        {incident.title}

                                    </h2>

                                    <p className="mt-2">

                                        {incident.location}

                                    </p>

                                    <p>

                                        {incident.peopleAffected} people affected

                                    </p>

                                    <p className="mt-2 text-sm">

                                        Status : {incident.status}

                                    </p>

                                </Link>

                            ))

                        }

                    </div>

                </div>

            </div>

        </>

    );

}