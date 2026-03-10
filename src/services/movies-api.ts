const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const getData = async (endpoint: string, pageNum = 1) => {
  const response = await fetch(`${BASE_URL}${endpoint}?api_key=${TMDB_API_KEY}&page=${pageNum}`);
  if(response.ok){
    const data = await response.json();
    return data.results;
  }else{
    throw new Error(`HTTP Error: ${response.status}`)
  }
}

export const getPopularMovies = async (pageNum = 1) => {
  try{
    return await getData('/movie/popular', pageNum);
  } catch (error) {
    throw new Error(`Error fetching popular movies: ${error}`);
  }
};

export const getNowPlaying = async (pageNum = 1) => {
  try{
    return await getData('/movie/now_playing', pageNum);
  } catch (error) {
    throw new Error(`Error fetching now playing movies: ${error}`);
  }
};


export const getUpcoming = async (pageNum = 1) => {
  try{
    return await getData('/movie/upcoming', pageNum);
  } catch (error) {
    throw new Error(`Error fetching upcoming movies: ${error}`);
  }
};
  

export const getTopRated = async (pageNum = 1) => {
  try{
    return await getData('/movie/top_rated', pageNum);
  } catch (error) {
    throw new Error(`Error fetching top rated movies: ${error}`);
  }
};


export const searchMovies = async (pageNum = 1, query: string) => {
  try{
    return await getData(`/search/movie?query=${encodeURIComponent(query)}`, pageNum);
  } catch (error) {
    throw new Error(`Error searching movies: ${error}`);
  }
}


export const getGenre = async () => {
  const response = await fetch(`${BASE_URL}/genre/movie/list?api_key=${TMDB_API_KEY}`);
  if(response.ok){
    const data = await response.json();
    return data.genres;
  }else{
    throw new Error(`HTTP Error: ${response.status}`)
  }
}


export const moviesByGenre = async (pageNum = 1, selectedGenres: string) => {
  try{
    return await getData(`/discover/movie?with_genres=${selectedGenres}`, pageNum);
  } catch (error) {
    throw new Error(`Error fetching movies by genre: ${error}`);
  }
};