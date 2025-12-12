import React from 'react'
import '../styles/Hero.css'

function Hero() {
    return (
        <section className="hero">
            <div className="hero__content">
                <h1 className="hero__title">Stranger Things</h1>
                <div className="hero__buttons">
                    <button className="hero__button hero__button--play">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                        Play
                    </button>
                    <button className="hero__button hero__button--info">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                        </svg>
                        More Info
                    </button>
                </div>
                <p className="hero__description">
                    When a young boy vanishes, a small town uncovers a mystery involving secret experiments,
                    terrifying supernatural forces and one strange little girl.
                </p>
            </div>
            <div className="hero__fade"></div>
        </section>
    )
}

export default Hero
