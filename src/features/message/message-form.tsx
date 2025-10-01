import { useActionState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { messageAdd } from '../../store/message/message.action';
import type { AppDispatch } from '../../store/store';
import { messageSchema } from './schema/message.schema';

type MessageFormState = {
  error: string | null;
  formData: FormData | null;
};

export default function MessageForm() {

  const dispach = useDispatch<AppDispatch>();

  const handleMessageSubmit = useCallback(async (state: MessageFormState, formData: FormData) => {
    // Validation des données via Zod
    const { data, success } = messageSchema.safeParse(Object.fromEntries(formData.entries()));
    
    // Erreur si données invalide
    if(!success) {
      return {
        error : 'Donnée invalide !',
        formData
      }
    }

    // Envoi vers Redux
    dispach(messageAdd(data));
    return { error: null, formData: null };

  }, [dispach]);

  const [state, handleAction] = useActionState(handleMessageSubmit, { error: null, formData: null });

  return (
    <form action={handleAction}>
      <div>
        <label htmlFor='input-username'>Pseudo : </label>
        <input id='input-username' type='text' name='username'
          defaultValue={state.formData?.get('username')?.toString()} />
      </div>
      <div>
        <label htmlFor='input-subject'>Message : </label>
        <input id='input-subject' type='text' name='subject'
          defaultValue={state.formData?.get('subject')?.toString()}  />
      </div>
      <div>
        <button type='submit'>Envoyer !</button>
        {state.error && (
          <span>Erreur : {state.error}</span>
        )}
      </div>
    </form>
  );
}