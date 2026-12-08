import { Component, inject } from '@angular/core';
import { TeamStore } from '../../stores/team-store';
import { PokemonCard } from '../../components/pokemon-card/pokemon-card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-team-page',
  imports: [PokemonCard, RouterLink],
  templateUrl: './team-page.html',
  styleUrl: './team-page.css',
})
export class TeamPage {
  readonly teamStore = inject(TeamStore);
}
