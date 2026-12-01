import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext.jsx";
import { MovieCard } from "../components/MovieCard.jsx";

export const Favorites = () => {

    const { favorites } = useMovieContext();

    if (favorites.length > 0) {
        return <div className="favorites-container">
            <h2>Your Favorite Movies</h2>
            <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard key={movie.ids.trakt} movie={movie} />
          ))}
        </div>
        </div>
        
    }
    else return <div className="favorites-empty">
        <h2>No favorite movies yet</h2>
        <p>Add some movies to your favorites to see them here.</p>
    </div>
};