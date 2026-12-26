// best approarch
const API_KEY=import.meta.env.VITE_TMDB_API_KEY;
const BASE = 'https://api.themoviedb.org/3';

// One function that handles all 3 endpoints using your single base + key:
export const getMovies = async ({ type = 'discover', query = '', movieId = '', genres = '28,878', trending='day', page = 1 }) => {
  let url = '';

  if (type === 'search') {
    // 1. Search endpoint
    url = `${BASE}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`;
  } else if (type === 'details') {
    // 2. Movie Details + Trailer + Cast endpoint
    url = `${BASE}/movie/${movieId}?api_key=${API_KEY}&append_to_response=videos,credits`;
    
  }else if(type==='trending'){
      // 4. Trending Movies endpoint
    url = `${BASE}/trending/movie/${trending}?api_key=${API_KEY}&page=${page}`;

    } else if (type === 'popular') {
    // 4. Popular Movies endpoint
    url = `${BASE}/movie/popular?api_key=${API_KEY}&page=${page}`;
  }else {
    // 3. Default Discover endpoint (your main URL)
    url = `${BASE}/discover/movie?api_key=${API_KEY}&with_genres=${genres}&sort_by=popularity.desc&page=${page}`;
  }
// console.log(API_KEY)
  // const response = await fetch(url);
  // // return response.json();
  // const data= response.json()
  // console.log(data)
  // MovieApi.js
// export const getMovies = async () => {
  try {
    const response = await fetch(url);
  
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    // return await response.json();
    const data=await response.json();
    // console.log(data)
    return data;
  } catch (error) {
    // This catches "Failed to fetch" (network errors) and manual errors
    console.error("Network error or server unreachable:", error);
    return {results:[] }
  }
};
// };
