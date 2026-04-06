const { fares } = require('./data.js');

// 1. GROUP BY VEHICLE TYPE
const groupedByVehicle = fares.reduce((acc, fare) => {
    if (!acc[fare.vehicleType]) acc[fare.vehicleType] = [];
    acc[fare.vehicleType].push(fare);
    return acc;
}, {});

console.log("\n🚗 Grouped by Vehicle Type:");
console.log(groupedByVehicle);

// 2. LOOKUP BY ROUTE
const lookupByRoute = fares.reduce((acc, fare) => {
    const key = `${fare.from}-${fare.to}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(fare);
    return acc;
}, {});

console.log("\n🗺 Lookup by Route:");
console.log(lookupByRoute);

// 3. PRICE STATISTICS BY VEHICLE TYPE
const priceStats = {};
Object.entries(groupedByVehicle).forEach(([type, fares]) => {
    const prices = fares.map(f => f.price);
    priceStats[type] = {
        min: Math.min(...prices),
        max: Math.max(...prices),
        average: Math.round(prices.reduce((a, b) => a + b, 0) / prices.length)
    };
});

console.log("\n📊 Price Statistics by Vehicle Type:");
console.log(priceStats);