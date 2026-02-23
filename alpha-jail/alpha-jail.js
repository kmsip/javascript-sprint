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

    const jailRect = inside.getBoundingClientRect();
    const centerX = mouseX;
    const centerY = mouseY;

    const insideJail =
        centerX >= jailRect.left &&
        centerX <= jailRect.right &&
        centerY >= jailRect.top &&
        centerY <= jailRect.bottom;

    // If there is an active character
    if (currentCharacter) {

        // If it is trapped and pointer leaves → detach permanently
        if (currentCharacter.classList.contains("trapped") && !insideJail) {
            currentCharacter.classList.remove("follow");
            currentCharacter = null;
            return;
        }

        // If it is not trapped and pointer enters jail → trap it
        if (!currentCharacter.classList.contains("trapped") && insideJail) {
            currentCharacter.classList.add("trapped");
        }

        if (currentCharacter.classList.contains("follow")) {

            let newCenterX = centerX;
            let newCenterY = centerY;

            // Clamp only if trapped
            if (currentCharacter.classList.contains("trapped")) {
                newCenterX = Math.min(
                    Math.max(newCenterX, jailRect.left + CHARACTER_SIZE / 2),
                    jailRect.right - CHARACTER_SIZE / 2
                );

                newCenterY = Math.min(
                    Math.max(newCenterY, jailRect.top + CHARACTER_SIZE / 2),
                    jailRect.bottom - CHARACTER_SIZE / 2
                );
            }

            currentCharacter.style.left = (newCenterX - CHARACTER_SIZE / 2) + "px";
            currentCharacter.style.top = (newCenterY - CHARACTER_SIZE / 2) + "px";
        }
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

const CHARACTER_SIZE = 40;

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

    // Check if pointer is inside jail
    if (centerX >= jailRect.left &&
        centerX <= jailRect.right &&
        centerY >= jailRect.top &&
        centerY <= jailRect.bottom) {

        // Trapped immediately
        currentCharacter.classList.add("trapped");

        // Clamp the character’s center inside jail
        centerX = Math.min(Math.max(centerX, jailRect.left), jailRect.right);
        centerY = Math.min(Math.max(centerY, jailRect.top), jailRect.bottom);
    }

    // Position character box so its center = pointer
    currentCharacter.style.left = (centerX - CHARACTER_SIZE / 2) + "px";
    currentCharacter.style.top = (centerY - CHARACTER_SIZE / 2) + "px";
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