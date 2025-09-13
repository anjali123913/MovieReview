import React, { useEffect, useState } from "react";
import { getProfile } from "../api/users";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (user) getProfile(user.id).then((res) => setProfile(res.data));
  }, [user]);

  if (!user) return <p>Please login first.</p>;
  if (!profile) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">{profile.username}</h1>
      <p>Email: {profile.email}</p>
      <h3 className="mt-4 font-semibold">Your Reviews</h3>
      <ul>
        {profile.reviews?.map((r) => (
          <li key={r._id}>{r.movie?.title} — {r.rating} stars</li>
        ))}
      </ul>
    </div>
  );
}
