import CombinedCredits from '../components/CombinedCredits'
import Details from '../components/Details'

import type { ActorDetailsType } from '../types'

const gender = [
    'Not set / not specified',
    'Female',
    'Male',
    'Non-binary'
]

interface DetailsProps{
    details: ActorDetailsType;
}

function ActorDetails({details} : DetailsProps) {
    
  return (
    <div className="details-wrapper wrapper">
        <Details details={details}>
            <div className="details-info">
                <p className="details-overview">{details.biography}</p>
                <p><strong>Known For:</strong> {details.known_for_department}</p>
                <p><strong>Known As:</strong> {details.also_known_as.map(name => name).join(', ')}</p>
                <p><strong>Birthday:</strong> {details.birthday}</p>
                {details.deathday && <p><strong>Deathday:</strong> {details.deathday}</p>}
                <p><strong>Place Of Birth:</strong> {details.place_of_birth}</p>
                <p><strong>Gender:</strong> {gender[details.gender]}</p>
                {details.homepage && <p><strong>Homepage:</strong> {details.homepage}</p>}
            </div>
        </Details>
    
        <CombinedCredits cc={details.combined_credits} />
    </div>
    
  )
}

export default ActorDetails