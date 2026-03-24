export const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY as string;
export const BASE_URL = "https://api.themoviedb.org/3";

export async function getJsonOrThrow(response: Response, fallbackMessage = "Failed to load data.") {
    const data = await response.json();

    if (!response.ok) {
        throw new Response(
            JSON.stringify({
                message: data.status_message || fallbackMessage
            }),
            {
                status: response.status,
                headers: { "Content-Type": "application/json" }
            }
        );
    }

    return data;
}
