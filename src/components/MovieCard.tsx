import Favorite from './Favorite.tsx'
import MovieCardGenre from "./MovieCardGenre.tsx";
import "../styles/MovieCard.css"

import type { Title } from "../types/index.ts";
import { Link } from 'react-router';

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
                src={title.poster_path ? `https://image.tmdb.org/t/p/w500${title.poster_path}` : '/no-image.svg'} 
                alt={titleName}
            />
            <Favorite movie={title} />
        </div>
        <div className="movie-info">
            <div className="top-line">
                <h3>{titleName}</h3>
                <div className="vote-average">
                    {parseFloat(title.vote_average.toFixed(1) ?? 'N/A')}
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