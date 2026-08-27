import React, { createContext, useContext } from 'react';

const OfflineContext = createContext();

export const OfflineProvider = ({ children, isConnected }) => {
  return (
    <OfflineContext.Provider value={{ isConnected }}>
      {children}
    </OfflineContext.Provider>
  );
};

export const useOffline = () => useContext(OfflineContext);
