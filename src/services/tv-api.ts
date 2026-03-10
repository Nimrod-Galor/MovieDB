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

export const getAiringToday = async (pageNum = 1) => {
  try{
    const data =  await getData('/tv/airing_today?', pageNum);
    return data.results;
  } catch (error) {
    throw new Error(`Error fetching airing today TV shows: ${error}`);
  }
};

export const getOnTheAir = async (pageNum = 1) => {
  try{
    const data =  await getData('/tv/on_the_air?', pageNum);
    return data.results;
  } catch (error) {
    throw new Error(`Error fetching on the air TV shows: ${error}`);
  }
};
 
export const getPopularTVShows = async (pageNum = 1) => {
  try{
    const data =  await getData('/tv/popular?', pageNum);
    return data.results;
  } catch (error) {
    throw new Error(`Error fetching popular TV shows: ${error}`);
  }
};

export const getTopRatedTVShows = async (pageNum = 1) => {
  try{
    const data =  await getData('/tv/top_rated?', pageNum);
    return data.results;
  } catch (error) {
    throw new Error(`Error fetching top rated TV shows: ${error}`);
  }
};

export const getGenreTV = async () => {
  try{
    const data =  await getData('/genre/tv/list?', 1);
    return data.genres;
  }
  catch (error) {
    throw new Error(`Error fetching TV genres: ${error}`);
  }
};


export const searchTVShows = async (pageNum = 1, query: string) => {
  try{
    const data =  await getData(`/search/tv?query=${encodeURIComponent(query)}&`, pageNum);
    return data.results;
  } catch (error) {
    throw new Error(`Error searching TV shows: ${error}`);
  }
};

export const tvShowsByGenre = async (pageNum = 1, genreIds: string) => {
  try{
    const data =  await getData(`/discover/tv?with_genres=${genreIds}&`, pageNum);
    return data.results;
  } catch (error) {
    throw new Error(`Error fetching TV shows by genre: ${error}`);
  }
};

