module.exports = {
  departments: [
    { name: 'Sales' },
    { name: 'Marketing' },
    { name: 'IT' },
  ],
  employees: [
    { firstName: 'Amanda', lastName: 'Doe', position: 'Sales specialist', salary: 4200, departmentName: 'Sales' },
    { firstName: 'Curtis', lastName: 'Johnson', position: 'Frontend developer', salary: 6200, departmentName: 'IT' },
    { firstName: 'Fauna', lastName: 'Keithrins', position: 'Campaign manager', salary: 5400, departmentName: 'Marketing' },
  ],
  products: [
    { name: 'Festival ticket', price: 25, departmentName: 'Sales' },
    { name: 'VIP pass', price: 80, departmentName: 'Sales' },
    { name: 'Promo package', price: 120, departmentName: 'Marketing' },
  ],
  testimonials: [
    { author: 'Amanda Doe', text: 'The New Wave Festival was full of energy and great people.' },
    { author: 'Curtis Johnson', text: 'Smooth booking, clear schedule, and a very strong lineup.' },
  ],
  concerts: [
    { performer: 'John Doe', genre: 'Rock', price: 25, day: 1, image: '/img/uploads/1fsd324fsdg.jpg' },
    { performer: 'Rebekah Parker', genre: 'R&B', price: 25, day: 1, image: '/img/uploads/2f342s4fsdg.jpg' },
    { performer: 'Maybell Haley', genre: 'Pop', price: 40, day: 1, image: '/img/uploads/hdfh42sd213.jpg' },
  ],
  seats: [
    { day: 1, seat: 3, client: 'Amanda Doe', email: 'amandadoe@example.com' },
    { day: 1, seat: 9, client: 'Curtis Johnson', email: 'curtisj@example.com' },
    { day: 1, seat: 10, client: 'Felix McManara', email: 'felxim98@example.com' },
    { day: 2, seat: 1, client: 'Felix McManara', email: 'felxim98@example.com' },
  ],
};
