const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendOTPEmail = async (to, otp) => {
  const mailOptions = {
    from: `"Support Team" <${process.env.EMAIL_USER}>`,
    to,
    subject: "Your Login OTP Code",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="text-align: center; color: #4F46E5;">🔐 OTP Verification</h2>
        <p style="font-size: 16px;">Hi there,</p>
        <p style="font-size: 16px;">Your One-Time Password (OTP) to log in is:</p>
        <div style="text-align: center; font-size: 32px; margin: 20px 0; font-weight: bold; color: #10B981;">${otp}</div>
        <p style="font-size: 14px;">This OTP is valid for <strong>5 minutes</strong>. Please do not share it with anyone.</p>
        <hr />
        <p style="font-size: 12px; color: #888;">If you didn’t request this OTP, you can safely ignore this email.</p>
      </div>
    `
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendOTPEmail;
