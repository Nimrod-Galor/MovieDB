const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

async function getJsonOrThrow(response: Response) {
    const data = await response.json();

    if (!response.ok) {
        throw new Response(
            JSON.stringify({
                message: data.status_message || "Failed to load actor data."
            }),
            {
                status: response.status,
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );
    }

    return data;
}

export async function actorLoader() {
    const actorRes = await fetch(`${BASE_URL}/person/popular?api_key=${TMDB_API_KEY}`)
    const titlesData = await getJsonOrThrow(actorRes)
    return {titlesData: titlesData.results, genresData: null}
}
