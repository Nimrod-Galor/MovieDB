import { useState } from "react";

export default function useDetails(){
    const [detailsType, setDetailsType] = useState<"movie" | "tv">("movie")

    // Fetch Details using the type and ID from the URL
    const fetchDetails = async (id: string, detailsType: string) => {
        try{
            const data = await fetch(`https://api.themoviedb.org/3/${detailsType}/${id}?api_key=${import.meta.env.VITE_TMDB_API_KEY}`);
            // if (data.ok) {
            //     const response = await data.json();
            //     return response;
            // } else {
            //     console.error("Failed to fetch title details");
            // }
            return data;
        } catch (error) {
            console.error("Error fetching title details:", error);
        }

        return undefined;
    }

    return {
        detailsType,
        setDetailsType,
        fetchDetails
    }
}