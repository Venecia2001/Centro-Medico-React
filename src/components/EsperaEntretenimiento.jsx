import React, { useEffect, useState } from "react";
import "./header.css";
import { Link } from "react-router-dom";

function EsperaEntretenimiento() {
  const [pokemon, setPokemones] = useState({
    results: [],
    next: null,
    previous: null,
  });
  const [urlPokemon, setUrlPokemon] = useState(
    "https://pokeapi.co/api/v2/pokemon/",
  );
  // const urlPokemo = "https://pokeapi.co/api/v2/pokemon/";

  useEffect(() => {
    fetch(urlPokemon)
      .then((resp) => resp.json())
      .then((data) => {
        setPokemones(data);
      });
  }, [urlPokemon]);

  useEffect(() => {
    console.log("Estado pokemon actualizado:", pokemon);
    console.log("la url next:", pokemon.next);
    console.log("la url previa es:", pokemon.previous);
  }, [pokemon]);

  const handleNext = () => {
    if (pokemon.next) setUrlPokemon(pokemon.next);
  };

  const handlePrevius = () => {
    if (pokemon.previous) setUrlPokemon(pokemon.previous);
  };
  const arrayPokemones = pokemon.results;

  return (
    <div className="divEntretenimiento">
      <div className="divBotones">
        <button onClick={handlePrevius}>Anteriores</button>
        <button onClick={handleNext}>Siguientes</button>
      </div>
      <div className="contenedorPokemones">
        {pokemon?.results?.map((poke) => (
          <Link
            to={`/pokemon/${poke.name}`}
            key={poke.name}
            className="tarjetaPokemon"
          >
            <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${poke.url
                .split("/")
                .slice(-2, -1)}.png`}
              alt={poke.name}
            />
            <p>{poke.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default EsperaEntretenimiento;
