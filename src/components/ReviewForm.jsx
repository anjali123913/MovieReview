import React, { useState } from "react";
import { addReview } from "../api/movies";

export default function ReviewForm({ movieId, onAdd }) {
  const [form, setForm] = useState({ rating: 5, text: "" });

  const submit = async (e) => {
    e.preventDefault();
    const res = await addReview(movieId, form);
    setForm({ rating: 5, text: "" });
    if (onAdd) onAdd(res.data);
  };

  return (
    <form onSubmit={submit} className="space-y-2">
      <select
        value={form.rating}
        onChange={(e) => setForm({ ...form, rating: e.target.value })}
        className="border p-2"
      >
        {[1,2,3,4,5].map(n=> <option key={n} value={n}>{n}</option>)}
      </select>
      <textarea
        className="w-full border p-2"
        value={form.text}
        onChange={(e) => setForm({ ...form, text: e.target.value })}
      />
      <button className="px-4 py-2 bg-green-600 text-white rounded">Submit</button>
    </form>
  );
}
