import { Link } from "react-router-dom";

import { tmdbImage } from "../services/tmdb-client";
import type { Actor } from "../types/";

interface ActorCardProps {
    actor: Actor;
}

function ActorCard({ actor }: ActorCardProps) {
    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img
                    src={tmdbImage(actor.profile_path)}
                    alt={actor.name}
                />
            </div>
            <div className="movie-info">
                <div className="top-line">
                    <Link to={`/${actor.dataType}/${actor.id}`}>
                    <h3>{actor.name}</h3>
                    </Link>
                    <div className="vote-average">
                        {actor.popularity.toFixed(1)}
                        <span>☆</span>
                    </div>
                </div>
                <div className="department">{actor.known_for_department}</div>
                <div className="overview">
                    {actor.known_for.map((movie) => (
                        <div key={movie.id}>
                            <Link to={`/${movie.media_type}/${movie.id}`}>
                                {movie.title ?? movie.name}
                            </Link> ({movie.media_type})
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ActorCard
