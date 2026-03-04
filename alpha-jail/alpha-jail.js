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

const CHARACTER_SIZE = 40;
const BORDER_OFFSET = 1;   // 👈 NEW


// ============================
// MOUSE MOVE
// ============================

document.addEventListener("mousemove", function (event) {
    mouseX = event.clientX;
    mouseY = event.clientY;

    if (!currentCharacter) return;

    const jailRect = inside.getBoundingClientRect();
    const centerX = mouseX;
    const centerY = mouseY;

    const insideJail =
        centerX >= jailRect.left &&
        centerX <= jailRect.right &&
        centerY >= jailRect.top &&
        centerY <= jailRect.bottom;

    // If trapped and tries to leave → remove follow
    if (currentCharacter.classList.contains("trapped") && !insideJail) {
        currentCharacter.classList.remove("follow");
    }

    // If entering jail → trap
    if (!currentCharacter.classList.contains("trapped") && insideJail) {
        currentCharacter.classList.add("trapped");
    }

    if (currentCharacter.classList.contains("follow")) {
        let newCenterX = centerX;
        let newCenterY = centerY;

        if (currentCharacter.classList.contains("trapped")) {
            const HALF = CHARACTER_SIZE / 2;

            // 👇 UPDATED clamp with 1px offset
            newCenterX = Math.min(
                Math.max(newCenterX, jailRect.left + HALF + BORDER_OFFSET),
                jailRect.right - HALF - BORDER_OFFSET
            );

            newCenterY = Math.min(
                Math.max(newCenterY, jailRect.top + HALF + BORDER_OFFSET),
                jailRect.bottom - HALF - BORDER_OFFSET
            );
        }

        currentCharacter.style.left = (newCenterX - CHARACTER_SIZE / 2) + "px";
        currentCharacter.style.top  = (newCenterY - CHARACTER_SIZE / 2) + "px";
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
    document.querySelectorAll(".character.follow")
        .forEach(el => el.classList.remove("follow"));

    const div = document.createElement("div");
    div.classList.add("character", "follow");
    div.textContent = letter;
    document.body.appendChild(div);
    currentCharacter = div;

    const jailRect = inside.getBoundingClientRect();

    let centerX = mouseX;
    let centerY = mouseY;

    if (centerX >= jailRect.left &&
        centerX <= jailRect.right &&
        centerY >= jailRect.top &&
        centerY <= jailRect.bottom) {

        currentCharacter.classList.add("trapped");

        const HALF = CHARACTER_SIZE / 2;

        // 👇 UPDATED clamp with 1px offset
        centerX = Math.min(
            Math.max(centerX, jailRect.left + HALF + BORDER_OFFSET),
            jailRect.right - HALF - BORDER_OFFSET
        );

        centerY = Math.min(
            Math.max(centerY, jailRect.top + HALF + BORDER_OFFSET),
            jailRect.bottom - HALF - BORDER_OFFSET
        );
    }

    currentCharacter.style.left = (centerX - CHARACTER_SIZE / 2) + "px";
    currentCharacter.style.top  = (centerY - CHARACTER_SIZE / 2) + "px";
}


// ============================
// REMOVE ALL
// ============================

function removeAllCharacters() {
    document.querySelectorAll(".character").forEach(char => char.remove());
    currentCharacter = null;
}