import { Link } from "react-router-dom";
import type { TvDetailsType } from "../types";
import Favorite from "./Favorite";
import { useFavoritesContext } from "../contexts/FavoritesContext";

interface DetailsProps {
    details: TvDetailsType;
}

function TvDetails({ details }: DetailsProps) {
  const favoritesContext = useFavoritesContext();
      if (!favoritesContext) {
        return <div className="error-message">Favorites context not available</div>
      }
      const { tvDetailsToFavorites } = favoritesContext;
      
  return (
    <div className="details-wrapper wrapper">
          <h2 className="details-title">{details.name}</h2>
          <div className="backdrop">
            <img src={details.backdrop_path ? `https://image.tmdb.org/t/p/w780${details.backdrop_path}` : './no-image.svg'} alt={details.name} className="full-width-crop" />
          </div>
          <div className="details">
            <img
              className="details-poster_path"
              src={details.poster_path ? `https://image.tmdb.org/t/p/w500${details.poster_path}` : './no-image.svg'}
              alt={details.name}
            />
            <div className="details-info">
              <p className="details-overview">{details.overview}</p>
              <p><strong>Genres:</strong> {details.genres.map(g => g.name).join(", ")}</p>
              <p><strong>Created By:</strong> {details.created_by?.map(person => person.name).join(", ")}</p>
              <p><strong>Number of Seasons:</strong> {details.number_of_seasons}</p>
              <p><strong>Number of Episodes:</strong> {details.number_of_episodes}</p>
              <p><strong>First Air Date:</strong> {details.first_air_date}</p>
              <p><strong>Rating:</strong> {parseFloat(details.vote_average.toFixed(1) ?? 'N/A')} ☆</p>
              
              <p><strong>Networks:</strong> {details.networks?.map(network => network.name).join(", ")}</p>
              {details.homepage && (
                <p><strong>Homepage:</strong> <Link to={details.homepage} target="_blank" rel="noopener noreferrer">Visit Website</Link></p>
              )}
              
            </div>
            
            <Favorite movie={tvDetailsToFavorites(details)} />
            
            
          </div>

          <div className="seasons">
                {details.seasons?.map(season => (
                  <div key={season.id} className="season">
                    <img src={season.poster_path ? `https://image.tmdb.org/t/p/w500${season.poster_path}` : './no-image.svg'} alt={`Season ${season.season_number}`} className="season-poster" />
                    <div className="season-body">
                      <div className="seasons-title">
                        <h3>Season {season.season_number}</h3>
                        <p>({season.episode_count} episodes)</p>
                        <p>{season.air_date}</p>
                      </div>
                      <p>{season.overview}</p>

                    </div>
                  </div>
                ))}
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

export default TvDetails