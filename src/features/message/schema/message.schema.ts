import z from 'zod';

export const messageSchema = z.object({
  username: z.string()
             .min(2),
  subject: z.string()
            .min(2)
            .max(200)
});
