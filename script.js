const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

/* --------------------
   BUTTON CLICK SUPPORT
-------------------- */
buttons.forEach(button => {
  button.addEventListener("click", () => {
    handleInput(button.innerText);
  });
});

/* --------------------
   KEYBOARD SUPPORT
-------------------- */
document.addEventListener("keydown", (e) => {
  if (
    (e.key >= "0" && e.key <= "9") ||
    "+-*/.".includes(e.key)
  ) {
    handleInput(e.key);
  }

  if (e.key === "Enter") {
    e.preventDefault();
    handleInput("=");
  }

  if (e.key === "Backspace") {
    handleInput("⌫");
  }

  if (e.key === "Escape") {
    handleInput("C");
  }
});

/* --------------------
   COMMON LOGIC
-------------------- */
function handleInput(value) {

  if (value === "C") {
    currentInput = "";
    display.value = "";
    return;
  }

  if (value === "⌫") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
    return;
  }

  if (value === "=") {
    try {
      currentInput = eval(currentInput).toString();
      display.value = currentInput;
    } catch {
      display.value = "Error";
      currentInput = "";
    }
    return;
  }

  // Prevent invalid operators
  const lastChar = currentInput.slice(-1);
  if ("+-*/".includes(lastChar) && "+-*/".includes(value)) {
    return;
  }

  currentInput += value;
  display.value = currentInput;
}
