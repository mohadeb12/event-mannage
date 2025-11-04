const express = require('express');
const router = express.Router();
const userRoutes = require('./src/module/user/user.route');
const eventRoutes = require('./src/module/event/event.route');

router.use('/user', userRoutes);
router.use('/event',eventRoutes );


module.exports = router;