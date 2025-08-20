import React, { createContext, useContext, useReducer } from 'react';

const FlightContext = createContext();

const initialState = {
  searchParams: {
    origin: '',
    destination: '',
    departureDate: null,
    returnDate: null,
    passengers: 1,
    cabinClass: 'economy'
  },
  airports: {
    origin: null,
    destination: null
  },
  flights: [],
  loading: false,
  error: null
};

const flightReducer = (state, action) => {
  switch (action.type) {
    case 'SET_SEARCH_PARAMS':
      return {
        ...state,
        searchParams: { ...state.searchParams, ...action.payload }
      };
    case 'SET_AIRPORTS':
      return {
        ...state,
        airports: { ...state.airports, ...action.payload }
      };
    case 'SET_FLIGHTS':
      return {
        ...state,
        flights: action.payload,
        loading: false
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };
    default:
      return state;
  }
};

export const FlightProvider = ({ children }) => {
  const [state, dispatch] = useReducer(flightReducer, initialState);

  const setSearchParams = (params) => {
    dispatch({ type: 'SET_SEARCH_PARAMS', payload: params });
  };

  const setAirports = (airports) => {
    dispatch({ type: 'SET_AIRPORTS', payload: airports });
  };

  const setFlights = (flights) => {
    dispatch({ type: 'SET_FLIGHTS', payload: flights });
  };

  const setLoading = (loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const setError = (error) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = {
    ...state,
    setSearchParams,
    setAirports,
    setFlights,
    setLoading,
    setError,
    clearError
  };

  return (
    <FlightContext.Provider value={value}>
      {children}
    </FlightContext.Provider>
  );
};

export const useFlight = () => {
  const context = useContext(FlightContext);
  if (!context) {
    throw new Error('useFlight must be used within a FlightProvider');
  }
  return context;
}; 