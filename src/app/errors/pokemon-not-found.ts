export class PokemonNotFoundError extends Error {
  constructor(name: string) {
    super(`Pokemon ${name} not found`);
    this.name = 'PokemonNotFoundError';
  }
}
