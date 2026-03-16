import useTv from "../hooks/useTv"
import PageContent from "../components/PageContent";

import type { JSX } from "react";

export default function TvPage(): JSX.Element {
  const { error, loading, titles, loadMore, hasMore, selectedList, setSelectedList, genres, selectedGenres, setSelectedGenres } = useTv();

  return (
    <div className="wrapper">
          {error && <div className="error-message">{error.message}</div>}

          <PageContent 
            titles={titles?.map(title => ({...title, dataType: "tv"}))} 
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
