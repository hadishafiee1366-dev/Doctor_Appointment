// lib/getAuthUser.ts
import { verifyToken } from './jwt';

export function getAuthUser(req: Request) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.split(' ')[1];
  const decoded = verifyToken(token) as { userId: string; mobile: string } | null;
  
  return decoded;
}
