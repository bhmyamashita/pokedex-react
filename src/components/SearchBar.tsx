import { useState } from 'react';
import './SearchBar.css';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onRandomPokemon: () => void;
  isLoading: boolean;
}

export function SearchBar({ onSearch, onRandomPokemon, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-group">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Digite o nome ou número do Pokémon..."
            className="search-input"
            disabled={isLoading}
          />
          <button 
            type="submit" 
            className="search-button"
            disabled={isLoading || !query.trim()}
          >
            {isLoading ? '🔍' : '🔍'}
          </button>
        </div>
      </form>
      
      <button 
        onClick={onRandomPokemon}
        className="random-button"
        disabled={isLoading}
      >
        {isLoading ? 'Carregando...' : '🎲 Pokémon Aleatório'}
      </button>
    </div>
  );
}