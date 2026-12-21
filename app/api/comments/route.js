import { z } from 'zod';
const commentSchema = z.strictObject({ body: z.string().trim().min(1).max(500) });
export async function POST(request) {
  let data;
  try { data = await request.json(); }
  catch { return Response.json({ error: 'Invalid JSON' }, { status: 400 }); }
  const parsed = commentSchema.safeParse(data);
  if (!parsed.success) return Response.json({ error: 'Invalid comment input' }, { status: 400 });
  // Deliberately do not store user content in this demonstration.
  return Response.json({ accepted: true, body: parsed.data.body }, { status: 201 });
}
