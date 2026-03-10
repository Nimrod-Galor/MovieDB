import {useState, useEffect, useCallback} from "react"
import { getGenre, searchMovies, getNowPlaying, getPopularMovies, getUpcoming, getTopRated, moviesByGenre } from "../services/movies-api";

import type { Title } from "../types/movie";

function useMovies() {
    const [genres, setGenres] = useState<Record<number, string>>({});
    const [titles, setTitles] = useState<Title[]>([]);
    const [error, setError] = useState<Error | null>(null);
    const [loading, setLoading] = useState(true);
    const [, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [selectedList, setSelectedList] = useState('popular')
    const [selectedGenres, setSelectedGenres] = useState<number[]>([])

    const loadGenre = async () => {
        const genres = await getGenre()
        const genreMap = Object.fromEntries(
                        genres.map(({ id, name }: { id: number; name: string }) => [id, name])
                        );
        setGenres(genreMap);
    }

    const loadSelectedMovies = async (pageNum = 1) => {
        try {
            setError(null);
            setLoading(true);
            // if(selectedList !== 'genre'){
            //     setSelectedGenres([]);
            // }
            let newMovies
            switch(selectedList){
                case 'nowPlaying':
                    newMovies = await getNowPlaying(pageNum);
                break;
                case 'popular':
                    newMovies = await getPopularMovies(pageNum);
                break;
                case 'topRated':
                    newMovies = await getTopRated(pageNum);
                break;
                case 'upcoming':
                    newMovies = await getUpcoming(pageNum);
                break;
                case 'genre':
                    newMovies = await moviesByGenre(pageNum, selectedGenres.join(','));
                break;
                default:
                    newMovies = await searchMovies(pageNum, selectedList);
                break;
            }
            setTitles(prev => {
                if (pageNum === 1) {
                    return newMovies;
                }
                // Filter out duplicate movie IDs when appending new movies
                const existingIds = new Set(prev.map((m: Title) => m.id));
                const uniqueNewMovies = newMovies.filter((m: Title) => !existingIds.has(m.id));
                return [...prev, ...uniqueNewMovies];
            });
            setHasMore(newMovies.length > 0);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : String(err);
            setError(new Error(`Failed to load movies. ${errorMessage}`));
        } finally {
            setLoading(false);
        }
    }

    const loadMore = useCallback(() => {
        setPage(prev => {
            const nextPage = prev + 1;
            loadSelectedMovies(nextPage);
            return nextPage;
        });
    }, [selectedList, loadSelectedMovies]);

    useEffect(() => {
        loadGenre();
    }, []);
    
    useEffect(() => {
        // when the user switches lists we no longer care about any genre filtering,
        // so clear the selected genres unless we're switching *to* the genre list.
        if (selectedList !== 'genre') {
            setSelectedGenres([]);
        }

        setPage(1);
        setTitles([]);
        loadSelectedMovies(1);
    }, [selectedList])

    useEffect(() => {
        if (selectedGenres.length === 0) {
            // only switch back to the default list if we were *already*
            // showing a genre-based list – otherwise a user selecting a
            // different tab would clear the genres and trigger this effect,
            // which is exactly the problem you noticed.
            if (selectedList === 'genre') {
                setSelectedList('popular');
            }
        } else {
            if (selectedList === 'genre') {
                // refresh the genre list whenever the selected genres change
                setPage(1);
                setTitles([]);
                loadSelectedMovies(1);
            } else {
                // first genre was picked; switch into "genre" mode
                setSelectedList('genre');
            }
        }
    }, [selectedGenres])

    return {
        genres,
        titles,
        error,
        loading,
        hasMore,
        loadMore,
        selectedList,
        setSelectedList,
        selectedGenres,
        setSelectedGenres
    };
}

export default useMovies