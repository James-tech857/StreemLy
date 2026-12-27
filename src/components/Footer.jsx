import streemly from '../assets/image/streemly.jpg';
import yutube from '../assets/image/yutube.webp'
import twitter from '../assets/image/twitter.svg';
import instagram from '../assets/image/instagram.svg';
import facebook from '../assets/image/facebook.svg';
import { Link } from 'react-router-dom';
import { useState } from 'react';

function Footer() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(() => {
    return localStorage.getItem('streemly_subscribed') === 'true';
  });

  function handleEmail(e) {
    setEmail(e.target.value);
  }

  function handleSubscribe(e) {
    e.preventDefault();

    // If already subscribed, clicking again unsubscribes them
    if (isSubscribed) {
      setIsSubscribed(false);
      localStorage.removeItem('streemly_subscribed');
      setMessage('');
      return;
    }

    // Otherwise, subscribe the user and save to localStorage
    if (email.trim()) {
      setIsSubscribed(true);
      localStorage.setItem('streemly_subscribed', 'true');
      setEmail('');
      setMessage('User subscribed!');

      setTimeout(() => {
        setMessage(''); // Wipes off the top message after 2.5 seconds
      }, 2500);
    }
  }


 
  return(
    <>
  <footer className=" bg-gray-900 [#0d1117] text-gray-300 px-6 py-12 border-t border-gray-600">
    
  <div className='mb-8 px-2'>
    <div className='flex object-cover gap-2'>
  <img src={`${streemly}`} alt="" className='w-10 h-10 rounded-xl shadow-lg' />
  <h2 className='flex items-center font-bold text-2xl'>Streem <span className='text-red-600'>Ly</span></h2>
  </div>
  <p className='text-gray-300 text-sm'>your destination for discovering great movies,<span className='block'>exploring stories and finding your next favourite film.</span> </p>
  </div>
<div className="max-w-7xl mx-auto grid grid-cols-2 w-full text-sm lg:text-base md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-0 ">
  
  <div>
    <h3 className='font-bold text-lg mb-2'>Explore</h3>
    <Link to='/'>
    <p className='text-gray-300'>Home</p>
    </Link>

    <Link to='/Favourite'>
    <p className='text-gray-300'>favourite</p>
    </Link>

    <Link to='/Movies'>
     <p className='text-gray-300'>movies</p>
    </Link>

    <Link to='/About'>
    <p className='text-gray-300'>about</p>
    </Link>
  </div>

  <div>
    <h3 className='font-bold text-lg mb-2'>Discover</h3>
    <Link to='/TrendingMovies'>
    <p className='text-gray-300'>Trending Movie</p>
    </Link>

    <Link to='/PopularMovies'>
     <p className='text-gray-300'>Popular Movie</p>
    </Link>
    <p className='text-gray-300'>Top Rated</p>
    <p className='text-gray-300'>Genres</p>
  </div>

  <div>
    <h3 className='font-bold text-lg mb-2'>Connect</h3>
    <a href="https://github.com/James-tech857/" target="_blank" 
    rel="noopener noreferrer">
    <p className='text-gray-300'>Github</p>
    </a>
    <p className='text-gray-300'>portfolio</p>
    <p className='text-gray-300'>contact</p>
  </div>

  <div>
    <h3 className='font-bold text-lg mb-2'>Follow Us</h3>
    <div className='flex gap-2'>
    <img className='invert brightness-[0.1]' src={`${instagram}`} alt="" />
    <img className='invert brightness-[0.1]' src={`${facebook}`} alt="" />
    <img className='invert brightness-[0.1]' src={`${twitter}`} alt="" />
    {/* <img className='w-6 h-6' src={`${yutube} `} alt="" /> */}
    <img className="w-6 h-6 invert brightness-[0.15]" src={yutube} alt="YouTube" />

    </div>
  </div>

  
    <div>
    <div>
  <h3 className="font-bold text-lg lg:mb-2">Stay Updated</h3>
  <p className="text-gray-300 text-sm mb-2">
    Get updates about new releases and trending movies.
  </p>

  {/* Temporary message on top of the form */}
  {message && (
    <p className="text-green-400 text-xs font-semibold mb-1">
      {message}
    </p>
  )}

  <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 w-full lg:justify-center">
    <input
      type="email"
      required={!isSubscribed}
      disabled={isSubscribed}
      value={email}
      onChange={handleEmail}
      placeholder={isSubscribed ? "You're subscribed!" : "Enter your email address"}
      className="border-2 border-gray-400 rounded-lg px-4 md:px-2 py-1 min-w-0 w-full  disabled:opacity-60"
    />
    <button
      type="submit"
      className={`${
        isSubscribed ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-600 hover:bg-red-700'
      } px-2 py-1 rounded-lg font-semibold font-sans text-gray-300 shrink-0 transition-colors cursor-pointer`}
    >
      {isSubscribed ? 'Subscribed' : 'Subscribe'}
    </button>
  </form>
</div>

    
    </div>
  </div>

<div className=' text-center border-t border-gray-600 mt-4 pt-2'>
    <p className='text-gray-400 text-sm'>&copy; 2026 StreemLy. All rights reserved.</p>
    <p className='text-gray-400 text-sm'>privacy policy Terms of Service</p>
  </div>
  </footer>
    </>
  )
}
export default Footer