
import { Link } from "react-router-dom";


import type { Actor } from "../types/";

interface ActorCardProps {
    actor: Actor;
}

function ActorCard({ actor }: ActorCardProps) {
    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img 
                    src={actor.profile_path ? `https://image.tmdb.org/t/p/w500${actor.profile_path}` : '/no-image.svg'} 
                    alt={actor.name}
                />
            </div>
            <div className="movie-info">
                <div className="top-line">
                    <Link to={`/${actor.dataType}/${actor.id}`}>
                    <h3>{actor.name}</h3>
                    </Link>
                    <div className="vote-average">
                        {parseFloat(actor.popularity.toFixed(1) ?? 'N/A')}
                        <span>☆</span>
                    </div>
                </div>
                <div className="department">{actor.known_for_department}</div>
                <div className="overview">
                    {actor.known_for.map((movie) => (
                        <div key={movie.id}>
                            <Link to={`/movie/${movie.id}`}>
                                {movie.title ? movie.title : movie.name}
                            </Link> ({movie.media_type})
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
    
}

export default ActorCard