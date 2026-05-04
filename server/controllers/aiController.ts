import { Request, Response } from 'express';
import { Post } from '../models/index.ts';
import { AuthRequest } from '../middleware/auth.ts';
import { isConnected } from '../db.ts';

const DB_NOT_CONFIGURED_MSG = 'Database not connected. Please ensure MONGODB_URI is set in Secrets.';

export const getMatchingCandidates = async (req: AuthRequest, res: Response) => {
  if (!isConnected()) return res.status(503).json({ error: DB_NOT_CONFIGURED_MSG });
  try {
    const { id } = req.params;
    const originalPost = await Post.findById(id);
    if (!originalPost) return res.status(404).json({ error: 'Post not found' });

    // Find items of the opposite type (if lost, look for found)
    const oppositeType = (originalPost as any).type === 'LOST' ? 'FOUND' : 'LOST';
    
    // Fetch candidates from same category first, or general pool
    const candidates = await Post.find({
      type: oppositeType,
      status: oppositeType === 'LOST' ? 'LOST' : 'FOUND',
      // Optional: Filter by category to reduce token usage
      category: (originalPost as any).category
    }).limit(10);

    res.json({ originalPost, candidates });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch matching candidates' });
  }
};
