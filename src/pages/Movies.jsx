import { useEffect, useState } from 'react';
import { getMovies } from '../Services/MovieApi';
import MovieCard from '../components/MovieCard';
import { useSearchParams } from 'react-router-dom';
function Movies({favourite,setFavourite}){
const[movies, setMovies]=useState([])
const[searchParams,setSearchParams]=useSearchParams()
const searchQuery=searchParams.get("search")
const[isSearching,setIsSearching]=useState(true)

  useEffect(() => {
  let timer;

  if (searchQuery) {
    setIsSearching(true);
    getMovies({
      type: "search",
      query: searchQuery,
    })
      .then((data) => {
        setMovies(data.results || []);
        timer = setTimeout(() => {
          setIsSearching(false);
        }, 2000);
      })
      .catch(() => {
        setMovies([]);
        setIsSearching(false);
      });
  } else {
    setIsSearching(false);
    getMovies({})
      .then((data) => {
        setMovies([...(data?.results || [])].sort(() => Math.random() - 0.5));
      })
      .catch(() => setMovies([]));
  }

  return () => {
    if (timer) clearTimeout(timer);
  };
}, [searchQuery]);

function headingChange() {
  if (isSearching) {
    return `search result for...${searchQuery}`;
  } else {
    return "Explore Movies";
  }
}


  return(
    <>
    <h2 className='text-lg font-semibold text-yellow-500 text-center' >{headingChange()} </h2>
    {searchQuery&& movies.length===0? <p className="text-center text-gray-500 mt-8">No movies found matching your search.</p> :""}
    <div className='grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4 md:gap-4 m-4'>
      
    {movies.map((movie)=>{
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
export default Movies