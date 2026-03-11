import useTv from "../hooks/useTv"
import PageContent from "../components/PageContent";
import { useDetailsContext } from "../contexts/DetailsContext";


export default function TvPage() {
  const { error, loading, titles, loadMore, hasMore, selectedList, setSelectedList, genres, selectedGenres, setSelectedGenres } = useTv();
  
  const context = useDetailsContext();
      if (!context) {
        return <div className="error-message">Details context not available</div>
      }
    const { setDetailsType } = context;

  setDetailsType("tv");

  return (
    <div className="wrapper">
          {error && <div className="error-message">{error.message}</div>}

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
            setSelectedGenres={setSelectedGenres} 
            />
          
        </div>
  )
}
