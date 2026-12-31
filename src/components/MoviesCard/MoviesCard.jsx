import styles from "./MoviesCard.module.css";
import { formatDuration } from "../../utils/formatDuration.js";
import {useMoviesStore} from "../../stores/useMoviesStore.js";
import cn from "classnames";

const MoviesCard = ({ movie }) => {

    const isSelected = useMoviesStore(
        state => state.selectedMovieId === movie.id
    );

    const selectMovie = useMoviesStore(
        state => state.selectMovie
    )

    return (
        <button className={cn(
            isSelected ? styles["selected"] : null,
            styles["card"])}
            style={{backgroundImage: `url(${movie.poster})`}}
            type="button"
            onClick={() => selectMovie(movie.id)}
            aria-pressed={isSelected}
        >
            <span className={styles["title"]}>{movie.title}</span>
            <div className={styles["description"]}>
                <span>{movie.genres}</span>
                <span> ◦ </span>
                <span>{formatDuration(movie.duration)}</span>
            </div>
        </button>
    )
}

export default MoviesCard;