import express from 'express';
import { createPost, getPosts, getPostById, updatePostStatus, deletePost } from '../controllers/itemController.ts';
import { authenticate } from '../middleware/auth.ts';

const router = express.Router();

router.get('/', getPosts);
router.get('/:id', getPostById);
router.post('/', authenticate, createPost);
router.patch('/:id/status', authenticate, updatePostStatus);
router.delete('/:id', authenticate, deletePost);

export default router;
