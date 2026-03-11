import useMovies from "../hooks/useMovies"
import PageContent from "../components/PageContent";
import { useDetailsContext } from "../contexts/DetailsContext";

// keep MovieProvider at the top level so that any hook usage occurs inside it
export default function MoviesPage() {
  const { error, loading, titles, loadMore, hasMore, selectedList, setSelectedList, genres, selectedGenres, setSelectedGenres } = useMovies();
  
  const context = useDetailsContext();
    if (!context) {
      return <div className="error-message">Details context not available</div>
    }
  const { setDetailsType } = context;

  setDetailsType("movie");

  return (
    <div className="wrapper">
        {error && <div className="error-message">{error.message}</div>}
  
        <PageContent 
          titles={titles} 
          tabs={{nowPlaying: "Now Playing", popular: "Popular", topRated: "Top Rated", upcoming: "Upcoming"}} 
          loadMore={loadMore} 
          hasMore={hasMore} 
          loading={loading} 
          selectedList={selectedList} 
          setSelectedList={setSelectedList} 
          genres={genres} 
          selectedGenres={selectedGenres} 
          setSelectedGenres={setSelectedGenres}
           />
      </div>
  )
}
