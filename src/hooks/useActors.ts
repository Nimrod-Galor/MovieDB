import useMedia from "./useMedia";
import type { MediaApi } from "./useMedia";
import type { Actor } from "../types";
import { 
    getPopularActors,
    searchActors,
 } from "../services/actors-api";

const actorsApi: MediaApi<Actor> = {
    getGenre: async () => {
        // Actors don't have genres, so we return an empty array
        return [];
    },
    getList: (page) => getPopularActors(page),
    search: searchActors,
    byGenre: async () => {
        // Actors don't have genres, so we return an empty array
        return [];
    },
};

function useActors() {
    return useMedia<Actor>(actorsApi);
}

export default useActors;