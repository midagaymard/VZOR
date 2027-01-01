import { useCinemaStore } from "../../stores/useCinemaStore.js";
import styles from "./Ticket.module.css";

const Ticket = ({ seat }) => {
    const toggleSeat = useCinemaStore(
        state => state.toggleSeat
    );

    return (
        <li className={styles["ticket"]}>
            <span className={styles["info"]}>
                Ряд {seat.row}, место {seat.number}
            </span>
            <span className={styles["price"]}>
                {seat.price} ₽
            </span>
            <button
                className={styles["button"]}
                onClick={() => toggleSeat(seat.id)}
            >
                ×
            </button>
        </li>
    );
};

export default Ticket;