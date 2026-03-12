import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { useDetailsContext } from "../contexts/DetailsContext";

import TvDetails from "../components/TvDetails";
import MovieDetails from "../components/MovieDetails";

import type { MovieDetailsType, TvDetailsType } from "../types";


import "../styles/Details.css"


function DetailsPage() {
    const detailsContext = useDetailsContext();
    if (!detailsContext) {
        return <div className="error-message">Details context not available</div>
    }
    const { detailsType, fetchDetails } = detailsContext;

    const [loading, setLoading] = useState(true);
    const [details, setDetails] = useState({} as TvDetailsType | MovieDetailsType);
    const { id } = useParams();

    useEffect(() => {
        const getDetails = async () => {
            try{
                setLoading(true);

                const response = await fetchDetails(id!, detailsType);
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

    if(detailsType === "movie") {
        // we know details conforms to MovieDetailsType in this branch
        const movieDetails = details as MovieDetailsType;
        return (
            <MovieDetails details={movieDetails} />
        )
    }

    const tvDetails = details as TvDetailsType;
    return (
        <TvDetails details={tvDetails} />
    )
}

export default DetailsPage