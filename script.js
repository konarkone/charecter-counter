const textInput = document.getElementById("textInput");
const totalDisplay = document.getElementById("total");
const remainingDisplay = document.getElementById("remaining");

const maxLimit = 100;

// Event : user types
textInput.addEventListener("input", () => {
  // get current text
  let text = textInput.value;
  // count character
  let totalChars = text.length;
  //    calculate remaining
  let remainingChars = maxLimit - totalChars;

  // update UI
  totalDisplay.textContent = totalChars;
  remainingDisplay.textContent = `${remainingChars} remaining`;

  // color logic
  if (remainingChars <= 10) {
    remainingDisplay.style.color = "red";
  } else {
    remainingDisplay.style.color = "black";
  }
});
