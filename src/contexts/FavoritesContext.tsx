import {createContext, useState, useContext, useEffect} from "react"
import type { ReactNode } from "react"
import type { Movie } from "../types/movie"

interface FavoritesContextType {
    favorites: Movie[]
    addToFavorites: (movie: Movie) => void
    removeFromFavorites: (movieId: number) => void
    isFavorite: (movieId: number) => boolean
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export const useFavoritesContext = () => useContext(FavoritesContext)

function initFavorites(): Movie[] {
    const storedFavs = localStorage.getItem("favorites")

    if (storedFavs) {
        return JSON.parse(storedFavs)
    }
    return []
}

export const FavoritesProvider = ({children}: {children: ReactNode}) => {
    const [favorites, setFavorites] = useState(initFavorites)

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites])

    const addToFavorites = (movie: Movie) => {
        setFavorites(prev => [...prev, movie])
    }

    const removeFromFavorites = (movieId: number) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId))
    }

    const isFavorite = (movieId: number) => {
        return favorites.some(movie => movie.id === movieId)
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    }

    return <FavoritesContext.Provider value={value}>
        {children}
    </FavoritesContext.Provider>
}