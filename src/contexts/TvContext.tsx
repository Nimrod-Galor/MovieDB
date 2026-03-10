import { createContext, useContext } from "react"
import type { ReactNode } from "react"
import useTv from "../hooks/useTv.ts";

const TvContext = createContext<ReturnType<typeof useTv> | null>(null)

export const useTvContext = () => useContext(TvContext)

export const TvProvider = ({children}: {children: ReactNode}) => {
    const tvShows = useTv()

    return <TvContext.Provider value={tvShows}>
        {children}
    </TvContext.Provider>
}