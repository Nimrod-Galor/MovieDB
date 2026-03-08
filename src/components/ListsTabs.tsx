import { useMovieContext } from "../contexts/MovieContext";

import '../styles/ListsTabs.css'



function ListsTabs() {
    const context = useMovieContext();
    if(!context) {
        return null
    }
    const { selectedList, setSelectedList } = context;

  return (
    <div className="lists-tabs">
        <button type="button" className={`tab ${selectedList === 'nowPlaying' ? 'active' : ''}`} onClick={() => setSelectedList('nowPlaying')}>
            Now Playing
        </button>
        <button type="button" className={`tab ${selectedList === 'popular' ? 'active' : ''}`} onClick={() => setSelectedList('popular')}>
            Popular
        </button>
        <button type="button" className={`tab ${selectedList === 'topRated' ? 'active' : ''}`} onClick={() => setSelectedList('topRated')}>
            Top Rated
        </button>
        <button type="button" className={`tab ${selectedList === 'upcoming' ? 'active' : ''}`} onClick={() => setSelectedList('upcoming')}>
            Upcoming
        </button>
    </div>
  )
}

export default ListsTabs