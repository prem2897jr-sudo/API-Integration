import React from "react";

const Pokeinfo = ({ data, onClose }) => {
  if (!data) return null; 

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>X</button>
        <h1>{data.name.toUpperCase()}</h1>
        <img src={data.sprites.front_default} alt={data.name} />
        <div className="pokemon-types">
                         {data.types.map((t) => (
                         <span key={t.type.name}>{t.type.name}</span>
                         ))}
    </div>
    <div className="pokemon-stats">
      <p>HP: {data.stats[0].base_stat}</p>
      <p>Attack: {data.stats[1].base_stat}</p>
      <p>Defense: {data.stats[2].base_stat}</p>
      <p>Special-Attack: {data.stats[3].base_stat}</p>
      <p>Special-Defense: {data.stats[4].base_stat}</p>
      <p>Speed: {data.stats[5].base_stat}</p>
    </div>
  
        

        
        
      </div>
    </div>
  );
};

export default Pokeinfo;
