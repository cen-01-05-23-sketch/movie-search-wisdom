/* eslint-disable react/prop-types */

const MovieCard = ({ movie }) => {
  const shortText =
    movie.overview.length > 100
      ? movie.overview.substring(0, 100) + "..."
      : movie.overview;

  return (
    <div className="movie-card">
      <img className="movie-poster" src={movie.poster_path} alt={movie.title} />

      <h3 className="movie-title">{movie.title}</h3>

      <p className="movie-details">
        <strong>Release:</strong> {movie.release_date.substring(0, 4)} <br />
        <strong>Popularity:</strong> {movie.popularity}
      </p>

      <p className="overview">{shortText}</p>
    </div>
  );
};

export default MovieCard;
