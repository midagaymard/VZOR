import {useCinemaStore} from "../../stores/useCinemaStore.js";
import styles from "./Seat.module.css"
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
                styles["seat"],
                isSelected ? styles["selected"] : null,
                isBooked ? styles["booked"] : null,
            )}
        >
            {isBooked ? "×" : seat.number }
        </button>
    )
}

export default Seat;