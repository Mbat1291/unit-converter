/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const inputBtn = document.getElementById("input-btn")
let inputEl = document.getElementById("input-el")
let lengthEl = document.getElementById("length-el")
let volumeEl = document.getElementById("volume-el")
let massEl = document.getElementById("mass-el")


const meterToFeet = 3.281
const literToGallon = 0.264
const kiloToPound = 2.204

inputBtn.addEventListener("click", function() {
    let inputUnit = inputEl.value
    lengthEl.textContent = `${inputUnit} meters = ${(inputUnit * meterToFeet).toFixed(3)} feet | ${inputUnit} feet = ${(inputUnit / meterToFeet).toFixed(3)} meters`
    
    volumeEl.textContent = `${inputUnit} liters = ${(inputUnit * literToGallon).toFixed(3)} gallons | ${inputUnit} gallons = ${(inputUnit / literToGallon).toFixed(3)} liters`
    
    massEl.textContent = `${inputUnit} kilos = ${(inputUnit * kiloToPound).toFixed(3)} pounds | ${inputUnit} pounds = ${(inputUnit / kiloToPound).toFixed(3)} kilos`
    
})