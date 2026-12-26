import { getMovies } from "../Services/MovieApi";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function MovieDetails() {
  const imageBaseUrl = "https://image.tmdb.org/t/p/w500";
  const { id } = useParams();
  const navigate = useNavigate();
  const [movieDetail, setMovieDetail] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setIsPlaying(false);
    getMovies({
      type: "details",
      movieId: id,
    }).then((data) => setMovieDetail(data));
  }, [id]);

  // Extract official YouTube trailer from the already-fetched videos array
  const videos = movieDetail?.videos?.results || [];
  const trailer =
    videos.find((vid) => vid.site === "YouTube" && vid.type === "Trailer") ||
    videos.find((vid) => vid.site === "YouTube");

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      {/* Back Button */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 font-semibold text-sm rounded-lg transition cursor-pointer"
      >
        ← Back
      </button>

      {!movieDetail ? (
        <p className="text-center py-10 font-semibold">Loading movie details...</p>
      ) : (
        <div className="space-y-4">
          {/* Poster or Active Video Player */}
          {isPlaying && trailer ? (
            <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
              <button
                type="button"
                onClick={() => setIsPlaying(false)}
                className="absolute top-3 right-3 z-10 bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-3 py-1.5 rounded-lg cursor-pointer"
              >
                ✕ Close Video
              </button>
              <iframe
                className="w-full h-full"
                // src={`https://youtube.com{trailer.key}?autoplay=1`}
                src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                title={movieDetail.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="relative">
              <img
                src={`${imageBaseUrl}${movieDetail.poster_path}`}
                className="w-full h-96 object-cover rounded-xl shadow-lg"
                alt={movieDetail.title}
              />
              {trailer && (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-2.5 rounded-full shadow-xl flex items-center gap-2 transition cursor-pointer"
                >
                  <span>▶</span>
                  <span>Play Trailer</span>
                </button>
              )}
            </div>
          )}

          {/* Movie Info */}
          <h1 className="text-2xl md:text-3xl font-bold text-center text-yellow-500">
            {movieDetail.title}
          </h1>

          <div className="flex justify-center items-center gap-4 text-sm font-bold">
            <span className="text-gray-500 dark:text-gray-400">
              {movieDetail.release_date}
            </span>
            <span className="text-yellow-500">
              ★ {movieDetail.vote_average?.toFixed(1)}
            </span>
          </div>

          <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
            {movieDetail.overview}
          </p>

          {!trailer && (
            <p className="text-center text-sm text-gray-500 dark:text-gray-400 pt-2">
              No trailer available for this movie.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default MovieDetails;
