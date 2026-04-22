//initialization
const sequentialBtn = document.getElementById("sequential");
const randomBtn = document.getElementById("random");
const reverseBtn = document.getElementById("reverse");
let surnameInput = document.getElementById("surname");
let fontSelect = document.getElementById("font");
let outputDiv = document.getElementById("output");
let colorSelect = document.getElementById("color"); 
let fontSizeInput = document.getElementById("font-size");

function blendSurname() {
  clearOutput();
  let surname = surnameInput.value.trim();
  let font = fontSelect.value;
  let color = colorSelect.value;
  let fontSize = fontSizeInput.value || 16;

  const letters = surname.split("");

  letters.forEach((letter, index) => {
    const span = document.getElementById("span");
    span.textContent = letter;
    span.style.fontFamily = font;
    span.style.color = color;
    span.style.fontSize = fontSize + "px";
    span.style.position = "absolute";

    if (sequentialBtn.checked) {
      span.style.left = (15 * (index + 1)) + "px";
      span.style.top = (15 * (index + 1)) + "px";
    } else if (reverseBtn.checked) {
      span.style.left = (15 * (letters.length - index)) + "px";
      span.style.top = (15 * (letters.length - index)) + "px";
    } else if (randomBtn.checked) {
      span.style.left = Math.floor(Math.random() * 300) + "px";
      span.style.top = Math.floor(Math.random() * 100) + "px";
    }

    outputDiv.appendChild(span);
  });
}
//removes output
function clearOutput() {
  outputDiv.innerHTML = "";
}

