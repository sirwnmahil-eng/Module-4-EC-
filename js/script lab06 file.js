// The Future Value Application v2
// This program calculates the future value of an investment
let investment
let rate
let years
let futureValue
let i

investment = parseFloat(prompt("Enter the investment amount as xxxx.xx:"))
if (isNaN(investment) || investment <= 0) {
    alert('Invalid entry for investment amount. Please enter a positive number.')
}
rate = parseFloat(prompt("Enter the annual interest rate as xx.x:"))
if (isNaN(rate) || rate <= 0 || rate > 6) {
    alert('Invalid entry for interest rate. Please enter a number between 0 and 6.')
}
years = parseInt(prompt("Enter the number of years you want to invest for:"))
if (isNaN(years) || years < 1 || years > 30) {
    alert('Invalid entry for years. Please enter a number between 1 and 30.')
}
// Extra Credit: Your job in this part of the assignment is to validate those entries. Within investment, the number should be numeric. Within rate, the number should be numeric and between 0 and a realistic rate like 6%. For years, the number should be numeric and between 1 and 30.

futureValue = investment 
for (i = 0; i < years; i++) {
    futureValue = futureValue + (futureValue * rate / 100)
}

document.write(`Investment Amount: $${investment.toFixed(2)}<br>`)
document.write(`Interest Rate: ${rate.toFixed(1)}%<br>`)
document.write(`Years: ${years}<br>`)
document.write(`Future Value: $${futureValue.toFixed(2)}`)