import React from "react";
import { Link } from "react-router-dom";
import RatingStars from "./RatingStars";

export default function MovieCard({ movie }) {
  return (
    <div className="p-3 border rounded">
      <img src={movie.posterUrl} alt={movie.title} className="w-full h-60 object-cover mb-2" />
      <h3 className="font-bold">{movie.title}</h3>
      <RatingStars value={movie.averageRating} />
      <Link to={`/movies/${movie._id}`} className="text-blue-600">Details</Link>
    </div>
  );
}
