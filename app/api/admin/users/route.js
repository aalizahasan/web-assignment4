import { getSession } from '../../../../lib/session';
export async function GET() {
  const session = await getSession();
  if (!session) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  if (session.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });
  return Response.json({ users: [] }, { headers: { 'Cache-Control': 'no-store' } });
}
