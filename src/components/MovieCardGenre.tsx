import type { Title } from "../types/movie";

interface MovieCardGenreProps {
    movie: Title;
    genres: Record<number, string>;
}

function MovieCardGenre({movie, genres}: MovieCardGenreProps) {
  return (
    <div className="genre-list">
        {movie.genre_ids.map(genreId => genres[genreId] && <div className="genre-item" key={genreId}>{genres[genreId]}</div>)}
    </div>
  )
}

export default MovieCardGenre