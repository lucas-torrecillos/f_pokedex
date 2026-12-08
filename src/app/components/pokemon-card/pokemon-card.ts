import {Component, input} from '@angular/core';
import {Pokemon} from '../../models/pokemon';
import {DecimalPipe, TitleCasePipe} from '@angular/common';

@Component({
  selector: 'app-pokemon-card',
  imports: [DecimalPipe, TitleCasePipe],
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.css',
})
export class PokemonCard {
  readonly pokemon = input.required<Pokemon>();//Require a pokemon in it
}
