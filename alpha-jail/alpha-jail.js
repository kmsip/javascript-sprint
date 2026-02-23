// mouse movement

let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", function (event) {
    mouseX = event.clientX;
    mouseY = event.clientY;

    if (currentCharacter) {
        currentCharacter.style.left = mouseX - 20 + "px";
        currentCharacter.style.top = mouseY - 20 + "px";
    }

    let jail = document.querySelector(".inside");
    let jailRect = jail.getBoundingClientRect();

    if (currentCharacter) {

        if (
            mouseX > jailRect.left &&
            mouseX < jailRect.right &&
            mouseY > jailRect.top &&
            mouseY < jailRect.bottom
        ) {
            currentCharacter.classList.add("trapped");
        }
    }

    if (currentCharacter) {

        let insideJail =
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
});

// keyboard press

let currentCharacter = null;

document.addEventListener("keydown", function (event) {

    if (event.key >= "a" && event.key <= "z") {
        createCharacter(event.key);
    }

    if (event.key === "Escape") {
        removeAllCharacters();
    }
});

// create character

function createCharacter(letter) {

    // detach old character
    if (currentCharacter) {
        currentCharacter.classList.remove("follow");
    }

    let div = document.createElement("div");
    div.classList.add("character", "follow");
    div.textContent = letter;

    document.body.appendChild(div);

    currentCharacter = div;
}

// remove everything 

function removeAllCharacters() {
    let all = document.querySelectorAll(".character");
    all.forEach(function (char) {
        char.remove();
    });
    currentCharacter = null;
}