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

export const getAiringToday = async (pageNum = 1) => {
  try{
    return await getData('/tv/airing_today', pageNum);
  } catch (error) {
    throw new Error(`Error fetching airing today TV shows: ${error}`);
  }
};

export const getOnTheAir = async (pageNum = 1) => {
  try{
    return await getData('/tv/on_the_air', pageNum);
  } catch (error) {
    throw new Error(`Error fetching on the air TV shows: ${error}`);
  }
};
 
export const getPopularTVShows = async (pageNum = 1) => {
  try{
    return await getData('/tv/popular', pageNum);
  } catch (error) {
    throw new Error(`Error fetching popular TV shows: ${error}`);
  }
};

export const getTopRatedTVShows = async (pageNum = 1) => {
  try{
    return await getData('/tv/top_rated', pageNum);
  } catch (error) {
    throw new Error(`Error fetching top rated TV shows: ${error}`);
  }
};

export const getGenreTV = async () => {
  try{
    const response = await fetch(`${BASE_URL}/genre/tv/list?api_key=${TMDB_API_KEY}`);
    if(response.ok){
      const data = await response.json();
      return data.genres;
    }else{
      throw new Error(`HTTP Error: ${response.status}`)
    }
  } catch (error) {
    throw new Error(`Error fetching TV genres: ${error}`);
  }
};


export const searchTVShows = async (pageNum = 1, query: string) => {
  try{
    return await getData(`/search/tv?query=${encodeURIComponent(query)}`, pageNum);
  } catch (error) {
    throw new Error(`Error searching TV shows: ${error}`);
  }
};

export const tvShowsByGenre = async (pageNum = 1, genreIds: string) => {
  try{
    return await getData(`/discover/tv?with_genres=${genreIds}`, pageNum);
  } catch (error) {
    throw new Error(`Error fetching TV shows by genre: ${error}`);
  }
};
