import React from 'react';
import ReactStars from 'react-stars';

function Filter({ setrate, settext, activeTab, setActiveTab }) {
  return (
    <div className='filter-bar' style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
      
      <div className="nav-search" style={{ flex: 1 }}>
        <input 
          type="text" 
          placeholder="Search your movie" 
          onChange={(e) => settext(e.target.value)} 
          style={{ width: '100%', padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
      </div>

      {/* Movies / Series buttons */}
      <div className="tab-buttons" style={{ display: 'flex', gap: '10px' }}>
        <button 
          style={{ backgroundColor: activeTab === 'movies' ? '#ff3c00' : '#ddd', color: activeTab === 'movies' ? '#fff' : '#000', padding: '8px 16px', border: 'none', borderRadius: '5px' }}
          onClick={() => setActiveTab('movies')}
        >
          Movies
        </button>
        <button 
          style={{ backgroundColor: activeTab === 'series' ? '#ff3c00' : '#ddd', color: activeTab === 'series' ? '#fff' : '#000', padding: '8px 16px', border: 'none', borderRadius: '5px' }}
          onClick={() => setActiveTab('series')}
        >
          Series
        </button>
      </div>

      <ReactStars
        count={5}
        size={24}
        onChange={(newRating)=>setrate(newRating)}
        color2={'#ff3c00'}
      />
    </div>
  )
}

export default Filter;
