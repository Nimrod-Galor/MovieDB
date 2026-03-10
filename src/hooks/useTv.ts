import {useState, useEffect, useCallback} from "react"
import { getGenreTV, searchTVShows, getAiringToday, getPopularTVShows, getTopRatedTVShows, getOnTheAir, tvShowsByGenre } from "../services/tv-api";

import type { Title } from "../types/movie";

export default function useTv() {
    const [genres, setGenres] = useState<Record<number, string>>({});
    const [titles, setTitles] = useState([]);
    const [error, setError] = useState<Error | null>(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [selectedList, setSelectedList] = useState('popular')
    const [selectedGenres, setSelectedGenres] = useState<number[]>([])

    const loadGenre = async () => {
        const genres = await getGenreTV()
        const genreMap = Object.fromEntries(
                        genres.map(({ id, name }: { id: number; name: string }) => [id, name])
                        );
        setGenres(genreMap);
    }

    const loadSelectedTvShows = async (pageNum = 1) => {
        try {
            setError(null);
            setLoading(true);
            let newTvShows
            switch(selectedList){
                case 'airingToday':
                    newTvShows = await getAiringToday(pageNum);
                break;
                case 'popular':
                    newTvShows = await getPopularTVShows(pageNum);
                break;
                case 'topRated':
                    newTvShows = await getTopRatedTVShows(pageNum);
                break;
                case 'onTheAir':
                    newTvShows = await getOnTheAir(pageNum);
                break;
                case 'genre':
                    newTvShows = await tvShowsByGenre(pageNum, selectedGenres.join(','));
                break;
                default:
                    newTvShows = await searchTVShows(pageNum, selectedList);
                break;
            }
            setTitles(prev => {
                            if (pageNum === 1) {
                                return newTvShows;
                            }
                            // Filter out duplicate movie IDs when appending new movies
                            const existingIds = new Set(prev.map((m: Title) => m.id));
                            const uniquenewTvShows = newTvShows.filter((m: Title) => !existingIds.has(m.id));
                            return [...prev, ...uniquenewTvShows];
                        });
            setHasMore(newTvShows.length > 0);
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
            loadSelectedTvShows(nextPage);
            return nextPage;
        });
    }, [selectedList, loadSelectedTvShows]);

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
        loadSelectedTvShows(1);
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
                loadSelectedTvShows(1);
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
    }
}