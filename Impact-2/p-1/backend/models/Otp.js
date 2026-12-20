const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
  email: { type: String, required: true },
  otp: { type: String, required: true },
  expireAt: { type: Date, expires: 300 } // 5 minutes
});

module.exports = mongoose.model("Otp", otpSchema);
