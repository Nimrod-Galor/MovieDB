import { useLoaderData } from "react-router-dom";

import TvDetails from "../components/TvDetails";
import MovieDetails from "../components/MovieDetails";
import ActorDetails from "../components/ActorDetails"

import type { JSX } from "react";
import type { MovieDetailsType, TvDetailsType, ActorDetailsType } from "../types";


import "../styles/Details.css"

interface DetailsPageProps {
    dataType: "movie" | "tv" | "person";
}

function DetailsPage({dataType}: DetailsPageProps): JSX.Element {
    if(dataType === "movie") {
        // we know details conforms to MovieDetailsType in this branch
        const movieDetails = useLoaderData() as MovieDetailsType;
        return (
            <MovieDetails details={movieDetails} />
        )
    }

    if(dataType == "tv"){
        const tvDetails = useLoaderData() as TvDetailsType;
        return (
            <TvDetails details={tvDetails} />
        )
    }
    
    const actorDetails = useLoaderData() as ActorDetailsType;
    return (
        <ActorDetails details={actorDetails} />
    )

}

export default DetailsPage