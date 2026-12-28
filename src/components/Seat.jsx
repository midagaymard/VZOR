import {useCinemaStore} from "../stores/useCinemaStore.js";

const Seat = ( { seat } ) => {

    const toggleSeat = useCinemaStore(
        state => state.toggleSeat,
    );

    const isSelected = useCinemaStore(
        state => state.selectedSeats.includes(seat.id)
    );

    console.log(`${seat.id}`);

    return (
        <button
            disabled={ seat.isBooked }
            onClick={ ()  => toggleSeat(seat.id) }
            className={ isSelected ? "seat selected" : "seat" }
        >
            { seat.number }
        </button>
    )
}

export default Seat;