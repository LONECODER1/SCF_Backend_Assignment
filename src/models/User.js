const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, required: true, unique: true },
  password: String,
  referralCode: String,
  amountRaised: { type: Number, default: 0 },
  currentLevel: { type: String, default: 'New Intern' }
});

module.exports = mongoose.model('User', userSchema);
