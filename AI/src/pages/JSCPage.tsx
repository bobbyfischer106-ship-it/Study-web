import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Zap, AlertTriangle, MessageSquare } from "lucide-react";
import { subjectsData } from "../data/subjects";
import { useLanguage } from "../contexts/LanguageContext";
import { FeedbackModal } from "../components/FeedbackModal";

export function JSCPage() {
  const { language } = useLanguage();
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-12 responsive-container relative z-10">
      <FeedbackModal 
        isOpen={isFeedbackOpen} 
        onClose={() => setIsFeedbackOpen(false)} 
        context="JSC Challenge Page" 
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8 md:space-y-12"
      >
        <div className="text-center space-y-4 mb-8 md:mb-12 relative">
          <button
            onClick={() => setIsFeedbackOpen(true)}
            className="md:absolute md:right-0 md:top-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-colors mb-4 md:mb-0"
          >
            <MessageSquare className="w-4 h-4" />
            {language === 'en' ? 'Feedback' : 'মতামত'}
          </button>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-bold tracking-wide uppercase">
            <AlertTriangle className="w-4 h-4" />
            {language === 'en' ? 'Advanced Level' : 'উচ্চতর স্তর'}
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-white">
            {language === 'en' ? 'JSC Board Exam Challenge' : 'জেএসসি বোর্ড পরীক্ষার চ্যালেঞ্জ'}
          </h1>
          <p className="text-white/60 max-w-2xl mx-auto text-base md:text-lg">
            {language === 'en'
              ? 'Prepare for the real exam with high-difficulty questions designed to test your critical thinking and deep understanding.'
              : 'আপনার সমালোচনামূলক চিন্তাভাবনা এবং গভীর বোঝাপড়া পরীক্ষা করার জন্য ডিজাইন করা উচ্চ-কঠিন প্রশ্নগুলির সাথে আসল পরীক্ষার জন্য প্রস্তুত হন।'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjectsData.map((subject, i) => (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={`/quiz?subject=${subject.name.en}&mode=jsc-hard`}
                className={`block p-6 rounded-3xl border border-white/10 hover:border-red-500/50 transition-all duration-300 group relative overflow-hidden ${subject.bg}`}
              >
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl bg-white/10 backdrop-blur-md`}>
                      <subject.icon className={`w-6 h-6 text-white`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{subject.name[language]}</h3>
                      <p className="text-xs text-white/60 uppercase tracking-wider font-semibold mt-1">
                        {language === 'en' ? 'Hard Mode' : 'কঠিন মোড'}
                      </p>
                    </div>
                  </div>
                  <Zap className="w-5 h-5 text-red-400 group-hover:scale-110 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
