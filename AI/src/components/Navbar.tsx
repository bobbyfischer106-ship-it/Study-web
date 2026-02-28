import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Sparkles, Languages, Zap, Menu, X, LogOut, User as UserIcon, Mic } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { useAuth } from "../contexts/AuthContext";
import { t } from "../translations";

export function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const text = t[language].nav;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-2 md:top-6 left-1/2 -translate-x-1/2 w-[98%] md:w-[95%] max-w-5xl z-50 flex items-center justify-between px-4 md:px-6 py-2 md:py-3 glass-panel border border-white/10 rounded-full shadow-2xl backdrop-blur-xl bg-black/40"
      >
        <Link
          to="/"
          className="flex items-center gap-2 text-lg md:text-xl font-bold tracking-tight z-50"
          onClick={() => setIsMenuOpen(false)}
        >
          <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-accent" />
          <span>
            AI EduPlatform<span className="text-muted">.bd</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/subjects" className="text-white/70 hover:text-white transition-colors">
            {text.subjects}
          </Link>
          <Link to="/mock-tests" className="text-white/70 hover:text-white transition-colors">
            {text.mockTests}
          </Link>
          <Link to="/jsc" className="text-white/70 hover:text-white transition-colors flex items-center gap-1">
            <Zap className="w-3 h-3 text-red-400" />
            {text.jsc}
          </Link>
          <Link to="/dashboard" className="text-white/70 hover:text-white transition-colors flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-green-400" />
            {text.dashboard}
          </Link>
          <Link to="/ai-tutor" className="text-white/70 hover:text-white transition-colors flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-accent" />
            {text.aiTutor}
          </Link>
          <Link to="/voice-tutor" className="text-white/70 hover:text-white transition-colors flex items-center gap-1">
            <Mic className="w-3 h-3 text-accent" />
            {text.voiceTutor}
          </Link>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-sm font-medium cursor-pointer"
          >
            <Languages className="w-4 h-4" />
            {language === 'en' ? 'EN' : 'BN'}
          </button>
          
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20">
                <UserIcon className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-accent">{user.name}</span>
              </div>
              <button 
                onClick={logout}
                className="p-2 rounded-full hover:bg-white/5 text-white/40 hover:text-red-400 transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <Link to="/auth" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
                {text.login}
              </Link>
              <Link to="/auth" className="px-4 py-2 text-sm font-medium bg-white text-black rounded-full hover:bg-white/90 transition-colors border-beam">
                {text.signup}
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-4">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-xs font-medium"
          >
            {language === 'en' ? 'EN' : 'BN'}
          </button>
          <button onClick={toggleMenu} className="text-white p-1">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-4 text-lg font-medium">
              {[
                { to: "/subjects", text: text.subjects },
                { to: "/mock-tests", text: text.mockTests },
                { to: "/jsc", text: text.jsc, icon: <Zap className="w-4 h-4 text-red-400" /> },
                { to: "/dashboard", text: text.dashboard, icon: <Sparkles className="w-4 h-4 text-green-400" /> },
                { to: "/ai-tutor", text: text.aiTutor, icon: <Sparkles className="w-4 h-4 text-accent" /> },
                { to: "/voice-tutor", text: text.voiceTutor, icon: <Mic className="w-4 h-4 text-accent" /> },
              ].map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-white/70 hover:text-white transition-colors py-3 border-b border-white/5 flex items-center gap-2"
                  >
                    {link.icon}
                    {link.text}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col gap-4 mt-6"
              >
                {user ? (
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-accent/10 border border-accent/20">
                      <UserIcon className="w-5 h-5 text-accent" />
                      <span className="font-bold text-accent">{user.name}</span>
                    </div>
                    <button 
                      onClick={() => { logout(); setIsMenuOpen(false); }}
                      className="w-full py-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 font-bold flex items-center justify-center gap-2"
                    >
                      <LogOut className="w-5 h-5" />
                      {text.logout}
                    </button>
                  </div>
                ) : (
                  <>
                    <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="text-center py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold">
                      {text.login}
                    </Link>
                    <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="text-center py-4 rounded-xl bg-white text-black font-semibold">
                      {text.signup}
                    </Link>
                  </>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
