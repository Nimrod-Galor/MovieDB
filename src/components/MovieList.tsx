import { useEffect, useRef } from "react";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

import "../styles/MovieGrid.css"

import type { Movie } from "../types/movie";

interface MovieListProps {
    movies: Movie[];
    autoLoad?: boolean;
}

function MovieList({movies, autoLoad = false}: MovieListProps) {
    const context = useMovieContext();
    if (!context) {
        return <div className="error-message">Movie context not available</div>
    }
    const { loadMore, hasMore, loading } = context;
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
            {movies && movies.map((movie) => (
                <MovieCard movie={movie} key={movie.id} />
            ))}
            <div ref={sentinelRef} style={{ height: 1 }} />
        </div>
    )
}

export default MovieList