import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { User, Loader2, Sparkles, School, GraduationCap, Target } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import { t } from "../translations";

export function ProfileSetupPage() {
  const { user, updateProfile, isLoading } = useAuth();
  const { language } = useLanguage();
  const navigate = useNavigate();
  const text = t[language].profile;

  const [name, setName] = useState("");
  const [school, setSchool] = useState("");
  const [grade, setGrade] = useState("Class 8");
  const [goal, setGoal] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/auth");
    } else if (user) {
      setName(user.name || "");
      setSchool(user.school || "");
      setGrade(user.grade || "Class 8");
      setGoal(user.goal || "");
    }
  }, [user, isLoading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({ name, school, grade, goal });
      navigate("/dashboard");
    } catch (err) {
      console.error("Failed to update profile", err);
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-12 responsive-container relative z-10 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl glass-panel p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl"
      >
        <div className="text-center mb-10">
          <div className="inline-flex p-4 bg-accent/20 rounded-3xl text-accent mb-6">
            <Sparkles className="w-8 h-8" />
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">{text.title}</h1>
          <p className="text-white/60 leading-relaxed">{text.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold uppercase tracking-widest text-white/40 flex items-center gap-2">
              <User className="w-4 h-4" />
              {text.name}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all text-white"
              placeholder="Your Name"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-widest text-white/40 flex items-center gap-2">
                <School className="w-4 h-4" />
                {text.school}
              </label>
              <input
                type="text"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all text-white"
                placeholder="School Name"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-widest text-white/40 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                {text.grade}
              </label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all text-white appearance-none"
              >
                <option value="Class 8" className="bg-black">Class 8</option>
                <option value="Class 7" className="bg-black">Class 7</option>
                <option value="Class 9" className="bg-black">Class 9</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold uppercase tracking-widest text-white/40 flex items-center gap-2">
              <Target className="w-4 h-4" />
              {text.goal}
            </label>
            <textarea
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all text-white h-32 resize-none"
              placeholder={text.goalPlaceholder}
            />
          </div>

          <div className="pt-4 flex flex-col gap-4">
            <button
              type="submit"
              disabled={saving}
              className="w-full py-5 bg-white text-black font-black text-lg rounded-2xl hover:bg-white/90 transition-all active:scale-[0.98] shadow-xl flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {saving && <Loader2 className="w-5 h-5 animate-spin" />}
              {text.save}
            </button>
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="w-full py-4 text-white/40 hover:text-white transition-colors font-bold"
            >
              {text.skip}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
