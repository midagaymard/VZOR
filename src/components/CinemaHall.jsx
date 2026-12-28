import { seats } from "../data/seats.js";
import Seat from "./Seat.jsx";

const CinemaHall = () => {
    return (
        <div className="container">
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