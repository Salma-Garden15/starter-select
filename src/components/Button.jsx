import React from "react";
// This button has no state of its own; App supplies its selection and handler.
export default function Button({ pokemon, selected, handleClick }) {
  return (
    <button
      type="button"
      className={`pokemon-card ${pokemon.type.toLowerCase()} ${selected ? "selected" : ""}`}
      aria-pressed={selected}
      onClick={handleClick}
    >
      <span className="art">
        <img src={pokemon.image} alt={pokemon.name} />
      </span>
      <strong>{pokemon.name}</strong>
      <span className="badge">
        {pokemon.type}
        {pokemon.name === "Bulbasaur"
          ? " / Poison"
          : pokemon.name === "Rowlet"
            ? " / Flying"
            : ""}
      </span>
      <span className="pick">{selected ? "✓ Selected" : "Choose starter"}</span>
    </button>
  );
}
