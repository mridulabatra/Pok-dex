import React, { createContext, useContext, ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface ModalContextType {
  isOpen: boolean;
  openModal: (id: number) => void;
  closeModal: () => void;
  pokemonId: number | null;
}

const ModalContext = createContext<ModalContextType>({
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
  pokemonId: null,
});

export const useModal = () => useContext(ModalContext);

interface ModalProviderProps {
  children: ReactNode;
}

export const ModalProvider: React.FC<ModalProviderProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isOpen = location.pathname.startsWith('/pokemon/');
  const pokemonId = isOpen ? parseInt(location.pathname.split('/').pop() || '0', 10) : null;

  const openModalCallback = React.useCallback(
    (id: number) => {
      navigate(`/pokemon/${id}`);
    },
    [navigate],
  );

  const closeModalCallback = React.useCallback(() => {
    if (location.pathname.startsWith('/pokemon/')) {
      navigate('/list');
    }
  }, [location.pathname, navigate]);

  const value = React.useMemo(
    () => ({
      isOpen,
      openModal: openModalCallback,
      closeModal: closeModalCallback,
      pokemonId,
    }),
    [isOpen, pokemonId, openModalCallback, closeModalCallback],
  );

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
};
