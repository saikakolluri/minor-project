const weatherBtn = document.getElementById("weatherBtn");
const movieBtn = document.getElementById("movieBtn");

const weatherResult = document.getElementById("weatherResult");
const movieResult = document.getElementById("movieResult");

const WEATHER_API_KEY = "YOUR_OPENWEATHER_API_KEY";
const MOVIE_API_KEY = "YOUR_OMDB_API_KEY";

// Weather App
weatherBtn.addEventListener("click", async () => {
    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        weatherResult.innerHTML = `<p class="error">Please enter a city name.</p>`;
        return;
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
        );

        const data = await response.json();

        if (data.cod != 200) {
            weatherResult.innerHTML = `<p class="error">${data.message}</p>`;
            return;
        }

        weatherResult.innerHTML = `
            <div class="weather-card">
                <h3>${data.name}, ${data.sys.country}</h3>
                <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
                <p><strong>Condition:</strong> ${data.weather[0].main}</p>
                <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
                <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
            </div>
        `;
    } catch (error) {
        weatherResult.innerHTML = `<p class="error">Something went wrong.</p>`;
    }
});

// Movie App
movieBtn.addEventListener("click", async () => {
    const movie = document.getElementById("movieInput").value.trim();

    if (movie === "") {
        movieResult.innerHTML = `<p class="error">Please enter a movie name.</p>`;
        return;
    }

    try {
        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${MOVIE_API_KEY}&t=${movie}`
        );

        const data = await response.json();

        if (data.Response === "False") {
            movieResult.innerHTML = `<p class="error">${data.Error}</p>`;
            return;
        }

        movieResult.innerHTML = `
            <div class="movie-card">
                <img src="${data.Poster}" alt="${data.Title}">
                <div class="movie-details">
                    <h3>${data.Title}</h3>
                    <p><strong>Year:</strong> ${data.Year}</p>
                    <p><strong>Released:</strong> ${data.Released}</p>
                    <p><strong>Rating:</strong> ${data.imdbRating}</p>
                    <p><strong>Genre:</strong> ${data.Genre}</p>
                    <p><strong>Plot:</strong> ${data.Plot}</p>
                </div>
            </div>
        `;
    } catch (error) {
        movieResult.innerHTML = `<p class="error">Something went wrong.</p>`;
    }
});