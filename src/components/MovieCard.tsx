import Favorite from './Favorite.tsx'
import MovieCardGenre from "./MovieCardGenre.tsx";
import "../styles/MovieCard.css"

import type { Movie } from "../types/movie";

interface MovieCardProps {
    movie: Movie;
}

function MovieCard({movie}: MovieCardProps) {
    return <div className="movie-card">
        <div className="movie-poster">
            <img 
                src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : './no-image.svg'} 
                alt={movie.title}
            />
            <Favorite movie={movie} />
        </div>
        <div className="movie-info">
            <div className="top-line">
                <h3>{movie.title}</h3>
                <div className="vote-average">
                    {parseFloat(movie.vote_average.toFixed(1) ?? 'N/A')}
                    <span>☆</span>
                </div>
            </div>
            <p>{movie.release_date?.split("-")[0]}</p>
            <MovieCardGenre movie={movie} />
            <div className="overview">
                {movie.overview}
            </div>
        </div>
    </div>
}

export default MovieCard