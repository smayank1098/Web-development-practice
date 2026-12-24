const firstNumber = 20;
const secondNumber = 5;
const operator = "*";

switch (operator) {
    case "+":
        console.log(firstNumber + secondNumber);
        break;
    case "-":
        console.log(firstNumber - secondNumber);
        break;
    case "*":
        console.log(firstNumber * secondNumber);
        break;
    case "/":
        console.log(firstNumber / secondNumber);
        break;
    default:
        console.log("Invalid operator.");
}