import { Link } from "react-router-dom";
import heartIcon from '../assets/image/heart.png';
function MovieCard({movie,favourite,setFavourite}){
  const isFavourite=favourite?.some((item)=> item.id===movie.id)
  const imageBaseUrl="https://image.tmdb.org/t/p/w154";
  function handleFavourite(event){
    event.preventDefault()
    event.stopPropagation()
    if(isFavourite){
      setFavourite(favourite.filter((item)=>item.id !==movie.id))
    } else if(!isFavourite){
      setFavourite([...favourite, movie])
    }
  }
  return(
    <>
    <Link to={`/movie/${movie.id}`} className=" block rounded-xl overflow-hidden shadow-lg bg-white dark:bg-gray-800 transition-color w-full p-3 space-y-2 hover:scale-105 hover:shadow-xl transition-all duration-300">
      {movie.poster_path ? (
        <img
        className=" w-full h-40 object-cover rounded-t-xl" 
          src={`${imageBaseUrl}${movie.poster_path}`} 
          alt={movie.title} 
        />
      ) : (
        <div className="no-image">No Image Available</div>
      )}
      <p className="text-lg font-heading font-bold text-gray-900 dark:text-white">{movie.title}</p>
      <p className=" font-inter text-sm text-gray-500 dark:text-gray-400">{movie.release_date}</p>
      <div className="flex justify-between">
      <p className="text-sm font-semibold 
      text-yellow-500">{movie.vote_average}</p>
      <button  onClick={handleFavourite}type="button" aria-label="Favorite" className={`p-1.5 rounded-full transition-colors duration-200 
    
  `}>

  <div
  role="img"
  aria-label="heart"
  className={`w-6 h-6 transition-colors duration-200 ${
    isFavourite ? "bg-red-300" : "bg-yellow-500"
  }`}
  style={{
    WebkitMaskImage: `url(${heartIcon})`,
    WebkitMaskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskImage: `url(${heartIcon})`,
    maskSize: "contain",
    maskRepeat: "no-repeat",
    maskPosition: "center",
  }}
/>
    </button>
    </div>
    </Link>
    </>
  )
}
export default MovieCard
