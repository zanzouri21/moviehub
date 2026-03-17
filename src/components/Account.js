import React from "react";
import Moviecard from "./Moviecard";

function Account({ favorites }) {
  return (
    <div className="account-page">

      <h2>Your Favorite Movies</h2>

      <div className="movielist">
        {favorites.length === 0 ? (
          <p >No favorites yet...</p>
        ) : (
          favorites.map((movie, index) => (
            <Moviecard key={index} el={movie} />
          ))
        )}
      </div>

    </div>
  );
}

export default Account;
