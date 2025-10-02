function calculateSquare() {
    const inputElement = document.getElementById("numberInput");
    const resultElement = document.getElementById("result");
    const number = parseFloat(inputElement.value);
    if (!isNaN(number)) {
        const square = number * number;
        resultElement.textContent = `The square of ${number} is ${square}.`;
    } else {
        resultElement.textContent = "Please enter a valid number.";
    }
}