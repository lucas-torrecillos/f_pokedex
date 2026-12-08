import { Component, inject, resource } from '@angular/core';
import { PokemonApi } from '../../services/pokemon-api';
import { PokemonCard } from '../../components/pokemon-card/pokemon-card';

@Component({
  selector: 'app-home-page',
  imports: [PokemonCard],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  private readonly pokemonApi = inject(PokemonApi);

  readonly pokemons = resource({
    loader: () => this.pokemonApi.getPokemons(),
  });
}
