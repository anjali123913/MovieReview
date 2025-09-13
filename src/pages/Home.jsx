import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center py-10">
      <h1 className="text-3xl font-bold mb-4">
        Welcome to <span className="text-blue-600">Movie Review Platform</span>
      </h1>
      <p className="mb-6 text-gray-700">
        Discover movies, read honest reviews, and share your thoughts with the community.
      </p>
      <div className="space-x-4">
        <Link
          to="/movies"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Browse Movies
        </Link>
        <Link
          to="/login"
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Login
        </Link>
      </div>
    </div>
  );
}
