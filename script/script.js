const numA = document.getElementById("numA");
const numB = document.getElementById("numB");
const btncalculate = document.getElementById("calculate");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const multiply = document.getElementById("multiply");
const divide = document.getElementById("divide");
let selectOperation = null;

plus.addEventListener("click", () => {
  selectOperation = "+";
});
minus.addEventListener("click", () => {
  selectOperation = "-";
});
multiply.addEventListener("click", () => {
  selectOperation = "*";
});
divide.addEventListener("click", () => {
  selectOperation = "/";
});

const calculate = () => {
  let result;
  if (selectOperation === "+") {
    result = Number(numA.value) + Number(numB.value);
  } else if (selectOperation === "-") {
    result = Number(numA.value) - Number(numB.value);
  } else if (selectOperation === "*") {
    result = Number(numA.value) * Number(numB.value);
  } else if (selectOperation === "/") {
    result = Number(numA.value) / Number(numB.value);
  }
  alert(`результат:  ${result}`);
};

btncalculate.addEventListener("click", calculate);

// function name() {
//   if (selectOperation === "-") {
//     const result = Number(numA.value) - Number(numB.value);
//     console.log(result);
//   }
// }
