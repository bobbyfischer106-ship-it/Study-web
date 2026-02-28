import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Brain, ArrowRight, MessageSquare, Flag, X, BookOpen, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import { subjectsData } from "../data/subjects";
import { useLanguage } from "../contexts/LanguageContext";
import { FeedbackModal } from "../components/FeedbackModal";

export function MockTestsPage() {
  const { language } = useLanguage();
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [feedbackContext, setFeedbackContext] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<typeof subjectsData[0] | null>(null);

  const openFeedback = (context: string) => {
    setFeedbackContext(context);
    setIsFeedbackOpen(true);
  };

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-12 responsive-container relative z-10">
      <FeedbackModal 
        isOpen={isFeedbackOpen} 
        onClose={() => setIsFeedbackOpen(false)} 
        context={feedbackContext} 
      />

      <AnimatePresence>
        {selectedSubject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedSubject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto relative shadow-2xl"
            >
              <button 
                onClick={() => setSelectedSubject(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-white/40 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-xl bg-white/5 ${selectedSubject.color}`}>
                  <selectedSubject.icon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold">{selectedSubject.name[language]}</h2>
                  <p className="text-white/40 text-sm">
                    {language === 'en' ? 'Select a chapter or take a full test' : 'একটি অধ্যায় নির্বাচন করুন বা সম্পূর্ণ পরীক্ষা দিন'}
                  </p>
                </div>
              </div>

              <div className="grid gap-3">
                {selectedSubject.chapters.map((chapter) => (
                  <Link
                    key={chapter.id}
                    to={`/quiz?subject=${selectedSubject.name.en}&chapter=${encodeURIComponent(chapter.title.en)}&mode=mock`}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/40 group-hover:text-white/80 transition-colors shrink-0">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-medium text-white/90 group-hover:text-white transition-colors text-sm md:text-base">
                          {chapter.title[language]}
                        </h3>
                        <p className="text-xs text-white/40 mt-0.5 line-clamp-1">
                          {chapter.desc[language]}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-colors shrink-0" />
                  </Link>
                ))}

                <div className="my-2 border-t border-white/10" />

                <Link
                  to={`/quiz?subject=${selectedSubject.name.en}&mode=mock`}
                  className="flex items-center justify-between p-4 rounded-xl bg-accent/10 hover:bg-accent/20 border border-accent/20 hover:border-accent/30 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center text-accent shrink-0">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-accent group-hover:text-accent-hover transition-colors text-sm md:text-base">
                        {language === 'en' ? 'Full Syllabus (Mix)' : 'সম্পূর্ণ সিলেবাস (মিক্স)'}
                      </h3>
                      <p className="text-xs text-accent/60 mt-0.5">
                        {language === 'en' ? 'Questions from all chapters combined' : 'সকল অধ্যায় থেকে প্রশ্ন'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-accent/40 group-hover:text-accent transition-colors shrink-0" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8 md:space-y-16"
      >
        <div className="text-center space-y-4 relative">
          <button
            onClick={() => openFeedback("General Feedback - Mock Tests Page")}
            className="md:absolute md:right-0 md:top-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-colors mb-4 md:mb-0"
          >
            <MessageSquare className="w-4 h-4" />
            {language === 'en' ? 'Feedback' : 'মতামত'}
          </button>

          <h1 className="text-3xl md:text-5xl font-black tracking-tighter flex items-center justify-center gap-3 md:gap-4">
            <Brain className="w-8 h-8 md:w-12 md:h-12 text-accent" />
            {language === 'en' ? 'Mock Tests' : 'মডেল টেস্ট'}
          </h1>
          <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Unlimited AI-generated mock tests for every subject. Test your knowledge across the entire syllabus.'
              : 'প্রতিটি বিষয়ের জন্য অসীম এআই-জেনারেটেড মডেল টেস্ট। পুরো সিলেবাস জুড়ে আপনার জ্ঞান যাচাই করুন।'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {subjectsData.map((subject, i) => (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className={`glass-panel p-6 rounded-3xl card-lift group relative overflow-hidden h-full border-beam flex flex-col ${subject.bg}`}>
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl bg-white/10 backdrop-blur-md`}>
                    <subject.icon className={`w-6 h-6 ${subject.color}`} />
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openFeedback(`Report Issue: ${subject.name.en} Mock Test`);
                    }}
                    className="text-xs flex items-center gap-1 text-white/30 hover:text-red-400 transition-colors mt-1"
                  >
                    <Flag className="w-3 h-3" />
                    {language === 'en' ? 'Report' : 'রিপোর্ট'}
                  </button>
                </div>

                <h3 className="text-2xl font-bold mb-2 flex-1 text-white">{subject.name[language]}</h3>
                <p className="text-white/60 text-sm mb-6">
                  {language === 'en' ? 'Full Syllabus Mock Test' : 'সম্পূর্ণ সিলেবাস মডেল টেস্ট'}
                </p>

                <button 
                  onClick={() => setSelectedSubject(subject)}
                  className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 text-white group-hover:bg-white group-hover:text-black cursor-pointer"
                >
                  {language === 'en' ? 'Start Test' : 'টেস্ট শুরু করুন'} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
