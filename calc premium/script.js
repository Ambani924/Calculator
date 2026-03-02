let display = document.getElementById("display");
let history = document.getElementById("history");
let memory = 0;

function appendValue(val) {
  if (display.innerText === "0") display.innerText = "";
  display.innerText += val;
}

function clearDisplay() {
  display.innerText = "0";
}

function calculate() {
  try {
    let result = eval(display.innerText);
    history.innerHTML += `<div>${display.innerText} = ${result}</div>`;
    display.innerText = result;
  } catch {
    display.innerText = "Error";
  }
}

function memoryStore() {
  memory = parseFloat(display.innerText) || 0;
}

function memoryRecall() {
  display.innerText += memory;
}

function memoryClear() {
  memory = 0;
}

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || ["+", "-", "*", "/", "."].includes(e.key)) {
    appendValue(e.key);
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    display.innerText = display.innerText.slice(0, -1) || "0";
  }
});

// Voice input
function startVoice() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert("Voice recognition not supported in this browser.");
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.onresult = (event) => {
    display.innerText = event.results[0][0].transcript;
  };
  recognition.start();
}

// Graphing example: plot y = sin(x)
function plotGraph() {
  let ctx = document.getElementById("graph").getContext("2d");
  ctx.clearRect(0, 0, 300, 150);
  ctx.beginPath();
  ctx.moveTo(0, 75);
  for (let x = 0; x < 300; x++) {
    let y = 75 - 50 * Math.sin(x * 0.05);
    ctx.lineTo(x, y);
  }
  ctx.stroke();
}
plotGraph();
