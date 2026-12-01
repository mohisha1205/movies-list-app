import { useMovieContext } from "../contexts/MovieContext.jsx";
import "../css/MovieCard.css";

export const MovieCard = ({ movie }) => {
    const {addToFavorites, removeFromFavorites, isFavorite } = useMovieContext();
    const isFav = isFavorite(movie.ids.trakt);

    const onFavoriteClick = (e) => {
        e.preventDefault();
        if (isFav) removeFromFavorites(movie.ids.trakt);
        else addToFavorites(movie);
    };

  return (
    <div className="movie-card">
        <div className="movie-poster">
            <a href={movie.trailer} target="_blank" rel="noopener noreferrer">
                <img src={`https://media.trakt.tv/movies/${movie.ids.trakt}/medium/poster.webp`} alt={movie.title} />
            </a>
            <div className="movie-overlay">
                <button className={`favorite-btn ${isFav ? "active" : ""}`} onClick={onFavoriteClick}>❤</button>
            </div>
        </div>
        <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.year}</p>
        </div>
    </div>
    );
};