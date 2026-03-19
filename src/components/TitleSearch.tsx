import { useState } from "react";

import "../styles/TitleSearch.css"

interface TitleSearchProps {
    loading: boolean;
    setSelectedList: (list: string) => void;
}

export default function TitleSearch({ loading, setSelectedList }: TitleSearchProps) {

  const [searchQuery, setSearchQuery] = useState("");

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
    <div className="search-wrapper">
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
    </div>
  )
}
