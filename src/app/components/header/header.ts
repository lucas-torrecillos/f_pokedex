import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TeamStore } from '../../stores/team-store';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  readonly teamStore = inject(TeamStore);
}
