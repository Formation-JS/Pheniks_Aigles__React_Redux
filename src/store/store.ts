import { configureStore } from '@reduxjs/toolkit';
import messageReducer from './message/message.reducer';


export const store = configureStore({
  reducer: {
    message: messageReducer
  },
  devTools: import.meta.env.DEV
});

export default store;