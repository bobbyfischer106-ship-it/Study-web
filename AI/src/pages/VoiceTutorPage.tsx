import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mic, MicOff, Volume2, VolumeX, Loader2, Sparkles, MessageSquare, Info } from "lucide-react";
import { GoogleGenAI, Modality } from "@google/genai";
import { useLanguage } from "../contexts/LanguageContext";
import { t } from "../translations";

import { getGeminiApiKey } from "../utils/env";

const MODEL_NAME = "gemini-2.5-flash-native-audio-preview-09-2025";

export function VoiceTutorPage() {
  const { language } = useLanguage();
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const audioQueueRef = useRef<Int16Array[]>([]);
  const isPlayingRef = useRef(false);

  const startSession = async () => {
    setIsConnecting(true);
    setError(null);

    try {
      const apiKey = getGeminiApiKey();
      if (!apiKey) {
        throw new Error(
          language === 'en' 
            ? "API Key is missing. Please configure GEMINI_API_KEY in your environment variables." 
            : "API Key পাওয়া যায়নি। দয়া করে আপনার এনভায়রনমেন্ট ভেরিয়েবলে GEMINI_API_KEY কনফিগার করুন।"
        );
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const session = await ai.live.connect({
        model: MODEL_NAME,
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: "You are a helpful and friendly AI tutor for Class 8 students in Bangladesh. You speak both English and Bengali fluently. Help students understand complex topics, give hints for problems, and encourage them. Keep your responses concise and conversational.",
        },
        callbacks: {
          onopen: () => {
            setIsConnecting(false);
            setIsActive(true);
            startMic();
          },
          onmessage: async (message: any) => {
            if (message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data) {
              const base64Data = message.serverContent.modelTurn.parts[0].inlineData.data;
              const binaryString = atob(base64Data);
              const bytes = new Uint8Array(binaryString.length);
              for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
              }
              const pcmData = new Int16Array(bytes.buffer);
              audioQueueRef.current.push(pcmData);
              if (!isPlayingRef.current) {
                playNextInQueue();
              }
            }

            if (message.serverContent?.interrupted) {
              audioQueueRef.current = [];
              isPlayingRef.current = false;
              setIsSpeaking(false);
            }
          },
          onclose: () => {
            stopMic();
            setIsActive(false);
          },
          onerror: (err: any) => {
            console.error("Live API Error:", err);
            setError("Connection error. Please try again.");
            stopMic();
          }
        }
      });

      sessionRef.current = session;
    } catch (err: any) {
      console.error("Failed to connect:", err);
      setError(err.message || "Failed to initialize voice session.");
      setIsConnecting(false);
    }
  };

  const startMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new AudioContext({ sampleRate: 16000 });
      sourceRef.current = audioContextRef.current.createMediaStreamSource(stream);
      processorRef.current = audioContextRef.current.createScriptProcessor(4096, 1, 1);

      processorRef.current.onaudioprocess = (e) => {
        const inputData = e.inputBuffer.getChannelData(0);
        const pcmData = new Int16Array(inputData.length);
        for (let i = 0; i < inputData.length; i++) {
          pcmData[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7FFF;
        }
        
        const base64Data = btoa(String.fromCharCode(...new Uint8Array(pcmData.buffer)));
        
        if (sessionRef.current) {
          sessionRef.current.sendRealtimeInput({
            media: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
          });
        }
      };

      sourceRef.current.connect(processorRef.current);
      processorRef.current.connect(audioContextRef.current.destination);
    } catch (err) {
      console.error("Mic access error:", err);
      setError("Microphone access denied.");
    }
  };

  const stopMic = () => {
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  };

  const playNextInQueue = async () => {
    if (audioQueueRef.current.length === 0) {
      isPlayingRef.current = false;
      setIsSpeaking(false);
      return;
    }

    isPlayingRef.current = true;
    setIsSpeaking(true);
    const pcmData = audioQueueRef.current.shift()!;
    
    const context = new AudioContext({ sampleRate: 24000 });
    const buffer = context.createBuffer(1, pcmData.length, 24000);
    const channelData = buffer.getChannelData(0);
    for (let i = 0; i < pcmData.length; i++) {
      channelData[i] = pcmData[i] / 0x7FFF;
    }

    const source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(context.destination);
    source.onended = () => {
      context.close();
      playNextInQueue();
    };
    source.start();
  };

  const toggleSession = () => {
    if (isActive) {
      if (sessionRef.current) {
        sessionRef.current.close();
      }
      setIsActive(false);
    } else {
      startSession();
    }
  };

  useEffect(() => {
    return () => {
      if (sessionRef.current) sessionRef.current.close();
      stopMic();
    };
  }, []);

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-12 responsive-container relative z-10 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl text-center"
      >
        <div className="inline-flex p-4 bg-accent/20 rounded-3xl text-accent mb-6">
          <Sparkles className="w-10 h-10" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
          {language === 'en' ? 'Live Voice Tutor' : 'লাইভ ভয়েস টিউটর'}
        </h1>
        <p className="text-white/60 text-lg mb-12 max-w-lg mx-auto">
          {language === 'en' 
            ? "Have a real-time conversation with your AI tutor. Ask questions, get hints, and learn out loud."
            : "আপনার এআই টিউটরের সাথে সরাসরি কথা বলুন। প্রশ্ন করুন, ইঙ্গিত নিন এবং মুখস্থ না করে শিখুন।"}
        </p>

        <div className="relative mb-12">
          {/* Pulse Effect */}
          <AnimatePresence>
            {isActive && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 0.2 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                className="absolute inset-0 bg-accent rounded-full blur-3xl"
              />
            )}
          </AnimatePresence>

          <button
            onClick={toggleSession}
            disabled={isConnecting}
            className={`relative z-10 w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center transition-all shadow-2xl ${
              isActive 
                ? 'bg-red-500 hover:bg-red-600' 
                : 'bg-accent hover:bg-accent-hover'
            } ${isConnecting ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isConnecting ? (
              <Loader2 className="w-12 h-12 text-white animate-spin" />
            ) : isActive ? (
              <MicOff className="w-12 h-12 text-white" />
            ) : (
              <Mic className="w-12 h-12 text-white" />
            )}
          </button>
        </div>

        <div className="space-y-4">
          <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full border transition-all ${
            isActive ? 'bg-green-500/10 border-green-500 text-green-400' : 'bg-white/5 border-white/10 text-white/40'
          }`}>
            <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-400 animate-pulse' : 'bg-white/20'}`} />
            <span className="text-sm font-bold uppercase tracking-widest">
              {isConnecting ? 'Connecting...' : isActive ? 'Live Session Active' : 'Ready to Connect'}
            </span>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-400 text-sm font-medium"
            >
              {error}
            </motion.p>
          )}
        </div>

        {/* Status Indicators */}
        <div className="grid grid-cols-2 gap-4 mt-12 max-w-md mx-auto">
          <div className={`p-6 rounded-3xl border transition-all ${
            isSpeaking ? 'bg-accent/10 border-accent/30' : 'bg-white/5 border-white/10'
          }`}>
            <Volume2 className={`w-6 h-6 mx-auto mb-2 ${isSpeaking ? 'text-accent' : 'text-white/20'}`} />
            <p className="text-xs font-bold uppercase tracking-widest text-white/40">AI Speaking</p>
          </div>
          <div className={`p-6 rounded-3xl border transition-all ${
            isActive && !isSpeaking ? 'bg-blue-500/10 border-blue-500/30' : 'bg-white/5 border-white/10'
          }`}>
            <MessageSquare className={`w-6 h-6 mx-auto mb-2 ${isActive && !isSpeaking ? 'text-blue-400' : 'text-white/20'}`} />
            <p className="text-xs font-bold uppercase tracking-widest text-white/40">Listening</p>
          </div>
        </div>

        <div className="mt-12 p-6 glass-panel rounded-3xl border border-white/10 flex items-start gap-4 text-left max-w-xl mx-auto">
          <Info className="w-6 h-6 text-accent shrink-0 mt-1" />
          <p className="text-sm text-white/60 leading-relaxed">
            {language === 'en'
              ? "Tip: Use headphones for the best experience. The AI can hear you even while it's speaking, so you can interrupt it just like a real person!"
              : "পরামর্শ: সেরা অভিজ্ঞতার জন্য হেডফোন ব্যবহার করুন। এআই কথা বলার সময়ও আপনাকে শুনতে পায়, তাই আপনি চাইলে মাঝপথে তাকে থামিয়ে দিতে পারেন!"}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
