import {useState, useEffect, useCallback, useRef} from 'react';

export interface MediaApi<T> {
    getGenre: () => Promise<{ id: number; name: string }[]>;
    // called for a “default” list such as popular/topRated/etc; you may ignore the
    // key in a simple implementation, or the wrapper can handle the switch.
    getList: (page: number, listKey?: string) => Promise<T[]>;
    search: (page: number, query: string) => Promise<T[]>;
    byGenre: (page: number, genreIds: string) => Promise<T[]>;
}

export default function useMedia<T>(api: MediaApi<T>) {
    const [genres, setGenres] = useState<Record<number, string>>({});
    const [titles, setTitles] = useState<T[]>([]);
    const [error, setError] = useState<Error | null>(null);
    const [loading, setLoading] = useState(true);
    // use a ref to keep track of the current page number; this avoids the
    // unused-state warning and doesn't trigger re-renders when the page changes.
    const pageRef = useRef(1);
    const [hasMore, setHasMore] = useState(true);
    const [selectedList, setSelectedList] = useState('popular');
    const [selectedGenres, setSelectedGenres] = useState<number[]>([]);

    const loadGenre = async () => {
        const g = await api.getGenre();
        setGenres(Object.fromEntries(g.map(({ id, name }) => [id, name])));
    };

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
                    const existingIds = new Set(prev.map((m: any) => (m as any).id));
                    const unique = newItems.filter((m: any) => !existingIds.has((m as any).id));
                    return [...prev, ...unique];
                });
                setHasMore(newItems.length > 0);
            } catch (err) {
                const message = err instanceof Error ? err.message : String(err);
                setError(new Error(`Failed to load items. ${message}`));
            } finally {
                setLoading(false);
            }
        },
        [selectedList, selectedGenres]
    );

    const loadMore = useCallback(() => {
        pageRef.current += 1;
        loadSelected(pageRef.current);
    }, [loadSelected]);

    useEffect(() => {
        loadGenre();
    }, []);

    // whenever the list key changes we reset paging and titles. clearing
    // selectedGenres only when we actually have some avoids dispatching a new
    // array on every render (which previously triggered a render loop).
    useEffect(() => {
        if (selectedList !== 'genre' && selectedGenres.length > 0) {
            setSelectedGenres([]);
        }

        pageRef.current = 1;
        setTitles([]);
        loadSelected(1);
        // loadSelected is stable except when selectedList/genres change, but
        // we don't want this effect to re-run for those state updates – we
        // intentionally only track `selectedList` here.
        // eslint-disable-next-line react-hooks/exhaustive-deps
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
