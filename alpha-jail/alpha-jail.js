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
    const jailLeft = jailRect.left;

    const centerInsideJail = mouseX >= jailLeft;

    // If already trapped
    if (currentCharacter.classList.contains("trapped")) {

        // If center leaves jail → lock at border
        if (!centerInsideJail) {

            // Clamp center to border
            currentCharacter.style.left = (jailLeft - 20) + "px";
            currentCharacter.style.top = (mouseY - 20) + "px";

            currentCharacter.classList.remove("follow");
            currentCharacter = null;
            return;
        }

        // Still inside jail → follow normally
        currentCharacter.style.left = (mouseX - 20) + "px";
        currentCharacter.style.top = (mouseY - 20) + "px";
        return;
    }

    // Not trapped yet
    if (centerInsideJail) {
        currentCharacter.classList.add("trapped");
    }

    // Follow pointer
    if (currentCharacter.classList.contains("follow")) {
        currentCharacter.style.left = (mouseX - 20) + "px";
        currentCharacter.style.top = (mouseY - 20) + "px";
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

    if (currentCharacter) {
        currentCharacter.classList.remove("follow");
    }

    const div = document.createElement("div");
    div.classList.add("character", "follow");
    div.textContent = letter;

    document.body.appendChild(div);

    currentCharacter = div;

    updateCharacterPosition();
    checkIfInsideJail();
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