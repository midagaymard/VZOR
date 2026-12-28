import {useCinemaStore} from "../stores/useCinemaStore.js";
import { selectTotalPrice } from "../stores/cinemaSelectors.js";

const Modal = () => {

    const isModalOpen = useCinemaStore(
        state => state.isModalOpen
    );

    const count = useCinemaStore(
        state => state.selectedSeats.length
    );

    const totalPrice = useCinemaStore(selectTotalPrice);

    const clearSeats = useCinemaStore(state => state.clearSeats);

    const toggleModal = useCinemaStore(state => state.toggleModal);


    const handleConfirmBooking = () => {
        toggleModal();
        clearSeats();
    };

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
                <div>
                    <button onClick={toggleModal}>
                        Отменить
                    </button>
                    <button onClick={handleConfirmBooking}>
                        Подтвердить
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Modal;