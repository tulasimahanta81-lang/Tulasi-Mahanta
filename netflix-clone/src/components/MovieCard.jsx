import React, { useState } from 'react'
import '../styles/MovieCard.css'

function MovieCard({ movie }) {
    const [isHovered, setIsHovered] = useState(false)

    return (
        <div
            className="movie-card"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <img
                src={movie.image}
                alt={movie.title}
                className="movie-card__image"
            />
            {isHovered && (
                <div className="movie-card__info">
                    <h3 className="movie-card__title">{movie.title}</h3>
                    <div className="movie-card__actions">
                        <button className="movie-card__button movie-card__button--play">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </button>
                        <button className="movie-card__button">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                            </svg>
                        </button>
                        <button className="movie-card__button">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                            </svg>
                        </button>
                    </div>
                    <div className="movie-card__meta">
                        <span className="movie-card__match">{movie.match}% Match</span>
                        <span className="movie-card__rating">{movie.rating}</span>
                    </div>
                    <div className="movie-card__genres">
                        {movie.genres.join(' • ')}
                    </div>
                </div>
            )}
        </div>
    )
}

export default MovieCard
