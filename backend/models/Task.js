const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
    {
        incident: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Incident",
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        category: {
            type: String,
            enum: [
                "medical",
                "food",
                "shelter",
                "rescue",
                "other"
            ],
            required: true
        },

        volunteersNeeded: {
            type: Number,
            default: 1
        },

        assignedUsers: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }],

        status: {
            type: String,
            enum: [
                "open",
                "in-progress",
                "completed"
            ],
            default: "open"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Task", taskSchema);