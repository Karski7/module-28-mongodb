const Department = require('../models/Department');
const Employee = require('../models/Employee');
const Product = require('../models/Product');
const Testimonial = require('../models/Testimonial');
const Concert = require('../models/Concert');
const Seat = require('../models/Seat');
const seedData = require('./seedData');

const seedDatabase = async () => {
  const count = await Department.countDocuments();
  if (count > 0) return;

  const departments = await Department.insertMany(seedData.departments);
  const departmentByName = departments.reduce((map, department) => {
    map[department.name] = department._id;
    return map;
  }, {});

  await Employee.insertMany(seedData.employees.map(({ departmentName, ...employee }) => ({
    ...employee,
    department: departmentByName[departmentName],
  })));

  await Product.insertMany(seedData.products.map(({ departmentName, ...product }) => ({
    ...product,
    department: departmentByName[departmentName],
  })));

  await Testimonial.insertMany(seedData.testimonials);
  await Concert.insertMany(seedData.concerts);
  await Seat.insertMany(seedData.seats);
};

module.exports = seedDatabase;
