// import { useState } from "react";
// import { getPopularActors } from "../services/actors-api";

// import type { Actor } from "../types";

// function useActors() {
//     const [actors, setActors] = useState<Actor[]>([]);
//     const [page, setPage] = useState(1);
//     const [hasMore, setHasMore] = useState(true);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState<Error | null>(null);

//     const loadMore = async () => {
//         if (loading || !hasMore) return;
//         setLoading(true);
//         try {
//             const data = await getPopularActors(page);
//             setActors(prev => [...prev, ...data.results]);
//             setHasMore(page < data.total_pages);
//             setPage(prev => prev + 1);
//         } catch (err) {
//             const message = err instanceof Error ? err.message : String(err);
//             setError(new Error(`Failed to load actors. ${message}`));
//         } finally {
//             setLoading(false);
//         }
//     };

//     return { actors, loadMore, hasMore, loading, error };
// }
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