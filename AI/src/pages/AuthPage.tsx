import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, ArrowLeft, Loader2 } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import { t } from "../translations";

const images = [
  "https://picsum.photos/seed/math/600/400",
  "https://picsum.photos/seed/science/400/600",
  "https://picsum.photos/seed/bgs/500/500",
  "https://picsum.photos/seed/bangla/400/400",
  "https://picsum.photos/seed/english/600/800",
  "https://picsum.photos/seed/ict/800/600",
];

export function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const { login, signup, completeSocialLogin } = useAuth();
  const { language } = useLanguage();
  const navigate = useNavigate();
  const authText = t[language].auth;

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const origin = event.origin;
      // Allow AI Studio preview or localhost
      if (!origin.endsWith('.run.app') && !origin.includes('localhost')) {
        return;
      }

      if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
        const userData = event.data.user;
        completeSocialLogin(userData);
        navigate("/profile-setup");
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [completeSocialLogin, navigate]);

  const handleSocialLogin = async (provider: 'google' | 'facebook') => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/auth/${provider}/url`);
      const contentType = response.headers.get("content-type");
      
      if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text();
        console.error("Received non-JSON response:", text);
        throw new Error("Server returned an invalid response. Please check server logs.");
      }

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || `Failed to get ${provider} auth URL`);
      }
      
      const { url } = data;

      const width = 600;
      const height = 700;
      const left = window.screenX + (window.outerWidth - width) / 2;
      const top = window.screenY + (window.outerHeight - height) / 2;

      const authWindow = window.open(
        url,
        'oauth_popup',
        `width=${width},height=${height},left=${left},top=${top}`
      );

      if (!authWindow) {
        setError("Popup blocked. Please allow popups for this site.");
      }
    } catch (err: any) {
      setError(err.message || "Social login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (isLogin) {
        await login(email, password);
        navigate("/dashboard");
      } else {
        await signup(email, password);
        navigate("/profile-setup");
      }
    } catch (err: any) {
      setError(err.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative bg-skillshare-bg overflow-hidden flex items-center justify-center p-4">
      {/* Background Grid of Images (Skillshare style) */}
      <div className="absolute inset-0 grid grid-cols-2 md:grid-cols-4 grid-rows-3 gap-2 opacity-40 mix-blend-luminosity pointer-events-none">
        <img
          src={images[0]}
          alt="Math"
          className="w-full h-full object-cover col-span-2 row-span-1"
          referrerPolicy="no-referrer"
        />
        <img
          src={images[1]}
          alt="Science"
          className="w-full h-full object-cover col-span-1 row-span-2"
          referrerPolicy="no-referrer"
        />
        <img
          src={images[2]}
          alt="BGS"
          className="w-full h-full object-cover col-span-1 row-span-1"
          referrerPolicy="no-referrer"
        />
        <img
          src={images[3]}
          alt="Bangla"
          className="w-full h-full object-cover col-span-1 row-span-1"
          referrerPolicy="no-referrer"
        />
        <img
          src={images[4]}
          alt="English"
          className="w-full h-full object-cover col-span-2 row-span-2"
          referrerPolicy="no-referrer"
        />
        <img
          src={images[5]}
          alt="ICT"
          className="w-full h-full object-cover col-span-1 row-span-1"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Abstract vector overlay (Skillshare style green squiggles) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-50"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M 0,500 Q 250,200 500,500 T 1000,500"
          fill="none"
          stroke="var(--color-skillshare-green)"
          strokeWidth="8"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <motion.path
          d="M 200,1000 Q 400,600 600,800 T 1000,200"
          fill="none"
          stroke="var(--color-skillshare-green)"
          strokeWidth="12"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5 }}
        />
      </svg>

      {/* Back Button */}
      <Link
        to="/"
        className="absolute top-6 left-6 z-50 p-3 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-black/80 transition-colors border border-white/10"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>

      {/* Central Auth Card */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative z-10 bg-white text-black w-full max-w-md p-10 rounded-[2rem] shadow-2xl flex flex-col items-center text-center"
      >
        <h1 className="text-3xl font-black tracking-tight mb-8 leading-tight">
          {authText.title}
        </h1>

        <div className="w-full flex gap-3 mb-6">
          <button 
            onClick={() => handleSocialLogin('facebook')}
            disabled={loading}
            className="flex-1 py-2.5 border border-gray-300 rounded-xl font-semibold text-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#1877F2"
                d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
              />
            </svg>
            Facebook
          </button>
          <button 
            onClick={() => handleSocialLogin('google')}
            disabled={loading}
            className="flex-1 py-2.5 border border-gray-300 rounded-xl font-semibold text-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Google
          </button>
        </div>

        <div className="w-full flex items-center gap-4 mb-6">
          <div className="h-px bg-gray-200 flex-1"></div>
          <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">
            {authText.or}
          </span>
          <div className="h-px bg-gray-200 flex-1"></div>
        </div>

        <form onSubmit={handleSubmit} className="w-full space-y-4 mb-6">
          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100">
              {error}
            </div>
          )}
          <input
            type="email"
            required
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
            placeholder={authText.email}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-skillshare-green focus:border-transparent transition-all"
          />
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(""); }}
            placeholder={isLogin ? "Password" : authText.password}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-skillshare-green focus:border-transparent transition-all"
          />
          {!isLogin && (
            <p className="text-xs text-gray-500 text-left">
              Password must be at least 8 characters long.
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-skillshare-green hover:bg-[#00e676] text-black font-bold text-lg rounded-xl transition-colors mt-2 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading && <Loader2 className="w-5 h-5 animate-spin" />}
            {isLogin ? authText.login : authText.start}
          </button>
        </form>

        <div className="mb-6">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm font-bold text-skillshare-green hover:underline"
          >
            {isLogin ? authText.noAccount : authText.hasAccount}
          </button>
        </div>

        <p className="text-[10px] text-gray-500 leading-tight">
          By signing up you agree to AI EduPlatform's{" "}
          <a href="#" className="font-bold text-black">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="font-bold text-black">
            Privacy Policy
          </a>
          . This page is protected by reCAPTCHA and is subject to Google's{" "}
          <a href="#" className="font-bold text-black">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="font-bold text-black">
            Privacy Policy
          </a>
          .
        </p>
      </motion.div>
    </div>
  );
}
