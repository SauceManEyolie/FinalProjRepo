
async function findCityCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
        throw new Error("Could not retrieve city information.");
    }

    if (!data.results || data.results.length === 0) {
        return null;
    }

    const location = data.results[0];

    return {
        name: location.name + ", " + location.country,
        latitude: location.latitude,
        longitude: location.longitude
    };
}

function getWeatherDescription(code) {
    if (code === 0) {
        return "Clear skies";
    } else if (code >= 1 && code <= 3) {
        return "Cloudy";
    } else if (code === 45 || code === 48) {
        return "Fog";
    } else if (code >= 51 && code <= 57) {
        return "Drizzle";
    } else if (code >= 61 && code <= 67) {
        return "Rain";
    } else if (code >= 71 && code <= 77) {
        return "Snow";
    } else if (code >= 80 && code <= 82) {
        return "Rain showers";
    } else if (code === 85 || code === 86) {
        return "Snow showers";
    } else if (code >= 95 && code <= 99) {
        return "Thunderstorm";
    } else {
        return "Unknown";
    }
}

async function getDailyForecast(latitude, longitude, startDate, endDate) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&start_date=${startDate}&end_date=${endDate}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&temperature_unit=fahrenheit&timezone=auto`;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok || !data.daily) {
        throw new Error("Could not retrieve weather forecast.");
    }

    const forecast = [];

    for (let i = 0; i < data.daily.time.length; i++) {
        forecast.push({
            date: data.daily.time[i],
            highTemp: data.daily.temperature_2m_max[i],
            lowTemp: data.daily.temperature_2m_min[i],
            chanceOfRain: data.daily.precipitation_probability_max[i],
            description: getWeatherDescription(data.daily.weather_code[i])
        });
    }

    return forecast;
}

module.exports = {
    findCityCoordinates,
    getDailyForecast
};
