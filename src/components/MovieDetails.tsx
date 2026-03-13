import { Link } from "react-router-dom";
import { useFavoritesContext } from "../contexts/FavoritesContext";
import Favorite from "./Favorite";
import type { MovieDetailsType } from "../types";

interface DetailsProps {
    details: MovieDetailsType;
}

function MovieDetails({ details }: DetailsProps) {
  const favoritesContext = useFavoritesContext();
    if (!favoritesContext) {
      return <div className="error-message">Favorites context not available</div>
    }
    const { movieDetailsToFavorites } = favoritesContext;

  return (
    
        <div className="details-wrapper wrapper">
          <h2 className="details-title">{details.title}</h2>
          <div className="backdrop">
            <img src={details.backdrop_path ? `https://image.tmdb.org/t/p/w780${details.backdrop_path}` : './no-image.svg'} alt={details.title} className="full-width-crop" />
          </div>
          <div className="details">
            <img
              className="details-poster_path"
              src={details.poster_path ? `https://image.tmdb.org/t/p/w500${details.poster_path}` : './no-image.svg'}
              alt={details.title}
            />
            <div className="details-info">
              <p className="details-overview">{details.overview}</p>
              <p><strong>Release Date:</strong> {details.release_date}</p>
              <p><strong>Rating:</strong> {parseFloat(details.vote_average.toFixed(1) ?? 'N/A')} ☆</p>
              <p><strong>Genres:</strong> {details.genres.map(g => g.name).join(", ")}</p>
              <p><strong>Runtime:</strong> {details.runtime} minutes</p>
              <p><strong>Budget:</strong> ${details.budget?.toLocaleString()}</p>
              <p><strong>Revenue:</strong> ${details.revenue?.toLocaleString()}</p>
              {details.homepage && (
                <p><strong>Homepage:</strong> <Link to={details.homepage} target="_blank" rel="noopener noreferrer">Visit Website</Link></p>
              )}
            </div>
            
            <Favorite movie={(movieDetailsToFavorites(details))} />
            
            
          </div>

          <div className="companies">
                {details.production_companies.map(company => (
                  <div key={company.id} className="company">
                    {company.logo_path && <img src={`https://image.tmdb.org/t/p/w200${company.logo_path}`} alt={company.name} className="company-logo" /> }
                    <span>{company.name}</span>
                  </div>
                ))}
              </div>
              
        </div>
      
  )
}

export default MovieDetails