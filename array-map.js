function convert2DArrayToObjectArray(array) {
    const result = array.map(([key, value]) => ({ [key]: value }))
    return result
}

const data = [
    ["name", "Alice"],
    ["age", 30],
    ["city", "New York"],
];

console.log(convert2DArrayToObjectArray(data))

function convertArrayOfObjectsToStrings(array) {
    return array.map(obj => {
        return Object.entries(obj)
            .map(([key, value]) => {
                const capitalizedKey =
                    key[0].toUpperCase() + key.slice(1);

                return `${capitalizedKey}: ${value}`;
            })
            .join(", ");
    });
}


const objects = [
    { name: "Alice", age: 30, city: "New York" },
    { name: "Bob", age: 25, city: "Los Angeles" },
]

console.log(convertArrayOfObjectsToStrings(objects))

function concatenateStrings(array, maxLength) {
    return array.map(string => {
        if (string.length > maxLength) {
            return string.slice(0, maxLength) + "...";
        }
        else {
            return string;
        }
    })
}

const strings = ["apple", "banana", "kiwi", "orange", "pineapple"];

console.log(concatenateStrings(strings, 5))