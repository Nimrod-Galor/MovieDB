import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useErrorBoundary } from "react-error-boundary";

import useDetails from "../hooks/useDetails.ts";

import TvDetails from "../components/TvDetails";
import MovieDetails from "../components/MovieDetails";
import ActorDetails from "../components/ActorDetails"

import type { MovieDetailsType, TvDetailsType, ActorDetailsType } from "../types";


import "../styles/Details.css"

interface DetailsPageProps {
    dataType: "movie" | "tv" | "person";
}

function DetailsPage({dataType}: DetailsPageProps) {
    const { showBoundary } = useErrorBoundary()
    const { fetchDetails } = useDetails();

    const [loading, setLoading] = useState(true);
    const [details, setDetails] = useState({} as TvDetailsType | MovieDetailsType | ActorDetailsType);
    const { id } = useParams();

    useEffect(() => {
        const getDetails = async () => {
            try{
                setLoading(true);

                const response = await fetchDetails(id!, dataType);
                if (response && response.ok) {
                    const data = await response.json();
                    setDetails(data);
                } else {
                    console.error("Failed to fetch details");
                    showBoundary("Failed to fetch details.")
                }
            } catch (error) {
                console.error("Error fetching details:", error);
                showBoundary(error)
            } finally {
                setLoading(false);
            }
        }
        getDetails();
    }, [])

    if(loading) {
        return <p>Loading...</p>
    }

    if(dataType === "movie") {
        // we know details conforms to MovieDetailsType in this branch
        const movieDetails = details as MovieDetailsType;
        return (
            <MovieDetails details={movieDetails} />
        )
    }

    if(dataType == "tv"){
        const tvDetails = details as TvDetailsType;
        return (
            <TvDetails details={tvDetails} />
        )
    }
    
    const actorDetails = details as ActorDetailsType;
    return (
        <ActorDetails details={actorDetails} />
    )

}

export default DetailsPage