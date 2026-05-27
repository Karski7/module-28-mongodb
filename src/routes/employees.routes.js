const createRoutes = require('./createRoutes');
const employeeController = require('../controllers/employeeController');

module.exports = createRoutes(employeeController);
