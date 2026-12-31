import CinemaHall from "./components/CinemaHall/CinemaHall.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header/Header.jsx";
import MoviesList from "./components/MoviesList/MoviesList.jsx";
import Schedule from "./components/Schedule/Schedule.jsx";



function App() {
  return (
      <>
          <Header />
          <MoviesList />
          <Schedule />
          <CinemaHall />
          <Sidebar />
      </>
  )
}

export default App
