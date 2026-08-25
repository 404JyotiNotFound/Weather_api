const API_KEY = "c170556e46624739847155439262508";

async function getWeather() {

    const cityInput = document.getElementById("cityInput");
    const city = cityInput.value.trim();

    const error = document.getElementById("error");

    if (city === "") {
        showError("Please enter a city name.");
        return;
    }

    error.style.display = "none";

    try {

        const url =
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=yes`;

        const response = await fetch(url);

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || "Unable to get weather data.");
        }

        displayWeather(data);

    } catch (err) {

        console.error(err);

        showError(
            "City not found. Please enter a valid city name."
        );
    }
}


function displayWeather(data) {

    // Location
    document.getElementById("city").textContent =
        data.location.name;

    document.getElementById("country").textContent =
        `${data.location.region ? data.location.region + ", " : ""}${data.location.country}`;

    // Weather icon
    document.getElementById("weatherIcon").src =
        "https:" + data.current.condition.icon;

    document.getElementById("weatherIcon").alt =
        data.current.condition.text;

    // Temperature
    document.getElementById("temperature").textContent =
        Math.round(data.current.temp_c);

    // Condition
    document.getElementById("condition").textContent =
        data.current.condition.text;

    // Humidity
    document.getElementById("humidity").textContent =
        data.current.humidity + "%";

    // Wind
    document.getElementById("wind").textContent =
        data.current.wind_kph + " km/h";

    // Feels like
    document.getElementById("feelsLike").textContent =
        Math.round(data.current.feelslike_c) + "°C";

    // Last updated
    document.getElementById("updated").textContent =
        "Last updated: " + data.current.last_updated;
}


function showError(message) {

    const error = document.getElementById("error");

    error.textContent = message;

    error.style.display = "block";
}


// Press Enter to search

document.getElementById("cityInput").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        getWeather();
    }

});