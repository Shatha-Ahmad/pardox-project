import type { State } from "./state.js";

export async function commandCatch(
  state: State,
  pokemonName: string,
): Promise<void> {
  if (!pokemonName) {
    console.log("Please provide a Pokemon name.");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  const pokemon = await state.pokeapi.fetchPokemon(pokemonName);

  const catchRate = 1 - pokemon.base_experience/300;
  const roll = Math.random() * 1;

  if (roll < catchRate) {
    console.log(`${pokemonName} was caught!`);

    state.pokedex[pokemon.name] = pokemon;
  } else {
    console.log(`${pokemonName} escaped!`);
  }
}
