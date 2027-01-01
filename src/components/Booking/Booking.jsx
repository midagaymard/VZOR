import CinemaHall from "../CinemaHall/CinemaHall.jsx";
import Sidebar from "../Sidebar/Sidebar.jsx";
import styles from "./Booking.module.css";

const Booking = () => {
    return (
        <div className={styles["booking"]}>
            <div className="container">
                <div className={styles["content"]}>
                    <CinemaHall />
                    <Sidebar />
                </div>
            </div>
        </div>
    )
}

export default Booking;