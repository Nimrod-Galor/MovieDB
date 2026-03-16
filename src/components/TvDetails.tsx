import Details from '../components/Details'

import type { TvDetailsType } from "../types";

interface DetailsProps {
    details: TvDetailsType;
}

function TvDetails({ details }: DetailsProps) {
  
      
  return (
    <Details details={details}>
      <Details.title />
      <div className="innerWrapper">
        <Details.imageGallery />
        
          <Details.tvInfo />
          <Details.companies />
          <Details.seasons />
        
      </div>
    </Details>
  )
}

export default TvDetails