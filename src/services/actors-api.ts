import { getData } from "./tmdb-client";

export const getPopularActors = async (pageNum = 1) => {
    try {
        const data = await getData('/person/popular?', pageNum);
        return data.results;
    } catch (error) {
        throw new Error(`Error fetching popular actors: ${error}`);
    }
};

export const searchActors = async (pageNum = 1, query: string) => {
    try {
        const data = await getData(`/search/person?query=${encodeURIComponent(query)}&`, pageNum);
        return data.results;
    } catch (error) {
        throw new Error(`Error searching actors: ${error}`);
    }
};
