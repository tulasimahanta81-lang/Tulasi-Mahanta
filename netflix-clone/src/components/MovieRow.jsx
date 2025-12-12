import React, { useRef, useState } from 'react'
import MovieCard from './MovieCard'
import '../styles/MovieRow.css'

function MovieRow({ title, movies }) {
    const rowRef = useRef(null)
    const [scrollPosition, setScrollPosition] = useState(0)

    const handleScroll = (direction) => {
        const container = rowRef.current
        const scrollAmount = container.offsetWidth * 0.8

        if (direction === 'left') {
            container.scrollLeft -= scrollAmount
            setScrollPosition(container.scrollLeft - scrollAmount)
        } else {
            container.scrollLeft += scrollAmount
            setScrollPosition(container.scrollLeft + scrollAmount)
        }
    }

    return (
        <div className="movie-row">
            <h2 className="movie-row__title">{title}</h2>
            <div className="movie-row__container">
                <button
                    className="movie-row__arrow movie-row__arrow--left"
                    onClick={() => handleScroll('left')}
                    style={{ display: scrollPosition > 0 ? 'flex' : 'none' }}
                >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                    </svg>
                </button>
                <div className="movie-row__posters" ref={rowRef}>
                    {movies.map((movie, index) => (
                        <MovieCard key={index} movie={movie} />
                    ))}
                </div>
                <button
                    className="movie-row__arrow movie-row__arrow--right"
                    onClick={() => handleScroll('right')}
                >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                    </svg>
                </button>
            </div>
        </div>
    )
}

export default MovieRow
