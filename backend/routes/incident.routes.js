const express = require("express");

const Incident = require("../models/Incident");

const router = express.Router();

router.post("/", async (req, res) => {

    try {

        const {
            title,
            description,
            location,
            peopleAffected,
            reportedBy
        } = req.body;

        if (
            !title ||
            !description ||
            !location ||
            peopleAffected === undefined ||
            !reportedBy
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const incident = await Incident.create({
            title,
            description,
            location,
            peopleAffected,
            reportedBy
        });

        res.status(201).json({
            success: true,
            message: "Incident reported successfully",
            data: incident
        });

    }
    catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

router.get("/", async (req, res) => {

    try {

        const incidents = await Incident.find()
            .populate("reportedBy", "username role") // populate the reportedBy field with the username and role of the user who reported it
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: incidents
        });

    }
    catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

router.get("/:id", async (req, res) => {

    try {

        const incident = await Incident.findById(req.params.id)
            .populate("reportedBy", "username role"); // populate the reportedBy field with the username and role of the user who reported it

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        res.status(200).json({
            success: true,
            data: incident
        });

    }
    catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

module.exports = router;