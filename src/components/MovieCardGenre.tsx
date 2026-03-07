import { useMovieContext } from "../contexts/MovieContext";

import type { Movie } from "../types/movie";

interface MovieCardGenreProps {
    movie: Movie;
}

function MovieCardGenre({movie}: MovieCardGenreProps) {
    const context = useMovieContext();
    const genres = context?.genres || {};
  return (
    <div className="genre-list">
        {movie.genre_ids.map(genreId => genres[genreId] && <div className="genre-item" key={genreId}>{genres[genreId]}</div>)}
    </div>
  )
}

export default MovieCardGenre