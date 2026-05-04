import express from 'express';
import { getMatchingCandidates } from '../controllers/aiController.ts';
import { authenticate } from '../middleware/auth.ts';

const router = express.Router();

router.get('/candidates/:id', authenticate, getMatchingCandidates);

export default router;
