
function generatePackingList(startDate, endDate, forecast) {
    const start = new Date(startDate);
    const end = new Date(endDate);

    const days = (end - start) / (1000 * 60 * 60 * 24) + 1;

    if (!forecast || forecast.length === 0) {
        throw new Error("No weather forecast available.");
    }

    const packingList = [];


    packingList.push(`${days} pairs of underwear`);
    packingList.push(`${days} pairs of socks`);
    packingList.push(`${days} shirts`);
    packingList.push("Toothbrush");
    packingList.push("Toothpaste");
    packingList.push("Deodorant");
    packingList.push("Phone charger");
    packingList.push("Comfortable shoes");


    let highestTemp = forecast[0].highTemp;
    let lowestTemp = forecast[0].lowTemp;
    let highestRainChance = 0;

    for (let i = 0; i < forecast.length; i++) {
        if (forecast[i].highTemp > highestTemp) {
            highestTemp = forecast[i].highTemp;
        }

        if (forecast[i].lowTemp < lowestTemp) {
            lowestTemp = forecast[i].lowTemp;
        }

        if (forecast[i].chanceOfRain > highestRainChance) {
            highestRainChance = forecast[i].chanceOfRain;
        }
    }


    if (highestTemp >= 80) {
        packingList.push("Shorts");
        packingList.push("Sunglasses");
        packingList.push("Sunscreen");
    }


    if (lowestTemp < 60) {
        packingList.push("Sweatshirt");
        packingList.push("Long pants");
    }

    if (lowestTemp < 40) {
        packingList.push("Winter coat");
        packingList.push("Gloves");
        packingList.push("Warm hat");
    }

    if (highestRainChance >= 40) {
        packingList.push("Umbrella");
        packingList.push("Rain jacket");
    }

    return packingList;
}

module.exports = { generatePackingList };
