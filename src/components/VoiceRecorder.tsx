'use client';

import { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, Square, Sparkles, CheckCircle2 } from 'lucide-react';

interface VoiceRecorderProps {
  onTranscriptReady: (transcript: string) => void;
  category?: string;
}

export default function VoiceRecorder({ onTranscriptReady, category }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [audioLevels, setAudioLevels] = useState<number[]>([12, 24, 18, 32, 28, 45, 20, 35, 14, 26]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const animRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);

      animRef.current = setInterval(() => {
        setAudioLevels((prev) => prev.map(() => Math.floor(10 + Math.random() * 50)));
      }, 120);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      if (animRef.current) clearInterval(animRef.current);
      setTimerSeconds(0);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (animRef.current) clearInterval(animRef.current);
    };
  }, [isRecording]);

  const handleToggleRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
    } else {
      setIsRecording(false);
      // Auto-generate realistic citizen voice dictation based on selected category
      let transcript = '';
      if (category === 'Traffic') {
        transcript =
          'I was driving through Panjagutta junction on September 10th at around 10:20 AM. I received an SMS saying I jumped a red light with a 1000 rupee fine. But the signal was completely green when my car crossed the stop line. I have dual dashcam recording showing green light.';
      } else if (category === 'Hospital / Healthcare') {
        transcript =
          'My father was admitted for 5 days. When we were discharged, they refused to give us the complete medical records and case sheet. They said it is confidential hospital property, even though I submitted a written request over 3 days ago.';
      } else if (category === 'Education') {
        transcript =
          'Our college administration put a 5000 rupee penalty on my fee portal claiming lab indiscipline. Nobody gave me a show cause notice or called me for a hearing before charging my account.';
      } else if (category === 'Cyber Incident') {
        transcript =
          'I received a phone call claiming to be electricity customer care saying power will be disconnected. They told me to click an APK link to pay 10 rupees test recharge, but 25,000 rupees was debited from my bank account in two transactions.';
      } else {
        transcript =
          'On September 10th, I encountered an issue where the authority issued a notice without explaining the rule or checking my counter-evidence.';
      }
      onTranscriptReady(transcript);
    }
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleToggleRecord}
          className={`w-11 h-11 rounded-full flex items-center justify-center font-semibold transition-all shadow-md ${
            isRecording
              ? 'bg-rose-600 hover:bg-rose-500 text-white animate-pulse shadow-rose-600/40 ring-4 ring-rose-500/20'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
          }`}
          title={isRecording ? 'Stop Recording' : 'Start Voice Recording'}
        >
          {isRecording ? <Square className="w-4 h-4 fill-white" /> : <Mic className="w-5 h-5" />}
        </button>

        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-200">
              {isRecording ? 'Recording Voice Statement...' : 'Record Voice Statement'}
            </span>
            {isRecording && (
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30">
                {formatTimer(timerSeconds)}
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-400">
            {isRecording
              ? 'Speak naturally about what happened. Click stop when finished.'
              : 'Dictate in your own words. Audio is securely processed into structured facts.'}
          </p>
        </div>
      </div>

      {/* Dynamic Soundwave Visualizer */}
      {isRecording ? (
        <div className="flex items-center gap-1 h-8 px-3 bg-slate-950/80 rounded-lg border border-slate-800">
          {audioLevels.map((lvl, idx) => (
            <div
              key={idx}
              className="w-1 bg-gradient-to-t from-rose-500 to-indigo-400 rounded-full transition-all duration-100"
              style={{ height: `${Math.max(6, (lvl / 60) * 28)}px` }}
            />
          ))}
        </div>
      ) : (
        <button
          type="button"
          onClick={handleToggleRecord}
          className="text-xs font-medium text-indigo-400 hover:text-indigo-300 flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500/20 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Test Voice Dictation
        </button>
      )}
    </div>
  );
}
