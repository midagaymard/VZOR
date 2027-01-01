import Header from "./components/Header/Header.jsx";
import MoviesList from "./components/MoviesList/MoviesList.jsx";
import Schedule from "./components/Schedule/Schedule.jsx";
import Booking from "./components/Booking/Booking.jsx";
import Modal from "./components/Modal.jsx";



function App() {
  return (
      <>
          <Header />
          <main>
              <MoviesList />
              <Schedule />
              <Booking />
          </main>
          <Modal />
      </>
  )
}

export default App
