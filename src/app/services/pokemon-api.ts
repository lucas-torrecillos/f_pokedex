import {Injectable} from '@angular/core';
import {environment} from '../../environments/environment';
import {Pokemon, PokemonApiResponse} from '../models/pokemon';

import {PokemonDetails, PokemonDetailsApiResponse} from '../models/pokemon-details';

import {PokemonNotFoundError} from '../errors/pokemon-not-found';

//To make it available from anywhere in the app
@Injectable({
  providedIn: 'root',
})

export class PokemonApi {
  private readonly apiUrl = environment.apiUrl;
  private readonly spriteUrl = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

  async getPokemons(): Promise<Pokemon[]> {
    const response = await fetch(`${this.apiUrl}/pokemon?limit=151`);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data: PokemonApiResponse = await response.json();
    return data.results.map((pokemon) => {
      const id = Number(pokemon.url.split('/').filter(Boolean).pop());
      return {
        id: id,
        name: pokemon.name,
        image: `${this.spriteUrl}/${id}.png`,
      };
    });
  }
  //Get a pokemon with his name
  async getPokemonByName(name: string): Promise<PokemonDetails> {
    const response = await fetch(
      `${this.apiUrl}/pokemon/${encodeURIComponent(name)}`
    );
    if (response.status === 404) {
      throw new PokemonNotFoundError(name);
    }
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data: PokemonDetailsApiResponse = await response.json();
    return {
      id: data.id,
      name: data.name,
      image:
        data.sprites.other['official-artwork'].front_default ??
        data.sprites.front_default ??
        `${this.spriteUrl}/${data.id}.png`,
      height: data.height / 10,
      weight: data.weight / 10,
      types: data.types.map((entry) => entry.type.name),
      stats: data.stats.map((entry) => ({
        name: entry.stat.name,
        value: entry.base_stat,
      })),
    };
  }

}
