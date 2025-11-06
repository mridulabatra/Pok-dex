import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { tss } from '../tss';
import { useGetPokemons } from 'src/hooks/useGetPokemons';

export const PokemonListPage = () => {
  const { classes } = useStyles();
  const navigate = useNavigate();
  const { data, loading, error } = useGetPokemons();
  const [searchTerm, setSearchTerm] = useState('');

  if (loading) {
    return <div className={classes.root}>Loading...</div>;
  }

  if (error) {
    return <div className={classes.root}>Error: {error.message}</div>;
  }

  const filteredData = data?.filter((pokemon) => {
    const name = pokemon.pokemonspecy.pokemonspeciesnames[0].name.toLowerCase();
    return name.includes(searchTerm.toLowerCase());
  });

  const handlePokemonClick = (id: number) => {
    navigate(`/pokemon/${id}`);
  };

  return (
    <div className={classes.root}>
      <Outlet />
      <div className={classes.searchContainer}>
        <input
          type="text"
          placeholder="Search Pokémon..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={classes.searchInput}
          aria-label="Search Pokémon"
        />
      </div>
      {filteredData?.length === 0 ? (
        <div className={classes.noResults}>No Pokémon found</div>
      ) : (
        <div className={classes.grid}>
          {filteredData?.map((pokemon) => (
            <button
              key={pokemon.id}
              className={classes.card}
              onClick={() => handlePokemonClick(pokemon.id)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handlePokemonClick(pokemon.id);
                }
              }}
              tabIndex={0}
              type="button"
              aria-label={`View details for ${pokemon.pokemonspecy.pokemonspeciesnames[0].name}`}
            >
              {pokemon.pokemonsprites?.[0]?.sprites && (
                <img
                  src={pokemon.pokemonsprites[0].sprites}
                  alt={`${pokemon.pokemonspecy.pokemonspeciesnames[0].name} sprite`}
                  className={classes.image}
                />
              )}
              <div className={classes.info}>
                <span className={classes.number}>#{String(pokemon.id).padStart(3, '0')}</span>
                <h3 className={classes.name}>{pokemon.pokemonspecy.pokemonspeciesnames[0].name}</h3>
                <div className={classes.types}>
                  {pokemon.pokemontypes.map((type) => (
                    <span
                      key={`${pokemon.id}-${type.type.typenames[0].name}`}
                      className={classes.type}
                    >
                      {type.type.typenames[0].name}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const useStyles = tss.create(({ theme }) => ({
  root: {
    color: theme.color.text.primary,
    padding: '20px',
  },
  searchContainer: {
    marginBottom: '20px',
  },
  searchInput: {
    width: '100%',
    maxWidth: '400px',
    padding: '12px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    '&:focus': {
      outline: 'none',
      borderColor: '#888',
    },
  },
  noResults: {
    textAlign: 'center',
    padding: '40px',
    fontSize: '18px',
    color: '#666',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '20px',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    cursor: 'pointer',
    transition: 'transform 0.2s ease-in-out',
    border: '1px solid #eee',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    },
    '&:focus': {
      outline: '2px solid #888',
      outlineOffset: '2px',
    },
  },
  image: {
    width: '120px',
    height: '120px',
    marginBottom: '12px',
  },
  info: {
    textAlign: 'center',
    width: '100%',
  },
  number: {
    color: '#666',
    fontSize: '14px',
  },
  name: {
    margin: '4px 0',
    fontSize: '18px',
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  types: {
    display: 'flex',
    gap: '8px',
    justifyContent: 'center',
    marginTop: '8px',
  },
  type: {
    backgroundColor: '#f0f0f0',
    color: '#333',
    padding: '4px 12px',
    borderRadius: '16px',
    fontSize: '12px',
    textTransform: 'capitalize',
  },
}));
