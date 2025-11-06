import React from 'react';
import { useQuery } from '@apollo/client/react';
import { tss } from '../tss';
import { GET_POKEMON_DETAILS, Pokemon } from 'src/hooks/useGetPokemons';
import {
  Modal,
  Typography,
  Box,
  CircularProgress,
  Chip,
  LinearProgress,
  Stack,
  Container,
} from '@mui/material';
import { useModal } from '../contexts/ModalContext';

interface PokemonQueryResult {
  pokemon: Pokemon[];
}

export const PokemonDetailPage = () => {
  const { isOpen, closeModal, pokemonId } = useModal();
  const { data, loading, error } = useQuery<PokemonQueryResult>(GET_POKEMON_DETAILS, {
    variables: { id: pokemonId || 0 },
    skip: !pokemonId,
  });

  const { classes } = useStyles();

  const pokemon = data?.pokemon?.[0];
  const pokemonName = pokemon?.pokemonspecy.pokemonspeciesnames[0].name;

  return (
    <Modal open={isOpen} onClose={closeModal} aria-labelledby="pokemon-detail-modal">
      <Box className={classes.modalContent}>
        {loading && (
          <Box className={classes.loadingContainer}>
            <CircularProgress />
          </Box>
        )}

        {error && <Box className={classes.error}>Error: {error.message}</Box>}

        {!loading && !error && !pokemon && <Box className={classes.error}>Pokemon not found</Box>}

        {!loading && !error && pokemon && (
          <Box className={classes.content}>
            <Typography variant="h4" gutterBottom>
              {pokemonName}
            </Typography>

            <Container maxWidth="lg">
              <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
                <Box flex={1} display="flex" justifyContent="center">
                  <img
                    src={pokemon.pokemonsprites[0].sprites}
                    alt={`${pokemonName} sprite`}
                    className={classes.image}
                  />
                </Box>

                <Box flex={1}>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="subtitle1" component="span" fontWeight="bold">
                        Types:{' '}
                      </Typography>
                      <Box display="flex" gap={1} mt={1}>
                        {pokemon.pokemontypes.map(({ type }) => (
                          <Chip
                            key={type.typenames[0].name}
                            label={type.typenames[0].name}
                            color="primary"
                          />
                        ))}
                      </Box>
                    </Box>

                    <Typography>
                      <strong>Height:</strong> {pokemon.height / 10}m
                    </Typography>
                    <Typography>
                      <strong>Weight:</strong> {pokemon.weight / 10}kg
                    </Typography>
                    <Typography>
                      <strong>Capture Rate:</strong> {pokemon.pokemonspecy.capture_rate}
                    </Typography>

                    <Box className={classes.stats}>
                      <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                        Stats:
                      </Typography>
                      {pokemon.pokemonstats.map((stat) => (
                        <Box key={stat.stat.name} mb={1}>
                          <Typography variant="body2">{stat.stat.name}</Typography>
                          <LinearProgress
                            variant="determinate"
                            value={(stat.base_stat / 255) * 100}
                            sx={{ height: 8, borderRadius: 4 }}
                          />
                          <Typography variant="body2" color="text.secondary" align="right">
                            {stat.base_stat}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Stack>
                </Box>
              </Stack>
            </Container>
          </Box>
        )}
      </Box>
    </Modal>
  );
};

const useStyles = tss.create(() => ({
  modalContent: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90%',
    maxWidth: '800px',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    outline: 'none',
    maxHeight: '90vh',
    overflowY: 'auto',
    padding: '24px',
  },
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '200px',
  },
  error: {
    color: '#f44336',
    textAlign: 'center',
    padding: '24px',
  },
  content: {
    padding: '24px',
  },
  image: {
    width: '100%',
    maxWidth: '300px',
    height: 'auto',
    objectFit: 'contain',
  },
  stats: {
    marginTop: '24px',
  },
}));
