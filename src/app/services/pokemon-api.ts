import {Injectable} from '@angular/core';
import {environment} from '../../environments/environment';
import {Pokemon, PokemonApiResponse} from '../models/pokemon';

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
}
