// Pure function: no state, no UI. It only takes numbers and returns numbers,
// which makes it easy to test on its own.
//
// hours       - number of hours worked (e.g. 45)
// hourlyRate  - pay per hour in dollars (e.g. 20)
// taxPercent  - tax as a percentage the user typed (e.g. 13 means 13%)
export function calculatePay(hours, hourlyRate, taxPercent) {
  // The user types 13, but the formula needs 0.13, so divide by 100.
  const taxRate = taxPercent / 100;

  let pay;
  let overtimePay;

  if (hours <= 40) {
    // No overtime: every hour is paid at the normal rate.
    pay = hours * hourlyRate;
    overtimePay = 0;
  } else {
    // Overtime: the first 40 hours are regular pay,
    // and every hour above 40 is paid at 1.5 times the rate.
    pay = 40 * hourlyRate;
    overtimePay = (hours - 40) * hourlyRate * 1.5;
  }

  const totalPay = pay + overtimePay;

  // The assignment handout defines tax as pay * taxRate.
  // "pay" here is the REGULAR pay only (not totalPay), so overtime is not taxed
  // in this formula. This follows the handout exactly.
  const tax = pay * taxRate;

  return { pay, overtimePay, totalPay, tax };
}
