function convert2DArrayToObjectArray(array) {
    const result = array.map(({ key, value }) => ({ [key]: value }))
    return result
}

const data = [
    ["name", "Alice"],
    ["age", 30],
    ["city", "New York"],
];

console.log(convert2DArrayToObjectArray(data))

function convertArrayOfObjectsToStrings(array) {
    const result = array.map()
}

function concatenateStrings(array, maxLength) {
    const filteredArray = array.map(string => string.length > maxLength)
}