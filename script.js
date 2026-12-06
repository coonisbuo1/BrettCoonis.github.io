// ======================================
// MOVIE DATABASE
// ======================================

const movies = [

    // ACTION MOVIES
    { name: "The Avengers", genre: "action" },
    { name: "Spider-Man", genre: "action" },
    { name: "John Wick", genre: "action" },
    { name: "The Dark Knight", genre: "action" },
    { name: "Black Panther", genre: "action" },
    { name: "Iron Man", genre: "action" },
    { name: "Top Gun: Maverick", genre: "action" },
    { name: "Fast and Furious", genre: "action" },
    { name: "Mission Impossible", genre: "action" },
    { name: "The Hunger Games", genre: "action" },
    { name: "Godzilla Minus One", genre: "action" },

    // COMEDY MOVIES
    { name: "The Hangover", genre: "comedy" },
    { name: "Home Alone", genre: "comedy" },
    { name: "Shrek", genre: "comedy" },
    { name: "Mean Girls", genre: "comedy" },
    { name: "Grown Ups", genre: "comedy" },
    { name: "Superbad", genre: "comedy" },
    { name: "The Mask", genre: "comedy" },
    { name: "Elf", genre: "comedy" },
    { name: "Legally Blonde", genre: "comedy" },
    { name: "Mrs. Doubtfire", genre: "comedy" },

    // HORROR MOVIES
    { name: "The Conjuring", genre: "horror" },
    { name: "Scream", genre: "horror" },
    { name: "IT", genre: "horror" },
    { name: "The Nun", genre: "horror" },
    { name: "A Quiet Place", genre: "horror" },
    { name: "The Ring", genre: "horror" },
    { name: "Insidious", genre: "horror" },
    { name: "Halloween", genre: "horror" },
    { name: "Smile", genre: "horror" },

    // ROMANCE MOVIES
    { name: "The Notebook", genre: "romance" },
    { name: "Titanic", genre: "romance" },
    { name: "La La Land", genre: "romance" },
    { name: "The Fault in Our Stars", genre: "romance" },
    { name: "10 Things I Hate About You", genre: "romance" },
    { name: "To All the Boys I've Loved Before", genre: "romance" },
    { name: "The Kissing Booth", genre: "romance" },
    { name: "Five Feet Apart", genre: "romance" },
    { name: "Crazy Rich Asians", genre: "romance" },
    { name: "Anyone But You", genre: "romance" },

    // ANIMATION MOVIES
    { name: "Toy Story", genre: "animation" },
    { name: "Finding Nemo", genre: "animation" },
    { name: "The Lion King", genre: "animation" },
    { name: "Frozen", genre: "animation" },
    { name: "Inside Out", genre: "animation" },
    { name: "Moana", genre: "animation" },
    { name: "The Incredibles", genre: "animation" },
    { name: "Despicable Me", genre: "animation" },
    { name: "Kung Fu Panda", genre: "animation" },
    { name: "Coco", genre: "animation" }

];


// ======================================
// GET HTML ELEMENTS
// ======================================

const movieInput = document.getElementById("movieInput");
const genreSelect = document.getElementById("genreSelect");

const chooseBtn = document.getElementById("chooseBtn");
const randomBtn = document.getElementById("randomBtn");
const resetBtn = document.getElementById("resetBtn");

const result = document.getElementById("result");
const suggestions = document.getElementById("suggestions");


// ======================================
// RANDOM MOVIE FUNCTION
// ======================================

function getRandomMovie(movieList) {

    if (movieList.length === 0) {
        return null;
    }

    const randomIndex = Math.floor(
        Math.random() * movieList.length
    );

    return movieList[randomIndex];

}


// ======================================
// AUTOCOMPLETE FUNCTION
// ======================================

function showSuggestions() {

    const input = movieInput.value.toLowerCase().trim();

    suggestions.innerHTML = "";

    if (input === "") {
        return;
    }

    // Find movies matching the input and genre
    const matches = movies.filter(function(movie) {

        return movie.name.toLowerCase().includes(input) &&
        (genreSelect.value === "all" ||
         movie.genre === genreSelect.value);

    });

    // Display matching suggestions
    matches.forEach(function(movie) {

        const suggestion = document.createElement("div");

        suggestion.textContent = movie.name;
        suggestion.classList.add("suggestion");

        // Fill input when suggestion is clicked
        suggestion.addEventListener("click", function() {

            movieInput.value = movie.name;

            suggestions.innerHTML = "";

        });

        suggestions.appendChild(suggestion);

    });

}


// ======================================
// CHOOSE MOVIE FUNCTION
// ======================================

function chooseMovie() {

    const movieName = movieInput.value.trim().toLowerCase();
    const selectedGenre = genreSelect.value;

    // Filter movies by genre
    const filteredMovies = movies.filter(function(movie) {

        return selectedGenre === "all" ||
               movie.genre === selectedGenre;

    });

    // Search for a specific movie
    if (movieName !== "") {

        const searchedMovie = filteredMovies.find(function(movie) {

            return movie.name.toLowerCase() === movieName;

        });

        if (searchedMovie) {

            result.textContent =
                "You entered: " + searchedMovie.name +
                "! It matches your selected genre.";

        } else {

            result.textContent =
                "Movie not found in this genre! Try another name or genre.";

        }

        suggestions.innerHTML = "";

        return;

    }

    // Pick a random movie from selected genre
    const selectedMovie = getRandomMovie(filteredMovies);

    if (selectedMovie !== null) {

        result.textContent =
            "You should watch: " + selectedMovie.name + "!";

    } else {

        result.textContent = "No movies found!";

    }

}


// ======================================
// RANDOM MOVIE BUTTON FUNCTION
// ======================================

// Picks from ALL movies, ignoring the genre selector
function randomMovie() {

    const selectedMovie = getRandomMovie(movies);

    if (selectedMovie !== null) {

        result.textContent =
            "Your random movie is: " + selectedMovie.name + "!";

    }

    // Clear the input and suggestions
    movieInput.value = "";
    suggestions.innerHTML = "";

}


// ======================================
// RESET FUNCTION
// ======================================

function resetPage() {

    movieInput.value = "";

    genreSelect.value = "all";

    suggestions.innerHTML = "";

    result.textContent = "Your movie will appear here!";

}


// ======================================
// EVENT LISTENERS
// ======================================

// Autocomplete while typing
movieInput.addEventListener("input", showSuggestions);

// Update suggestions when genre changes
genreSelect.addEventListener("change", showSuggestions);

// Choose button
chooseBtn.addEventListener("click", chooseMovie);

// Random movie button
randomBtn.addEventListener("click", randomMovie);

// Reset button
resetBtn.addEventListener("click", resetPage);

// Close suggestions when clicking outside
document.addEventListener("click", function(event) {

    if (!event.target.closest(".autocomplete-container")) {

        suggestions.innerHTML = "";

    }

});