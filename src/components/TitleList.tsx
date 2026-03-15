import { useEffect, useRef } from "react";
import MovieCard from "./MovieCard";

import LoadingSpinner from "./LoadingSpinner";

import type { Title } from "../types";

import "../styles/MovieGrid.css"

interface TitleListProps {
    titles?: Title[];
    autoLoad?: boolean;
    loadMore: () => void;
    hasMore?: boolean;
    loading?: boolean;
    genres: Record<number, string>;
}

export default function TitleList({titles, autoLoad = false, loadMore, hasMore, loading, genres}: TitleListProps) {
    
    const sentinelRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (autoLoad && entries[0].isIntersecting && hasMore && !loading) {
                    loadMore();
                }
            },
            { threshold: 1.0 }
        );

        if (sentinelRef.current) observer.observe(sentinelRef.current);
        return () => observer.disconnect();
    }, [autoLoad, hasMore, loading, loadMore]);

    return (
        <div className="movies-grid">
            {titles && titles.map((title) => (
                <MovieCard title={title} genres={genres} key={title.id} />
            ))}

            {loading && <LoadingSpinner />}
            
            <div ref={sentinelRef} style={{ height: 1 }} />
        </div>
    )
}
