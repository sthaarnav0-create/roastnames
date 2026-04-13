import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Languages, Send, RefreshCw, Quote, Ghost } from 'lucide-react';
import { generateRoast, Language } from './services/geminiService';

export default function App() {
  const [input, setInput] = useState('');
  const [roast, setRoast] = useState('');
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState<Language>('en');
  const [history, setHistory] = useState<{ input: string; roast: string; lang: Language }[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleRoast = async () => {
    if (!input.trim() || loading) return;

    setLoading(true);
    const result = await generateRoast(input, lang);
    setRoast(result);
    setHistory(prev => [{ input, roast: result, lang }, ...prev].slice(0, 5));
    setLoading(false);
  };

  const toggleLang = () => {
    setLang(prev => (prev === 'en' ? 'ne' : 'en'));
  };

  useEffect(() => {
    if (roast && scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [roast]);

  const t = {
    en: {
      title: "Roast Master AI",
      subtitle: "Give me something to work with, and I'll burn it down.",
      placeholder: "Tell me about yourself, your job, your hobbies...",
      button: "Roast Me",
      loading: "Cooking up a burn...",
      history: "Recent Burns",
      langToggle: "Switch to Nepali",
    },
    ne: {
      title: "रोस्ट मास्टर AI",
      subtitle: "मलाई केहि भन्नुहोस्, र म तपाईंको धज्जी उडाउनेछु।",
      placeholder: "आफ्नो बारेमा, आफ्नो जागिर, वा रुचिहरूको बारेमा भन्नुहोस्...",
      button: "रोस्ट गर्नुहोस्",
      loading: "कडा रोस्ट तयार हुँदैछ...",
      history: "भर्खरका रोस्टहरू",
      langToggle: "English मा जानुहोस्",
    }
  };

  const currentT = t[lang];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-orange-500/30">
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-orange-600/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-red-600/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative max-w-2xl mx-auto px-6 py-12 md:py-24">
        {/* Header */}
        <header className="mb-12 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/20 mb-6"
          >
            <Flame className="w-8 h-8 text-orange-500" />
          </motion.div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4"
          >
            {currentT.title}
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-lg"
          >
            {currentT.subtitle}
          </motion.p>
        </header>

        {/* Language Toggle */}
        <div className="flex justify-end mb-6">
          <button
            onClick={toggleLang}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 hover:border-orange-500/50 transition-colors text-sm font-medium"
          >
            <Languages className="w-4 h-4 text-orange-500" />
            {currentT.langToggle}
          </button>
        </div>

        {/* Input Area */}
        <section className="space-y-6">
          <div className="relative group">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={currentT.placeholder}
              className="w-full h-32 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 focus:outline-none focus:border-orange-500/50 transition-all resize-none text-lg placeholder:text-zinc-600"
            />
            <div className="absolute bottom-4 right-4 flex items-center gap-3">
              <button
                onClick={handleRoast}
                disabled={!input.trim() || loading}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-bold transition-all active:scale-95 shadow-lg shadow-orange-500/20"
              >
                {loading ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
                {loading ? currentT.loading : currentT.button}
              </button>
            </div>
          </div>

          {/* Roast Display */}
          <AnimatePresence mode="wait">
            {roast && (
              <motion.div
                key={roast}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative p-8 rounded-3xl bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/20"
              >
                <div ref={scrollRef} className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-zinc-950 border border-orange-500/20 flex items-center justify-center">
                  <Quote className="w-6 h-6 text-orange-500" />
                </div>
                <p className="text-xl md:text-2xl font-medium leading-relaxed italic text-zinc-100">
                  {roast}
                </p>
                <div className="mt-6 flex justify-end">
                  <div className="flex items-center gap-2 text-orange-500/60 text-sm font-mono uppercase tracking-widest">
                    <Ghost className="w-4 h-4" />
                    Burned by AI
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* History */}
        {history.length > 0 && (
          <section className="mt-16 pt-12 border-t border-zinc-900">
            <h2 className="text-sm font-mono uppercase tracking-widest text-zinc-500 mb-6 flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              {currentT.history}
            </h2>
            <div className="space-y-4">
              {history.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-xl bg-zinc-900/30 border border-zinc-800/50 hover:border-zinc-700 transition-colors cursor-pointer group"
                  onClick={() => {
                    setInput(item.input);
                    setRoast(item.roast);
                    setLang(item.lang);
                  }}
                >
                  <p className="text-zinc-500 text-sm mb-1 line-clamp-1 group-hover:text-zinc-400 transition-colors">
                    "{item.input}"
                  </p>
                  <p className="text-zinc-300 line-clamp-2">
                    {item.roast}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-12 text-zinc-600 text-sm">
        <p>© {new Date().getFullYear()} Roast Master AI • No feelings were harmed in the making of this app.</p>
      </footer>
    </div>
  );
}

