function getElementsByTag(htmlTag) {
    return document.querySelectorAll(htmlTag);
}

function getElementsByClassName(className) {
    return document.querySelectorAll('.' + className); //sest classi nimed algavad punktiga!!
}

function getElementById(elementId) {
    const element = document.getElementById(elementId);
    return element === null ? undefined : element;
}

function getElementsByAttribute(name, value) { // näiteks [name="email"], slp ka nurksulud vaja panna
    if (value === undefined) {
        return document.querySelectorAll('[' + name + ']');
    } else {
        return document.querySelectorAll('[' + name + '="' + value + '"]');
    }
}