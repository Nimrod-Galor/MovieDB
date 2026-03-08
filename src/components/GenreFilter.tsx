import { useMovieContext } from "../contexts/MovieContext";

import "../styles/GenreFilter.css";

function GenreFilter() {
    const context = useMovieContext();
    if (!context) {
        return null
    }
    const { genres, selectedGenres, setSelectedGenres } = context;

    const toggleGenreSelect = (genreId: number) => {
        setSelectedGenres(prev =>
            prev.includes(genreId)
                ? prev.filter(id => id !== genreId)
                : [...prev, genreId]
        );
    }

  return (
        <div className="genre-filter">
        {Object.entries(genres).map(([id, name]) => {
            const numId = Number(id);
            return (
                <button
                    type="button"
                    className={`genre-filter-item ${selectedGenres.includes(numId) ? 'active' : ''}`}
                    key={id}
                    onClick={() => toggleGenreSelect(numId)}
                >
                    {name}
                </button>
            );
        })}
    </div>
  )
}

export default GenreFilter