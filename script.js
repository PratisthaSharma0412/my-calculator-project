let display = document.getElementById("display");
let currentNumber = '';
let previousNumber = '';
let operation = '';

function appendNumber(number) {
  if(currentNumber === '0') currentNumber = '';
  currentNumber += number;
  updateDisplay();
}

function chooseOperation(op) {
  if(currentNumber === '') return;
  if(previousNumber !== '') compute();
  operation = op;
  previousNumber = currentNumber;
  currentNumber = '';
}

function compute() {
  let result;
  let prev = parseFloat(previousNumber);
  let curr = parseFloat(currentNumber);
  if(isNaN(prev) || isNaN(curr)) return;

  if(operation === '+') result = prev + curr;
  else if(operation === '-') result = prev - curr;

  currentNumber = result;
  operation = '';
  previousNumber = '';
  updateDisplay();
}

function updateDisplay() {
  display.value = currentNumber || '0';
}
