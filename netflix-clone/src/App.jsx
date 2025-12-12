import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import MovieRow from './components/MovieRow'
import { movieData } from './data/movies'
import './styles/App.css'

function App() {
    return (
        <div className="app">
            <Header />
            <Hero />
            <div className="movie-rows">
                {movieData.map((category, index) => (
                    <MovieRow
                        key={index}
                        title={category.title}
                        movies={category.movies}
                    />
                ))}
            </div>
        </div>
    )
}

export default App
