import { useState, useEffect } from "react"

import type { Title, MovieDetailsType, TvDetailsType } from "../types"

function initFavorites(): Title[] {
    const storedFavs = localStorage.getItem("favorites")

    if (storedFavs) {
        return JSON.parse(storedFavs)
    }
    return []
}

export default function useFavorites() {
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

    const movieDetailsToFavorites = (details: MovieDetailsType): Title => {
        return {
            id: details.id,
            title: details.title,
            overview: details.overview,
            release_date: details.release_date,
            poster_path: details.poster_path,
            genre_ids: details.genres.map(g => g.id),
            vote_average: details.vote_average,
            dataType: "movie"
        }
    }

    const tvDetailsToFavorites = (details: TvDetailsType): Title => {
        return {
            id: details.id,
            title: details.name,
            overview: details.overview,
            release_date: details.first_air_date,
            poster_path: details.poster_path,
            genre_ids: details.genres.map(g => g.id),
            vote_average: details.vote_average,
            dataType: "tv"
        }
    }

    return {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        movieDetailsToFavorites,
        tvDetailsToFavorites
    }
}