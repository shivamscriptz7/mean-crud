const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  dob: { type: Date, required: true },
  gender: { type: String, required: true },
  predictedAge: { type: Number },
  address1: { type: String, required: true },
  address2: { type: String },
  country: { type: String, required: true },
  state: { type: String, required: true },
  city: { type: String, required: true },
  zipCode: { type: String, required: true },
  occupation: { type: String, required: true },
  annualIncome: { type: Number },
  signature: { type: String }  // base64 image
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);