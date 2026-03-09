import { useState } from "react";
import { useMovieContext } from "../contexts/MovieContext";

import "../styles/TitleSearch.css"

export default function TitleSearch() {
    const [searchQuery, setSearchQuery] = useState("");
  
    const context = useMovieContext();
    if(!context) {
        return null
    }
    const { loading, setSelectedList } = context;

    const handleSearch = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(loading){
            return
        }

        setSelectedList(searchQuery)
    };

    const resetSearch = () => {
        if(!searchQuery.trim()){
            return
        }
        setSearchQuery('')
        setSelectedList('popular')
    }



  return (
    <form onSubmit={handleSearch} className="search-form">
      <input type="text"
        id="movie-search-input"
        name="movie-search-input"
        placeholder="Search for movies..."
        className="search-input"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <button type="button" className="search-reset-btn" onClick={resetSearch} disabled={loading || !searchQuery.trim()}>X</button>
      <button type="submit" className="search-button" disabled={loading || !searchQuery.trim()}> Search </button>
    </form>
  )
}
