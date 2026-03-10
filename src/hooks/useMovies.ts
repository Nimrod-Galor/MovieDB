import useMedia from "./useMedia";
import type { MediaApi } from "./useMedia";
import type { Title } from "../types/movie";
import {
  getGenre,
  searchMovies,
  getNowPlaying,
  getPopularMovies,
  getUpcoming,
  getTopRated,
  moviesByGenre,
} from "../services/movies-api";

const moviesApi: MediaApi<Title> = {
  getGenre,
  getList: (page, listKey = "popular") => {
    switch (listKey) {
      case "nowPlaying":
        return getNowPlaying(page);
      case "popular":
        return getPopularMovies(page);
      case "topRated":
        return getTopRated(page);
      case "upcoming":
        return getUpcoming(page);
      default:
        return getPopularMovies(page);
    }
  },
  search: searchMovies,
  byGenre: moviesByGenre,
};

function useMovies() {
  return useMedia<Title>(moviesApi);
}

export default useMovies;