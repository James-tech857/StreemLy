import Navbar from './components/Navbar';
import { Routes, Route, useLocation} from 'react-router-dom';
import Home from './pages/Home';
import Movies from './pages/Movies';
import Favourite from './pages/Favourite';
import About from './pages/About';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import MovieDetails from './pages/movieDetails';
import Profiles from './pages/Profiles'; 
import Settings from './pages/Settings';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import TrendingMovies from './components/TrendingMovies';
import PopularMovies from './components/PopularMovies';
function App() {
  const location=useLocation()
  const navigate=useNavigate()
 const authPages = ['/login', '/signup'];
  // const hideNavbarRoutes = ['/login', '/signup', '/profiles', '/settings'];
  const hideNavbarRoutes = ['/login', '/signup', '/settings'];

  
  const currentPath = location.pathname.toLowerCase();
  const hideNavbar = hideNavbarRoutes.includes(currentPath);
  const isAuthPage = authPages.includes(currentPath);

const[light, setLight]=useState(localStorage.getItem("light")||"light");
// useEffect(() => {
//   const isLoggedIn = localStorage.getItem("isLoggedIn");
//   const isAuthPage = hideNavbarBoth.includes(location.pathname.toLowerCase());

//   if (!isLoggedIn && !isAuthPage) {
//     navigate('/SignUp');
//   }
// }, [location.pathname, navigate]);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn && !isAuthPage) {
      navigate('/SignUp');
    }
  }, [location.pathname, navigate, isAuthPage]);

 useEffect(()=>{
  localStorage.setItem("light", light)
 },[light])
 function Theme(){
  setLight((theme)=>{
  if(theme==="light"){
    return "dark";
  }else{
    return "light";
  }
})
 }
  // const[favourite, setFavourite]=useState([])
   const[favourite, setFavourite]=useState(JSON.parse(localStorage.getItem("favourite"))||[]);
 useEffect(()=>{
  localStorage.setItem("favourite", JSON.stringify(favourite))
 },[favourite])
  return (
        <div
      className={
        isAuthPage
          ? "dark bg-gray-800 text-white min-h-screen"
          : `${light} bg-white text-black dark:bg-gray-700 dark:text-white min-h-screen`
      }
    >

    {!hideNavbar &&(<Navbar theme={Theme} favourite={favourite} setFavourite={setFavourite} />
    )}
    <Routes>
    <Route path='/SignUp' element={<SignUp />} />
    <Route path='/Login' element={<Login />} />
    <Route path='/' element={<Home />} />
    <Route path='/Movies' element={<Movies  favourite={favourite} setFavourite={setFavourite} />}  />
    <Route path='/Favourite'   element={<Favourite  favourite={favourite} setFavourite={setFavourite} />} /> 
    <Route path='/About' element={<About />} />
    <Route path='/movie/:id' element={<MovieDetails />} />
    <Route path="/TrendingMovies" element={<TrendingMovies />} />
    <Route path="/PopularMovies" element={<PopularMovies />} />
    <Route path='/Profiles' element={<Profiles favourite={favourite} setFavourite={setFavourite} />} />
    <Route path='/Settings' element={<Settings light={light} theme={Theme} setFavourite={setFavourite} />} />
    </Routes>
    </div>
  )
}

export default App
