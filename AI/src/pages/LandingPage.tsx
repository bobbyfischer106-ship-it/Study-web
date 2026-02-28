import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Brain, Zap, Shield, Globe, Mail, Code, Rocket, User } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { t } from "../translations";

export function LandingPage() {
  const { language } = useLanguage();
  const text = t[language].landing;

  const features = [
    {
      icon: Brain,
      title: text.features.f1Title,
      desc: text.features.f1Desc,
    },
    {
      icon: Globe,
      title: text.features.f2Title,
      desc: text.features.f2Desc,
    },
    {
      icon: Zap,
      title: text.features.f3Title,
      desc: text.features.f3Desc,
    },
    {
      icon: Shield,
      title: text.features.f4Title,
      desc: text.features.f4Desc,
    },
  ];

  return (
    <div className="min-h-screen pt-24 md:pt-36 pb-12 responsive-container flex flex-col gap-16 md:gap-32 relative z-10">
      {/* Hero Section */}
      <div className="flex flex-col items-center text-center space-y-6 md:space-y-8 pt-4 md:pt-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-white/10 text-accent text-[10px] sm:text-xs md:text-sm font-semibold tracking-wide uppercase mb-2 md:mb-4"
        >
          <Rocket className="w-3 h-3 md:w-4 md:h-4" />
          {text.future}
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-black tracking-tighter leading-[1.1] uppercase text-gradient max-w-4xl"
        >
          {text.hook1} <span className="text-white">{text.hook2}</span> {text.hook3}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-sm sm:text-base md:text-xl text-white/60 max-w-2xl font-medium px-2 md:px-4"
        >
          {text.desc}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row justify-center items-center gap-3 md:gap-4 pt-4 w-full sm:w-auto"
        >
          <Link
            to="/auth"
            className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-accent hover:bg-accent-hover text-white font-bold rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,0,85,0.4)] border-beam text-center text-sm md:text-base"
          >
            {text.start}
          </Link>
          <Link
            to="/mock-tests"
            className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-full transition-all duration-300 border border-white/10 flex items-center justify-center gap-2 group text-sm md:text-base"
          >
            <Brain className="w-4 h-4 md:w-5 md:h-5 group-hover:text-accent transition-colors" />
            {text.tryMock}
          </Link>
        </motion.div>
      </div>

      {/* Why Use Us Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="space-y-8 md:space-y-12"
      >
        <div className="text-center space-y-3 md:space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight">{text.whyUseUs}</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-base md:text-lg">{text.whyUseUsDesc}</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 hover:bg-white/5 transition-colors group"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-accent/20 flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-5 h-5 md:w-6 md:h-6 text-accent" />
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">{feature.title}</h3>
              <p className="text-sm md:text-base text-white/60 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Why I Made This Website */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="glass-panel rounded-3xl p-6 md:p-8 lg:p-12 border border-white/10 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-accent/10 blur-[80px] md:blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-3xl relative z-10 space-y-4 md:space-y-6">
          <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs md:text-sm font-semibold mb-1 md:mb-2">
            <Code className="w-3 h-3 md:w-4 md:h-4" />
            {text.ourStory}
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight">{text.whyIMade}</h2>
          <div className="space-y-3 md:space-y-4 text-base md:text-lg text-white/70 leading-relaxed">
            <p>{text.story1}</p>
            <p>{text.story2}</p>
            <p>{text.story3}</p>
          </div>
        </div>
      </motion.div>

      {/* Made By & Contact Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 pb-12 md:pb-20"
      >
        <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 flex flex-col justify-center">
          <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 flex items-center gap-3">
            <User className="w-5 h-5 md:w-6 md:h-6 text-accent" />
            {text.leadership}
          </h3>
          <div className="space-y-4 md:space-y-6">
            <div>
              <p className="text-[10px] md:text-sm text-white/50 uppercase tracking-wider font-semibold mb-1">{text.founder}</p>
              <p className="text-xl md:text-2xl font-bold text-white">Rajdip Roy</p>
              <p className="text-sm md:text-base text-white/60 mt-1">{text.student}</p>
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 flex flex-col justify-center bg-gradient-to-br from-black/40 to-accent/5">
          <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 flex items-center gap-3">
            <Mail className="w-5 h-5 md:w-6 md:h-6 text-accent" />
            {text.contactUs}
          </h3>
          <p className="text-sm md:text-base text-white/70 mb-6 md:mb-8">
            {text.contactDesc}
          </p>
          <a 
            href="mailto:bobbyfischer106@gmail.com"
            className="inline-flex items-center justify-center gap-2 md:gap-3 px-6 md:px-8 py-3 md:py-4 bg-white text-black font-bold rounded-xl hover:bg-white/90 transition-colors text-base md:text-lg"
          >
            <Mail className="w-4 h-4 md:w-5 md:h-5" />
            bobbyfischer106@gmail.com
          </a>
        </div>
      </motion.div>
    </div>
  );
}
