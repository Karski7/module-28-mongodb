const createRoutes = require('./createRoutes');
const concertController = require('../controllers/concertController');

module.exports = createRoutes(concertController);
