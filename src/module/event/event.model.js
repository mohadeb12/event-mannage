const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    eventName: { type: String, required: true },
    description: { type: String, required: true },
    time: { type: Number },
    date: { type: Number },

    // ✅ Add user field (ref to User model)
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

}, { timestamps: true });

const Event = mongoose.model('Event', eventSchema);

module.exports = Event;

