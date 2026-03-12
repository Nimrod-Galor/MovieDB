import {createContext, useState, useContext, useEffect} from "react"
import type { ReactNode } from "react"
import type { Title, MovieDetailsType } from "../types"

interface FavoritesContextType {
    favorites: Title[]
    addToFavorites: (title: Title) => void
    removeFromFavorites: (titleId: number) => void
    isFavorite: (titleId: number) => boolean
    convertDetailsToTitle: (details: MovieDetailsType) => Title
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

    const convertDetailsToTitle = (details: MovieDetailsType): Title => {
        return {
            id: details.id,
            title: details.title,
            overview: details.overview,
            release_date: details.release_date,
            poster_path: details.poster_path,
            genre_ids: details.genres.map(g => g.id),
            vote_average: details.vote_average
        }
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        convertDetailsToTitle
    }

    return <FavoritesContext.Provider value={value}>
        {children}
    </FavoritesContext.Provider>
}