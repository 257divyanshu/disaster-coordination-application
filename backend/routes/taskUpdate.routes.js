const express = require("express");

const TaskUpdate = require("../models/TaskUpdate");

const router = express.Router();

router.post("/", async (req, res) => {

    try {

        const {
            task,
            user,
            message
        } = req.body;

        if (!task || !user || !message) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const update = await TaskUpdate.create({
            task,
            user,
            message
        });

        res.status(201).json({
            success: true,
            message: "Task update added successfully",
            data: update
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

router.get("/:taskId", async (req, res) => {

    try {

        const updates = await TaskUpdate.find({
            task: req.params.taskId
        })
        .populate("user", "username role")
        .sort({ createdAt: 1 });

        res.status(200).json({
            success: true,
            data: updates
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

module.exports = router;