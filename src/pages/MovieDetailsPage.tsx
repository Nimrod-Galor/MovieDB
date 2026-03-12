import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { useDetailsContext } from "../contexts/DetailsContext";

import MovieDetails from "../components/MovieDetails";

import type { MovieDetailsType } from "../types";

import "../styles/MovieDetails.css"

function MovieDetailsPage() {
    

    const detailsContext = useDetailsContext();
    if (!detailsContext) {
        return <div className="error-message">Details context not available</div>
    }
    const { fetchDetails } = detailsContext;


    const [loading, setLoading] = useState(true);
    const [details, setDetails] = useState({} as MovieDetailsType);
    const { id } = useParams();


    useEffect(() => {
        
        const getDetails = async () => {
            try{
                setLoading(true);
                // const res = await fetchDetails(id!, "movie");
                // setDetails(res);
                // setLoading(false);

                const response = await fetchDetails(id!, "movie");
                if (response && response.ok) {
                    const data = await response.json();
                    setDetails(data);
                } else {
                    console.error("Failed to fetch details");
                }
            } catch (error) {
                console.error("Error fetching details:", error);
            } finally {
                setLoading(false);
            }
        }
        getDetails();
    }, [])

    if(loading) {
        return <p>Loading...</p>
    }

    

  return (
    
        <MovieDetails details={details} />
      
  )
}

export default MovieDetailsPage