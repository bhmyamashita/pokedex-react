import type { Pokemon } from '../types/pokemon';
import './PokemonCard.css';

interface PokemonCardProps {
  pokemon: Pokemon;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const typeColors: { [key: string]: string } = {
    normal: '#A8A878',
    fire: '#F08030',
    water: '#6890F0',
    electric: '#F8D030',
    grass: '#78C850',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC',
  };

  return (
    <div className="pokemon-card">
      <div className="pokemon-header">
        <h2 className="pokemon-name">
          {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
        </h2>
        <span className="pokemon-id">#{pokemon.id.toString().padStart(3, '0')}</span>
      </div>

      <div className="pokemon-image">
        <img 
          src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default} 
          alt={pokemon.name}
          loading="lazy"
        />
      </div>

      <div className="pokemon-types">
        {pokemon.types.map((type, index) => (
          <span 
            key={index} 
            className="pokemon-type"
            style={{ backgroundColor: typeColors[type.type.name] || '#68A090' }}
          >
            {type.type.name}
          </span>
        ))}
      </div>

      <div className="pokemon-info">
        <div className="info-item">
          <span className="info-label">Altura:</span>
          <span className="info-value">{(pokemon.height / 10).toFixed(1)}m</span>
        </div>
        <div className="info-item">
          <span className="info-label">Peso:</span>
          <span className="info-value">{(pokemon.weight / 10).toFixed(1)}kg</span>
        </div>
      </div>

      <div className="pokemon-abilities">
        <h3>Habilidades:</h3>
        <div className="abilities-list">
          {pokemon.abilities.map((ability, index) => (
            <span key={index} className="ability">
              {ability.ability.name.replace('-', ' ')}
            </span>
          ))}
        </div>
      </div>

      <div className="pokemon-stats">
        <h3>Estatísticas:</h3>
        {pokemon.stats.map((stat, index) => (
          <div key={index} className="stat-item">
            <span className="stat-name">
              {stat.stat.name.replace('-', ' ').toUpperCase()}:
            </span>
            <div className="stat-bar">
              <div 
                className="stat-fill" 
                style={{ width: `${Math.min((stat.base_stat / 200) * 100, 100)}%` }}
              ></div>
              <span className="stat-value">{stat.base_stat}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}