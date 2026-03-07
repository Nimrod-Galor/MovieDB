import { useFavoritesContext } from "../contexts/FavoritesContext"

import type { Movie } from "../types/movie";

interface FavoriteProps {
    movie: Movie;
}

function Favorite({movie}: FavoriteProps) {
    const context = useFavoritesContext()
    if (!context) {
        return null
    }
    const {isFavorite, addToFavorites, removeFromFavorites} = context
    const favorite = isFavorite(movie.id)

    function onFavoriteClick(e: React.MouseEvent<HTMLButtonElement>) {
        e.preventDefault()
        if (favorite){
            removeFromFavorites(movie.id)
        }else{
            addToFavorites(movie)
        }
    }

    return (
        <div className="movie-overlay">
            <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}>
                ♥
            </button>
        </div>
    )
}

export default Favorite