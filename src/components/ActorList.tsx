import { useEffect, useRef } from "react";

import ActorCard from "./ActorCard";
import LoadingSpinner from "./LoadingSpinner";

import type { Actor } from "../types";

import "../styles/MovieGrid.css"

interface ActorListProps {
    actors?: Actor[];
    autoLoad?: boolean;
    loadMore: () => void;
    hasMore?: boolean;
    loading?: boolean;
}

export default function ActorList({actors, autoLoad = false, loadMore, hasMore, loading}: ActorListProps) {
    const sentinelRef = useRef(null);
    const loadingRef = useRef(loading);
    loadingRef.current = loading;

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (autoLoad && entries[0].isIntersecting && hasMore && !loadingRef.current) {
                    loadMore();
                }
            },
            { threshold: 1.0 }
        );

        if (sentinelRef.current) observer.observe(sentinelRef.current);
        return () => observer.disconnect();
    }, [autoLoad, hasMore, loadMore]);

    return (
        <div className="movies-grid">
            {actors && actors.map((actor) => (
                <ActorCard actor={actor} key={actor.id} />
            ))}

            {loading && <LoadingSpinner />}

            <div ref={sentinelRef} style={{ height: 1 }} />
        </div>
    )
}
