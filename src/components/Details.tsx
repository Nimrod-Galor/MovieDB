import { useRef } from "react";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/image-gallery.css";
import type { GalleryItem, ImageGalleryRef } from "react-image-gallery";

import type { MovieDetailsType, ActorDetailsType, TvDetailsType } from '../types'

interface DetailsProps extends React.PropsWithChildren{
    details: ActorDetailsType | MovieDetailsType | TvDetailsType;
}

function Details({details, children}: DetailsProps) {
    const galleryRef = useRef<ImageGalleryRef>(null);

    const tmpImages = 'profiles' in details.images ? details.images.profiles : [...details.images.posters, ...details.images.backdrops]


    const images: GalleryItem[] = tmpImages.map(image => (
        {
            original: `https://image.tmdb.org/t/p/w500${image.file_path}`,
            thumbnail: `https://image.tmdb.org/t/p/w500${image.file_path}`
            }))
    return (
        <>
            <h2 className="details-title">{'name' in details ? details.name : details.title}</h2>
            
            <div className="details">
                <div className="gallery-wrapper">
                    <ImageGallery
                        ref={galleryRef}
                        items={images}
                        onSlide={(index) => console.log("Slid to", index)}
                        />
                </div>
                {children}
            </div>
        </>
    )
}

export default Details