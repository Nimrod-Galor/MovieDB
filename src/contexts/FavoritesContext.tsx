import {createContext, useContext} from "react"
import type { ReactNode } from "react"
import type { Title, MovieDetailsType, TvDetailsType } from "../types"
import useFavorites from "../hooks/useFavorites"

interface FavoritesContextType {
    favorites: Title[]
    addToFavorites: (title: Title) => void
    removeFromFavorites: (titleId: number) => void
    isFavorite: (titleId: number) => boolean
    movieDetailsToFavorites: (details: MovieDetailsType) => Title
    tvDetailsToFavorites: (details: TvDetailsType) => Title
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export const useFavoritesContext = (): FavoritesContextType => {
    const context = useContext(FavoritesContext)
    if (!context) throw new Error('useFavoritesContext must be used within a FavoritesProvider')
    return context
}

export const FavoritesProvider = ({children}: {children: ReactNode}) => {
    const {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        movieDetailsToFavorites,
        tvDetailsToFavorites
    } = useFavorites();

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        movieDetailsToFavorites,
        tvDetailsToFavorites
    }

    return <FavoritesContext.Provider value={value}>
        {children}
    </FavoritesContext.Provider>
}