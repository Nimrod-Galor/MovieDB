
import GenreFilter from "../components/GenreFilter";
import ListsTabs from "../components/ListsTabs";
import MovieList from "../components/MovieList";
import MovieSearch from "../components/MovieSearch";

import { useMovieContext } from "../contexts/MovieContext";



function MoviesPage() {
  const context = useMovieContext();
  if(!context) {
    return <div className="error-message">Movie context not available</div>
  }
  const { movies, error, loading } = context;

  return (
    <div className='wrapper'>
      {error && <div className="error-message">{error.message}</div>}

      <MovieSearch />

      <GenreFilter />

      <ListsTabs />

      {loading && movies.length === 0 ? (
        <div className="loading">Loading...</div>
      ) : (
        <MovieList movies={movies} autoLoad={true} />
      )}
    </div>
  )
}

export default MoviesPage