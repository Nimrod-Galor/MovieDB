import { TMDB_API_KEY, BASE_URL, getJsonOrThrow } from "./loader-utils";

export async function tvLoader() {
    const [tvRes, genresRes] = await Promise.all([
        fetch(`${BASE_URL}/tv/popular?api_key=${TMDB_API_KEY}&page=1`),
        fetch(`${BASE_URL}/genre/tv/list?api_key=${TMDB_API_KEY}`)
    ]);

    const [titlesData, genresData] = await Promise.all([
        getJsonOrThrow(tvRes, "Failed to load TV data."),
        getJsonOrThrow(genresRes, "Failed to load TV data.")
    ]);

    return {
        titlesData: titlesData.results,
        genresData: genresData.genres
    };
}
