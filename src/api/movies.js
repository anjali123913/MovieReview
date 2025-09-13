import api from "./axiosInstance";

export const getMovies = (params) => api.get("/movies", { params });
export const getMovieById = (id) => api.get(`/movies/${id}`);
export const addReview = (id, data) => api.post(`/reviews/${id}`, data);
