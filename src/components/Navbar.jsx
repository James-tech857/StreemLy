import { useState, useRef,useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getMovies } from '../Services/MovieApi';
import MenuIcon from  '../assets/image/menu.svg'
import remove_menu from '../assets/remove_menu.svg'
import streemly from '../assets/image/streemly.jpg'
import heartIcon from '../assets/image/heart.png';
import dark_mode from '../assets/image/dark_mode.svg';
import light_mode from '../assets/image/light_mode.svg'
function Navbar({theme, favourite=[],setFavourite}){
  const[menuOpen, setMenuOpen]=useState(false)
  const[dropDown, setDropdown]=useState(false)
  const [showWelcome, setShowWelcome] = useState(false);
  const imageBaseUrl="https://image.tmdb.org/t/p/w500"
  const[input,setInput]=useState("")
  const[movie,setMovie]=useState([])
  const navRef = useRef(null);
  const buttonRef = useRef(null);
  const searchRef=useRef(null);
  const navigate=useNavigate();
  const userName=localStorage.getItem("name")
  const isLoggedIn=localStorage.getItem("isLoggedIn")

  // function handleLogout(){
  //   localStorage.removeItem("isLoggedIn")
  //   navigate('/Login')
  //   const [dropdownOpen, setDropdownOpen] = useState(false);

function handleLogout() {
  localStorage.removeItem("isLoggedIn");
  sessionStorage.removeItem("welcomeShown");
  setDropdown(false);
  closeMenu();
  navigate('/Login');
}

  // }

  function handleFavourite(event, selectedMovie) {
    event.preventDefault();
    event.stopPropagation();

    const alreadyFavourite = favourite.some((item) => item.id === selectedMovie.id);

    if (alreadyFavourite) {
      setFavourite(favourite.filter((item) => item.id !== selectedMovie.id));
    } else {
      setFavourite([...favourite, selectedMovie]);
    }
  }

  function Menu(){
    setMenuOpen((prev)=>!prev)
    
  }
  function closeMenu(){
    setMenuOpen(false)
  }

useEffect(() => {
  if (isLoggedIn && !sessionStorage.getItem("welcomeShown")) {
    setShowWelcome(true);
    sessionStorage.setItem("welcomeShown", "true");
  }
}, [isLoggedIn]);

useEffect(() => {
  if (!showWelcome) return;

  const timer = setTimeout(() => {
    setShowWelcome(false);
  }, 3000);

  return () => clearTimeout(timer);
}, [showWelcome]);



  useEffect(() => {
  if (movie.length === 0) return;

  function handleSearchClickOutside(event) {
    const clickedInsideSearch =
      searchRef.current && searchRef.current.contains(event.target);

    if (!clickedInsideSearch) {
      setMovie([]);
    }
  }

  document.addEventListener('mousedown', handleSearchClickOutside);
  return () => {
    document.removeEventListener('mousedown', handleSearchClickOutside);
  };
}, [movie.length]);


  useEffect(() => {
    if (!menuOpen) return;

    function handleClickOutside(event) {
      const clickedInsideNav = navRef.current && navRef.current.contains(event.target);
      const clickedButton = buttonRef.current && buttonRef.current.contains(event.target);

      if (!clickedInsideNav && !clickedButton) {
        closeMenu();
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);
  // function searchQuery(){
    useEffect(()=>{
      setMovie([])
      if(!input){
        return
      }
    getMovies({
      type:"search",
      query:input,
    }).then((data)=>setMovie(data.results||[])).catch(()=>setMovie([]))
     },[input])

     function handleInput(Event){
      setInput(Event.target.value)
     }
     
    function inputKey(Event){
    if(Event.key==="Enter"){
      if(!input.trim()){
          
          return
      };
      setMovie([])
      setInput("")
         navigate(`/Movies?search=${encodeURIComponent(input.trim())}`)
      }
      }
    useEffect(() => {
  if (!input.trim()) {
    setMovie([]);
    return;
  }

  const timer = setTimeout(() => {
    getMovies({
      type: "search",
      query: input,
    })
      .then((data) => setMovie(data.results || []))
      .catch(() => setMovie([]));
  }, 400);

  return () => clearTimeout(timer);
}, [input]);

  
  return(
    <>
    {showWelcome && (
  <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] bg-gray-900 text-white border border-red-600 px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3">
    <span className="font-bold text-base">
      Welcome back, <span className="text-red-500">{userName}</span>!
    </span>
  </div>
)}

    
    <div className='lg:h-42 shadow-lg '>
    <div className='flex justify-between md:justify-center p-4'>
     <div className='flex object-cover gap-2'>
      <img src={`${streemly}`} alt="" className='w-10 h-10 rounded-xl' />
      <h2 className='flex items-center font-bold text-2xl'>Streem <span className='text-red-600'>Ly</span></h2>
      </div>
    <button ref={buttonRef} type="button" onClick={Menu} className="md:hidden relative z-[60] hover:bg-gray-300 dark:hover:bg-gray-600 rounded-xl p-2">
  {menuOpen ? (
    <img src={remove_menu} alt="close" className="w-6 h-6 dark:brightness-0 dark:invert" />
  ) : (
    <img src={MenuIcon} alt="menu" className="w-6 h-6 dark:brightness-0 dark:invert" />
  )}
</button>

    </div>
    <div className='flex flex-col-reverse lg:flex-row justify-between m-4 flex-wrap items-center'>
  <div ref={searchRef} className='relative w-full md:w-auto shadow-lg'>
    <input type="search" value={input} onChange={handleInput} onKeyDown={inputKey} placeholder="search for your favourite movie" className='border dark:border-2  dark:border-gray-200 w-full pl-2
    py-1 md:w-92  mt-4 rounded-2xl dark:bg-gray-700 dark:text-white shadow-lg bg-gray-100 text-gray-900 placeholder:text-gray-500 border-gray-300 focus:bg-white focus:text-black focus:outline-none focus:ring-2 focus:ring-yellow-500  dark:placeholder:text-gray-400
'/>

    {movie.length> 0 &&(
      <div className="absolute  md:left-0 top-full mt-2 w-full md:w-96 max-h-96 overflow-y-auto bg-white dark:bg-gray-800 p-4  shadow-lg rounded-xl z-50 divide-y divide-gray-200 dark:divide-gray-700 object-cover">
    {movie.map((data)=>{
      const isFavourite = favourite.some((item) => item.id === data.id);
      return(
    <div key={data.id}>
      <Link to={`/movie/${data.id}`} onClick={() => { setInput(""); setMovie([]); }}>
        <img src={`${imageBaseUrl}${data.poster_path}`}
         className= "w-full h-40 object-cover rounded-xl" alt={data.title} />

        <h3 className="text-lg font-heading font-bold text-gray-900 dark:text-white">{data.title}</h3>
        <p className=" font-inter text-sm text-gray-500 dark:text-gray-400">{data.release_date}</p>

        <div className='flex justify-between'>
        <span className="text-sm font-semibold 
      text-yellow-500">{data.vote_average}</span>
      <button  onClick={(event) => handleFavourite(event, data)} type="button" aria-label="Favorite" className="p-1.5 rounded-full transition-colors duration-200">
      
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
    </div>
      )
    })}
    </div>
      )}
    
  </div>
      
  <nav  ref={navRef} className={`${menuOpen? "flex":"hidden"}
  w-62  md:w-auto md:flex-row md:flex gap-8 md:gap-30 lg:gap-6  justify-center absolute right-0 top-0 z-50 bg-white dark:bg-gray-700 p-4 shadow-lg rounded-lg  md:static lg:bg-white flex-wrap`}>
    
    <div className={` flex flex-col items-center md:flex-row md:flex gap-8 md:gap-16 lg:gap-12`}>
      <Link to='/' className='font-bold px-8 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg md:px-2 focus:border-b-2 border-red-600' onClick={closeMenu} >Home</Link>
      <Link to='/Movies' className='font-bold px-8 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg md:px-2 focus:border-b-2 border-red-600' onClick={closeMenu} >Movies</Link>
      <Link to='/Favourite' className='font-bold px-8 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg md:px-2 focus:border-b-2 border-red-600' onClick={closeMenu} >Favourites</Link>
      <Link to='/About' className='font-bold px-8 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg md:px-2 focus:border-b-2 border-red-600' onClick={closeMenu} >About</Link>
      <button onClick={theme} className='font-bold p-2 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg md:px-2 cursor-pointer' >
        <img src={dark_mode} alt="dark mode" className="w-6 h-6 block dark:hidden " />
        <img src={light_mode} alt="light mode" className=" dark:brightness-0 dark:invert w-6 h-6 hidden dark:block" />
      </button>
      <div className='relative'>
  {isLoggedIn ? (
    <>
      <button
        type="button"
        onClick={() => setDropdown((prev) => !prev)}
        className="flex items-center gap-2 font-bold px-3 py-1.5 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 cursor-pointer"
      >
        <span className="text-xs">{dropDown ? "▲" : "▼"}</span>
      </button>

      {dropDown && (
        <div className="absolute right-0 top-full mt-2 w-44 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg p-2 z-50 flex flex-col gap-1">
          <Link
            to="/Profiles"
            onClick={() => {
              setDropdown(false);
              closeMenu();
            }}
            className="px-3 py-2 rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            Profile
          </Link>

          <Link
            to="/Settings"
            onClick={() => {
              setDropdown(false);
              closeMenu();
            }}
            className="px-3 py-2 rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            Settings
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="text-left px-3 py-2 rounded-lg font-bold text-red-600 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer"
          >
            Logout
          </button>
        </div>
      )}
    </>
  ) : (
    <Link
      to="/Login"
      onClick={closeMenu}
      className="bg-red-600 text-white px-4 py-1.5 rounded-lg font-bold hover:bg-red-700"
    >
      Login
    </Link>
  )}
</div>

    </div>
    
  </nav>
    </div>
   </div>
    
    </>
  )
}
export default Navbar