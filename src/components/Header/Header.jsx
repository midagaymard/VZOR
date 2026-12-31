import {useCinemaStore} from "../../stores/useCinemaStore.js";
import styles from "./Header.module.css";

const Header = () => {
    const count = useCinemaStore(
        state => state.bookedSeats.length
    );

    return (
        <header className={styles["header-overlay"]}>
            <div className="container">
                <div className={styles["content"]}>
                    <div className={styles["logo"]}>
                        <img src="/icons/logo.svg" alt=""/>
                        <p className={styles["title"]}>ВЗОР</p>
                    </div>
                    <button className={styles["tickets"]} type="button">
                        <img src="/icons/ticket.svg" alt=""/>
                        <span>Мои билеты</span>
                        <span className={styles["count"]}>{count}</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;