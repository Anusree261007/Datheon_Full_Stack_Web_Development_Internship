
const API_KEY = "51aa3123a634e7bb72184fab6f92c54a";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const weatherInfo = document.getElementById("weatherInfo");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

function getWeatherIcon(condition) {
    condition = condition.toLowerCase();

    if (condition.includes("clear")) return "☀️";
    if (condition.includes("cloud")) return "☁️";
    if (condition.includes("rain")) return "🌧️";
    if (condition.includes("drizzle")) return "🌦️";
    if (condition.includes("thunderstorm")) return "⛈️";
    if (condition.includes("snow")) return "❄️";
    if (condition.includes("mist") || condition.includes("fog")) return "🌫️";

    return "🌤️";
}

async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name!";
        weatherInfo.style.display = "none";
        return;
    }

    message.textContent = "Loading weather data...";
    weatherInfo.style.display = "none";
    searchBtn.disabled = true;
    searchBtn.textContent = "Loading...";

    try {

        const currentURL =
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        const forecastURL =
            `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        const [currentResponse, forecastResponse] = await Promise.all([
            fetch(currentURL),
            fetch(forecastURL)
        ]);

        if (!currentResponse.ok || !forecastResponse.ok) {
            throw new Error("City not found or weather service unavailable!");
        }

        const currentData = await currentResponse.json();
        const forecastData = await forecastResponse.json();

        displayWeather(currentData);
        displayForecast(forecastData);

        message.textContent = "";
        weatherInfo.style.display = "block";

    } catch (error) {

        message.textContent = error.message;
        weatherInfo.style.display = "none";

    } finally {

        searchBtn.disabled = false;
        searchBtn.textContent = "Search";

    }
}

function displayWeather(data) {

    document.getElementById("cityName").textContent =
        data.name + ", " + data.sys.country;

    document.getElementById("temperature").textContent =
        Math.round(data.main.temp) + "°C";

    document.getElementById("weatherIcon").textContent =
        getWeatherIcon(data.weather[0].main);

    document.getElementById("description").textContent =
        data.weather[0].description;

    document.getElementById("humidity").textContent =
        data.main.humidity + "%";

    document.getElementById("wind").textContent =
        (data.wind.speed * 3.6).toFixed(1) + " km/h";

    document.getElementById("pressure").textContent =
        data.main.pressure + " hPa";

    changeBackground(data.weather[0].main);
}

function displayForecast(data) {

    const forecastContainer = document.getElementById("forecast");

    forecastContainer.innerHTML = "";

    const dailyForecast = {};

    data.list.forEach(item => {

        const date = item.dt_txt.split(" ")[0];

        if (!dailyForecast[date]) {
            dailyForecast[date] = item;
        }

    });

    const days = Object.values(dailyForecast).slice(0, 5);

    days.forEach(day => {

        const date = new Date(day.dt_txt);

        const dayName = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        const icon = getWeatherIcon(day.weather[0].main);

        const card = document.createElement("div");

        card.className = "forecast-card";

        card.innerHTML = `
            <h4>${dayName}</h4>
            <div class="icon">${icon}</div>
            <p>${Math.round(day.main.temp)}°C</p>
            <small>${day.weather[0].description}</small>
        `;

        forecastContainer.appendChild(card);

    });
}

function changeBackground(condition) {

    const body = document.body;

    condition = condition.toLowerCase();

    if (condition.includes("clear")) {
        body.style.background =
            "linear-gradient(135deg, #f6d365, #fda085)";
    }
    else if (condition.includes("rain") ||
             condition.includes("drizzle") ||
             condition.includes("thunderstorm")) {
        body.style.background =
            "linear-gradient(135deg, #485563, #29323c)";
    }
    else if (condition.includes("cloud")) {
        body.style.background =
            "linear-gradient(135deg, #757f9a, #d7dde8)";
    }
    else if (condition.includes("snow")) {
        body.style.background =
            "linear-gradient(135deg, #83a4d4, #b6fbff)";
    }
    else {
        body.style.background =
            "linear-gradient(135deg, #667eea, #764ba2)";
    }
}