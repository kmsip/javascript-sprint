function calculateFines(data) {
    const array = JSON.parse(data);

    const result = array.reduce((acc, [make, model, reg, year, fuel]) => {

        let fine = 0;
        if (year < 2000) {
            fine = 20;
        }

        if (fuel === "diesel" && year < 2015) {
            fine = Math.max(fine, 10);
        }

        if (fine > 0) {
            acc.totalFines += fine;

            acc.cars.push({
                reg: reg,
                year: year,
                fuel: fuel,
                fine: fine
            });
        }
        return acc;
    }, { totalFines: 0, cars: [] });

    return JSON.stringify(result);
}

const carData = '[["Toyota", "Camry", "ABC123", 2014, "diesel"], ["Ford", "Focus", "XYZ456", 1999, "petrol"]]'

console.log(calculateFines(carData))