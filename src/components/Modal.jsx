import {useCinemaStore} from "../stores/useCinemaStore.js";
import { selectTotalPrice } from "../stores/cinemaSelectors.js";

const Modal = () => {

    const isModalOpen = useCinemaStore(state => state.isModalOpen);

    const count = useCinemaStore(state => state.selectedSeats.length);

    const totalPrice = useCinemaStore(selectTotalPrice);

    const toggleModal = useCinemaStore(state => state.toggleModal);

    const bookSeats = useCinemaStore(state => state.bookSeats);

    const isLoading = useCinemaStore(state => state.isLoading);

    const error = useCinemaStore(state => state.error);

    if(!isModalOpen) return null;

    return (

        <div className="modal-overlay">
            <div className="modal">
                <h3>Подтверждение бронирования</h3>
                <ul>
                    <li>Фильм: Властелин Колец</li>
                    <li>Количество билетов: {count}</li>
                    <li>Итоговая стоимость: {totalPrice} ₽</li>
                </ul>
                {error && (
                    <p className="error" role="alert">
                        {error}
                    </p>
                )}
                <div>
                    <button onClick={toggleModal} disabled={isLoading}>
                        Отменить
                    </button>
                    <button onClick={bookSeats} disabled={isLoading}>
                        {isLoading ? "Бронирование" : "Подтверждение"}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Modal;