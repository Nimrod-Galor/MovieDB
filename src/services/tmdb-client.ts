export const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY as string;
export const BASE_URL = "https://api.themoviedb.org/3";

const IMAGE_BASE = "https://image.tmdb.org/t/p";

export const tmdbImage = (path: string | null | undefined, size = "w500"): string =>
    path ? `${IMAGE_BASE}/${size}${path}` : "/no-image.svg";

export const getData = async (endpoint: string, pageNum = 1) => {
    const response = await fetch(`${BASE_URL}${endpoint}api_key=${TMDB_API_KEY}&page=${pageNum}`);
    if (response.ok) {
        const data = await response.json();
        return data;
    } else {
        throw new Error(`HTTP Error: ${response.status}`);
    }
};
