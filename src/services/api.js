const BASE_URL = "https://api.trakt.tv";
const CLIENT_ID = import.meta.env.VITE_CLIENT_ID;
export const getPopularMovies = async () => {
    const response = await fetch(
        `${BASE_URL}/movies/popular?extended=full`, 
        {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "User-Agent": "MovieListApp/1.0",
                "trakt-api-version": "2",
                "trakt-api-key": CLIENT_ID
            }
        }
    );
    const data = await response.json();
    return data;
};  

export const searchMovies = async (query) => {
    const response = await fetch(
        `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}&extended=full`, 
        {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "User-Agent": "MovieListApp/1.0",
                "trakt-api-version": "2",
                "trakt-api-key": CLIENT_ID
            }
        }
    );
    const data = await response.json();
    return data.map((item) => item.movie);
};  