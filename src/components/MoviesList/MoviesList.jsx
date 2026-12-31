import { movies } from "../../data/movies.js";
import styles from "./MoviesList.module.css";
import MoviesCard from "../MoviesCard/MoviesCard.jsx";

const MoviesList = () => {

    return (
        <div className={styles["list-overlay"]}>
            <div className="container">
                <div className={styles["list"]}>
                    <h3 className={styles["title"]}>Сейчас в кино</h3>
                    <div className={styles["movies"]}>
                        {movies.map(movie => (
                            <MoviesCard
                                key={movie.id}
                                movie={movie}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MoviesList;