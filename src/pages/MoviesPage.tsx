import useMovies from '../hooks/useMovies';

import PageContent from '../components/PageContent';

import type { JSX } from "react";

export default function MoviesPage(): JSX.Element {
  const { error, loading, titles, loadMore, hasMore, selectedList, setSelectedList, genres, selectedGenres, setSelectedGenres } = useMovies();
  return (
    <div className="wrapper">
      {error && <div className="error-message">{error.message}</div>}

      <PageContent 
              titles={titles?.map(title => ({...title, dataType: "movie"}))} 
              loading={loading} 
              selectedList={selectedList} 
              setSelectedList={setSelectedList} 
              genres={genres} 
              selectedGenres={selectedGenres} 
              setSelectedGenres={setSelectedGenres} 
              tabs={{nowPlaying: "Now Playing", popular: "Popular", topRated: "Top Rated", upcoming: "Upcoming"}} 
              loadMore={loadMore} 
              hasMore={hasMore}
              />
    </div>
  )
}
