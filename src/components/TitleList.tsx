import { useEffect, useRef } from "react";
import MovieCard from "./MovieCard";

import "../styles/MovieGrid.css"

import type { Title } from "../types/movie";

interface TitleListProps {
    titles?: Title[];
    autoLoad?: boolean;
    loadMore: () => void;
    hasMore?: boolean;
    loading?: boolean;
}

export default function TitleList({titles, autoLoad = false, loadMore, hasMore, loading}: TitleListProps) {
    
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
                <MovieCard title={title} key={title.id} />
            ))}

            {loading && <div className="loading">Loading...</div>}
            
            <div ref={sentinelRef} style={{ height: 1 }} />
        </div>
    )
}
