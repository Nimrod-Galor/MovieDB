const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async (pageNum = 1) => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&page=${pageNum}`);

  if(response.ok){
    const data = await response.json();
    return data.results;
  }else{
    throw new Error(`HTTP Error: ${response.status}`)
  }
};

export const getNowPlaying = async (pageNum = 1) => {
  const response = await fetch(`${BASE_URL}/movie/now_playing?api_key=${TMDB_API_KEY}&page=${pageNum}`);

  if(response.ok){
    const data = await response.json();
    return data.results;
  }else{
    throw new Error(`HTTP Error: ${response.status}`)
  }
};

export const getUpcoming = async (pageNum = 1) => {
  const response = await fetch(`${BASE_URL}/movie/upcoming?api_key=${TMDB_API_KEY}&page=${pageNum}`);

  if(response.ok){
    const data = await response.json();
    return data.results;
  }else{
    throw new Error(`HTTP Error: ${response.status}`)
  }
};

export const getTopRated = async (pageNum = 1) => {
  const response = await fetch(`${BASE_URL}/movie/top_rated?api_key=${TMDB_API_KEY}&page=${pageNum}`);

  if(response.ok){
    const data = await response.json();
    return data.results;
  }else{
    throw new Error(`HTTP Error: ${response.status}`)
  }
};

export const searchMovies = async (pageNum = 1, query: string) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(
      query
    )}&page=${pageNum}`
  );
  if(response.ok){
    const data = await response.json();
    return data.results;
  }else{
    throw new Error(`HTTP Error: ${response.status}`)
  }
};

export const getGenre = async () => {
  const response = await fetch( `${BASE_URL}/genre/movie/list?api_key=${TMDB_API_KEY}` );
  if(response.ok){
    const data = await response.json();
    return data.genres;
  }else{
    throw new Error(`HTTP Error: ${response.status}`)
  }
}

export const moviesByGenre = async (pageNum = 1, selectedGenres: string) => {
  const response = await fetch( `${BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${selectedGenres}&page=${pageNum}` );
  if(response.ok){
    const data = await response.json();
    return data.results;
  }else{
    throw new Error(`HTTP Error: ${response.status}`)
  }
};