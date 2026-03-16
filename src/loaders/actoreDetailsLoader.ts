import type { LoaderFunctionArgs } from "react-router-dom";

export async function actoreDetailsLoader({ params }: LoaderFunctionArgs){
    const res = await fetch(`https://api.themoviedb.org/3/person/${params.id}?api_key=${import.meta.env.VITE_TMDB_API_KEY}&append_to_response=images,combined_credits`);
    if (!res.ok) {
        throw new Response("User not found", { status: 404 });
    }

    return res.json();
}