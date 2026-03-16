import { createContext, useContext, useRef } from "react";
import ImageGallery from "react-image-gallery";
import { Link } from 'react-router-dom'
import Favorite from "./Favorite";
import { useFavoritesContext } from "../contexts/FavoritesContext";

import type { GalleryItem, ImageGalleryRef } from "react-image-gallery";

import type { MovieDetailsType, ActorDetailsType, TvDetailsType } from '../types'

import "react-image-gallery/styles/image-gallery.css";

interface DetailsProps extends React.PropsWithChildren{
    details: ActorDetailsType | MovieDetailsType | TvDetailsType;
}

type DetailsContext = {
    details: ActorDetailsType | MovieDetailsType | TvDetailsType;
}

const DetailsContext = createContext<DetailsContext | undefined>(undefined)

function useDetailsContext(){
    const context = useContext(DetailsContext)
    if(!context){
        throw new Error('useDetailsContext must be used within a Details Component')
    }
    return context
}

type DetailsUnion =
    | ActorDetailsType
    | MovieDetailsType
    | TvDetailsType

function isActor(details: DetailsUnion): details is ActorDetailsType {
    return "biography" in details
}

function isMovie(details: DetailsUnion): details is MovieDetailsType {
    return "runtime" in details
}

function isTv(details: DetailsUnion): details is TvDetailsType {
    return "number_of_seasons" in details
}

function Details({ details, children }: DetailsProps) {
    
    return (
        <DetailsContext.Provider value={{details}}>
            <div className="details-wrapper wrapper">
                {children}
            </div>
        </DetailsContext.Provider>
    )
}

Details.title = function DetailsTitle(){
    const { details } = useDetailsContext()
    return <h2 className="details-title">{'name' in details ? details.name : details.title}</h2>
}

Details.imageGallery = function DetailsImageGallery(){
    const { details } = useDetailsContext()
    const galleryRef = useRef<ImageGalleryRef>(null);

    const tmpImages = 'profiles' in details.images ? details.images.profiles : [...details.images.posters, ...details.images.backdrops]

    const images: GalleryItem[] = tmpImages.map(image => (
        {
            original: `https://image.tmdb.org/t/p/w500${image.file_path}`,
            thumbnail: `https://image.tmdb.org/t/p/w500${image.file_path}`
        }))

    return <ImageGallery
                ref={galleryRef}
                items={images}
                // onSlide={(index) => console.log("Slid to", index)}
            />
}

Details.actorInfo = function DetailsActorInfo(){
    const { details } = useDetailsContext()

    if(!isActor(details)) return null

    const gender = [
        'Not set / not specified',
        'Female',
        'Male',
        'Non-binary'
    ]
    return(
        <div className="details-info">
            <p className="details-overview">
                {details.biography}
                </p>
            <p><strong>Known For:</strong> {details.known_for_department}</p>
            <p><strong>Known As:</strong> {details.also_known_as.map(name => name).join(', ')}</p>
            <p><strong>Birthday:</strong> {details.birthday}</p>
            {details.deathday && <p><strong>Deathday:</strong> {details.deathday}</p>}
            <p><strong>Place Of Birth:</strong> {details.place_of_birth}</p>
            <p><strong>Gender:</strong> {gender[details.gender]}</p>
            {details.homepage && <p><strong>Homepage:</strong> {details.homepage}</p>}
        </div>
    )
}

Details.movieInfo = function DetailsMovieInfo(){
    const { details } = useDetailsContext()

    if(!isMovie(details)) return null

    const favoritesContext = useFavoritesContext();
    if (!favoritesContext) {
      return <div className="error-message">Favorites context not available</div>
    }
    const { movieDetailsToFavorites } = favoritesContext;

    return(
        <div className="details-info">
              <div className="details-overview">
                {details.overview}
                <Favorite movie={(movieDetailsToFavorites(details))} />
                </div>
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
    )
}

Details.companies = function(){
    const { details } = useDetailsContext()

    if(!isTv(details) && !isMovie(details)) return null

    return(
        <div className="companies">
            {details.production_companies.map(company => (
                <div key={company.id} className="company">
                {company.logo_path && <img src={`https://image.tmdb.org/t/p/w200${company.logo_path}`} alt={company.name} className="company-logo" /> }
                <span>{company.name}</span>
                </div>
            ))}
        </div>
    )
}

Details.tvInfo = function DetailsTvInfo(){
    const { details } = useDetailsContext()

    if(!isTv(details)) return null

    const favoritesContext = useFavoritesContext();
      if (!favoritesContext) {
        return <div className="error-message">Favorites context not available</div>
      }
      const { tvDetailsToFavorites } = favoritesContext;

    return(
        <div className="details-info">
            <div className="details-overview">
                {details.overview}
                <Favorite movie={tvDetailsToFavorites(details)} />
            </div>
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
    )
}

Details.seasons = function DetailsSeasons(){
    const { details } = useDetailsContext()

    if(!isTv(details)) return null
    
    return(
        <div className="seasons">
            {details.seasons?.map(season => (
                <div key={season.id} className="season">
                <img src={season.poster_path ? `https://image.tmdb.org/t/p/w500${season.poster_path}` : '/no-image.svg'} alt={`Season ${season.season_number}`} className="season-poster" />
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
    )
}


export default Details