import { seats } from "../../data/seats.js";
import Seat from "../Seat.jsx";
import styles from "./CinemaHall.module.css";

const CinemaHall = () => {
    return (
        <div className={styles["container"]}>
            {seats.map((seat) => (
                <Seat
                    key={seat.id}
                    seat={seat}
                />
            ))}
        </div>
    );
};

export default CinemaHall;