import type { CombinedCreditsType, CastType, CrewType } from '../types'

import '../styles/CombinedCredits.css'
import Accordion from './Accordion';
import { tmdbImage } from '../services/tmdb-client';

interface CombinedCreditsProps{
    cc: CombinedCreditsType
}

function CombinedCredits({cc} : CombinedCreditsProps) {
  return (
    <div className="combined-credits-wrapper">
        {cc.cast.length > 0 && <Accordion title='Cast' body={cc.cast.map(credit => <Cast credit={credit} key={`cast-${credit.credit_id}`} />)} />}
        {cc.crew.length > 0 && <Accordion title='Crew' body={cc.crew.map(credit => <Crew credit={credit} key={`crew-${credit.credit_id}`} />)} />}
    </div>
  )
}

interface CastProps{
    credit: CastType;
}

function Cast({credit} : CastProps){
    return(
        <div className="credit-wrapper">
            <div className="credit">
                <div className="movie-mini-poster">
                    <img
                        src={tmdbImage(credit.poster_path)}
                        alt={credit.title ?? credit.name}
                    />
                </div>

                <div className="info">
                    <h4>{credit.title ?? credit.name}</h4>
                    <p><strong>Media Type:</strong> {credit.media_type}</p>
                    <p><strong>Character:</strong> {credit.character}</p>
                    <p><strong>Release Date:</strong> {credit.release_date ?? credit.first_air_date}</p>
                    <p><strong>Popularity:</strong> {credit.popularity.toFixed(1)}</p>
                </div>
            </div>
        <p>{credit.overview}</p>
        </div>
    )
}

interface CrewProps{
    credit: CrewType;
}

function Crew({credit} : CrewProps){
    return(
        <div className="credit-wrapper">
        <div className="credit">
            <div className="movie-mini-poster">
                <img
                    src={tmdbImage(credit.poster_path)}
                    alt={credit.title ?? credit.name}
                />
            </div>

            <div className="info">
                <h4>{credit.title ?? credit.name}</h4>
                <p><strong>Media Type:</strong> {credit.media_type}</p>
                <p><strong>Department:</strong> {credit.department}</p>
                <p><strong>Job:</strong> {credit.job}</p>
                <p><strong>Release Date:</strong> {credit.release_date ?? credit.first_air_date}</p>
                <p><strong>Popularity:</strong> {credit.popularity.toFixed(1)}</p>
            </div>
        </div>
        <p>{credit.overview}</p>
        </div>
    )
}

export default CombinedCredits
