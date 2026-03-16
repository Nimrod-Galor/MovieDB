
import Details from '../components/Details'
import type { MovieDetailsType } from "../types";

interface DetailsProps {
    details: MovieDetailsType;
}

function MovieDetails({ details }: DetailsProps) {
    return (
    <Details details={details}>
      <Details.title />
      <div className="innerWrapper">
        <Details.imageGallery />
        <Details.movieInfo />
        <Details.companies />
      </div>
    </Details>  
  )
}

export default MovieDetails