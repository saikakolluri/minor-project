const apiKey = "b34bff2a2d87cbb00ad039d29cf6de12";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        weatherResult.innerHTML = `<p class="error">Please enter a city name.</p>`;
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            weatherResult.innerHTML = `<p class="error">${data.message}</p>`;
            return;
        }

        weatherResult.innerHTML = `
            <div class="weather-card">
                <h2>${data.name}, ${data.sys.country}</h2>
                <p><strong>🌡 Temperature:</strong> ${data.main.temp} °C</p>
                <p><strong>☁ Weather:</strong> ${data.weather[0].main}</p>
                <p><strong>💧 Humidity:</strong> ${data.main.humidity}%</p>
                <p><strong>💨 Wind Speed:</strong> ${data.wind.speed} m/s</p>
            </div>
        `;

    } catch (error) {

        weatherResult.innerHTML = `<p class="error">Unable to fetch weather data.</p>`;

    }
}