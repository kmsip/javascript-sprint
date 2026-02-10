function getFirstElement(value) {
    if (value.length === 0) {
        return undefined;
    }
    return value[0];
}

function getLastElement(value) {
    if (value.length === 0) {
        return undefined;
    }

    return value[value.length - 1];
}

function getElementByIndex(value, index) {
    if (value.length === 0) {
        return undefined;
    }

    return value[index];
}