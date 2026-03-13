import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";

// import { useDetailsContext } from "../contexts/DetailsContext";
import useDetails from "../hooks/useDetails.ts";

import TvDetails from "../components/TvDetails";
import MovieDetails from "../components/MovieDetails";

import type { MovieDetailsType, TvDetailsType } from "../types";


import "../styles/Details.css"

interface DetailsPageProps {
    dataType: "movie" | "tv";
}

function DetailsPage({dataType}: DetailsPageProps) {
    const { fetchDetails } = useDetails();

    const [loading, setLoading] = useState(true);
    const [details, setDetails] = useState({} as TvDetailsType | MovieDetailsType);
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

    if(dataType === "movie") {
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