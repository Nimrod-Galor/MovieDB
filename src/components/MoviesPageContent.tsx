import { useMovieContext } from "../contexts/MovieContext";
import PageContent from "./PageContent";


export default function MoviesPageContent() {
  const context = useMovieContext();
  
  if (!context) {
    return <div className="error-message">Movie context not available</div>;
  }

  const { error, loading, titles, loadMore, hasMore, selectedList, setSelectedList, genres, selectedGenres, setSelectedGenres } = context;

  return(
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
        setSelectedGenres={setSelectedGenres} />
      
    </div>

  )
}