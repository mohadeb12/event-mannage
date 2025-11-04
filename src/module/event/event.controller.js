
const { createEventService } = require('./event.service');

exports.createEvent = async (req, res) => {
    try {
        const event = await createEventService(req.body, req.user); // ✅ pass user object
        res.status(201).json(event);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// exports.deleteEvent = async (req, res) => {
//     try {
//         const event = await Event.findByIdAndRemove(req.params.id);
//         if (!event) return res.status(404).json({ message: 'Event not found' });
//         res.status(200).json({ message: 'Event deleted successfully' });
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

