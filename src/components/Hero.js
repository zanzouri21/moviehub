import React from 'react'
import Navbarr from './Navbarr'

function Hero({settext, scrollToMovies}) {
  return (
    <div>

         <section className="hero">
            <Navbarr settext={settext}/>
      <div className="hero-content">
<h1>Enter the Ultimate Movie Universe</h1>
<p>Step into a world where every story comes alive.</p>

        <button onClick={scrollToMovies}>Explore Now</button>
      </div>
    </section>   

    </div>
  )
}

export default Hero