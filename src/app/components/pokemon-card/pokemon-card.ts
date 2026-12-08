import { Component, input } from '@angular/core';
import { Pokemon } from '../../models/pokemon';
import { DecimalPipe, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pokemon-card',
  imports: [DecimalPipe, TitleCasePipe, RouterLink],
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.css',
})
export class PokemonCard {
  readonly pokemon = input.required<Pokemon>();
}
