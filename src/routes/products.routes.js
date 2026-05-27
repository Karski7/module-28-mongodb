const createRoutes = require('./createRoutes');
const productController = require('../controllers/productController');

module.exports = createRoutes(productController);
