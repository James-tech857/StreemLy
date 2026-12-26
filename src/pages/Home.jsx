import { useEffect, useState } from "react";
import HeroSection from "../components/HeroSection";
import { getMovies } from "../Services/MovieApi";
import TrendingMovies from "../components/TrendingMovies";
import PopularMovies from "../components/PopularMovies";
import Footer from "../components/Footer";
function Home(){
  const[featureMovie,setFeatureMovie]=useState(null)
  const[trend,setTrend]=useState([])
  const[popular,setPopular]=useState([])
  const trendingIds = new Set(trend.map((movie) => movie.id));
  const uniquePopular = popular.filter((movie) => !trendingIds.has(movie.id));
  useEffect(()=>{
    // getMovies({}).then((data)=>setFeatureMovie(data.results[0]||null)).catch(()=>setFeatureMovie(null))

  // getMovies({}).then((data)=>setFeatureMovie(data.results[Math.floor(Math.random()*data.results.length)]||null)).catch(()=>setFeatureMovie(null))
    // useEffect(() => {
    getMovies({})
      .then((data) => {
        const list = data?.results || [];
        setFeatureMovie(list[Math.floor(Math.random() * list.length)] || null);
      })
      .catch(() => setFeatureMovie(null));
  },[])

  useEffect(()=>{
    getMovies({
      type:"trending",
      trending:"week",
    }).then((data)=>setTrend([...(data?.results || [])].sort(() => Math.random() - 0.5))
      )
.catch(()=>setTrend([]))
  },[])

  useEffect(()=>{
    getMovies({
      type:"popular",
    }).then((data)=>setPopular([...(data?.results || [])].sort(() => Math.random() - 0.5))).catch(()=>setPopular([]))
  },[])
  
  return(
    <>
    {/* <h2>welcome to Movie App</h2> */}
    {featureMovie? <HeroSection  movie={featureMovie} /> :null}
    <TrendingMovies trend={trend} />
    <PopularMovies popular={uniquePopular} />
    <Footer />
    </>
  )
}
export default Home