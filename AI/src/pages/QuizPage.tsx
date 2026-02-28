import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { GoogleGenAI } from "@google/genai";
import { Loader2, CheckCircle, XCircle, ArrowRight, AlertTriangle, Trophy, RefreshCw, Flag, Lightbulb, Clock, Settings, ShieldAlert } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { t } from "../translations";
import { FeedbackModal } from "../components/FeedbackModal";
import { progressService } from "../services/progressService";

import { getGeminiApiKey } from "../utils/env";

const getAI = () => new GoogleGenAI({ apiKey: getGeminiApiKey() });

type Question = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export function QuizPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const quizText = t[language].quiz;
  
  const subject = searchParams.get("subject");
  const chapter = searchParams.get("chapter");
  const mode = searchParams.get("mode") || "practice"; // 'practice' or 'jsc-hard'
  const level = searchParams.get("level"); // 'easy', 'medium', 'hard'

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isSetup, setIsSetup] = useState(true);
  const [numQuestions, setNumQuestions] = useState(10);
  const [timeLeft, setTimeLeft] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [warnings, setWarnings] = useState(0);
  const [isCheatingDetected, setIsCheatingDetected] = useState(false);
  const maxWarnings = 3;

  const quizContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!timerActive || showResult || isSetup) return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        setWarnings(prev => {
          const newCount = prev + 1;
          if (newCount >= maxWarnings) {
            setIsCheatingDetected(true);
            setTimerActive(false);
            setShowResult(true);
          }
          return newCount;
        });
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent Ctrl+C, Ctrl+V, Ctrl+U, F12
      if ((e.ctrlKey && (e.key === 'c' || e.key === 'v' || e.key === 'u')) || e.key === 'F12') {
        e.preventDefault();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [timerActive, showResult, isSetup, maxWarnings]);

  useEffect(() => {
    let interval: any;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && timerActive) {
      setTimerActive(false);
      setShowResult(true);
      saveProgress();
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft]);

  const saveProgress = () => {
    if (subject) {
      progressService.saveQuizResult({
        subject: subject,
        chapter: chapter || undefined,
        score: score,
        totalQuestions: questions.length || numQuestions,
        mode: mode,
        level: level || undefined
      });
    }
  };

  const startQuiz = () => {
    setIsSetup(false);
    generateQuiz();
  };

  const generateQuiz = async () => {
    setLoading(true);
    setError("");
    setQuestions([]);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setIsAnswerChecked(false);
    setSelectedAnswer(null);

    const isJSC = mode === 'jsc-hard';
    const isMock = mode === 'mock';

    let difficulty = "standard Class 8 level";
    if (isJSC) {
      difficulty = "extremely hard, challenging, and critical thinking-based (JSC Board Exam standard). Focus on 'Creative Questions' (Srijonshil) style where students must analyze a scenario or stem. Questions should test deep understanding, application of concepts, higher-order thinking skills (HOTS), and complex problem-solving. Avoid simple recall. Include multi-step problems and critical analysis of data or scenarios.";
    } else if (isMock) {
      if (chapter) {
        difficulty = "standard Class 8 level. Ensure a balanced mix of easy, medium, and hard questions to simulate a real exam environment for this specific chapter.";
      } else {
        difficulty = "standard Class 8 level, but comprehensive covering the entire syllabus. Ensure a balanced mix of easy, medium, and hard questions to simulate a real exam environment.";
      }
    } else if (level) {
      if (level === 'easy') difficulty = "easy, focusing on fundamental definitions and basic concepts suitable for beginners";
      else if (level === 'medium') difficulty = "standard Class 8 level, balanced mix of conceptual and application-based questions";
      else if (level === 'hard') difficulty = "challenging, requiring critical thinking, deep understanding, and application of concepts";
    }

    const topic = chapter ? `Chapter: ${chapter}` : "All Chapters (Comprehensive Syllabus)";
    const langPrompt = language === 'bn' ? "Generate the questions in Bengali." : "Generate the questions in English.";

    const prompt = `
      You are an expert exam setter for the Bangladesh Class 8 curriculum.
      Generate a quiz for Subject: ${subject}, ${topic}.
      Difficulty: ${difficulty}.
      ${langPrompt}
      Generate ${numQuestions} multiple-choice questions.
      Return ONLY a raw JSON array (no markdown formatting, no code blocks) with the following structure:
      [
        {
          "id": 1,
          "question": "Question text here",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "correctAnswer": 0, // index of the correct option (0-3)
          "explanation": "Brief explanation of why this is correct."
        }
      ]
    `;

    try {
      // Use the server-side proxy instead of client-side key
      const response = await fetch("/api/generate-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate quiz");
      }

      const { text } = await response.json();
      
      if (!text) throw new Error("No data returned");
      
      // Clean up potential markdown code blocks if the model ignores instructions
      const jsonStr = text.replace(/```json/g, "").replace(/```/g, "").trim();
      const data = JSON.parse(jsonStr);
      
      if (Array.isArray(data)) {
        setQuestions(data);
        if (mode === 'jsc-hard' || mode === 'mock') {
          setTimeLeft(numQuestions * 60); // 1 minute per question
          setTimerActive(true);
        }
      } else {
        throw new Error("Invalid data format");
      }
    } catch (err: any) {
      console.error("Quiz generation error:", err);
      setError(err.message || "Failed to generate quiz. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (index: number) => {
    if (isAnswerChecked) return;
    setSelectedAnswer(index);
  };

  const checkAnswer = () => {
    if (selectedAnswer === null) return;
    
    setIsAnswerChecked(true);
    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsAnswerChecked(false);
    } else {
      setShowResult(true);
      setTimerActive(false);
      saveProgress();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (isSetup) {
    return (
      <div className="min-h-screen pt-24 md:pt-32 pb-12 responsive-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl mx-auto glass-panel p-8 md:p-12 rounded-[2.5rem] border border-white/10"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-accent/20 rounded-2xl text-accent">
              <Settings className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black tracking-tighter">{quizText.setupTitle}</h1>
          </div>

          <div className="space-y-8">
            <div>
              <label className="block text-sm font-bold uppercase tracking-widest text-white/40 mb-4">
                {quizText.numQuestions}
              </label>
              <div className="grid grid-cols-3 gap-4">
                {[5, 10, 20].map((n) => (
                  <button
                    key={n}
                    onClick={() => setNumQuestions(n)}
                    className={`py-4 rounded-2xl font-bold transition-all ${
                      numQuestions === n 
                        ? 'bg-accent text-white shadow-lg shadow-accent/20' 
                        : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {(mode === 'jsc-hard' || mode === 'mock') && (
              <div className="p-6 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-start gap-4">
                <Clock className="w-6 h-6 text-red-400 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-red-200 mb-1">{quizText.examMode}</h3>
                  <p className="text-sm text-red-200/60 leading-relaxed">
                    {language === 'en' 
                      ? `This is a timed exam. You will have ${numQuestions} minutes to complete all questions.`
                      : `এটি একটি সময়াবদ্ধ পরীক্ষা। সব প্রশ্নের উত্তর দিতে আপনি ${numQuestions} মিনিট সময় পাবেন।`}
                  </p>
                </div>
              </div>
            )}

            <button
              onClick={startQuiz}
              className="w-full py-5 bg-white text-black font-black text-lg rounded-2xl hover:bg-white/90 transition-all active:scale-[0.98] shadow-xl"
            >
              {quizText.startQuiz}
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center text-center px-4">
        <Loader2 className="w-12 h-12 text-accent animate-spin mb-4" />
        <h2 className="text-2xl font-bold mb-2">Generating {mode === 'jsc-hard' ? 'JSC Challenge' : 'Quiz'}...</h2>
        <p className="text-white/60">Creating unique questions for {subject} {chapter ? `- ${chapter}` : ''}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center text-center px-4">
        <AlertTriangle className="w-12 h-12 text-red-500 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Something went wrong</h2>
        <p className="text-white/60 mb-6 max-w-md">{error}</p>
        <button 
          onClick={generateQuiz}
          className="px-6 py-3 bg-white text-black rounded-xl font-bold hover:bg-white/90 transition-colors"
        >
          {quizText.tryAgain}
        </button>
      </div>
    );
  }

  if (showResult) {
    const percentage = (score / questions.length) * 100;
    let feedback = "";
    if (isCheatingDetected) {
      feedback = language === 'en' 
        ? "Exam Terminated: Multiple tab switches detected. Cheating is not allowed."
        : "পরীক্ষা বাতিল: বারবার ট্যাব পরিবর্তন শনাক্ত করা হয়েছে। অসদুপায় অবলম্বন নিষিদ্ধ।";
    } else if (percentage >= 80) feedback = "Outstanding! You're ready for the exam.";
    else if (percentage >= 60) feedback = "Good job! A little more practice and you'll be perfect.";
    else feedback = "Keep practicing! Review the explanations to understand better.";

    return (
      <div className="min-h-screen pt-32 pb-12 responsive-container relative z-10">
        <div className="max-w-2xl mx-auto glass-panel p-8 rounded-3xl text-center space-y-6 border border-white/10">
          {isCheatingDetected ? (
            <ShieldAlert className="w-20 h-20 mx-auto text-red-500 animate-pulse" />
          ) : (
            <Trophy className={`w-20 h-20 mx-auto ${percentage >= 60 ? 'text-yellow-400' : 'text-white/20'}`} />
          )}
          
          <div>
            <h2 className="text-4xl font-black mb-2">
              {isCheatingDetected ? 'VOID' : `${score} / ${questions.length}`}
            </h2>
            {!isCheatingDetected && <p className="text-xl text-white/60">{quizText.score}: {percentage}%</p>}
          </div>

          <p className={`text-lg font-medium ${isCheatingDetected ? 'text-red-400' : ''}`}>{feedback}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            {!isCheatingDetected && (
              <button 
                onClick={generateQuiz}
                className="px-6 py-3 bg-white text-black rounded-xl font-bold hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                {quizText.tryAgain}
              </button>
            )}
            <button 
              onClick={() => navigate(-1)}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold transition-colors"
            >
              {quizText.back}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div 
      ref={quizContainerRef}
      className="min-h-screen pt-24 md:pt-32 pb-12 responsive-container relative z-10 select-none"
      onCopy={(e) => e.preventDefault()}
      onPaste={(e) => e.preventDefault()}
    >
      <FeedbackModal 
        isOpen={isFeedbackOpen} 
        onClose={() => setIsFeedbackOpen(false)} 
        context={`Quiz: ${subject} - ${chapter || 'Full'} - Q${currentQuestion + 1}`} 
      />

      <AnimatePresence>
        {warnings > 0 && !isCheatingDetected && !showResult && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] w-full max-w-md px-4"
          >
            <div className="bg-red-500 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-4 border-2 border-white/20">
              <ShieldAlert className="w-8 h-8 shrink-0" />
              <div>
                <p className="font-black text-sm uppercase tracking-wider">
                  {language === 'en' ? 'Cheating Warning!' : 'অসদুপায় সতর্কতা!'}
                </p>
                <p className="text-xs opacity-90">
                  {language === 'en' 
                    ? `Warning ${warnings}/${maxWarnings}: Do not switch tabs or leave the app. Your exam will be VOIDED.`
                    : `সতর্কতা ${warnings}/${maxWarnings}: ট্যাব পরিবর্তন করবেন না। আপনার পরীক্ষা বাতিল করা হবে।`}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-white/90">{subject}</h1>
          <p className="text-white/50 text-xs md:text-sm">{chapter || "Full Syllabus"} • {mode === 'jsc-hard' ? 'JSC Hard Mode' : 'Practice Mode'}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-4 justify-end">
            {timerActive && (
              <div className={`flex items-center gap-2 px-3 py-1 rounded-lg border ${timeLeft < 60 ? 'bg-red-500/20 border-red-500 text-red-400 animate-pulse' : 'bg-white/5 border-white/10 text-white/60'}`}>
                <Clock className="w-4 h-4" />
                <span className="font-mono font-bold text-sm">{formatTime(timeLeft)}</span>
              </div>
            )}
            <div className="text-xl md:text-2xl font-bold text-accent">{currentQuestion + 1}/{questions.length}</div>
          </div>
          <p className="text-white/50 text-[10px] md:text-xs uppercase tracking-wider">{t[language].mockTests.questions}</p>
        </div>
      </div>

      <motion.div
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
      >
        <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 relative">
          <button
            onClick={() => setIsFeedbackOpen(true)}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/5 text-white/20 hover:text-red-400 transition-colors"
            title="Report Issue"
          >
            <Flag className="w-4 h-4" />
          </button>

          <h2 className="text-lg md:text-2xl font-semibold leading-relaxed mb-6 md:mb-8 pr-10 md:pr-12">
            {question.question}
          </h2>

          <div className="grid gap-3">
            {question.options.map((option, idx) => {
              let optionClass = "w-full p-3 md:p-4 rounded-xl text-left border transition-all duration-200 flex items-center justify-between group text-sm md:text-base ";
              
              if (isAnswerChecked) {
                if (idx === question.correctAnswer) {
                  optionClass += "bg-green-500/20 border-green-500/50 text-green-200";
                } else if (idx === selectedAnswer) {
                  optionClass += "bg-red-500/20 border-red-500/50 text-red-200";
                } else {
                  optionClass += "bg-white/5 border-white/5 text-white/40";
                }
              } else {
                if (selectedAnswer === idx) {
                  optionClass += "bg-accent/20 border-accent text-white";
                } else {
                  optionClass += "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 text-white/80";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  disabled={isAnswerChecked}
                  className={optionClass}
                >
                  <span className="flex-1">{option}</span>
                  {isAnswerChecked && idx === question.correctAnswer && (
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  )}
                  {isAnswerChecked && idx === selectedAnswer && idx !== question.correctAnswer && (
                    <XCircle className="w-5 h-5 text-red-400" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswerChecked && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-100 text-sm relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500/50" />
              <div className="flex gap-3">
                <Lightbulb className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold mb-1 text-blue-300 uppercase tracking-wider text-xs">{quizText.explanation}</p>
                  <p className="leading-relaxed">{question.explanation}</p>
                </div>
              </div>
            </motion.div>
          )}

          <div className="mt-8 flex justify-end">
            {!isAnswerChecked ? (
              <button
                onClick={checkAnswer}
                disabled={selectedAnswer === null}
                className="px-8 py-3 bg-white text-black rounded-xl font-bold hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {quizText.check}
              </button>
            ) : (
              <button
                onClick={nextQuestion}
                className="px-8 py-3 bg-accent text-white rounded-xl font-bold hover:bg-accent-hover transition-colors flex items-center gap-2"
              >
                {currentQuestion < questions.length - 1 ? quizText.next : quizText.results}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
