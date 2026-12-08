import { Pokemon } from './pokemon';

export interface PokemonDetailsApiResponse {
  id: number;
  name: string;
  height: number;
  weight: number;

  types: {
    type: {
      name: string;
    };
  }[];

  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];

  sprites: {
    front_default: string | null;
    other: {
      'official-artwork': {
        front_default: string | null;
      };
    };
  };
}

export interface PokemonStat {
  name: string;
  value: number;
}

export interface PokemonDetails extends Pokemon {
  height: number;
  weight: number;
  types: string[];
  stats: PokemonStat[];
}
