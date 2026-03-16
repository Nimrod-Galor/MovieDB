import CombinedCredits from '../components/CombinedCredits'
import Details from '../components/Details'

import type { ActorDetailsType } from '../types'

interface DetailsProps{
    details: ActorDetailsType;
}

function ActorDetails({details} : DetailsProps) {
    
  return (
    <Details details={details}>
      <Details.title />
      <div className="innerWrapper">
        <Details.imageGallery />
        <Details.actorInfo />
        <CombinedCredits cc={details.combined_credits} />
      </div>
    </Details>
  )
}

export default ActorDetails