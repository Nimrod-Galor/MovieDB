import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { useDetailsContext } from "../contexts/DetailsContext";

import TvDetails from "../components/TvDetails";

import type { TvDetailsType } from "../types";

// import "../styles/TvDetails.css"


function TvDetailsPage() {
    const detailsContext = useDetailsContext();
    if (!detailsContext) {
        return <div className="error-message">Details context not available</div>
    }
    const { fetchDetails } = detailsContext;

    const [loading, setLoading] = useState(true);
    const [details, setDetails] = useState({} as TvDetailsType);
    const { id } = useParams();

    useEffect(() => {
        const getDetails = async () => {
            try{
                setLoading(true);
                // const res = await fetchDetails(id!, "Tv");
                // setDetails(res);
                // setLoading(false);

                const response = await fetchDetails(id!, "tv");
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

    if(loading) {
        return <p>Loading...</p>
    }

    

  return (
    
        <TvDetails details={details} />
      
  )
}

export default TvDetailsPage