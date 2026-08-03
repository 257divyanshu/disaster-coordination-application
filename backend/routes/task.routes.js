const express = require("express");

const Task = require("../models/Task");

const router = express.Router();

router.post("/", async (req, res) => {

    try {

        const {
            incident,
            title,
            description,
            category,
            volunteersNeeded
        } = req.body;

        if (
            !incident ||
            !title ||
            !description ||
            !category
        ) {
            return res.status(400).json({
                success: false,
                message: "All required fields are mandatory"
            });
        }

        const task = await Task.create({
            incident,
            title,
            description,
            category,
            volunteersNeeded
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

router.get("/incident/:incidentId", async (req, res) => {

    try {

        const tasks = await Task.find({
            incident: req.params.incidentId
        }).populate("assignedUsers", "username role");

        res.status(200).json({
            success: true,
            data: tasks
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

router.patch("/:taskId/join", async (req, res) => {

    try {

        const { userId } = req.body;

        const task = await Task.findById(req.params.taskId);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        if (!task.assignedUsers.includes(userId)) {
            task.assignedUsers.push(userId);
        }

        await task.save();

        res.status(200).json({
            success: true,
            message: "Joined task successfully",
            data: task
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

router.patch("/:taskId/status", async (req, res) => {

    try {

        const { status } = req.body;

        const allowedStatuses = [
            "open",
            "in-progress",
            "completed"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status"
            });
        }

        const task = await Task.findByIdAndUpdate(
            req.params.taskId,
            { status },
            { returnDocument: 'after' }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

module.exports = router;