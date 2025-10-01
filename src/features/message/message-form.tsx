import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { messageAdd } from '../../store/message/message.action';
import type { AppDispatch } from '../../store/store';

export default function MessageForm() {

  const dispach = useDispatch<AppDispatch>();

  const handleMessageSubmit = useCallback((formData: FormData) => {
    const data = Object.fromEntries(formData.entries()) as { username: string; subject: string; };
    console.log(data);

    dispach(messageAdd(data));

  }, [dispach]);

  return (
    <form action={handleMessageSubmit}>
      <div>
        <label htmlFor='input-username'>Pseudo : </label>
        <input id='input-username' type='text' name='username' />
      </div>
      <div>
        <label htmlFor='input-subject'>Message : </label>
        <input id='input-subject' type='text' name='subject' />
      </div>
      <div>
        <button type='submit'>Envoyer !</button>
      </div>
    </form>
  );
}