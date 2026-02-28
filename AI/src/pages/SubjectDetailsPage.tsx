import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Brain, ChevronDown, MessageSquare } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { t } from "../translations";
import { subjectsData } from "../data/subjects";
import { FeedbackModal } from "../components/FeedbackModal";

function QuizButton({ subjectName, chapterTitle, language }: { subjectName: string, chapterTitle: string, language: 'en' | 'bn' }) {
  const [isOpen, setIsOpen] = useState(false);

  if (isOpen) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col gap-2 p-3 bg-white/5 rounded-xl border border-white/10"
      >
        <div className="text-xs text-center text-white/40 uppercase tracking-wider font-bold mb-1">
          {language === 'en' ? 'Select Difficulty' : 'কঠিন্য নির্বাচন করুন'}
        </div>
        <div className="grid grid-cols-3 gap-2">
           {['easy', 'medium', 'hard'].map((level) => (
              <Link
                key={level}
                to={`/quiz?subject=${subjectName}&chapter=${encodeURIComponent(chapterTitle)}&mode=practice&level=${level}`}
                className={`px-2 py-2 rounded-lg text-xs font-bold text-center transition-colors border ${
                  level === 'easy' ? 'bg-green-500/10 border-green-500/20 text-green-400 hover:bg-green-500/20' :
                  level === 'medium' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400 hover:bg-yellow-500/20' :
                  'bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20'
                }`}
              >
                {level === 'easy' ? (language === 'en' ? 'Easy' : 'সহজ') :
                 level === 'medium' ? (language === 'en' ? 'Medium' : 'মধ্যম') :
                 (language === 'en' ? 'Hard' : 'কঠিন')}
              </Link>
            ))}
        </div>
        <button 
          onClick={() => setIsOpen(false)}
          className="text-xs text-white/40 hover:text-white mt-1 text-center transition-colors"
        >
          {language === 'en' ? 'Cancel' : 'বাতিল'}
        </button>
      </motion.div>
    );
  }

  return (
    <button
      onClick={() => setIsOpen(true)}
      className="px-4 py-2.5 bg-green-500/10 hover:bg-green-500/20 border border-green-500/20 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 text-sm text-green-400 w-full"
    >
      <Brain className="w-4 h-4" />
      {language === 'en' ? 'Take Quiz' : 'কুইজ দিন'}
    </button>
  );
}

function TopicItem({ topic, language }: { topic: any, language: 'en' | 'bn' }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white/5 rounded-xl overflow-hidden border border-white/5">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
      >
        <span className="font-medium text-white/90">{topic.title[language]}</span>
        <ChevronDown className={`w-4 h-4 text-white/50 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-1 text-sm text-white/60 leading-relaxed border-t border-white/5 bg-black/20">
              {topic.desc[language]}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SubjectDetailsPage() {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const text = t[language].subjectDetails;
  
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  const subject = subjectsData.find((s) => s.id === subjectId);

  if (!subject) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <h1 className="text-2xl text-white/50">Subject not found</h1>
      </div>
    );
  }

  const toggleChapter = (chapterId: string) => {
    if (expandedChapter === chapterId) {
      setExpandedChapter(null);
    } else {
      setExpandedChapter(chapterId);
    }
  };

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-12 responsive-container relative z-10">
      <FeedbackModal 
        isOpen={isFeedbackOpen} 
        onClose={() => setIsFeedbackOpen(false)} 
        context={`Subject Details - ${subject.name.en}`} 
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8 md:space-y-12"
      >
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm md:text-base"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <button
            onClick={() => setIsFeedbackOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            {language === 'en' ? 'Feedback' : 'মতামত'}
          </button>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <div className={`p-4 md:p-6 rounded-3xl ${subject.bg}`}>
            <subject.icon className={`w-8 h-8 md:w-12 md:h-12 ${subject.color}`} />
          </div>
          <div>
            <h1 className="text-2xl md:text-4xl font-black tracking-tighter">
              {subject.name[language]}
            </h1>
            <p className="text-white/60 text-base md:text-lg mt-2">
              {subject.desc[language]}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold border-b border-white/10 pb-4">
            {text.chapters}
          </h2>
          
          <div className="grid gap-4">
            {subject.chapters.map((chapter, i) => {
              const isExpanded = expandedChapter === chapter.id;
              
              return (
                <motion.div
                  key={chapter.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-panel rounded-2xl overflow-hidden border border-white/10"
                >
                  <button
                    onClick={() => toggleChapter(chapter.id)}
                    className="w-full p-4 md:p-6 flex items-center justify-between gap-4 hover:bg-white/5 transition-colors text-left"
                  >
                    <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-accent transition-colors">
                      {chapter.title[language]}
                    </h3>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-4 h-4 md:w-5 md:h-5 text-white/50" />
                    </motion.div>
                  </button>
                  
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 md:p-6 pt-0 border-t border-white/5 mt-2">
                          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-6 mb-6">
                            <p className="text-white/70 leading-relaxed max-w-2xl text-sm md:text-base">
                              {chapter.desc[language]}
                            </p>
                            
                            <div className="flex flex-col gap-2 shrink-0 w-full md:w-auto">
                              <QuizButton subjectName={subject.name.en} chapterTitle={chapter.title.en} language={language} />
                              <Link
                                to={`/ai-tutor?subject=${subject.name.en.toLowerCase()}&chapter=${encodeURIComponent(chapter.title.en)}&action=summarize`}
                                className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 text-sm"
                              >
                                <Brain className="w-4 h-4 text-purple-400" />
                                {language === 'en' ? 'Summarize Chapter' : 'অধ্যায়ের সারাংশ'}
                              </Link>
                              <Link
                                to={`/ai-tutor?subject=${subject.name.en.toLowerCase()}&chapter=${encodeURIComponent(chapter.title.en)}`}
                                className="px-4 py-2.5 bg-accent/10 hover:bg-accent/20 border border-accent/20 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 text-sm text-accent"
                              >
                                <Brain className="w-4 h-4" />
                                {text.askAi}
                              </Link>
                            </div>
                          </div>

                          {/* Topics Section */}
                          {chapter.topics && chapter.topics.length > 0 && (
                            <div className="space-y-3 pt-4 border-t border-white/5">
                              <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest">
                                {language === 'en' ? 'Topics Covered' : 'আলোচ্য বিষয়সমূহ'}
                              </h4>
                              <div className="grid gap-3">
                                {chapter.topics.map((topic, idx) => (
                                  <TopicItem key={idx} topic={topic} language={language} />
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
