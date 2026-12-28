import { seats } from "../data/seats.js";

export const selectSelectedTickets = (state) => seats.filter(seat =>
        state.selectedSeats.includes(seat.id));

export const selectTotalPrice = (state) => selectSelectedTickets(state).reduce(
        (acc, seat) => acc + seat.price, 0);