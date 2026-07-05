const apiKey = "7f8ca7fa";

const searchBtn = document.getElementById("searchBtn");
const movieInput = document.getElementById("movieInput");
const movieResult = document.getElementById("movieResult");

searchBtn.addEventListener("click", searchMovie);

async function searchMovie() {

    const movieName = movieInput.value.trim();

    if (movieName === "") {
        movieResult.innerHTML = `<p class="error">Please enter a movie name.</p>`;
        return;
    }

    const url = `https://www.omdbapi.com/?apikey=${apiKey}&t=${movieName}`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === "False") {
            movieResult.innerHTML = `<p class="error">${data.Error}</p>`;
            return;
        }

        movieResult.innerHTML = `
            <div class="movie-card">
                <img src="${data.Poster}" alt="${data.Title}">
                <div class="movie-details">
                    <h2>${data.Title}</h2>
                    <p><strong>Year:</strong> ${data.Year}</p>
                    <p><strong>Released:</strong> ${data.Released}</p>
                    <p><strong>Genre:</strong> ${data.Genre}</p>
                    <p><strong>IMDb Rating:</strong> ${data.imdbRating}</p>
                    <p><strong>Director:</strong> ${data.Director}</p>
                    <p><strong>Actors:</strong> ${data.Actors}</p>
                    <p><strong>Plot:</strong> ${data.Plot}</p>
                </div>
            </div>
        `;

    } catch (error) {

        movieResult.innerHTML = `<p class="error">Unable to fetch movie details.</p>`;

    }

}