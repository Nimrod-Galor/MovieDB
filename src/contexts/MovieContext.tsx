import { createContext, useContext } from "react"
import type { ReactNode } from "react"
import useMovies from "../hooks/useMovies.ts";

const MovieContext = createContext<ReturnType<typeof useMovies> | null>(null)

export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({children}: {children: ReactNode}) => {
    const movies = useMovies()

    return <MovieContext.Provider value={movies}>
        {children}
    </MovieContext.Provider>
}