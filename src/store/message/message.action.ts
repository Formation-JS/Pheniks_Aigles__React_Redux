import { createAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

// Typage des actions
export type MessageContent = {
  username: string;
  subject: string;
};
export type MessageContentUpdate = {
  id: string;
  subject: string;
}

// Les actions pour les messages
// - Ajouter un message
export const messageAdd = createAction('message/add', (msg: MessageContent) => {
  return {
    payload: {
      id: uuidv4(),
      ...msg,
      createAt: new Date().toISOString()
    }
  };
});

// -  Modifier un message
export const messageUpdate = createAction('message/update', (msg: MessageContentUpdate) => {
  return {
    payload: {
      ...msg,
      updateDate: new Date().toISOString()
     }
  };
});

// - Effacer tout les messages
export const messageClear = createAction('message/clear');