const generateButton = document.getElementById("generateButton");
const resetButton = document.getElementById("resetButton");
const spellArea = document.getElementById("spellArea");
const ingredientsList = document.getElementById("ingredientsList");

generateButton.addEventListener("click", startSpell);
resetButton.addEventListener("click", resetSpell);

function startSpell() {
    const ingredients = ingredientsList.getElementsByTagName("li");

    let countdown = 3;

    spellArea.textContent = "Preparing spell...";

    const timer = setInterval(() => {
        spellArea.textContent = countdown;
        countdown--;

        if (countdown < 0) {
            clearInterval(timer);
            generateSpell(ingredients);
        }
    }, 1000);
}

function generateSpell(ingredients) {
    const randomIndex = Math.floor(Math.random() * ingredients.length);
    const spell = ingredients[randomIndex].textContent;

    const colors = ["orange", "lightblue", "purple", "gold", "pink"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    spellArea.textContent = "✨ " + spell + " ✨";
    spellArea.style.backgroundColor = randomColor;
}

function resetSpell() {
    spellArea.textContent = "";
    spellArea.style.backgroundColor = "";
}