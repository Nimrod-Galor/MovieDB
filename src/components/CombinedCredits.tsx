import type { CombinedCreditsType, CastType, CrewType } from '../types'

import '../styles/CombinedCredits.css'
import Accordion from './Accordion';

interface CombinedCreditsProps{
    cc: CombinedCreditsType
}

function CombinedCredits({cc} : CombinedCreditsProps) {
  return (
    <div className="combined-credits-wrapper">
        {cc.cast.length > 0 && <Accordion title='Cast' body={cc.cast.map(credit => <Cast credit={credit} key={credit.id} />)} />}
        {cc.crew.length > 0 && <Accordion title='Crew' body={cc.crew.map(credit => <Crew credit={credit} key={credit.id} />)} />}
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
                        src={credit.poster_path ? `https://image.tmdb.org/t/p/w500${credit.poster_path}` : '/no-image.svg'} 
                        alt={credit.title}
                    />
                </div>

                <div className="info">
                    <h4>{credit.title}</h4>
                    <p><strong>Medis Type:</strong> {credit.media_type}</p>
                    <p><strong>Character:</strong> {credit.character}</p>
                    <p><strong>Releas Date:</strong> {credit.release_date}</p>
                    <p><strong>Popularity:</strong> {parseFloat(credit.popularity.toFixed(1))}</p>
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
                    src={credit.poster_path ? `https://image.tmdb.org/t/p/w500${credit.poster_path}` : '/no-image.svg'} 
                    alt={credit.title}
                />
            </div>

            <div className="info">
                <h4>{credit.title}</h4>
                <p><strong>Medis Type:</strong> {credit.media_type}</p>
                <p><strong>Department:</strong> {credit.department}</p>
                <p><strong>Job:</strong> {credit.job}</p>
                <p><strong>Releas Date:</strong> {credit.release_date}</p>
                <p><strong>Popularity:</strong> {parseFloat(credit.popularity.toFixed(1))}</p>
            </div>
        </div>
        <p>{credit.overview}</p>
        </div>
    )
}

export default CombinedCredits