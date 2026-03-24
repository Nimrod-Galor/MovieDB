import { useFavoritesContext } from "../contexts/FavoritesContext"

import type { Title } from "../types";

interface FavoriteProps {
    movie: Title;
}

function Favorite({movie}: FavoriteProps) {
    const {isFavorite, addToFavorites, removeFromFavorites} = useFavoritesContext()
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