import {createContext, useState, useContext, useEffect} from "react"
import type { ReactNode } from "react"
import type { Title } from "../types/movie"

interface FavoritesContextType {
    favorites: Title[]
    addToFavorites: (title: Title) => void
    removeFromFavorites: (titleId: number) => void
    isFavorite: (titleId: number) => boolean
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export const useFavoritesContext = () => useContext(FavoritesContext)

function initFavorites(): Title[] {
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

    const addToFavorites = (title: Title) => {
        setFavorites(prev => [...prev, title])
    }

    const removeFromFavorites = (titleId: number) => {
        setFavorites(prev => prev.filter(title => title.id !== titleId))
    }

    const isFavorite = (titleId: number) => {
        return favorites.some(title => title.id === titleId)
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