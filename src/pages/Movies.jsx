import MovieCard from "../components/MovieCard";
import { moviesData } from "../data/moviesData";

const Movies = () => {
  return (
    <div className="movies-page">
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>🎥 Movies</h1>

      <div className="movies-grid">
        {moviesData.results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Movies;
