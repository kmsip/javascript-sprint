function sumNestedArray(arr) {
    return arr
        .flat(Infinity)                 // 1. Flatten everything
        .filter(item => typeof item === "number") // 2. Keep only numbers
        .reduce((sum, num) => sum + num, 0);       // 3. Add them up
}


console.log(sumNestedArray([10, [5, "broken", 3], [[2, 4], "empty"]]))