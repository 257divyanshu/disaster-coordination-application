const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const incidentRoutes = require("./routes/incident.routes");
const taskRoutes = require("./routes/task.routes");
const taskUpdateRoutes = require("./routes/taskUpdate.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/incidents", incidentRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/task-updates", taskUpdateRoutes);

app.get("/", (req, res) => {
    res.send("Disaster Coordination Backend Running");
});

module.exports = app;