const Seat = require('../models/Seat');
const createController = require('./createController');

const validateSeat = async (payload) => {
  const day = Number(payload.day);
  const seat = Number(payload.seat);
  if (!day || !seat || !payload.client || !payload.email) {
    return { message: 'Missing required seat booking data' };
  }
  const isTaken = await Seat.exists({ day, seat });
  if (isTaken) {
    return { status: 409, message: 'The slot is already taken...' };
  }
  return null;
};

const normalizeSeat = async (payload) => ({
  ...payload,
  day: Number(payload.day),
  seat: Number(payload.seat),
});

module.exports = createController(Seat, {
  validateCreate: validateSeat,
  normalize: normalizeSeat,
});
