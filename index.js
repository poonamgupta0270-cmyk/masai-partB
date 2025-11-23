let nums = [10, 3, 7, 20, 13, 2];
const squares = nums.map(n => n * n);
console.log("Squares:", squares);

function isPrime(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0) return false;
    for (let i = 3; i * i <= n; i +=2) {
        if (n % i === 0) return false;
    }
    return true;
}
const primes = nums.filter(isPrime);
console.log("Primes:", primes);

const sum = nums.reduce((acc, val) => acc + val, 0);
console.log("Sum:", sum);

const descending = [...nums].sort((a, b) => b - a);
console.log("Descending:", descending);

function displayCar() {
    console.log("This is a Car");
}
function displayTruck() {
    console.log("This is a Truck");
}
function displayBike() {
    console.log("This is a Bike");
}

function vehicleInfo(vehicleCategory, callbackFn) {
    console.log("Category;", vehicleCategory);
    callbackFn();
}


vehicleInfo("Car", displayCar);
vehicleInfo("Truck", displayTruck);
vehicleInfo("Bike", displayBike);
