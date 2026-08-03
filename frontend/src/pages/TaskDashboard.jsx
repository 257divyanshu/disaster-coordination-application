import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";

import api from "../api/axios";

export default function TaskDashboard() {

    const { incidentId } = useParams();

    const user = JSON.parse(localStorage.getItem("user"));

    const [tasks, setTasks] = useState([]);
    const [updates, setUpdates] = useState({});

    useEffect(() => {

        fetchTasks();

    }, []);

    const fetchTasks = async () => {

        const response = await api.get(
            `/tasks/incident/${incidentId}`
        );

        const fetchedTasks = response.data.data;

        setTasks(fetchedTasks);

        fetchedTasks.forEach((task) => {

            fetchUpdates(task._id);

        });

    };

    const fetchUpdates = async (taskId) => {

        try {

            const response = await api.get(
                `/task-updates/${taskId}`
            );

            setUpdates((prev) => ({
                ...prev,
                [taskId]: response.data.data
            }));

        } catch (err) {

            console.log(err);

        }

    };

    const joinTask = async (taskId) => {

        await api.patch(`/tasks/${taskId}/join`, {

            userId: user._id

        });

        fetchTasks();

    };

    const updateStatus = async (taskId, status) => {

        await api.patch(`/tasks/${taskId}/status`, {

            status

        });

        fetchTasks();

    };

    const addUpdate = async (taskId) => {

        const message = prompt("Enter update");

        if (!message) return;

        await api.post("/task-updates", {

            task: taskId,

            user: user._id,

            message

        });

        fetchUpdates(taskId);

    };

    return (

        <>

            <Navbar />

            <div className="min-h-screen bg-slate-900 text-white p-8">

                <div className="max-w-5xl mx-auto">

                    <h1 className="text-4xl font-bold mb-8">

                        Tasks

                    </h1>

                    {
                        tasks.length === 0 && (

                            <h2 className="text-center text-xl">

                                No tasks created.

                            </h2>

                        )
                    }

                    <div className="space-y-5">

                        {

                            tasks.map((task) => (

                                <div
                                    key={task._id}
                                    className="bg-slate-800 p-6 rounded-lg"
                                >

                                    <h2 className="text-2xl font-semibold">

                                        {task.title}

                                    </h2>

                                    <p className="mt-2">

                                        {task.description}

                                    </p>

                                    <p>

                                        Category : {task.category}

                                    </p>

                                    <p>

                                        Status : {task.status}

                                    </p>

                                    <p>

                                        Volunteers :

                                        {" "}

                                        {task.assignedUsers.length}

                                        /

                                        {task.volunteersNeeded}

                                    </p>

                                    <div className="mt-5 flex gap-3 flex-wrap">

                                        {/* Volunteer */}

                                        {
                                            user.role === "volunteer" && (

                                                <>

                                                    <button
                                                        onClick={() => joinTask(task._id)}
                                                        className="bg-blue-600 px-4 py-2 rounded"
                                                    >
                                                        Join
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            updateStatus(
                                                                task._id,
                                                                "in-progress"
                                                            )
                                                        }
                                                        className="bg-yellow-600 px-4 py-2 rounded"
                                                    >
                                                        Start
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            updateStatus(
                                                                task._id,
                                                                "completed"
                                                            )
                                                        }
                                                        className="bg-green-600 px-4 py-2 rounded"
                                                    >
                                                        Complete
                                                    </button>

                                                </>

                                            )
                                        }

                                        {/* NGO */}

                                        {
                                            user.role === "ngo" && (

                                                <>

                                                    <button
                                                        onClick={() =>
                                                            updateStatus(
                                                                task._id,
                                                                "in-progress"
                                                            )
                                                        }
                                                        className="bg-yellow-600 px-4 py-2 rounded"
                                                    >
                                                        Start
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            updateStatus(
                                                                task._id,
                                                                "completed"
                                                            )
                                                        }
                                                        className="bg-green-600 px-4 py-2 rounded"
                                                    >
                                                        Complete
                                                    </button>

                                                </>

                                            )
                                        }

                                        {/* Hospital */}

                                        {
                                            user.role === "hospital" && (

                                                <>

                                                    <button
                                                        onClick={() =>
                                                            updateStatus(
                                                                task._id,
                                                                "in-progress"
                                                            )
                                                        }
                                                        className="bg-yellow-600 px-4 py-2 rounded"
                                                    >
                                                        Start
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            updateStatus(
                                                                task._id,
                                                                "completed"
                                                            )
                                                        }
                                                        className="bg-green-600 px-4 py-2 rounded"
                                                    >
                                                        Complete
                                                    </button>

                                                </>

                                            )
                                        }

                                        {/* Donor */}

                                        {
                                            user.role === "donor" && (

                                                <div className="bg-slate-700 p-3 rounded">

                                                    Funding Progress Available

                                                </div>

                                            )
                                        }

                                        {/* Government */}

                                        {
                                            user.role === "government" && (

                                                <div className="bg-slate-700 p-3 rounded">

                                                    Monitoring Incident Progress

                                                </div>

                                            )
                                        }

                                        {/* Victim */}

                                        {
                                            user.role === "victim" && (

                                                <div className="bg-slate-700 p-3 rounded">

                                                    Relief Operation In Progress

                                                </div>

                                            )
                                        }

                                    </div>

                                    <div className="mt-6">

                                        <h3 className="font-semibold mb-3">

                                            Updates

                                        </h3>

                                        {
                                            updates[task._id]?.length === 0 && (

                                                <p className="text-gray-400">

                                                    No updates yet.

                                                </p>

                                            )
                                        }

                                        {

                                            updates[task._id]?.map((update) => (

                                                <div
                                                    key={update._id}
                                                    className="bg-slate-700 rounded p-3 mb-2"
                                                >

                                                    <p>

                                                        {update.message}

                                                    </p>

                                                    <p className="text-sm text-gray-300 mt-1">

                                                        {update.user.username}

                                                        {" • "}

                                                        {update.user.role}

                                                    </p>

                                                </div>

                                            ))

                                        }

                                        {
                                            user.role !== "donor" &&
                                            user.role !== "victim" && (

                                                <button
                                                    onClick={() => addUpdate(task._id)}
                                                    className="mt-3 bg-blue-600 px-4 py-2 rounded"
                                                >

                                                    Add Update

                                                </button>

                                            )
                                        }

                                    </div>

                                </div>

                            ))

                        }

                    </div>

                </div>

            </div>

        </>

    );

}