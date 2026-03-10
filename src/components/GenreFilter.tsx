
import "../styles/GenreFilter.css";

interface GenreFilterProps {
    genres: Record<number, string>;
    selectedGenres: number[];
    setSelectedGenres: (genres: number[] | ((prev: number[]) => number[])) => void;
}

function GenreFilter({ genres, selectedGenres, setSelectedGenres }: GenreFilterProps) {

    const toggleGenreSelect = (genreId: number) => {
        setSelectedGenres((prev: number[]) => 
                prev.includes(genreId)
                ? prev.filter((id: number) => id !== genreId)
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