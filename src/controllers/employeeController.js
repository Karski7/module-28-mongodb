const Department = require('../models/Department');
const Employee = require('../models/Employee');
const createController = require('./createController');

const normalizeEmployee = async (payload) => {
  if (!payload.departmentName) return payload;
  const department = await Department.findOne({ name: payload.departmentName });
  const { departmentName, ...employee } = payload;
  return { ...employee, department: department?._id };
};

module.exports = createController(Employee, {
  populate: 'department',
  normalize: normalizeEmployee,
});
