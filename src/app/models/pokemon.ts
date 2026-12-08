//What can be receive
export interface PokemonApiItem {
  name: string;
  url: string;
}

//What can be sent
export interface PokemonApiResponse {
  results: PokemonApiItem[];
}

//What we store for the app internaly
export interface Pokemon {
  id: number;
  name: string;
  image: string;
}
