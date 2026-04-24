import type { Pokemon, PokemonListResponse } from '../types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

export const pokemonService = {
  // Buscar um Pokémon específico por nome ou ID
  async getPokemon(nameOrId: string | number): Promise<Pokemon> {
    const response = await fetch(`${BASE_URL}/pokemon/${nameOrId.toString().toLowerCase()}`);
    
    if (!response.ok) {
      throw new Error(`Pokémon não encontrado: ${nameOrId}`);
    }
    
    return response.json();
  },

  // Buscar lista de Pokémons com paginação
  async getPokemonList(limit: number = 20, offset: number = 0): Promise<PokemonListResponse> {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    
    if (!response.ok) {
      throw new Error('Erro ao buscar lista de Pokémons');
    }
    
    return response.json();
  },

  // Buscar Pokémon aleatório
  async getRandomPokemon(): Promise<Pokemon> {
    const randomId = Math.floor(Math.random() * 1010) + 1; // Pokédex vai até ~1010
    return this.getPokemon(randomId);
  }
};

// 0.5 * 1010