// create letters, select A
const letterContainer = document.createElement("div");
letterContainer.classList.add("letter-container");

for (let i = 65; i <= 90; i++) {
    const letter = document.createElement("div");
    letter.classList.add("letter");

    const char = String.fromCharCode(i);
    letter.textContent = char;
    letter.id = char.toLowerCase();

    if (i === 65) {
        letter.classList.add("selected");
    }

    const index = i - 65;

    letter.addEventListener("click", function () {
        letters[selectedIndex].classList.remove("selected");
        selectedIndex = index;
        letters[selectedIndex].classList.add("selected");
        letters[selectedIndex].style.fontSize = fontSizes[selectedIndex] + "px";
    });

    letterContainer.appendChild(letter);
}

document.body.appendChild(letterContainer);

// initialize selected letter
const letters = document.querySelectorAll(".letter");
let selectedIndex = 0;

let currentFontSize = 14;
let fontSizes = new Array(26).fill(14);


// create and add buttons
const buttonContainer = document.createElement("div");
buttonContainer.classList.add("button-container");

const prevButton = document.createElement("button");
prevButton.textContent = "<";
prevButton.id = "prev";

prevButton.addEventListener("click", function () {
    letters[selectedIndex].classList.remove("selected");
    selectedIndex = (selectedIndex - 1 + 26) % 26;
    letters[selectedIndex].classList.add("selected");
    letters[selectedIndex].style.fontSize = fontSizes[selectedIndex] + "px";

});

const nextButton = document.createElement("button");
nextButton.textContent = ">";
nextButton.id = "next";

nextButton.addEventListener("click", function () {
    letters[selectedIndex].classList.remove("selected");
    selectedIndex = (selectedIndex + 1) % 26;
    letters[selectedIndex].classList.add("selected");
    letters[selectedIndex].style.fontSize = fontSizes[selectedIndex] + "px";

});

const decreaseButton = document.createElement("button");
decreaseButton.textContent = "-";
decreaseButton.id = "decrease";

decreaseButton.addEventListener("click", function () {
    if (fontSizes[selectedIndex] > 10) {
        fontSizes[selectedIndex] -= 2;
        letters[selectedIndex].style.fontSize = fontSizes[selectedIndex] + "px";
    }
});

const increaseButton = document.createElement("button");
increaseButton.textContent = "+";
increaseButton.id = "increase";

increaseButton.addEventListener("click", function () {
    if (fontSizes[selectedIndex] < 26) {
        fontSizes[selectedIndex] += 2;
        letters[selectedIndex].style.fontSize = fontSizes[selectedIndex] + "px";
    }
});

buttonContainer.appendChild(prevButton);
buttonContainer.appendChild(nextButton);
buttonContainer.appendChild(decreaseButton);
buttonContainer.appendChild(increaseButton);

document.body.appendChild(buttonContainer);