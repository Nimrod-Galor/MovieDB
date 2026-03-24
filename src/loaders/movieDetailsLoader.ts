import type { LoaderFunctionArgs } from "react-router-dom";
import { TMDB_API_KEY, BASE_URL } from "./loader-utils";

export async function movieDetailsLoader({ params }: LoaderFunctionArgs) {
    const res = await fetch(`${BASE_URL}/movie/${params.id}?api_key=${TMDB_API_KEY}&append_to_response=images`);
    if (!res.ok) {
        throw new Response("Movie not found", { status: res.status });
    }

    return res.json();
}
