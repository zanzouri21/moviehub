import React from 'react'
import ReactStars from 'react-stars'
function Trendcards({el,onSelect }) {
  return (
    <div>
    <div className="trend-card" onClick={() => onSelect && onSelect(el)}>
      <img
        src={el.purl}
        alt={el.name}
        className="movie-img"
      />

      <div className="movie-rate">
        <ReactStars
  count={5}
  size={24}
  edit={false}
  value={el.rate}
  color2={'#ff3c00'} />
      </div>

      <div className="overlay"></div>
<span className="movie-duration">{el.duration}</span>
      <div className="movie-info">
        <h4>{el.name}</h4>
        <p className="movie-descrip">{el.descrip}</p>
        
      </div>
    </div>

        
    </div>
  )
}

export default Trendcards