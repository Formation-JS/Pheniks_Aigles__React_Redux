import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';

export default function MessageList() {

  const data = useSelector((state : RootState) => state.message.data);

  return (
    <div>
      {data.map(msg => (
        <MessageListItem key={msg.id} {...msg} />
      ))}
    </div>
  )
}

type MessageListItemProps = {
  username : string;
  subject: string;
}
function MessageListItem({ username, subject } : MessageListItemProps) {

  return (
    <article> 
      <p>{username} : {subject}</p>
    </article>
  )
}