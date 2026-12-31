import {useCinemaStore} from "../stores/useCinemaStore.js";
import cn from "classnames";

const Seat = ( { seat } ) => {

    const toggleSeat = useCinemaStore(
        state => state.toggleSeat,
    );

    const isBooked = useCinemaStore(
        state => state.bookedSeats.includes(seat.id),
    )

    const isSelected = useCinemaStore(
        state => state.selectedSeats.includes(seat.id)
    );

    console.log(`${seat.id}`);

    return (
        <button
            disabled={ isBooked }
            onClick={ ()  => toggleSeat(seat.id) }
            className={cn(
                "seat",
                isSelected ? "selected" : null,
                isBooked ? "booked" : null,
            )}
        >
            { seat.number }
        </button>
    )
}

export default Seat;