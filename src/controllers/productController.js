const Department = require('../models/Department');
const Product = require('../models/Product');
const createController = require('./createController');

const normalizeProduct = async (payload) => {
  if (!payload.departmentName) return payload;
  const department = await Department.findOne({ name: payload.departmentName });
  const { departmentName, ...product } = payload;
  return { ...product, department: department?._id };
};

module.exports = createController(Product, {
  populate: 'department',
  normalize: normalizeProduct,
});
