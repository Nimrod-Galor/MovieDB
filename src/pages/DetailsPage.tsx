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
    const data = useLoaderData();

    if (dataType === "movie") {
        return <MovieDetails details={data as MovieDetailsType} />
    }

    if (dataType === "tv") {
        return <TvDetails details={data as TvDetailsType} />
    }

    return <ActorDetails details={data as ActorDetailsType} />
}

export default DetailsPage
