import { seats } from "../data/seats.js";
import { movies } from "../data/movies.js";

export const selectSelectedTickets = (state) => seats.filter(seat =>
        state.selectedSeats.includes(seat.id));

export const selectTotalPrice = (state) => selectSelectedTickets(state).reduce(
        (acc, seat) => acc + seat.price, 0);

export const selectCurrentMovie = (state) => {
    const currentMovie = movies.find((movie) => movie.id === state.selectedMovieId);
    if(!currentMovie) return null;
    return currentMovie;
};