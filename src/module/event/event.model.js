const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    eventName: String, required: true,
    description: String, required: true,
    time: Number,
    date: Date,
}, { timestamps: true });
 
const event = mongoose.model('Event', eventSchema);
exports.event = event;   