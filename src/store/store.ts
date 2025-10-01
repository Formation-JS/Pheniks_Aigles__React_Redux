import { configureStore } from '@reduxjs/toolkit';
import messageReducer from './message/message.reducer';


export const store = configureStore({
  reducer: {
    message: messageReducer
  },
  devTools: import.meta.env.DEV
});

// Récuperation du typage du contenu du store (state)
export type RootState = ReturnType<typeof store.getState>

// Récuperation du typage pour les actions possible sur le store
export type AppDispatch = typeof store.dispatch

export default store;