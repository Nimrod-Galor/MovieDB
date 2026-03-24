import Favorite from './Favorite.tsx'
import MovieCardGenre from "./MovieCardGenre.tsx";
import "../styles/MovieCard.css"

import type { Title } from "../types/index.ts";
import { Link } from 'react-router-dom';
import { tmdbImage } from '../services/tmdb-client';

interface MovieCardProps {
    title: Title;
    genres: Record<number, string>;
}

function MovieCard({title, genres}: MovieCardProps) {

    const titleName = title.dataType === "movie" ? title.title : title.name;

    return <Link to={`/${title.dataType}/${title.id}`}>
    <div className="movie-card">
        <div className="movie-poster">
            <img
                src={tmdbImage(title.poster_path)}
                alt={titleName}
            />
            <Favorite movie={title} />
        </div>
        <div className="movie-info">
            <div className="top-line">
                <h3>{titleName}</h3>
                <div className="vote-average">
                    {title.vote_average.toFixed(1)}
                    <span>☆</span>
                </div>
            </div>
            <div className="release-date">{title.release_date?.split("-")[0]}</div>
            <MovieCardGenre movie={title} genres={genres} />
            <div className="overview">
                {title.overview}
            </div>
        </div>
    </div>
    </Link>
}

export default MovieCard
