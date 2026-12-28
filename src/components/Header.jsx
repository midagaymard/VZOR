import {useCinemaStore} from "../stores/useCinemaStore.js";

const Header = () => {
    const count = useCinemaStore(
        state => state.selectedSeats.length
    );

    return (
        <header className="header">
            <h1>CINEMA</h1>
            <span>Билеты: {count}</span>
        </header>
    );
};

export default Header;