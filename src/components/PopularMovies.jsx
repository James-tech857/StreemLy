import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMovies } from "../Services/MovieApi";

function PopularMovies({ popular }) {
  const [movies, setMovies] = useState(popular || []);
  const imageBaseUrl = "https://image.tmdb.org/t/p/w500";

  useEffect(() => {
    // 1. If Home.jsx already passed popular movies, use them
    if (popular && popular.length > 0) {
      setMovies(popular);
      return;
    }

    // 2. If visited directly as a standalone route, fetch using MovieApi
    getMovies({
      type: "popular",
    })
      .then((data) => {
        setMovies(data?.results || []);
      })
      .catch(() => setMovies([]));
  }, [popular]);

  return (
    <>
      <h3 className="font-bold p-2">Popular Movies</h3>
      <div className="flex gap-6 overflow-x-auto px-4 mb-8">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="shrink-0 space-y-2 hover:scale-105 hover:shadow-xl transition-all duration-300"
          >
            <Link to={`/movie/${movie.id}`}>
              <img
                src={`${imageBaseUrl}${movie.backdrop_path}`}
                alt={movie.title}
                className="object-cover w-40 h-20 lg:w-64 lg:h-36 rounded-lg"
              />
            </Link>
            <p className="text-sm font-heading font-bold text-gray-900 dark:text-white">
              {movie.title}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {movie.release_date}
            </p>
            <p className="text-sm font-semibold text-yellow-500">
              {movie.vote_average}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

export default PopularMovies;
