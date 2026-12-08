import {Component, inject, input, resource} from '@angular/core';
import {DecimalPipe, TitleCasePipe} from '@angular/common';
import {RouterLink} from '@angular/router';
import {PokemonApi} from '../../services/pokemon-api';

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
    loader: ({params}) => this.pokemonApi.getPokemonByName(params),
  });
}
