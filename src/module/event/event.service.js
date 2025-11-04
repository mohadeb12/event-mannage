const Event = require('./event.model');

exports.createEventService = async (data, user) => {
    const { eventName, description, time, date } = data;

    const event = new Event({
        eventName,
        description,
        time,
        date,
        user: user.id,  // ✅ save user id
    });

    return await event.save();
};
