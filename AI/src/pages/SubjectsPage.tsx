import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { t } from "../translations";
import { subjectsData } from "../data/subjects";
import { FeedbackModal } from "../components/FeedbackModal";

export function SubjectsPage() {
  const { language } = useLanguage();
  const text = t[language].subjects;
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-12 responsive-container relative z-10">
      <FeedbackModal 
        isOpen={isFeedbackOpen} 
        onClose={() => setIsFeedbackOpen(false)} 
        context="Subjects Page" 
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8 md:space-y-12"
      >
        <div className="text-center space-y-4 relative">
          <button
            onClick={() => setIsFeedbackOpen(true)}
            className="md:absolute md:right-0 md:top-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-colors mb-4 md:mb-0"
          >
            <MessageSquare className="w-4 h-4" />
            {language === 'en' ? 'Feedback' : 'মতামত'}
          </button>

          <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-gradient">
            {text.title}
          </h1>
          <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto">
            {text.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjectsData.map((subject, i) => (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={`/subjects/${subject.id}`}
                className="block glass-panel p-6 rounded-3xl card-lift group relative overflow-hidden h-full border-beam"
              >
                <div className="flex flex-col h-full">
                  <div
                    className={`p-4 rounded-2xl ${subject.bg} w-fit group-hover:scale-110 transition-transform duration-500 mb-6`}
                  >
                    <subject.icon className={`w-8 h-8 ${subject.color}`} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{subject.name[language]}</h3>
                  <p className="text-white/50 text-sm flex-1">
                    {subject.desc[language]}
                  </p>

                  <div className="mt-6 flex items-center text-sm font-semibold text-accent opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    {text.startLearning} <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
