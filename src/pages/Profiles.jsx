import { useNavigate } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import streemly from "../assets/image/streemly.jpg";
import profile from "../assets/image/profile.webp"

function Profiles({ favourite = [], setFavourite }) {
  const navigate = useNavigate();

  // Pull exact details saved during SignUp
  const name = localStorage.getItem("name") || "StreemLy User";
  const email = localStorage.getItem("email") || "No email provided";

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      {/* User Info Card */}
      <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-6 shadow-md flex flex-col sm:flex-row items-center gap-6 border border-gray-200 dark:border-gray-700">
        {/* Avatar with User Initial */}
        <div className="w-24 h-24 rounded-full bg-red-600 text-white flex items-center justify-center text-4xl font-bold shrink-0 shadow-md">
          {/* {name.charAt(0).toUpperCase()} */}
          <img src={profile} alt="u" className="dark:invert" />
        </div>

        {/* Sign Up Details */}
        <div className="flex-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
            <img src={streemly} alt="StreemLy" className="w-5 h-5 rounded" />
            <p className="font-bold">Streem<span className=" text-red-600">Ly
            </span> </p>
            
          </div>

          <h1 className="text-2xl md:text-3xl font-bold">{name}</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">{email}</p>

          {/* Favourite Count Badge */}
          <div className="mt-4 inline-flex items-center gap-2 bg-white dark:bg-gray-700 px-4 py-1.5 rounded-lg shadow-sm">
            <span className="text-lg font-bold text-yellow-500">
              {favourite.length}
            </span>
            <span className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-300">
              Saved Favourites
            </span>
          </div>
        </div>
      </div>

      {/* User's Favourite Movies */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold text-yellow-500 mb-4">
          My Favourite Movies
        </h2>

        {favourite.length === 0 ? (
          <div className="text-center py-12 bg-gray-100 dark:bg-gray-800 rounded-xl">
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              You haven't added any favourite movies yet.
            </p>
            <button
              onClick={() => navigate("/Movies")}
              className="px-5 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-500 transition cursor-pointer"
            >
              Explore Movies
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4 md:gap-4">
            {favourite.map((movie) => (
              <div key={movie.id}>
                <MovieCard
                  movie={movie}
                  favourite={favourite}
                  setFavourite={setFavourite}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Profiles;
