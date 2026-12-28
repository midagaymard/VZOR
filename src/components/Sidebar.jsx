import {useCinemaStore} from "../stores/useCinemaStore.js";
import { selectSelectedTickets, selectTotalPrice } from "../stores/cinemaSelectors.js";
import {useShallow} from "zustand/react/shallow";

const Sidebar = () => {

    const selectedTickets = useCinemaStore(
        useShallow(selectSelectedTickets)
    );

    const totalPrice = useCinemaStore(selectTotalPrice);

    const toggleSeat = useCinemaStore(state => state.toggleSeat);

    const clearSeats = useCinemaStore(state => state.clearSeats);

    const toggleModal = useCinemaStore(state => state.toggleModal);

    return (
        <div className="sidebar">
            <h3>Ваши билеты </h3>
            {selectedTickets.length > 0 ? (
                <>
                <ul>
                    {selectedTickets.map( seat => (
                    <li key={seat.id}>
                        <span>Ряд {seat.row}, &nbsp;</span>
                        <span>место {seat.number} &nbsp;</span>
                        <span>{seat.price} ₽</span>
                        <button onClick={() => toggleSeat(seat.id)}>X</button>
                    </li>))}
                </ul>
                    <hr/>
                    <p>Количество: {selectedTickets.length}</p>
                    <p>Итого: {totalPrice} ₽</p>
                    <div>
                        <button onClick={clearSeats}>
                            Очистить все
                        </button>

                        <button onClick={toggleModal}>
                            Забронировать
                        </button>
                    </div>

                </>
                )
                :  <p>Вы пока не выбрали ни одного места</p>
            }
        </div>
    )
}

export default Sidebar;