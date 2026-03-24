import { TMDB_API_KEY, BASE_URL, getJsonOrThrow } from "./loader-utils";

export async function moviesLoader() {
    const [moviesRes, genresRes] = await Promise.all([
        fetch(`${BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&page=1`),
        fetch(`${BASE_URL}/genre/movie/list?api_key=${TMDB_API_KEY}`)
    ]);

    const [titlesData, genresData] = await Promise.all([
        getJsonOrThrow(moviesRes, "Failed to load movies data."),
        getJsonOrThrow(genresRes, "Failed to load movies data.")
    ]);

    return {
        titlesData: titlesData.results,
        genresData: genresData.genres
    };
}
