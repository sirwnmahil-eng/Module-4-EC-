// Lab 5: The Calculate MPG Application v2 
let mile
let gallons
let mpg
let again = "y"

do {
    miles=parseFloat(prompt("Enter miles driven:"))
    gallons=parseFloat(prompt("How many gallons does your vehicle hold?"))
    if (!isNaN(miles) && miles > 0 && !isNaN(gallons) && gallons > 0) {
        mpg = miles / gallons
        console.log(`Your car gets ${mpg.toFixed(2)} miles per gallon.`)
    } else {
        alert('One or both of your entries are invalid.')
    }
    again = prompt('Run the application again? (y/n):')
    // console.log(`Miles per gallon: ${mpg.toFixed(2)}`)
    // again = prompt("Calculate again? (y/n):").toLowerCase()
    // Extra Credit: Your job in this part of the assignment is to validate that entry. If it’s anything other than “y” or “n”, the prompt should simply reappear until the user enters a valid entry.
    while (again !== "y" && again !== "n") {
        again = prompt('Invalid entry. Please enter "y" or "n":')
    }
} while (again === "y")
console.log('Application has exited. Goodbye!')