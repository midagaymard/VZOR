import { seats } from "../../data/seats.js";
import { rows } from "../../data/seats.js";
import Seat from "../Seat/Seat.jsx";
import styles from "./CinemaHall.module.css";

const CinemaHall = () => {
    return (
        <div className={styles["cinema-hall"]}>
                <div className={styles["content"]}>
                    <div className={styles["info"]}>
                        <h4>Зал 1</h4>
                        <p>
                            2D ◦ 300 ₽ за место
                        </p>
                    </div>
                    <div className={styles["seats"]}>
                        {rows.map((row, index) => (
                            <div key={index} className={styles["row"]}>
                                <span>{index + 1}</span>

                                {row.map(seat => (
                                    <Seat
                                        key={seat.id}
                                        seat={seat}
                                    />
                                ))}

                                <span>{index + 1}</span>
                            </div>
                        ))}
                    </div>
                    <div className={styles["colors"]}>
                        <p className={styles["free"]}>
                            Свободно
                        </p>
                        <p className={styles["chose"]}>
                            Выбрано
                        </p>
                        <p className={styles["booked"]}>
                            Занято
                        </p>
                    </div>
                </div>
        </div>
    );
};

export default CinemaHall;