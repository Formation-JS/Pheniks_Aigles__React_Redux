import type { messageSchema } from '../schema/message.schema';

export type MessageForm = z.infer<typeof messageSchema>