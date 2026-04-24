import { useState } from 'react';
import { PokemonCard } from './components/PokemonCard';
import { SearchBar } from './components/SearchBar';
import { pokemonService } from './services/pokemonService';
import type { Pokemon } from './types/pokemon';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import './App.css';

function App() {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null); // hook do react
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const pokemonData = await pokemonService.getPokemon(query);
      setPokemon(pokemonData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar Pokémon');
      setPokemon(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRandomPokemon = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const pokemonData = await pokemonService.getRandomPokemon();
      setPokemon(pokemonData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar Pokémon aleatório');
      setPokemon(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <h1 className="app-title">Pokédex React</h1>
        <p className="app-subtitle">
          Descubra informações sobre seus Pokémons favoritos!
        </p>
      </header>

      <main className="app-main">
        <SearchBar 
          onSearch={handleSearch}
          onRandomPokemon={handleRandomPokemon}
          isLoading={isLoading}
        />

        {isLoading && (
          <div className="loading">
            <div className="pokeball-loader">
              <div className="pokeball">
                <div className="pokeball-top"></div>
                <div className="pokeball-bottom"></div>
                <div className="pokeball-center"></div>
              </div>
            </div>
            <p>Procurando Pokémon...</p>
          </div>
        )}

        {error && (
          <div className="error">
            <p>❌ {error}</p>
            <p className="error-hint">
              Tente buscar por nome (ex: pikachu) ou número (ex: 25)
            </p>
          </div>
        )}

        {pokemon && !isLoading && (
          <>
            <PokemonCard pokemon={pokemon} />
          </>
        )}

        {!pokemon && !isLoading && !error && (
          <div className="welcome">
            <h2>🔍 Bem-vindo à Pokédex!</h2>
            <p>
              Use a barra de pesquisa acima para encontrar um Pokémon específico
              ou clique no botão para descobrir um Pokémon aleatório.
            </p>
            <div className="welcome-examples">
              <p><strong>Exemplos de busca:</strong></p>
              <ul>
                <li>pikachu</li>
                <li>charizard</li>
                <li>25 (número do Pokédex)</li>
                <li>mew</li>
              </ul>
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>
          Dados fornecidos pela{' '}
          <a 
            href="https://pokeapi.co/" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            PokéAPI
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
