import { createReducer } from '@reduxjs/toolkit';
import { messageAdd, messageClear, messageUpdate } from './message.action';

// Typage de state du reducer
type MessageState = {
  data: {
    id: string;
    username: string;
    subject: string;
    createAt: string;
    updateAt: string | null;
  }[],
  count: number;
};

// La valeur initial du state
const initialState: MessageState = {
  data: [],
  count: 0
};

// Le reducer
const messageReducer = createReducer(initialState, builder => {
  builder
    .addCase(messageAdd, (state, action) => {
      state.count++;
      state.data.push({
        ...action.payload,
        updateAt: null
      });
    })
    .addCase(messageClear, (state) => {
      state.data = [];
      state.count = 0;
    })
    .addCase(messageUpdate, (state, action) => {
      const { id, subject, updateDate } = action.payload;

      const message = state.data.find(elem => elem.id === id);
      if(message) {
        message.subject = subject;
        message.updateAt = updateDate
      }
    })
});
export default messageReducer;