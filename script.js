
// Create an object `movie` with properties: `title`, `director`, `releaseYear`, and `rating`
let movie = {
  title: "Inception",
  director: "Christopher Nolan",
  releaseYear: 2010,
  rating: 9,
  isWatched: false, 

  // Method to return summary
  getSummary: function () {
    return `${this.title} (${this.releaseYear}), directed by ${this.director}, rated ${this.rating}/10`;
  }
};

// Add/Update new property isWatched
movie.isWatched = true;

// Test the sibgle movies object
console.log(movie.getSummary()); 
console.log("Watched:", movie.isWatched);

// Create an array of movies
let movies = [
  movie,
  {
    title: "AI Developer",
    director: "Abdullahi Badrudeen",
    releaseYear: 2010,
    rating: 8.7,
    isWatched: true,
    getSummary: function () {
      return `${this.title} (${this.releaseYear}), directed by ${this.director}, rated ${this.rating}/10`;
    }
  },
  {
    title: "My Life",
    director: "Saka Idris",
    releaseYear: 2020,
    rating: 7.5,
    isWatched: false,
    getSummary: function () {
      return `${this.title} (${this.releaseYear}), directed by ${this.director}, rated ${this.rating}/10`;
    }
  }
];

// Function to show only movies with rating ≥ 8
function showTopMovies(movies) {
  movies.forEach(function (i) {
    if (i.rating >= 8) {
      console.log(i.getSummary());
    }
  });
}

console.log("Movies with rating ≥ 8:");
showTopMovies(movies);
