// calculateTotalAmount.js

const calculateSimpleInterest = require('./calculateSimpleInterest');

function calculateTotalAmount(principal, rate, time) {
  const interest = calculateSimpleInterest(principal, rate, time);
  return principal + interest;
}

module.exports = calculateTotalAmount;
