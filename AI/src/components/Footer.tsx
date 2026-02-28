import { motion } from "motion/react";
import { Sparkles, Mail, Github, Twitter } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function Footer() {
  const { language } = useLanguage();
  
  return (
    <footer className="border-t border-white/10 bg-black/50 backdrop-blur-xl py-12 px-4 md:px-6 lg:px-12 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2 space-y-6">
          <div className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <Sparkles className="w-5 h-5 text-accent" />
            <span>
              AI EduPlatform<span className="text-muted">.bd</span>
            </span>
          </div>
          <p className="text-white/60 max-w-md leading-relaxed">
            {language === 'en' 
              ? 'Empowering Class 8 students in Bangladesh with AI-driven personalized learning, mock tests, and 24/7 tutoring.'
              : 'অষ্টম শ্রেণির শিক্ষার্থীদের জন্য এআই-চালিত ব্যক্তিগতকৃত শিক্ষা, মডেল টেস্ট এবং ২৪/৭ টিউটরিং সুবিধা।'}
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="mailto:bobbyfischer106@gmail.com" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-white/40">
            {language === 'en' ? 'Quick Links' : 'দ্রুত লিঙ্ক'}
          </h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><a href="/subjects" className="hover:text-accent transition-colors">{language === 'en' ? 'Subjects' : 'বিষয়সমূহ'}</a></li>
            <li><a href="/mock-tests" className="hover:text-accent transition-colors">{language === 'en' ? 'Mock Tests' : 'মডেল টেস্ট'}</a></li>
            <li><a href="/jsc" className="hover:text-accent transition-colors">{language === 'en' ? 'JSC Challenge' : 'জেএসসি চ্যালেঞ্জ'}</a></li>
            <li><a href="/ai-tutor" className="hover:text-accent transition-colors">{language === 'en' ? 'AI Tutor' : 'এআই টিউটর'}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-white/40">
            {language === 'en' ? 'Legal' : 'আইনি'}
          </h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><a href="#" className="hover:text-accent transition-colors">{language === 'en' ? 'Privacy Policy' : 'গোপনীয়তা নীতি'}</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">{language === 'en' ? 'Terms of Service' : 'ব্যবহারের শর্তাবলী'}</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-xs text-white/40">
        <p>© {new Date().getFullYear()} AI EduPlatform.bd. All rights reserved.</p>
        <p className="mt-2">Created with ❤️ by Rajdip Roy & Dipraj Roy</p>
      </div>
    </footer>
  );
}
