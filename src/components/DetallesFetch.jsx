import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function DetallesFetch() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      .then((res) => res.json())
      .then((data) => setPokemon(data));
  }, [name]);

  if (!pokemon) return <p>Cargando...</p>;

  return (
    <div className="divDetallesPoke">
      <h1>{pokemon.name}</h1>
      <img
        src={pokemon.sprites.other["official-artwork"].front_default}
        alt={pokemon.name}
      />
      <p>Altura: {pokemon.height} </p>
      <p>Peso: {pokemon.weight} </p>
    </div>
  );
}

export default DetallesFetch;
