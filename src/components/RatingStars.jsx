import React from "react";

export default function RatingStars({ value = 0 }) {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1 <= value);
  return (
    <div className="flex space-x-1">
      {stars.map((filled, i) => (
        <span key={i}>{filled ? "⭐" : "☆"}</span>
      ))}
    </div>
  );
}
