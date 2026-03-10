
import { useTvContext } from "../contexts/TvContext";
import PageContent from "./PageContent";


export default function TvPageContent() {
  const context = useTvContext();
  if (!context) {
    return <div className="error-message">TV context not available</div>;
  }

  const { error, loading, titles, loadMore, hasMore, selectedList, setSelectedList, genres, selectedGenres, setSelectedGenres } = context;

  return (
    <div className="wrapper">
      {error && <div className="error-message">{error.message}</div>}
  
      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
          <PageContent 
            titles={titles} 
            tabs={{airingToday: "Airing Today", popular: "Popular", topRated: "Top Rated", onTheAir: "On The Air"}} 
            loadMore={loadMore} 
            hasMore={hasMore} 
            loading={loading} 
            selectedList={selectedList} 
            setSelectedList={setSelectedList} 
            genres={genres} 
            selectedGenres={selectedGenres} 
            setSelectedGenres={setSelectedGenres} />
      )}
    </div>

  )
}