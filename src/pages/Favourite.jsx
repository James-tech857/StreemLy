import MovieCard from "../components/MovieCard"
function Favourite({favourite,setFavourite}){
  return(
    <>
    <h2 className="text-lg text-center font-semibold 
      text-yellow-500">my favourite movies</h2>
    <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4 md:gap-4 m-4">
    {favourite.map((movie)=>{
      return(
        <div key={movie.id}>
          <MovieCard movie={movie} favourite={favourite} setFavourite={setFavourite} />
        </div>
      )
    })}
    
    </div>
    
    </>
  )
}
export default Favourite