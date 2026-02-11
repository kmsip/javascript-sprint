function filterOutOddNumbers(numberArray) {
    const result = numberArray.filter((number) => number % 2 === 0);
    return result;
}

function filterObjectsByNameLength(peopleArray, maxLength) {
    const result = peopleArray.filter((person) => person.name.length <= maxLength);
    return result;
}

function compoundFilter(productArray) {
    const result = productArray.filter((product) => product.code.length > 5
        && !product.category.includes("special")
        && product.price > 50
        && product.location !== "Underground");
    return result;
}

const objects = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" }
]

console.log(filterObjectsByNameLength(objects, 5))

const products = [
    {
        code: "ABC123",
        category: "electronics",
        price: 75,
        location: "Store",
    },
    {
        code: "XYZ456",
        category: "clothing",
        price: 30,
        location: "Mall",
    },
    {
        code: "PQR789",
        category: "special items",
        price: 60,
        location: "Underground",
    },
    {
        code: "LMN012",
        category: "accessories",
        price: 90,
        location: "Street",
    },
]

console.log(compoundFilter(products))

