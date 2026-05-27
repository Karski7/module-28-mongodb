const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema({
  day: { type: Number, required: true },
  seat: { type: Number, required: true },
  client: { type: String, required: true },
  email: { type: String, required: true },
}, { timestamps: true });

seatSchema.index({ day: 1, seat: 1 }, { unique: true });

module.exports = mongoose.model('Seat', seatSchema);
