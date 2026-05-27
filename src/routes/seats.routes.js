const createRoutes = require('./createRoutes');
const seatController = require('../controllers/seatController');

module.exports = createRoutes(seatController);
