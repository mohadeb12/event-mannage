const express = require('express');
const router = express.Router();
const {createEvent} = require('./event.controller');
const {checkUserToken} = require('../../middleware/AuthUsercheck');

router.post('/create', checkUserToken, createEvent);
// router.get('/:id', getEventById);
// router.put('/:id', updateEvent);
// router.delete('/:id', deleteEvent);

module.exports = router;


//getEvents, getEventById, updateEvent, deleteEvent