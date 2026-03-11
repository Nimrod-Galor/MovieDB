import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useFavoritesContext } from "../contexts/FavoritesContext";
import { useDetailsContext } from "../contexts/DetailsContext";


import type { MovieDetails as DetailsType } from "../types/movie";

import "../styles/MovieDetails.css"
import MovieDetails from "../components/MovieDetails";


function DetailsPage() {
    const favoritesContext = useFavoritesContext();
    if (!favoritesContext) {
      return <div className="error-message">Favorites context not available</div>
    }
    const { convertDetailsToTitle } = favoritesContext;

    const detailsContext = useDetailsContext();
    if (!detailsContext) {
        return <div className="error-message">Details context not available</div>
    }
    const { detailsType, fetchDetails } = detailsContext;


    const [loading, setLoading] = useState(true);
    const [details, setDetails] = useState({} as DetailsType);
    const { id } = useParams();


    useEffect(() => {
        const getDetails = async () => {
            try{
                setLoading(true);
                const response = await fetchDetails(id!, detailsType);
                if (response && response.ok) {
                    const data = await response.json();
                    setDetails(data);
                } else {
                    console.error("Failed to fetch details");
                }
            } catch (error) {
                console.error("Error fetching details:", error);
            } finally {
                setLoading(false);
            }
        }
        getDetails();
    }, [])


  return (
    <>
      {loading ? ( <p>Loading...</p>
        ) : (
      <MovieDetails details={details} convertDetailsToTitle={convertDetailsToTitle} />
        )}
    </>


  )
}

export default DetailsPage