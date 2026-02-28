import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Trophy, TrendingUp, AlertCircle, History, Brain, User as UserIcon, School, Target } from "lucide-react";
import { progressService, QuizResult } from "../services/progressService";
import { subjectsData } from "../data/subjects";
import { useLanguage } from "../contexts/LanguageContext";
import { useAuth } from "../contexts/AuthContext";
import { t as translations } from "../translations";

export function DashboardPage() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const text = translations[language].dashboard;
  const [stats, setStats] = useState<any>(null);
  const [history, setHistory] = useState<QuizResult[]>([]);

  useEffect(() => {
    const allStats = progressService.getAllStats();
    setStats(allStats);
    setHistory(progressService.getQuizHistory().reverse().slice(0, 5)); // Last 5 tests
  }, []);

  if (!stats) {
    return (
      <div className="min-h-screen pt-32 px-6 text-center">
        <h2 className="text-2xl font-bold mb-4">{text.noData}</h2>
        <p className="text-white/60">{text.noDataDesc}</p>
      </div>
    );
  }

  const chartData = stats.subjectPerformance.map((s: any) => ({
    name: subjectsData.find(sub => sub.name.en === s.subject)?.name[language] || s.subject,
    score: Math.round(s.percentage)
  }));

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="min-h-screen pt-24 md:pt-32 pb-12 responsive-container relative z-10"
    >
      <motion.h1 
        variants={item}
        className="text-3xl md:text-4xl font-black tracking-tighter text-gradient mb-4"
      >
        {text.title}
      </motion.h1>

      {user && (
        <motion.div 
          variants={item}
          className="flex flex-wrap items-center gap-4 mb-8 md:mb-12"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
            <UserIcon className="w-4 h-4 text-accent" />
            <span className="font-bold">{user.name}</span>
          </div>
          {user.school && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
              <School className="w-4 h-4 text-blue-400" />
              <span>{user.school}</span>
            </div>
          )}
          {user.grade && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
              <span className="font-bold text-green-400">{user.grade}</span>
            </div>
          )}
        </motion.div>
      )}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
        <motion.div variants={item} whileHover={{ scale: 1.02 }} className="glass-panel p-5 md:p-6 rounded-2xl border border-white/10 transition-colors hover:bg-white/5">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
              <Trophy className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <p className="text-xs md:text-sm text-white/60">{text.avgScore}</p>
              <p className="text-xl md:text-2xl font-bold">{Math.round(stats.averagePercentage)}%</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div variants={item} whileHover={{ scale: 1.02 }} className="glass-panel p-5 md:p-6 rounded-2xl border border-white/10 transition-colors hover:bg-white/5">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-green-500/10 rounded-xl text-green-400">
              <Brain className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <p className="text-xs md:text-sm text-white/60">{text.testsTaken}</p>
              <p className="text-xl md:text-2xl font-bold">{stats.totalTests}</p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={item} whileHover={{ scale: 1.02 }} className="glass-panel p-5 md:p-6 rounded-2xl border border-white/10 sm:col-span-2 md:col-span-1 transition-colors hover:bg-white/5">
           <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
              <History className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <p className="text-xs md:text-sm text-white/60">{text.lastActive}</p>
              <p className="text-sm md:text-base font-bold">
                {history[0] ? new Date(history[0].date).toLocaleDateString() : text.na}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-8">
        <motion.div variants={item} className="glass-panel p-6 rounded-2xl border border-white/10 md:col-span-2 lg:col-span-1">
          <h3 className="text-xl font-bold mb-6">{text.performance}</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar 
                  dataKey="score" 
                  fill="#00ff84" 
                  radius={[4, 4, 0, 0]}
                  isAnimationActive={true}
                  animationDuration={1500}
                  animationBegin={300}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <div className="space-y-6">
          <motion.div variants={item} className="glass-panel p-6 rounded-2xl border border-white/10">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              {text.strongAreas}
            </h3>
            <div className="space-y-3">
              {stats.subjectPerformance.filter((s: any) => s.percentage >= 70).map((s: any) => (
                <div key={s.subject} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <span className="font-medium">{subjectsData.find(sub => sub.name.en === s.subject)?.name[language] || s.subject}</span>
                  <span className="text-green-400 font-bold">{Math.round(s.percentage)}%</span>
                </div>
              ))}
              {stats.subjectPerformance.filter((s: any) => s.percentage >= 70).length === 0 && (
                <p className="text-white/40 text-sm">{text.keepPracticing}</p>
              )}
            </div>
          </motion.div>

          <motion.div variants={item} className="glass-panel p-6 rounded-2xl border border-white/10">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-400" />
              {text.improvementAreas}
            </h3>
            <div className="space-y-3">
              {stats.subjectPerformance.filter((s: any) => s.percentage < 70).map((s: any) => (
                <div key={s.subject} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <span className="font-medium">{subjectsData.find(sub => sub.name.en === s.subject)?.name[language] || s.subject}</span>
                  <span className="text-yellow-400 font-bold">{Math.round(s.percentage)}%</span>
                </div>
              ))}
               {stats.subjectPerformance.filter((s: any) => s.percentage < 70).length === 0 && (
                <p className="text-white/40 text-sm">{text.greatJob}</p>
              )}
            </div>
          </motion.div>

          <motion.div variants={item} className="glass-panel p-6 rounded-2xl border border-white/10">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-400" />
              {text.weakChapters}
            </h3>
            <div className="space-y-3">
              {stats.weakChapters.slice(0, 5).map((c: any) => (
                <div key={`${c.subject}-${c.chapter}`} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex flex-col">
                    <span className="font-medium text-sm text-white/90">{subjectsData.find(sub => sub.name.en === c.subject)?.name[language] || c.subject}</span>
                    <span className="text-xs text-white/50 line-clamp-1">{c.chapter}</span>
                  </div>
                  <span className="text-red-400 font-bold">{Math.round(c.percentage)}%</span>
                </div>
              ))}
               {stats.weakChapters.length === 0 && (
                <p className="text-white/40 text-sm">{text.noWeakChapters}</p>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div variants={item} className="glass-panel p-6 rounded-2xl border border-white/10">
        <h3 className="text-xl font-bold mb-6">{text.recentActivity}</h3>
        <div className="space-y-4">
          {history.map((test, i) => (
            <motion.div 
              key={test.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + (i * 0.1) }}
              className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors"
            >
              <div>
                <h4 className="font-bold">{subjectsData.find(sub => sub.name.en === test.subject)?.name[language] || test.subject}</h4>
                <p className="text-sm text-white/60">
                  {test.chapter ? `${text.chapter}: ${test.chapter}` : text.fullSyllabus} • {test.mode}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-accent">
                  {test.score}/{test.totalQuestions}
                </p>
                <p className="text-xs text-white/40">
                  {new Date(test.date).toLocaleDateString()}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
