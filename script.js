// variables for calculator buttons and display
// variables to store numbers and operator
// event listener for button clicks and show numbers on display
// event listeners for operations, equals, and clear buttons 
// functions for basic math operations: add, subtract, multiply, divide
// function to perform operation based on selected operator
// function to update display with result or error message

const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const display = document.getElementById('display');
let firstNum = '';
let secondNum = '';
let operator = null;

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-number');
        if (operator === null) {
            firstNum += value;
            updateDisplay(firstNum);
        } else {
            secondNum += value;
            updateDisplay(secondNum);
        }
    });
});

operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        const action = button.getAttribute('data-action');
        if (action === 'clear') {
            firstNum = '';
            secondNum = '';
            operator = null;
            updateDisplay('0');
        } else if (action === 'backspace') {
            if (operator === null) {
                firstNum = firstNum.slice(0, -1);
                updateDisplay(firstNum || '0');
            } else {
                secondNum = secondNum.slice(0, -1);
                updateDisplay(secondNum || '0');
            }
        } else if (action === 'equals') {
            if (operator !== null && firstNum !== '' && secondNum !== '') {
                const result = performOperation(firstNum, secondNum, operator);
                updateDisplay(result);
                firstNum = result;
                secondNum = '';
                operator = null;
            }
        } else if (action === 'decimal') {
            if (operator === null) {
                if (!firstNum.includes('.')) {
                    firstNum += '.';
                    updateDisplay(firstNum);
                }
            } else {
                if (!secondNum.includes('.')) {
                    secondNum += '.';
                    updateDisplay(secondNum);
                }
            }
        } else {
            if (firstNum !== '') {
                operator = action;
            }
        }
    });
});

function performOperation(num1, num2, op) {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    switch (op) {
        case 'add':
            return a + b;
        case 'subtract':
            return a - b;
        case 'multiply':
            return a * b;
        case 'divide':
            return b !== 0 ? a / b : 'Error';
        default:
            return 'Error';
    }   
}

function updateDisplay(content) {
    display.textContent = content;
}

