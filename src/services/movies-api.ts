const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const getData = async (endpoint: string, pageNum = 1) => {
  const response = await fetch(`${BASE_URL}${endpoint}api_key=${TMDB_API_KEY}&page=${pageNum}`);
  if(response.ok){
    const data = await response.json();
    return data;
  }else{
    throw new Error(`HTTP Error: ${response.status}`)
  }
}

export const getPopularMovies = async (pageNum = 1) => {
  try{
    const data = await getData('/movie/popular?', pageNum);
    return data.results;

  } catch (error) {
    throw new Error(`Error fetching popular movies: ${error}`);
  }
};

export const getNowPlaying = async (pageNum = 1) => {
  try{
    const data = await getData('/movie/now_playing?', pageNum);
    return data.results;
  } catch (error) {
    throw new Error(`Error fetching now playing movies: ${error}`);
  }
};


export const getUpcoming = async (pageNum = 1) => {
  try{
    const data = await getData('/movie/upcoming?', pageNum);
    return data.results;
  } catch (error) {
    throw new Error(`Error fetching upcoming movies: ${error}`);
  }
};
  

export const getTopRated = async (pageNum = 1) => {
  try{
    const data = await getData('/movie/top_rated?', pageNum);
    return data.results;
  } catch (error) {
    throw new Error(`Error fetching top rated movies: ${error}`);
  }
};


export const searchMovies = async (pageNum = 1, query: string) => {
  try{
    const data = await getData(`/search/movie?query=${encodeURIComponent(query)}&`, pageNum);
    return data.results;
  } catch (error) {
    throw new Error(`Error searching movies: ${error}`);
  }
}


export const getGenre = async () => {
  try{
    const data = await getData('/genre/movie/list?', 1);
    return data.genres;
  } catch (error) {
    throw new Error(`Error fetching movie genres: ${error}`);
  }
}


export const moviesByGenre = async (pageNum = 1, selectedGenres: string) => {
  try{
    const data = await getData(`/discover/movie?with_genres=${selectedGenres}&`, pageNum);
    return data.results;
  } catch (error) {
    throw new Error(`Error fetching movies by genre: ${error}`);
  }
};