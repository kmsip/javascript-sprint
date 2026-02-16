function getTotalFromShoppingBasket(array) {
    const sum = array.reduce(
        (accumulator, currentValue) => accumulator + currentValue.price,
        0,);
    return sum;
}

const shoppingBasket = [
    { name: "Apple", price: 2.5 },
    { name: "Banana", price: 1.5 },
    { name: "Orange", price: 3 },
    { name: "Mango", price: 4 },
]

console.log(getTotalFromShoppingBasket(shoppingBasket))

function getAverageAge(array) {
    if (array.length === 0) return 0;

    const sum = array.reduce(
        (accumulator, currentValue) => accumulator + currentValue.age,
        0,);
    const avg = sum / array.length;
    return avg;
}

const people = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 35 },
    { name: "David", age: 40 },
]

console.log(getAverageAge(people))

function concatenateObjects(array) {
    return array.reduce((acc, current) => {
        const { key, value } = current;

        if (!acc[key]) {
            acc[key] = [];
        }

        acc[key].push(value);

        return acc;
    }, {});

}

const objects = [
    { key: "a", value: 1 },
    { key: "b", value: 2 },
    { key: "a", value: 3 },
    { key: "c", value: 4 },
    { key: "b", value: 5 },
]

console.log(concatenateObjects(objects))