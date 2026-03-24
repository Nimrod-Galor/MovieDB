import type { LoaderFunctionArgs } from "react-router-dom";
import { TMDB_API_KEY, BASE_URL } from "./loader-utils";

export async function actoreDetailsLoader({ params }: LoaderFunctionArgs) {
    const res = await fetch(`${BASE_URL}/person/${params.id}?api_key=${TMDB_API_KEY}&append_to_response=images,combined_credits`);
    if (!res.ok) {
        throw new Response("Person not found", { status: res.status });
    }

    return res.json();
}
