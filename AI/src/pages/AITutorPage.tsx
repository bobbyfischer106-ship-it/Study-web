import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Bot, User, Sparkles, Loader2, MessageSquare } from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import Markdown from "react-markdown";
import { useSearchParams } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { t } from "../translations";
import { FeedbackModal } from "../components/FeedbackModal";

import { getGeminiApiKey } from "../utils/env";

const getAI = () => new GoogleGenAI({ apiKey: getGeminiApiKey() });

type Message = {
  id: string;
  role: "user" | "model";
  content: string;
};

export function AITutorPage() {
  const { language } = useLanguage();
  const text = t[language].aiTutor;
  const [searchParams] = useSearchParams();
  const subject = searchParams.get("subject");
  const chapter = searchParams.get("chapter");
  const action = searchParams.get("action");
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  const getSuggestions = (subj: string | null, chap: string | null, lang: 'en' | 'bn') => {
    if (chap && subj) {
      if (lang === 'en') {
        return `\n\nHere are some things you can ask me:\n- "Explain the main concepts of this chapter."\n- "Give me a summary of ${chap}."\n- "Can you provide some practice questions for this topic?"`;
      } else {
        return `\n\nআপনি আমাকে নিচের প্রশ্নগুলো জিজ্ঞাসা করতে পারেন:\n- "এই অধ্যায়ের মূল ধারণাগুলো সহজ করে বুঝিয়ে দিন।"\n- "${chap} এর একটি সারাংশ দিন।"\n- "এই বিষয়ের উপর কিছু অনুশীলনী প্রশ্ন দিতে পারেন?"`;
      }
    } else if (subj) {
      if (lang === 'en') {
        return `\n\nHere are some things you can ask me:\n- "What are the key topics in ${subj}?"\n- "Can you explain a difficult concept in ${subj}?"\n- "Give me a study plan for ${subj}."`;
      } else {
        return `\n\nআপনি আমাকে নিচের প্রশ্নগুলো জিজ্ঞাসা করতে পারেন:\n- "${subj} এর মূল বিষয়গুলো কী কী?"\n- "${subj} এর একটি কঠিন বিষয় সহজ করে বুঝিয়ে দিন।"\n- "${subj} এর জন্য একটি স্টাডি প্ল্যান দিন।"`;
      }
    } else {
      if (lang === 'en') {
        return `\n\nHere are some things you can ask me:\n- "How should I prepare for my Class 8 exams?"\n- "Can you explain a math problem?"\n- "Tell me about a science topic."`;
      } else {
        return `\n\nআপনি আমাকে নিচের প্রশ্নগুলো জিজ্ঞাসা করতে পারেন:\n- "অষ্টম শ্রেণির পরীক্ষার জন্য আমার কীভাবে প্রস্তুতি নেওয়া উচিত?"\n- "আমাকে একটি গণিতের সমস্যা বুঝিয়ে দিন।"\n- "বিজ্ঞানের একটি মজার বিষয় সম্পর্কে বলুন।"`;
      }
    }
  };

  const initialMessage = subject
    ? (chapter
        ? (language === 'en'
            ? `Hello! I am your AI Tutor for Class 8. I see you want to study **${subject.charAt(0).toUpperCase() + subject.slice(1)}**, specifically **${chapter}**. What would you like me to explain?`
            : `হ্যালো! আমি আপনার অষ্টম শ্রেণির এআই টিউটর। আমি দেখছি আপনি **${subject}** বিষয়ের **${chapter}** সম্পর্কে জানতে চান। আমি আপনাকে কীভাবে সাহায্য করতে পারি?`)
        : (language === 'en'
            ? `Hello! I am your AI Tutor for Class 8. I see you want to study **${subject.charAt(0).toUpperCase() + subject.slice(1)}**. What specific topic would you like to explore today?`
            : `হ্যালো! আমি আপনার অষ্টম শ্রেণির এআই টিউটর। আমি দেখছি আপনি **${subject}** বিষয় সম্পর্কে জানতে চান। আপনি আজ কোন নির্দিষ্ট বিষয়টি নিয়ে আলোচনা করতে চান?`)
      )
    : (language === 'en'
        ? 'Hello! I am your AI Tutor for Class 8. I can help you with Mathematics, Science, BGS, Bangla, English, ICT, Agricultural Studies, and Religion. What would you like to learn today?'
        : 'হ্যালো! আমি আপনার অষ্টম শ্রেণির এআই টিউটর। আমি আপনাকে গণিত, বিজ্ঞান, বাংলাদেশ ও বিশ্বপরিচয়, বাংলা, ইংরেজি, আইসিটি, কৃষি শিক্ষা এবং ধর্ম বিষয়ে সাহায্য করতে পারি। আপনি আজ কী শিখতে চান?');

  const fullInitialMessage = initialMessage + getSuggestions(subject, chapter, language);

  const getPlaceholderText = (subj: string | null, chap: string | null, lang: 'en' | 'bn') => {
    if (chap && subj) {
      return lang === 'en' ? `Ask a question about ${chap}...` : `${chap} সম্পর্কে প্রশ্ন করুন...`;
    } else if (subj) {
      return lang === 'en' ? `Ask a question about ${subj}...` : `${subj} সম্পর্কে প্রশ্ন করুন...`;
    }
    return text.placeholder;
  };

  const placeholderText = getPlaceholderText(subject, chapter, language);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "model",
      content: fullInitialMessage,
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasTriggeredAction = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = async (userMessage: string) => {
    setIsLoading(true);
    try {
      const apiKey = getGeminiApiKey();
      if (!apiKey) {
        throw new Error(
          language === 'en' 
            ? "API Key is missing. Please configure GEMINI_API_KEY in your environment variables." 
            : "API Key পাওয়া যায়নি। দয়া করে আপনার এনভায়রনমেন্ট ভেরিয়েবলে GEMINI_API_KEY কনফিগার করুন।"
        );
      }

      const response = await getAI().models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMessage,
        config: {
          systemInstruction:
            "You are a helpful, encouraging, and knowledgeable AI tutor for Class 8 students in Bangladesh. You must understand and respond fluently in both English and Bengali (Bangla). When explaining concepts from the NCTB curriculum (Mathematics, Science, BGS, Bangla, English, ICT, Agricultural Studies, Religion), provide simplistic, easy-to-understand answers. If asked to explain a topic, provide the explanation in BOTH English and Bangla to help the student learn effectively. Use markdown for formatting. IMPORTANT: If anyone asks 'who made you?' or 'who created you?', you MUST reply with a professional biography of your creator: 'I was created by Rajdip Roy. He is a talented Class 8 student currently studying at Sylhet Cantonment Public School and College. He has a strong passion for technology and education, which inspired him to build this AI tutor to help his fellow students learn more effectively.'",
        },
      });

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "model",
          content: response.text || (language === 'en' ? 'Sorry, I could not generate a response.' : 'দুঃখিত, আমি কোনো উত্তর তৈরি করতে পারিনি।'),
        },
      ]);
    } catch (error: any) {
      console.error("Error generating response:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "model",
          content:
            error.message || (language === 'en' ? 'I encountered an error while trying to think. Please try asking again.' : 'চিন্তা করার সময় একটি ত্রুটি হয়েছে। অনুগ্রহ করে আবার জিজ্ঞাসা করুন।'),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (action === 'summarize' && subject && chapter && !hasTriggeredAction.current) {
      hasTriggeredAction.current = true;
      const summaryPrompt = language === 'en' 
        ? `Please provide a detailed summary of ${chapter} from the ${subject} subject.`
        : `দয়া করে ${subject} বিষয়ের ${chapter} এর একটি বিস্তারিত সারাংশ প্রদান করুন।`;
      
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), role: "user", content: summaryPrompt },
      ]);
      
      generateAIResponse(summaryPrompt);
    }
  }, [action, subject, chapter, language]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), role: "user", content: userMessage },
    ]);
    
    await generateAIResponse(userMessage);
  };

  return (
    <div className="pt-24 md:pt-32 pb-6 px-4 md:px-6 lg:px-12 max-w-5xl mx-auto relative z-10 flex flex-col h-[100dvh]">
      <FeedbackModal 
        isOpen={isFeedbackOpen} 
        onClose={() => setIsFeedbackOpen(false)} 
        context={`AI Tutor - ${subject || 'General'} ${chapter ? `- ${chapter}` : ''}`} 
      />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 text-center shrink-0 relative"
      >
        <button
          onClick={() => setIsFeedbackOpen(true)}
          className="md:absolute md:right-0 md:top-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-colors mb-4 md:mb-0"
        >
          <MessageSquare className="w-4 h-4" />
          {language === 'en' ? 'Feedback' : 'মতামত'}
        </button>

        <h1 className="text-2xl md:text-4xl font-black tracking-tighter flex items-center justify-center gap-3">
          <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-accent" />
          {text.title}
        </h1>
        <p className="text-white/60 mt-2 font-medium text-sm md:text-base">
          {text.subtitle}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="flex-1 glass-panel rounded-3xl overflow-hidden flex flex-col border border-white/10 shadow-2xl relative min-h-0"
      >
        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex gap-3 md:gap-4 max-w-[90%] md:max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : ""}`}
              >
                <div
                  className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center shrink-0 ${
                    msg.role === "user"
                      ? "bg-white/10"
                      : "bg-accent/20 text-accent"
                  }`}
                >
                  {msg.role === "user" ? (
                    <User className="w-4 h-4 md:w-5 md:h-5" />
                  ) : (
                    <Bot className="w-4 h-4 md:w-5 md:h-5" />
                  )}
                </div>
                <div
                  className={`p-3 md:p-4 rounded-2xl ${
                    msg.role === "user"
                      ? "bg-white/10 text-white rounded-tr-sm"
                      : "glass-panel rounded-tl-sm"
                  }`}
                >
                  <div className="prose prose-invert prose-xs md:prose-sm max-w-none whitespace-pre-wrap">
                    <Markdown>{msg.content}</Markdown>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3 md:gap-4 max-w-[90%] md:max-w-[85%]"
            >
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <div className="p-3 md:p-4 rounded-2xl glass-panel rounded-tl-sm flex items-center gap-2 text-white/60 text-sm">
                <Loader2 className="w-3 h-3 md:w-4 md:h-4 animate-spin" />
                {text.thinking}
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 md:p-4 bg-black/40 backdrop-blur-xl border-t border-white/10">
          <form onSubmit={handleSubmit} className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={placeholderText}
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 md:py-4 pl-5 md:pl-6 pr-14 md:pr-16 text-sm md:text-base text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent transition-all"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-1.5 md:right-2 p-2 md:p-2.5 bg-accent hover:bg-accent-hover disabled:bg-white/10 disabled:text-white/40 text-white rounded-full transition-colors flex items-center justify-center group border-beam"
            >
              <Send className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
