import { useCinemaStore } from "../../stores/useCinemaStore.js";
import { useMoviesStore } from "../../stores/useMoviesStore.js";
import { useScheduleStore } from "../../stores/useScheduleStore.js";
import {selectCurrentMovie, selectSelectedTickets, selectTotalPrice} from "../../stores/cinemaSelectors.js";
import { selectDateLabel } from "../../stores/scheduleSelectors.js";
import { useShallow } from "zustand/react/shallow";
import Ticket from "../Ticket/Ticket.jsx";
import styles from "./Sidebar.module.css";

const Sidebar = () => {
    const movie = useMoviesStore(selectCurrentMovie);

    const dateLabel = useScheduleStore(selectDateLabel);

    const selectedTime = useScheduleStore(
        state => state.selectedTime
    );

    const selectedTickets = useCinemaStore(
        useShallow(selectSelectedTickets)
    );

    const totalPrice = useCinemaStore(selectTotalPrice);

    const clearSeats = useCinemaStore(state => state.clearSeats);
    const toggleModal = useCinemaStore(state => state.toggleModal);

    const hasTickets = selectedTickets.length > 0;

    return (
        <div className={styles["sidebar"]}>
            <div className={styles["top"]}>
                <h3>Ваши билеты</h3>
                {hasTickets && (
                    <button
                        className={styles["clear-button"]}
                        onClick={clearSeats}
                    >
                        Очистить
                    </button>
                )}
            </div>
            {hasTickets ? (
                <>
                    <div className={styles["movie-info"]}>
                        <h4 className={styles["title"]}>
                            {movie?.title}
                        </h4>
                        <div className={styles["session"]}>
                            <span>{dateLabel}</span>
                            <span>·</span>
                            <span>
                                {selectedTime ?? "Время не выбрано"}
                            </span>
                            <span>·</span>
                            <span>Зал 1</span>
                        </div>
                    </div>
                    <ul className={styles["tickets"]}>
                        {selectedTickets.map(seat => (
                            <Ticket
                                key={seat.id}
                                seat={seat}
                            />
                        ))}
                    </ul>
                    <div className={styles["bottom"]}>
                        <div className={styles["total"]}>
                            <span>Итого</span>
                            <span className={styles["price"]}>{totalPrice} ₽</span>
                        </div>
                        <button
                            className={styles["booking-button"]}
                            onClick={toggleModal}
                            disabled={!selectedTime || !movie}
                        >
                            Забронировать
                        </button>
                    </div>
                </>
            ) : (
                <p className={styles["empty"]}>
                    Вы пока не выбрали ни одного места
                </p>
            )}
        </div>
    );
};

export default Sidebar;