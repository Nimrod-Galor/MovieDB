import {createContext, useContext} from "react"

import useDetails from "../hooks/useDetails";

import type { ReactNode } from "react"

interface DetailsContextType{
    detailsType: "movie" | "tv";
    setDetailsType: (type: "movie" | "tv") => void;
    fetchDetails: (id: string, detailsType: string) => Promise<Response | undefined>;
}

const DetailsContext = createContext<DetailsContextType | undefined>(undefined)

export const useDetailsContext = () => useContext(DetailsContext)

export const DetailsProvider = ({children}: {children: ReactNode}) => {
    const { detailsType, setDetailsType, fetchDetails } = useDetails();

    const value = {
        detailsType,
        setDetailsType,
        fetchDetails
    }

    return (
        <DetailsContext.Provider value={value}>
            {children}
        </DetailsContext.Provider>
    )
}