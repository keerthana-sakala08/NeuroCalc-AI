let historyList = [];

const display = document.getElementById("display");

const buttonsContainer = document.querySelector(".buttons");

const modeTitle = document.getElementById("modeTitle");

const modes = {

Standard: [

'7','8','9','/',
'4','5','6','*',
'1','2','3','-',
'0','.','=','+',
'%','(',')','C'

],

Scientific: [

'7','8','9','/',
'4','5','6','*',
'1','2','3','-',
'0','.','=','+',

'sin','cos','tan','log',
'√','π','e','^',
'%','(',')','C'

],

Logical: [

'7','8','9','/',
'4','5','6','*',
'1','2','3','-',
'0','.','=','+',

'AND','OR','NOT','XOR',
'%','(',')','C'

],

Algorithmic: [

'7','8','9','/',
'4','5','6','*',
'1','2','3','-',
'0','.','=','+',

'Prime','Fibonacci',
'Binary','Factorial',
'%','(',')','C'

],

Trigonometry: [

'7','8','9','/',
'4','5','6','*',
'1','2','3','-',
'0','.','=','+',

'sin','cos','tan',
'asin','acos','atan',

'π','√','(',')',
'%','C'

]

};

function createButtons(mode){

buttonsContainer.innerHTML = "";

modes[mode].forEach(btn => {

let button = document.createElement("button");

button.innerText = btn;

button.onclick = () => handleButton(btn);

buttonsContainer.appendChild(button);

});

}

function handleButton(value){

switch(value){

case '=':
calculate();
break;

case 'C':
clearDisplay();
break;

case 'sin':
appendValue('Math.sin(');
break;

case 'cos':
appendValue('Math.cos(');
break;

case 'tan':
appendValue('Math.tan(');
break;

case 'log':
appendValue('Math.log10(');
break;

case '√':
appendValue('Math.sqrt(');
break;

case 'π':
appendValue('Math.PI');
break;

case 'e':
appendValue('Math.E');
break;

case '^':
appendValue('**');
break;

case 'AND':
appendValue(' && ');
break;

case 'OR':
appendValue(' || ');
break;

case 'NOT':
appendValue(' ! ');
break;

case 'XOR':
appendValue(' ^ ');
break;

case 'Prime':

let num = prompt("Enter Number");

let prime = true;

for(let i=2;i<num;i++){

if(num%i===0){

prime = false;

}

}

display.value = prime ? "Prime" : "Not Prime";

addHistory(num + " => " + display.value);

break;

case 'Fibonacci':

let n = prompt("Enter Limit");

let a=0,b=1,fib="";

for(let i=0;i<n;i++){

fib += a + " ";

let temp = a+b;

a=b;

b=temp;

}

display.value = fib;

addHistory("Fibonacci => " + fib);

break;

case 'Binary':

let decimal = prompt("Enter Decimal");

let binary = Number(decimal).toString(2);

display.value = binary;

addHistory(decimal + " => " + binary);

break;

case 'Factorial':

let factNum = prompt("Enter Number");

let fact = 1;

for(let i=1;i<=factNum;i++){

fact *= i;

}

display.value = fact;

addHistory(factNum + "! = " + fact);

break;

default:
appendValue(value);

}

}

function appendValue(value){

display.value += value;

}

function calculate(){

try{

let result = eval(display.value);

addHistory(display.value + " = " + result);

display.value = result;

}

catch{

display.value = "Error";

}

}

function clearDisplay(){

display.value = "";

}

function addHistory(item){

historyList.push(item);

localStorage.setItem("history", JSON.stringify(historyList));

updateHistory();

}

function updateHistory(){

let history = document.getElementById("history");

history.innerHTML = "";

historyList.forEach(item => {

let li = document.createElement("li");

li.innerText = item;

history.appendChild(li);

});

}

function clearHistory(){

historyList = [];

localStorage.removeItem("history");

updateHistory();

}

window.onload = () => {

let saved = localStorage.getItem("history");

if(saved){

historyList = JSON.parse(saved);

updateHistory();

}

createButtons("Scientific");

};

function toggleMenu(){

document.getElementById("sidebar").classList.toggle("active");

}

function setMode(mode){

modeTitle.innerText = mode + " Mode";

createButtons(mode);

}