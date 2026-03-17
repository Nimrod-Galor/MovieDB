import {useState, useEffect, useCallback, useRef} from 'react';
import { useLoaderData } from "react-router-dom";


interface LoaderGenre {
    id: number;
    name: string;
}

interface MediaLoaderData<T> {
    titlesData: T[];
    genresData: LoaderGenre[] | null;
}

export interface MediaApi<T> {
    getGenre: () => Promise<{ id: number; name: string }[]>;
    // called for a “default” list such as popular/topRated/etc; you may ignore the
    // key in a simple implementation, or the wrapper can handle the switch.
    getList: (page: number, listKey?: string) => Promise<T[]>;
    search: (page: number, query: string) => Promise<T[]>;
    byGenre: (page: number, genreIds: string) => Promise<T[]>;
}

export default function useMedia<T extends { id: number }>(api: MediaApi<T>) {
    const { titlesData, genresData } = useLoaderData() as MediaLoaderData<T>;
    let genresDataFormated: Record<number, string> = {};
    if(genresData){
        genresDataFormated = Object.fromEntries(
            genresData.map(({ id, name }) => [id, name])
        );
    }

    const [genres] = useState<Record<number, string>>(genresDataFormated);
    const [titles, setTitles] = useState<T[]>(titlesData);
    const [error, setError] = useState<Error | null>(null);
    const [loading, setLoading] = useState(false);
    // use a ref to keep track of the current page number; this avoids the
    // unused-state warning and doesn't trigger re-renders when the page changes.
    const pageRef = useRef(1);
    const [hasMore, setHasMore] = useState(true);
    const [selectedList, setSelectedList] = useState('popular');
    const [selectedGenres, setSelectedGenres] = useState<number[]>([]);
    const didUseInitialLoaderData = useRef(false);


    const loadSelected = useCallback(
        async (pageNum = 1) => {
            try {
                setError(null);
                setLoading(true);

                let newItems: T[];
                if (selectedList === 'genre') {
                    newItems = await api.byGenre(pageNum, selectedGenres.join(','));
                } else {
                    // we treat unrecognised keys as search terms; wrappers may
                    // translate the key or implement a more granular switch
                    const searchable = ['nowPlaying','popular','topRated','upcoming','airingToday','onTheAir'];
                    if (searchable.includes(selectedList)) {
                        newItems = await api.getList(pageNum, selectedList);
                    } else {
                        newItems = await api.search(pageNum, selectedList);
                    }
                }

                setTitles(prev => {
                    if (pageNum === 1) {
                        return newItems;
                    }
                    const existingIds = new Set(prev.map((item) => item.id));
                    const unique = newItems.filter((item) => !existingIds.has(item.id));
                    return [...prev, ...unique];
                });
                setHasMore(newItems.length > 0);
                return true;
            } catch (err) {
                const message = err instanceof Error ? err.message : String(err);
                setError(new Error(`Failed to load items. ${message}`));
                setHasMore(false);
                return false;
            } finally {
                setLoading(false);
            }
        },
        [api, selectedList, selectedGenres]
    );

    const loadMore = useCallback(() => {
        if (loading || !hasMore) {
            return;
        }

        const nextPage = pageRef.current + 1;
        void loadSelected(nextPage).then((loaded) => {
            if (loaded) {
                pageRef.current = nextPage;
            }
        });
    }, [hasMore, loadSelected, loading]);

    useEffect(() => {
        if (selectedList !== 'genre' && selectedGenres.length > 0) {
            setSelectedGenres([]);
        }

        pageRef.current = 1;
        if (!didUseInitialLoaderData.current && selectedList === 'popular') {
            didUseInitialLoaderData.current = true;
            setHasMore(titlesData?.length > 0);
            return;
        }
        setTitles([]);
        loadSelected(1);
    }, [selectedList]);

    useEffect(() => {
        if (selectedGenres.length === 0) {
            if (selectedList === 'genre') {
                setSelectedList('popular');
            }
        } else {
            if (selectedList === 'genre') {
                pageRef.current = 1;
                setTitles([]);
                loadSelected(1);
            } else {
                setSelectedList('genre');
            }
        }
    }, [selectedGenres, selectedList]);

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
        setSelectedGenres,
    };
}
