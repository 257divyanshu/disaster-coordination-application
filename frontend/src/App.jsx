import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import IncidentFeed from "./pages/IncidentFeed";
import IncidentDetails from "./pages/IncidentDetails";
import ReportIncident from "./pages/ReportIncident";
import CreateTask from "./pages/CreateTask";
import TaskDashboard from "./pages/TaskDashboard";

function App() {

    return (

        <Routes>

            <Route path="/" element={<Navigate to="/login" />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route path="/incidents" element={<IncidentFeed />} />

            <Route path="/incidents/:id" element={<IncidentDetails />} />

            <Route path="/report-incident" element={<ReportIncident />} />

            <Route path="/create-task/:incidentId" element={<CreateTask />} />
            
            <Route path="/tasks/:incidentId" element={<TaskDashboard />} />

        </Routes>

    );

}

export default App;