import MovieList from "../components/MovieList";
import { useMovieContext } from "../contexts/MovieContext";

import "../styles/Movies.css"

function MoviesPage() {
  const context = useMovieContext();
  if(!context) {
    return <div className="error-message">Movie context not available</div>
  }
  const { movies, error, loading } = context;

  return (
    <div className='movies wrapper'>
      {error && <div className="error-message">{error.message}</div>}

      {loading && movies.length === 0 ? (
        <div className="loading">Loading...</div>
      ) : (
        <MovieList movies={movies} autoLoad={true} />
      )}
    </div>
  )
}

export default MoviesPage