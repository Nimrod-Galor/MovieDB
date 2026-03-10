import Favorite from './Favorite.tsx'
import MovieCardGenre from "./MovieCardGenre.tsx";
import "../styles/MovieCard.css"

import type { Title } from "../types/movie";

interface MovieCardProps {
    title: Title;
}

function MovieCard({title}: MovieCardProps) {
    return <div className="movie-card">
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
            <MovieCardGenre movie={title} />
            <div className="overview">
                {title.overview}
            </div>
        </div>
    </div>
}

export default MovieCard