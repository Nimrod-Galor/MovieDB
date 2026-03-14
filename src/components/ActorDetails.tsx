import CombinedCredits from '../components/CombinedCredits'

import type { ActorDetailsType } from '../types'

interface DetailsProps{
    details: ActorDetailsType
}

const gender = [
    'Not set / not specified',
    'Female',
    'Male',
    'Non-binary'
]

function ActorDetails({details} : DetailsProps) {
  return (
    <div className="details-wrapper wrapper">
        <h2 className="details-title">{details.name}</h2>
          
        <div className="details">
            <img
              className="details-poster_path"
              src={details.profile_path ? `https://image.tmdb.org/t/p/w500${details.profile_path}` : './no-image.svg'}
              alt={details.name}
            />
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
        </div>
        <CombinedCredits cc={details.combined_credits} />
    </div>
  )
}

export default ActorDetails