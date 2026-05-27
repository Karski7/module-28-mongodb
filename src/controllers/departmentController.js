const Department = require('../models/Department');
const createController = require('./createController');

module.exports = createController(Department);
