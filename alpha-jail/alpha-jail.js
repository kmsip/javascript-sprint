// create zones dynamically
const outside = document.createElement("div");
outside.classList.add("zone", "outside");

const inside = document.createElement("div");
inside.classList.add("zone", "inside");

document.body.appendChild(outside);
document.body.appendChild(inside);


// ============================
// STATE
// ============================

let mouseX = 0;
let mouseY = 0;
let currentCharacter = null;


// ============================
// MOUSE MOVE (ONLY ONE LISTENER)
// ============================

document.addEventListener("mousemove", function (event) {
    mouseX = event.clientX;
    mouseY = event.clientY;

    if (!currentCharacter) return;

    const jailRect = inside.getBoundingClientRect();
    const centerX = mouseX;
    const centerY = mouseY;

    const insideJail = centerX >= jailRect.left &&
        centerX <= jailRect.right &&
        centerY >= jailRect.top &&
        centerY <= jailRect.bottom;

    // Already trapped
    if (currentCharacter.classList.contains("trapped")) {
        if (!insideJail) {
            currentCharacter.classList.remove("follow");
            currentCharacter = null;
            return;
        }
    } else if (insideJail) {
        // Newly entered jail
        currentCharacter.classList.add("trapped");
    }

    // Move character if following
    if (currentCharacter.classList.contains("follow")) {
        currentCharacter.style.left = (centerX - 20) + "px";
        currentCharacter.style.top = (centerY - 20) + "px";
    }
});

// ============================
// KEYBOARD
// ============================

document.addEventListener("keydown", function (event) {

    if (event.key >= "a" && event.key <= "z") {
        createCharacter(event.key);
    }

    if (event.key === "Escape") {
        removeAllCharacters();
    }
});


// ============================
// CREATE CHARACTER
// ============================

function createCharacter(letter) {
    if (currentCharacter) currentCharacter.classList.remove("follow");

    const div = document.createElement("div");
    div.classList.add("character", "follow");
    div.textContent = letter;

    document.body.appendChild(div);
    currentCharacter = div;

    // Position box so center = pointer
    currentCharacter.style.left = (mouseX - 20) + "px";
    currentCharacter.style.top = (mouseY - 20) + "px";

    // Check if pointer (center) is inside jail
    const jailRect = inside.getBoundingClientRect();
    const centerX = mouseX;
    const centerY = mouseY;

    if (centerX >= jailRect.left &&
        centerX <= jailRect.right &&
        centerY >= jailRect.top &&
        centerY <= jailRect.bottom) {
        // pointer inside → immediately trapped
        currentCharacter.classList.add("trapped");
    }
}

// ============================
// POSITION UPDATE
// ============================

function updateCharacterPosition() {
    if (!currentCharacter) return;

    currentCharacter.style.left = (mouseX - 20) + "px";
    currentCharacter.style.top = (mouseY - 20) + "px";
}


// ============================
// JAIL CHECK
// ============================

function checkIfInsideJail() {
    if (!currentCharacter) return;

    const jailRect = inside.getBoundingClientRect();

    const insideJail =
        mouseX > jailRect.left &&
        mouseX < jailRect.right &&
        mouseY > jailRect.top &&
        mouseY < jailRect.bottom;

    if (insideJail) {
        currentCharacter.classList.add("trapped");
    } else {
        if (currentCharacter.classList.contains("trapped")) {
            currentCharacter.classList.remove("follow");
            currentCharacter = null;
        }
    }
}


// ============================
// REMOVE ALL
// ============================

function removeAllCharacters() {
    document.querySelectorAll(".character").forEach(char => char.remove());
    currentCharacter = null;
}