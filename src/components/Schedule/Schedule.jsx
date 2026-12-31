import {useScheduleStore} from "../../stores/useScheduleStore.js";
import {generateDates} from "../../utils/generateDates.js";
import styles from "./Schedule.module.css";
import cn from "classnames";
import { times } from "../../data/times.js";
import { isSessionAvailable } from "../../utils/isSessionAvailable.js";

const Schedule = () => {

    const dates = generateDates(3);

    const selectedDate = useScheduleStore(
        state => state.selectedDate
    );

    const selectDate = useScheduleStore(
        state => state.selectDate
    );

    const selectedTime = useScheduleStore(
        state => state.selectedTime
    );

    const selectTime = useScheduleStore(
        state => state.selectTime
    );

    return (
        <div className={styles["schedule"]}>
            <div className="container">
                <div className={styles["content"]}>
                    <div className={styles["selector"]}>
                        <h4 className={styles["title"]}>
                            Дата
                        </h4>
                        <div className={styles["selectors"]}>
                            {dates.map((date) => (
                                <button
                                    className={cn(
                                        styles["button"],
                                        {[styles.selected]: selectedDate === date.id}
                                    )}
                                    onClick={() => selectDate(date.id)}
                                    key={date.id}
                                >
                                    {date.label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className={styles["selector"]}>
                        <h4 className={styles["title"]}>
                            Сеанс
                        </h4>
                        <div className={styles["selectors"]}>
                            {times.map((time, index) => (
                                <button
                                    className={cn(
                                        styles["button"],
                                        {[styles.selected]: selectedTime === time}
                                    )}
                                    onClick={() => selectTime(time)}
                                    key={index}
                                    disabled={!isSessionAvailable(selectedDate, time)}
                                >
                                    {time}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Schedule;