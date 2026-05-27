const createRoutes = require('./createRoutes');
const testimonialController = require('../controllers/testimonialController');

module.exports = createRoutes(testimonialController);
