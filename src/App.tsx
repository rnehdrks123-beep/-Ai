import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Sparkles, Copy, Check, Loader2, PenTool, LayoutGrid, FileText } from 'lucide-react';
import { generateReview } from './services/gemini';

export default function App() {
  const [storeName, setStoreName] = useState('');
  const [mainKeywords, setMainKeywords] = useState('');
  const [detailKeywords, setDetailKeywords] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeName || !mainKeywords || !detailKeywords) return;

    setIsLoading(true);
    setError('');
    try {
      const review = await generateReview({ storeName, mainKeywords, detailKeywords });
      setResult(review);
    } catch (err) {
      setError('리뷰 작성 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="min-h-screen px-4 py-12 md:py-20 flex flex-col items-center">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-2 mb-4">
          <Trophy className="text-[var(--color-gold)] w-8 h-8" />
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
            Dy Month <span className="text-gold">AI 리뷰 마스터</span>
          </h1>
        </div>
        <p className="text-gray-400 max-w-md mx-auto text-sm md:text-base">
          최수석 카피라이터가 작성한 것 같은 자연스러운 블로그 리뷰를 생성합니다.
        </p>
      </motion.div>

      <div className="w-full max-w-2xl space-y-8">
        <motion.form 
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div className="space-y-4">
            <div className="group">
              <label className="flex items-center gap-2 text-gold text-sm font-semibold mb-2 uppercase tracking-wider">
                <LayoutGrid size={16} /> 매장명
              </label>
              <input 
                type="text"
                placeholder="예: 화로구이 만수점"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="luxury-input"
                required
              />
            </div>

            <div className="group">
              <label className="flex items-center gap-2 text-gold text-sm font-semibold mb-2 uppercase tracking-wider">
                <PenTool size={16} /> 메인 키워드 (제목용)
              </label>
              <input 
                type="text"
                placeholder="예: 인천 만수동 맛집, 만수동 고기집"
                value={mainKeywords}
                onChange={(e) => setMainKeywords(e.target.value)}
                className="luxury-input"
                required
              />
              <p className="text-gray-500 text-xs mt-1 px-1">쉼표로 구분하여 2개 정도를 권장합니다.</p>
            </div>

            <div className="group">
              <label className="flex items-center gap-2 text-gold text-sm font-semibold mb-2 uppercase tracking-wider">
                <FileText size={16} /> 상세 키워드 (본문용)
              </label>
              <textarea 
                placeholder="예: 당일 도축, 신선함, 친절한 사장님, 주차 편리, 프라이빗 룸"
                value={detailKeywords}
                onChange={(e) => setDetailKeywords(e.target.value)}
                className="luxury-input min-h-[120px] resize-none"
                required
              />
              <p className="text-gray-500 text-xs mt-1 px-1">매장의 장점을 5개 정도 나열해보세요.</p>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="luxury-button w-full flex items-center justify-center gap-2 text-lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" />
                리뷰 작성 중...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                리뷰 데이터 등록
              </>
            )}
          </button>
        </motion.form>

        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-lg text-sm text-center"
            >
              {error}
            </motion.div>
          )}

          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between px-1">
                <h3 className="text-gold font-semibold uppercase tracking-widest text-sm flex items-center gap-2">
                  <Sparkles size={16} /> 완성된 리뷰 초안
                </h3>
                <button 
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
                >
                  {isCopied ? (
                    <><Check size={14} className="text-green-500" /> 복사됨</>
                  ) : (
                    <><Copy size={14} /> 전체 복사</>
                  )}
                </button>
              </div>
              
              <div className="relative group">
                <div className="absolute -inset-0.5 gold-gradient rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                <div className="relative bg-zinc-900 border border-white/5 rounded-xl p-6 shadow-2xl">
                  <textarea 
                    readOnly
                    value={result}
                    className="w-full bg-transparent text-gray-200 text-sm leading-relaxed min-h-[500px] outline-none resize-none font-sans"
                  />
                </div>
              </div>
              
              <p className="text-center text-gray-500 text-xs">
                결과물을 클릭하고 전체 복사하여 블로그에 활용하세요. ✨
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="mt-20 text-gray-600 text-[10px] uppercase tracking-[0.2em]">
        &copy; {new Date().getFullYear()} Dy Month Marketing Agency. All Rights Reserved.
      </footer>
    </div>
  );
}
