import { Injectable, signal, computed } from '@angular/core';
import { Pokemon } from '../models/pokemon';

@Injectable({
  providedIn: 'root',
})
export class TeamStore {
  readonly maxSize = 6;
  private readonly members = signal<Pokemon[]>([]); //Table of the pokemons in the team
  readonly team = this.members.asReadonly(); //
  readonly count = computed(() => this.team().length);
  readonly isFull = computed(() => this.count() >= this.maxSize);
  readonly isEmpty = computed(() => this.count() === 0);

  contains(id: number): boolean {
    return this.team().some((pokemon) => pokemon.id === id);
  }

  //Adds a pokemon to the table
  add(pokemon: Pokemon): void {
    if (this.isFull() || this.contains(pokemon.id)) {
      //Checks if the table is full or if the pokemon is already in the table
      return; //Does nothing if its the case
    }
    this.members.update((team) => [
      //If it passes the check it adds the pokemon to the list
      ...team,
      {
        id: pokemon.id,
        name: pokemon.name,
        image: pokemon.image,
      },
    ]);
  }

  //Refreshes the pokemon table without the one we remooved
  remove(id: number): void {
    this.members.update((team) => team.filter((pokemon) => pokemon.id !== id));
  }
}
