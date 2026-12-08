import { Component, inject, input, resource } from '@angular/core';
import { DecimalPipe, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PokemonApi } from '../../services/pokemon-api';
import { computed } from '@angular/core';
import { PokemonNotFoundError } from '../../errors/pokemon-not-found';
import { TeamStore } from '../../stores/team-store';
import { Pokemon } from '../../models/pokemon';

@Component({
  selector: 'app-pokemon-page',
  imports: [DecimalPipe, TitleCasePipe, RouterLink],
  templateUrl: './pokemon-page.html',
  styleUrl: './pokemon-page.css',
})
export class PokemonPage {
  private readonly pokemonApi = inject(PokemonApi);
  readonly name = input.required<string>();
  readonly pokemon = resource({
    params: () => this.name(),
    loader: ({ params }) => this.pokemonApi.getPokemonByName(params),
  });
  readonly isNotFound = computed(() => this.pokemon.error() instanceof PokemonNotFoundError);

  readonly teamStore = inject(TeamStore); //Import the store
  toggleTeam(pokemon: Pokemon): void {
    //To make one button two usages in the store
    if (this.teamStore.contains(pokemon.id)) {
      this.teamStore.remove(pokemon.id);
    } else {
      this.teamStore.add(pokemon);
    }
  }
}
