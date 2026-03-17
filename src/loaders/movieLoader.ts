const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

async function getJsonOrThrow(response: Response) {
    const data = await response.json();

    if (!response.ok) {
        throw new Response(
            JSON.stringify({
                message: data.status_message || "Failed to load movies data."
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

export async function moviesLoader() {
    const [moviesRes, genresRes] = await Promise.all([
        fetch(`${BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&page=1`),
        fetch(`${BASE_URL}/genre/movie/list?api_key=${TMDB_API_KEY}`)
    ]);

    const [titlesData, genresData] = await Promise.all([
        getJsonOrThrow(moviesRes),
        getJsonOrThrow(genresRes)
    ]);

    return {
        titlesData: titlesData.results,
        genresData: genresData.genres
    };
}
