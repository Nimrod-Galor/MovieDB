import { useState } from "react";

export default function useDetails(){
    const [detailsType, setDetailsType] = useState<"movie" | "tv" | "person">("movie")

    // Fetch Details using the type and ID from the URL
    const fetchDetails = async (id: string, detailsType: string) => {
        let append_to_response = '&append_to_response=images'
        switch(detailsType){
            case "person":
                append_to_response += ',combined_credits'
        }
        
        try{
            const data = await fetch(`https://api.themoviedb.org/3/${detailsType}/${id}?api_key=${import.meta.env.VITE_TMDB_API_KEY}${append_to_response}`);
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