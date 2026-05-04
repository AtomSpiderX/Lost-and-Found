import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { api } from '../services/api.ts';
import { Sparkles, Loader2, AlertCircle, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

interface MatchResult {
  id: string;
  confidence: number;
  reason: string;
}

export const AIMatchButton: React.FC<{ postId: string, token: string }> = ({ postId, token }) => {
  const [matching, setMatching] = useState(false);
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [candidateData, setCandidateData] = useState<any[]>([]);
  const [error, setError] = useState('');

  const runAIMatch = async () => {
    setMatching(true);
    setError('');
    try {
      // 1. Get candidates from backend
      const { originalPost, candidates } = await api.get(`/ai/candidates/${postId}`, token);
      setCandidateData(candidates);

      if (candidates.length === 0) {
        setMatching(false);
        setError('No potential matches found in system database.');
        return;
      }

      // 2. Call Gemini for intelligent ranking
      const ai = new GoogleGenAI({ apiKey: (process as any).env.GEMINI_API_KEY });
      
      const prompt = `
        Original Item (${originalPost.type}):
        Title: ${originalPost.title}
        Description: ${originalPost.description}
        Category: ${originalPost.category}
        Location: ${originalPost.location}

        Candidate items to check against:
        ${candidates.map((c: any, index: number) => `
          ID: ${index} (Real Database ID: ${c.id})
          Title: ${c.title}
          Description: ${c.description}
          Location: ${c.location}
        `).join('\n')}

        Based on the titles, descriptions, and locations, identify which candidates are likely to be a match for the original item.
        Return a list of top 3 matches with a confidence score (0-100) and a brief reason.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              matches: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    candidateIndex: { type: Type.NUMBER },
                    confidence: { type: Type.NUMBER },
                    reason: { type: Type.STRING }
                  }
                }
              }
            }
          }
        }
      });

      const result = JSON.parse(response.text);
      const mappedMatches = result.matches.map((m: any) => ({
        id: candidates[m.candidateIndex].id,
        confidence: m.confidence,
        reason: m.reason
      })).sort((a: any, b: any) => b.confidence - a.confidence);

      setMatches(mappedMatches);
    } catch (err: any) {
      console.error(err);
      setError('AI Matching failed. Try again later.');
    } finally {
      setMatching(false);
    }
  };

  return (
    <div className="mt-16 border-2 border-dashed border-black bg-yellow-50 p-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-6">
        <div>
          <div className="text-[10px] uppercase font-black tracking-[0.3em] text-yellow-700 mb-2 underline underline-offset-4 decoration-2">Matching Intelligence</div>
          <h3 className="text-3xl font-black tracking-tighter uppercase leading-none">Find potential matches in global cache</h3>
        </div>
        <button
          onClick={runAIMatch}
          disabled={matching}
          className="flex items-center gap-3 bg-black text-white px-8 py-4 text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition disabled:opacity-50"
        >
          {matching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-yellow-400" />}
          Run Scan
        </button>
      </div>

      {error && (
        <div className="text-[10px] font-black uppercase tracking-widest text-red-600 bg-red-50 p-4 border border-red-100 mb-6">
          System Error: {error}
        </div>
      )}

      <div className="space-y-4">
        {matches.map((match, i) => {
          const item = candidateData.find(c => c.id === match.id);
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 border-2 border-black flex justify-between items-center gap-6"
            >
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                   <span className="bg-black text-white text-[9px] font-black px-2 py-0.5 tracking-tighter">
                     {match.confidence}% CONFIDENCE
                   </span>
                   <h4 className="font-black tracking-tight uppercase text-lg">{item?.title}</h4>
                </div>
                <p className="text-xs text-gray-500 font-bold leading-tight line-clamp-2 uppercase pb-1">{match.reason}</p>
              </div>
              <Link to={`/item/${match.id}`} target="_blank" className="bg-black text-white p-4 hover:bg-gray-800 transition">
                <ExternalLink className="w-5 h-5" />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
