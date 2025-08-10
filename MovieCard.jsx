const MovieCard = ({ movie }) => {
  return (
    <div className="movie">
      
      {/* 1st div → Year (hidden until hover) */}
      <div>
        <p>{movie.Year}</p>
      </div>

      {/* 2nd div → Image (always visible) */}
      <div>
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/400"}
          alt={movie.Title}
        />
      </div>

      {/* 3rd div → Movie Type & Title */}
      <div>
        <span>{movie.Type}</span>
        <h3>{movie.Title}</h3>
      </div>

    </div>
  );
};

export default MovieCard;
