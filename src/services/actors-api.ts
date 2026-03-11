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

export const getPopularActors = async (pageNum = 1) => {
    try{
        const data = await getData('/person/popular?', pageNum);
        return data;
    } catch (error) {
        throw new Error(`Error fetching popular actors: ${error}`);
    }
};

