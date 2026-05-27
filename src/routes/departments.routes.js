const createRoutes = require('./createRoutes');
const departmentController = require('../controllers/departmentController');

module.exports = createRoutes(departmentController);
