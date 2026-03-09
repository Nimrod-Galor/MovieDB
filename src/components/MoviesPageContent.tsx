import { useMovieContext } from "../contexts/MovieContext";
import PageContent from "./PageContent";


export default function MoviesPageContent() {
  const context = useMovieContext();
  if (!context) {
    return <div className="error-message">Movie context not available</div>;
  }

  const { movies, error, loading } = context;

  return(
    <div className="wrapper">
      {error && <div className="error-message">{error.message}</div>}
  
      {loading && movies.length === 0 ? (
        <div className="loading">Loading...</div>
      ) : (
          <PageContent titles={movies} />
      )}
    </div>

  )
}