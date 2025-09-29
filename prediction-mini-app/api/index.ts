import type { VercelRequest, VercelResponse } from '@vercel/node';
import app from '../src/app';

// Bridge Express app to Vercel handler
export default function handler(req: VercelRequest, res: VercelResponse) {
  // Express app is a request handler compatible with Node/Connect interface
  // Cast types to satisfy both Express and Vercel types
  return (app as unknown as (req: VercelRequest, res: VercelResponse) => void)(req, res);
}


