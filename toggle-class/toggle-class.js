const content = document.createElement("div");
content.classList.add("content");
content.id = "content";

document.body.appendChild(content);

const p = document.createElement("p");
p.textContent = "code";
content.appendChild(p);


// nupud
const controls = document.createElement("div");
content.classList.add("controls");

const boldButton = document.createElement("button");
boldButton.textContent = "B";
boldButton.id = "bold";

boldButton.addEventListener("click", function () {
    p.classList.toggle("bold");
})

const italicButton = document.createElement("button");
italicButton.textContent = "I";
italicButton.id = "italic";

italicButton.addEventListener("click", function () {
    p.classList.toggle("italic");
})

const underlineButton = document.createElement("button");
underlineButton.textContent = "U";
underlineButton.id = "underline";

underlineButton.addEventListener("click", function () {
    p.classList.toggle("underline");
})

const highlightButton = document.createElement("button");
highlightButton.textContent = "Highlight";
highlightButton.id = "highlight";

highlightButton.addEventListener("click", function () {
    content.classList.toggle("highlight");
})

controls.appendChild(boldButton);
controls.appendChild(italicButton);
controls.appendChild(underlineButton);
controls.appendChild(highlightButton);

document.body.appendChild(controls);
