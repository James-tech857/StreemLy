import cinematic from '../assets/image/cinematic.jpg';
import cinematic_vission from '../assets/image/cinematic_vission.jpg';
import Avengers from '../assets/image/Avengers.jpg';
import batman from '../assets/image/batman.jpg';
import iron_man from '../assets/image/iron_man.jpg';
import spider_man from '../assets/image/spider_man.webp';
import  Fantastic from '../assets/image/Fantastic.jpg';
import devices from '../assets/image/devices.jpg';
import react from '../assets/image/react.png';
import react_router from '../assets/image/react_router.png';
import javascript from '../assets/image/javascript.png';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import talwind from '../assets/image/talwind.png';
import TMDB from '../assets/image/TMDB.jpg';
import portfolio from '../assets/image/portfolio.webp';
import github from '../assets/image/github.png';
import Tech_James from '../assets/image/Tech_James.jpg';
import { useState } from 'react';
function About(){
  const[loading, isLoading]=useState('')
  const navigate=useNavigate()


  function Explore(){
    isLoading("Loading...!")
    setTimeout(()=>navigate('/Movies'),2000)
  }
  return(
    <div className='w-full overflow-hidden'>
    <section className='relative min-h-[80vh] overflow-hidden flex flex-col justify-center'>
       <img src={`${cinematic}`} alt="" className='absolute inset-0 w-full h-full object-cover rounded-lg ' /> 
       <div className='absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent'>
    </div>

    <div className=" relative flex flex-col items-start   px-6 md:px-16 gap-4 z-10 h-full">
      <h3 className='text-sm bg-[radial-gradient(circle,#fc2626_80%,#000000_100%)] px-2 py-1 shadow-lg shadow-[0_0_15px_rgba(0,0,0,0.1) transition-all duration-300 ease-out hover:scale-[1.03] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(220,38,38,0.4)] active:scale-95 rounded-lg text-white'>WELCOME TO STREEMLY</h3>

      <h1 className='text-2xl font-bold text-white'>Discover Movies.</h1>
      <h2 className='text-xl  font-bold text-[#ff0909]'>Experience Stories</h2>
      <p className="text-gray-300 max-w-xs text-sm">StreemLy is your destination for discovering greate movies, exploring stories and finding your next favourite film</p>
      <button className='bg-red-600 p-2 rounded-lg hover:bg-red-700 text-white cursor-pointer' onClick={Explore}>Explore Movies</button>
      {loading &&(
        <p className=' absolute z-50 m-auto top-20 left-50 font-bold text-red-600 bg-white p-4 text-lg rounded-lg'>{loading}</p>
      )}
    </div>
    </section>

  <section className='flex flex-col md:flex-row text-white inset-0 w-full h-auto md:h-full p-2 gap-4 dark:bg-gray-800'>
      <img src={`${cinematic_vission}`} alt="" className='w-full md:w-62 h-48 md:h-42 lg:w-auto lg:h-60 object-cover rounded-xl' />
      <div className='flex flex-col lg:space-y-10 md:p-4 p-2 h-auto md:h-42 lg:h-60 gap-2 w-full'>
        <h2 className='text-2xl font-bold  text-gray-800 dark:text-white'> <span className=' border-b-4 border-red-600'>Our</span> Mission</h2>
        <p className='dark:text-gray-400 text-sm lg:text-base  text-gray-800 '>
          At StreemLy, our mission is simple: to bring the world of movies closer to you. <span className='md:block'>We aim to provide an easy, enjoyable and personalized streaming experience</span>
           for every movie lover,anywhere. anytime. 
        </p>
      </div>
    </section>

    <section className='flex flex-col md:flex-row text-white w-full h-auto md:h-full p-2 gap-4 md:gap-8 dark:bg-gray-800 '>
      <div className='text-sm lg:text-base w-full md:w-100'>
          <ul className="list-disc pl-6 marker:text-red-500 marker:text-2xl">
          <h2 className='text-2xl font-bold  text-gray-800 dark:text-white'> <span className=' border-b-4 border-red-600'>What</span> You Can Do</h2>
        <li className='dark:text-gray-400  text-gray-800 '>Browse a vast collection of movies</li>
        <li className='dark:text-gray-400  text-gray-800 '>search and discover trending titles</li>
        <li className='dark:text-gray-400  text-gray-800 '>Add to you favourites</li>
        <li className='dark:text-gray-400  text-gray-800 '>Enjoy a seamless streaming experience</li>
          </ul> 
      </div>

  <div className="flex flex-wrap sm:flex-nowrap flex-1 gap-2 justify-center md:justify-end py-4 px-2 ">
  <img
    src={Avengers}
    alt="Avengers"
    className="w-24 sm:w-26 lg:w-40 h-32 sm:h-26 lg:h-64 object-cover rounded-lg -skew-x-6 transition-transform duration-300 hover:scale-105 hover:skew-x-0 "
  />
  <img
    src={batman}
    alt="Batman"
    className="w-24 sm:w-26 lg:w-40 h-32 sm:h-26 lg:h-64 object-cover rounded-lg -skew-x-6 transition-transform duration-300 hover:scale-105 hover:skew-x-0"
  />
  <img
    src={iron_man}
    alt="Iron Man"
    className="w-24 sm:w-26 lg:w-40 h-32 sm:h-26 lg:h-64 object-cover rounded-lg -skew-x-6 transition-transform duration-300 hover:scale-105 hover:skew-x-0"
  />
  <img
    src={spider_man}
    alt="Spider-Man"
    className="w-24 sm:w-26 lg:w-40 h-32 sm:h-26 lg:h-64 object-cover rounded-lg -skew-x-6 transition-transform duration-300 hover:scale-105 hover:skew-x-0"
  />
  <img
    src={Fantastic}
    alt="Fantastic Four"
    className="w-24 sm:w-26 lg:w-40 h-32 sm:h-26 lg:h-64 object-cover rounded-lg -skew-x-6 transition-transform duration-300 hover:scale-105 hover:skew-x-0"
  />
  </div>
  </section>

  <section className='flex flex-col md:flex-row text-white inset-0 w-full h-auto md:h-full p-2 gap-4 dark:bg-gray-800'>
    <img src={`${devices}`} alt="" className='w-full md:w-56 h-48 md:h-42 lg:w-[900px] lg:h-60 object-cover rounded-xl' />
      <div className=' flex flex-col lg:space-y-1 md:p-4 p-2 h-auto md:h-42 lg:h-60 gap-2 w-full'>
        <h2 className='text-2xl font-bold  text-gray-800 dark:text-white'> <span className=' border-b-4 border-red-600'>Tech</span>nology Behind StreemLy</h2>
        <p className='text-sm lg:text-base  text-gray-800 dark:text-gray-400'>
          StreemLy is built with modern technologies including:
        </p>
        <div className='flex flex-wrap gap-4 md:gap-8 relative'>
          <div className='flex items-center gap-1 hover:bg-gray-300 dark:hover:bg-gray-900 border  border-gray-800 px-1 py-0.5 rounded-xl shadow-lg relative z-50'>
            <img src={`${react}`} alt="react" className='w-6 h-6 object-cover rounded-xl' />
            <p className='text-xs  text-gray-800 dark:text-white'>React</p>
          </div>

          <div className='flex items-center gap-1 hover:bg-gray-300 dark:hover:bg-gray-900 border  border-gray-800 px-1 py-0.5 rounded-xl shadow-lg relative z-50'>
            <img src={`${javascript}`} alt="javascript" className='w-6 h-6 object-cover rounded-xl' />
            <p className='text-xs  text-gray-800 dark:text-white'>Javascript</p>
          </div>

          <div className='flex items-center gap-1 hover:bg-gray-300 dark:hover:bg-gray-900 border  border-gray-800 px-1 py-0.5 rounded-xl shadow-lg relative z-50'>
            <img src={`${talwind}`} alt="talwind" className='w-6 h-6 object-cover rounded-xl' />
            <p className='text-xs  text-gray-800 dark:text-white'>Talwind</p>
          </div>

          <div className='flex items-center gap-1 hover:bg-gray-300 dark:hover:bg-gray-900 border  border-gray-800 px-1 py-0.5 rounded-xl shadow-lg relative z-50'>
            <img src={`${react_router}`} alt="react_router" className='w-6 h-6 object-cover rounded-xl' />
            <p className='text-xs  text-gray-800 dark:text-white shadow-lg relative z-50'>React Router</p>
          </div>

          <div className='flex items-center gap-1 hover:bg-gray-300 dark:hover:bg-gray-900 border  border-gray-800 px-1 py-0.5 rounded-xl shadow-lg relative z-50'>
            <img src={`${TMDB}`} alt="TMDB api" className='w-6 h-6 object-cover rounded-xl' />
            <p className='text-xs  text-gray-800 dark:text-white'>TMDB API</p>
          </div>
        </div>
      </div>
  </section>

<section className='flex flex-col-reverse  md:flex-row text-white w-full h-auto md:h-full p-2 gap-4 md:gap-8 dark:bg-gray-800'>
      <div className='text-sm w-full md:w-100 space-y-4'>
          
          <h2 className='text-2xl font-bold  text-gray-800 dark:text-white'> <span className=' border-b-4 border-red-600'>Meet</span> The Developer</h2>
          <p className=' text-gray-800 dark:text-gray-400'>
           Hi, i'm James, a passionate Frontend Developer from Nigeria. <span className='block'>I built StreemLy to combine my love for movies and technology </span> 
          </p> 
          <div className='flex gap-4 w-98'>
            <a href="https://github.com/James-tech857/" target="_blank" 
             rel="noopener noreferrer">
             <div className='flex items-center gap-2 hover:bg-gray-300 dark:hover:bg-gray-900 border  border-gray-800 px-2 py-1 rounded-xl shadow-lg relative z-50'>
            <img src={`${github}`} alt="react_router" className='w-6 h-6 object-cover rounded-xl dark:invert' />
            <p className='text-sm  text-gray-800 dark:text-white'>GitHub</p>
          </div>
            </a>

          <div className='flex items-center gap-2 hover:bg-gray-300 dark:hover:bg-gray-900 border  border-gray-800 px-2 py-1 rounded-xl shadow-lg relative z-50'>
            <img src={`${portfolio}`} alt="react_router" className='w-6 h-6 object-cover rounded-full' />
            <p className='text-sm text-gray-800 dark:text-white'> My Portfolio</p>
          </div>
          </div>
      </div>

  <div className='flex justify-end w-full overflow-hidden'>
    <img
    src={Tech_James}
    alt="Owner"
    className='w-full  md:w-full h-76 md:h-44  lg:w-[64%] object-cover  object-[50%_68%]   lg:h-82  rounded-xl'/>
  </div>
  </section>
    </div>
  )
}
export default About