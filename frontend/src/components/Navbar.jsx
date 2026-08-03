import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {

        localStorage.removeItem("user");

        navigate("/login");

    };

    return (

        <nav className="bg-slate-800 px-8 py-4 flex justify-between items-center">

            <Link
                to="/incidents"
                className="text-2xl font-bold"
            >
                Disaster Coordination
            </Link>

            <div className="flex items-center gap-5">

                <span className="bg-slate-700 px-3 py-1 rounded">

                    {user.role.toUpperCase()}

                </span>

                <span>

                    {user.username}

                </span>

                <button
                    onClick={logout}
                    className="bg-red-600 px-4 py-2 rounded"
                >
                    Logout
                </button>

            </div>

        </nav>

    );

}