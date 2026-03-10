import useMedia from "./useMedia";
import type { MediaApi } from "./useMedia";
import type { Title } from "../types/movie";
import {
  getGenreTV,
  searchTVShows,
  getAiringToday,
  getPopularTVShows,
  getTopRatedTVShows,
  getOnTheAir,
  tvShowsByGenre,
} from "../services/tv-api";

const tvApi: MediaApi<Title> = {
  getGenre: getGenreTV,
  getList: (page, listKey = "popular") => {
    switch (listKey) {
      case "airingToday":
        return getAiringToday(page);
      case "popular":
        return getPopularTVShows(page);
      case "topRated":
        return getTopRatedTVShows(page);
      case "onTheAir":
        return getOnTheAir(page);
      default:
        return getPopularTVShows(page);
    }
  },
  search: searchTVShows,
  byGenre: tvShowsByGenre,
};

export default function useTv() {
  return useMedia<Title>(tvApi);
}