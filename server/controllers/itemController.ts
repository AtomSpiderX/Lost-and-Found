import { Request, Response } from 'express';
import { Post, User } from '../models/index.ts';
import { AuthRequest } from '../middleware/auth.ts';
import { isConnected } from '../db.ts';

const DB_NOT_CONFIGURED_MSG = 'Database not connected. Please ensure MONGODB_URI is set in Secrets.';

export const createPost = async (req: AuthRequest, res: Response) => {
  if (!isConnected()) return res.status(503).json({ error: DB_NOT_CONFIGURED_MSG });
  try {
    const { title, description, category, location, date, image, contactInfo, type } = req.body;
    const post = await Post.create({
      title,
      description,
      category,
      location,
      date,
      image,
      contactInfo,
      type,
      userId: req.user!.id,
      status: type === 'LOST' ? 'LOST' : 'FOUND',
    });
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create post' });
  }
};

export const getPosts = async (req: Request, res: Response) => {
  if (!isConnected()) return res.status(503).json({ error: DB_NOT_CONFIGURED_MSG });
  try {
    const { category, status, type, search } = req.query;
    const where: any = {};

    if (category) where.category = category;
    if (status) where.status = status;
    if (type) where.type = type;
    if (search) {
      where.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }

    const posts = await Post.find(where)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
};

export const getPostById = async (req: Request, res: Response) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('userId', 'name email');
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch post' });
  }
};

export const updatePostStatus = async (req: AuthRequest, res: Response) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    if (post.userId.toString() !== req.user!.id && req.user!.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    post.status = req.body.status;
    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update post' });
  }
};

export const deletePost = async (req: AuthRequest, res: Response) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    if (post.userId.toString() !== req.user!.id && req.user!.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: 'Post deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete post' });
  }
};
