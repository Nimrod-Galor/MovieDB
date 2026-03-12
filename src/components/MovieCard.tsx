import Favorite from './Favorite.tsx'
import MovieCardGenre from "./MovieCardGenre.tsx";
import "../styles/MovieCard.css"

import type { Title } from "../types/index.ts";
import { Link } from 'react-router';
import { useDetailsContext } from '../contexts/DetailsContext.tsx';

interface MovieCardProps {
    title: Title;
    genres: Record<number, string>;
}

function MovieCard({title, genres}: MovieCardProps) {
    const context = useDetailsContext();
        if (!context) {
          return <div className="error-message">Details context not available</div>
        }
    const { detailsType } = context;

    return <Link to={`/${detailsType}/${title.id}`}>
    <div className="movie-card">
        <div className="movie-poster">
            <img 
                src={title.poster_path ? `https://image.tmdb.org/t/p/w500${title.poster_path}` : './no-image.svg'} 
                alt={title.title}
            />
            <Favorite movie={title} />
        </div>
        <div className="movie-info">
            <div className="top-line">
                <h3>{title.title}</h3>
                <div className="vote-average">
                    {parseFloat(title.vote_average.toFixed(1) ?? 'N/A')}
                    <span>☆</span>
                </div>
            </div>
            <p>{title.release_date?.split("-")[0]}</p>
            <MovieCardGenre movie={title} genres={genres} />
            <div className="overview">
                {title.overview}
            </div>
        </div>
    </div>
    </Link>
}

export default MovieCard