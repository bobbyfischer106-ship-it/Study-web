export const getGeminiApiKey = () => {
  // Check process.env (for dev/build time)
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  if (process.env.GOOGLE_API_KEY) return process.env.GOOGLE_API_KEY;
  
  // Check window.ENV (for runtime injection in production)
  if (typeof window !== 'undefined' && (window as any).ENV) {
    return (window as any).ENV.GEMINI_API_KEY || (window as any).ENV.GOOGLE_API_KEY || "";
  }
  
  return "";
};
