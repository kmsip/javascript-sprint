function getValueFromKey(object, key) {
    return object[key];
}

function addKeyValuePairs(object, newPairs) {
    return {
        ...object,
        ...newPairs
    };
}