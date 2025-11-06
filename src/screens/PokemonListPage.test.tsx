import React from 'react';
import { act, render } from 'src/test-utils';
import { PokemonListPage } from './PokemonListPage';
import { useNavigate } from 'react-router-dom';
jest.mock('src/hooks/useGetPokemons', () => ({
  useGetPokemons: jest.fn().mockReturnValue({
    data: [{
      id: 1,
      pokemonspecy: {
        pokemonspeciesnames: [{ name: 'Bulbasaur' }]
      },
      pokemonsprites: [{
        sprites: 'https://example.com/bulbasaur.png'
      }],
      pokemontypes: [{
        type: {
          typenames: [{ name: 'grass' }]
        }
      }]
    }]
  }),
}));

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: jest.fn(),
}));

describe('PokemonListPage', () => {
  test('it renders', () => {
    const { getByText } = render(<PokemonListPage />);
    getByText('Bulbasaur');
  });

  test('clicking on a pokemon calls navigate', async () => {
    const mockNavigate = jest.fn();
    (useNavigate as jest.Mock).mockReturnValue(mockNavigate);
    const { getByRole, user } = render(<PokemonListPage />);

    await act(async () => {
      await user.click(getByRole('button', { name: /view details for bulbasaur/i }));
    });

    expect(mockNavigate).toHaveBeenCalledWith('/pokemon/1');
  });

  test('typing in the search bar filters the results', async () => {
    const { getByLabelText, queryByText, getByText, user } = render(<PokemonListPage />);
    const searchInput = getByLabelText('Search Pokémon');

    await act(async () => {
      await user.type(searchInput, 'xyz');
    });

    expect(queryByText('Bulbasaur')).toBeNull();
    expect(getByText('No Pokémon found')).toBeInTheDocument();

    await act(async () => {
      await user.clear(searchInput);
      await user.type(searchInput, 'bulb');
    });

    expect(getByText('Bulbasaur')).toBeInTheDocument();
  });
});
