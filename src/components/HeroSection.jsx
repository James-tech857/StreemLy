import { Link } from "react-router-dom";
function HeroSection({movie}){
  const imageBaseUrl="https://image.tmdb.org/t/p/w1280";
  // function viewDetail(){
    
  // }
return(
  <div className="relative overflow-hidden h-screen">
    <img src={`${imageBaseUrl}${movie.backdrop_path}`} 
      alt={movie.title}  className=" absolute object-cover inset-0 w-full h-full"/>
      
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent">
      </div>

      <div className="relative z-10 flex flex-col justify-center h-full px-6 md:px-16 max-w-2xl text-white">
        <h2 className="text-4xl md:text-6xl font-bold  text-yellow-600 mb-4">{movie.title}</h2>
      <p className="text-gray-200 text-sm md:text-base leading-relaxed max-w-xl mb-4">{movie.overview}</p>
      <p className="text-yellow-500 font-semibold text-lg mb-6">{movie.vote_average}</p>
      <div>
    <Link to={`/movie/${movie.id}`}>
      <button className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold cursor-pointer">view Detail</button>
      </Link>
      </div>
      
      </div>
  </div>
)
}
export default HeroSection