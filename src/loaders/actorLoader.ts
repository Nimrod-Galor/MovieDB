import { TMDB_API_KEY, BASE_URL, getJsonOrThrow } from "./loader-utils";

export async function actorLoader() {
    const actorRes = await fetch(`${BASE_URL}/person/popular?api_key=${TMDB_API_KEY}`);
    const titlesData = await getJsonOrThrow(actorRes, "Failed to load actor data.");
    return { titlesData: titlesData.results, genresData: null };
}
