import type { LoaderFunctionArgs } from "react-router-dom";
import { TMDB_API_KEY, BASE_URL } from "./loader-utils";

export async function tvDetailsLoader({ params }: LoaderFunctionArgs) {
    const res = await fetch(`${BASE_URL}/tv/${params.id}?api_key=${TMDB_API_KEY}&append_to_response=images`);
    if (!res.ok) {
        throw new Response("TV show not found", { status: res.status });
    }

    return res.json();
}
