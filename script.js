git add const spellArea = document.getElementById("spellArea");
const generateButton = document.getElementById("generateButton");
const resetButton = document.getElementById("resetButton");
const ingredientsList = document.getElementById("ingredientsList");

// Variable to keep track of the countdown interval so it can be cleared
let countdownInterval;

// Function to generate a random RGB color
function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

generateButton.addEventListener("click", function() {
  // Clear any existing countdown interval if clicked again
  clearInterval(countdownInterval);

  // Disable button during countdown
  generateButton.disabled = true;

  // Clear previous background color during countdown
  spellArea.style.backgroundColor = "";

  let countdownValue = 3;
  spellArea.textContent = countdownValue;

  countdownInterval = setInterval(function() {
    countdownValue--;
    if (countdownValue > 0) {
      spellArea.textContent = countdownValue;
    } else {
      clearInterval(countdownInterval);

      // Randomly select an ingredient
      const items = ingredientsList.getElementsByTagName("li");
      const randomIndex = Math.floor(Math.random() * items.length);
      const chosenIngredient = items[randomIndex].textContent;

      // Display the selected ingredient
      spellArea.textContent = chosenIngredient;

      // Change background color to a random color using the style property
      spellArea.style.backgroundColor = getRandomColor();

      // Re-enable button
      generateButton.disabled = false;
    }
  }, 1000);
});

resetButton.addEventListener("click", function() {
  // Clear the countdown interval if it is running
  clearInterval(countdownInterval);

  // Clear the spell area text
  spellArea.textContent = "";

  // Reset the background color
  spellArea.style.backgroundColor = "";

  // Ensure the generate button is enabled
  generateButton.disabled = false;
});