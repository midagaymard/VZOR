import { create } from "zustand";
import { movies } from "../data/movies.js";

export const useMoviesStore = create((set) => ({
    selectedMovieId: movies[0]?.id ?? null,

    selectMovie: (id) => set({selectedMovieId: id})
}))