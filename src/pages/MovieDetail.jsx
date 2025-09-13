import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieById } from "../api/movies";
import ReviewForm from "../components/ReviewForm";
import RatingStars from "../components/RatingStars";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    getMovieById(id).then((res) => {
      setMovie(res.data.movie);
      setReviews(res.data.reviews || []);
    });
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold">{movie.title}</h1>
      <p className="mb-4">{movie.synopsis}</p>
      <RatingStars value={movie.averageRating} />

      <h3 className="mt-6 text-lg font-semibold">Reviews</h3>
      <ul className="space-y-2 mb-4">
        {reviews.map((r) => (
          <li key={r._id}>
            <strong>{r.user?.username || "User"}:</strong> {r.rating}⭐ — {r.text}
          </li>
        ))}
      </ul>

      <ReviewForm
        movieId={id}
        onAdd={(newReview) => setReviews((prev) => [...prev, newReview])}
      />
    </div>
  );
}
