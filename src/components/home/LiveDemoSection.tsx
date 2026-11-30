"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Gauge,
  Globe,
  Info,
  Pause,
  Phone,
  PhoneOff,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { demoScenarios } from "@/data/site-content";
import { useEnquiryModal } from "@/components/EnquiryModalProvider";
import { Reveal } from "@/components/Reveal";

const DEMO_WAVE_BARS = [
  16, 28, 42, 34, 54, 64, 46, 58, 36, 48, 62, 40, 28, 44, 56, 32, 22, 38,
];

const SPEED_OPTIONS = [
  { label: "0.9x", value: 0.9 },
  { label: "1.0x", value: 1.0 },
  { label: "1.1x", value: 1.1 },
  { label: "1.25x", value: 1.25 },
];

function estimateSpeechMs(text: string, speed: number): number {
  const baseMs = Math.max(2200, Math.min(8500, Math.round(text.length * 56)));
  return Math.round(baseMs / Math.max(0.75, speed));
}

function splitIntoSentences(text: string): string[] {
  const parts = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  if (!parts) return [text];
  return parts.map((p) => p.trim()).filter(Boolean);
}

function isIndianVoice(voice: SpeechSynthesisVoice): boolean {
  const name = voice.name.toLowerCase();
  const lang = voice.lang.toLowerCase();
  return (
    lang === "en-in" ||
    lang === "hi-in" ||
    lang.endsWith("-in") ||
    name.includes("india") ||
    name.includes("hindi") ||
    name.includes("हिन्दी") ||
    name.includes("neerja") ||
    name.includes("prabhat") ||
    name.includes("swara") ||
    name.includes("madhur") ||
    name.includes("ananya") ||
    name.includes("kavya") ||
    name.includes("aarav") ||
    name.includes("kunal") ||
    name.includes("rehaan") ||
    name.includes("heera") ||
    name.includes("ravi") ||
    name.includes("veena") ||
    name.includes("rishi") ||
    name.includes("lekha")
  );
}

function scoreIndianEnglishVoice(voice: SpeechSynthesisVoice): number {
  const name = voice.name.toLowerCase();
  const lang = voice.lang.toLowerCase();
  let score = 0;

  if (lang === "en-in") score += 350;
  else if (isIndianVoice(voice)) score += 260;
  else if (lang.startsWith("en-")) score += 40;
  else score -= 200;

  if (name.includes("natural")) score += 140;
  if (name.includes("neural")) score += 130;
  if (name.includes("studio") || name.includes("wavenet")) score += 110;
  if (name.includes("online")) score += 95;
  if (name.includes("google")) score += 90;

  if (
    (name.includes("microsoft heera") ||
      name.includes("microsoft ravi") ||
      name.includes("microsoft david") ||
      name.includes("microsoft mark") ||
      name.includes("microsoft zira") ||
      name.includes("espeak")) &&
    !name.includes("natural") &&
    !name.includes("online")
  ) {
    score -= 40;
  }

  return score;
}

function isLikelyMaleVoice(voice: SpeechSynthesisVoice): boolean {
  const n = voice.name.toLowerCase();
  return (
    n.includes("ravi") ||
    n.includes("prabhat") ||
    n.includes("madhur") ||
    n.includes("rishi") ||
    n.includes("aarav") ||
    n.includes("kunal") ||
    n.includes("rehaan") ||
    n.includes("david") ||
    n.includes("mark") ||
    n.includes("daniel") ||
    n.includes("male")
  );
}

function pickDistinctIndianVoices(voices: SpeechSynthesisVoice[]): {
  aiVoice: SpeechSynthesisVoice | null;
  callerVoice: SpeechSynthesisVoice | null;
} {
  if (!voices.length) return { aiVoice: null, callerVoice: null };

  const ranked = [...voices]
    .map((voice) => ({ voice, score: scoreIndianEnglishVoice(voice) }))
    .sort((a, b) => b.score - a.score);

  // Prefer a female/natural voice for AI when available
  const aiEntry =
    ranked.find(
      (entry) =>
        isIndianVoice(entry.voice) &&
        !isLikelyMaleVoice(entry.voice) &&
        entry.score >= ranked[0].score - 40
    ) || ranked[0];

  const aiVoice = aiEntry?.voice || null;

  // Pick a different voice for the Caller (prefer opposite gender / another Indian English voice)
  const callerEntry =
    ranked.find(
      (entry) =>
        entry.voice.voiceURI !== aiVoice?.voiceURI &&
        entry.voice.lang.toLowerCase() === "en-in" &&
        isLikelyMaleVoice(entry.voice) !==
          (aiVoice ? isLikelyMaleVoice(aiVoice) : false)
    ) ||
    ranked.find(
      (entry) =>
        entry.voice.voiceURI !== aiVoice?.voiceURI &&
        isIndianVoice(entry.voice)
    ) ||
    ranked.find(
      (entry) =>
        entry.voice.voiceURI !== aiVoice?.voiceURI &&
        entry.voice.lang.toLowerCase().startsWith("en-")
    );

  return {
    aiVoice,
    callerVoice: callerEntry ? callerEntry.voice : aiVoice,
  };
}

export function LiveDemoSection() {
  const { openEnquiry } = useEnquiryModal();
  const [selectedId, setSelectedId] = useState(demoScenarios[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTurnIndex, setActiveTurnIndex] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(2);
  const [speakAudio, setSpeakAudio] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [isComplete, setIsComplete] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startWatchdogRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const runTokenRef = useRef(0);

  const speakAudioRef = useRef(speakAudio);
  speakAudioRef.current = speakAudio;

  const playbackSpeedRef = useRef(playbackSpeed);
  playbackSpeedRef.current = playbackSpeed;

  const voicesRef = useRef(voices);
  voicesRef.current = voices;

  const scenario =
    demoScenarios.find((s) => s.id === selectedId) || demoScenarios[0];
  const currentTranscript = scenario.transcripts.english;

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) {
        setVoices(list);
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
    };
  }, []);

  const clearTimersAndSpeech = useCallback(() => {
    runTokenRef.current += 1;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (startWatchdogRef.current) {
      clearTimeout(startWatchdogRef.current);
      startWatchdogRef.current = null;
    }
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    if (utteranceRef.current) {
      utteranceRef.current.onstart = null;
      utteranceRef.current.onend = null;
      utteranceRef.current.onerror = null;
      utteranceRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimersAndSpeech();
    };
  }, [clearTimersAndSpeech]);

  const playTurn = useCallback(
    (turnIdx: number) => {
      clearTimersAndSpeech();
      const token = runTokenRef.current;
      const turns = scenario.transcripts.english;

      if (turnIdx >= turns.length) {
        setIsPlaying(false);
        setActiveTurnIndex(null);
        setIsComplete(true);
        return;
      }

      const turn = turns[turnIdx];
      const currentSpeed = playbackSpeedRef.current;
      setActiveTurnIndex(turnIdx);
      setVisibleCount(turnIdx + 1);
      setIsComplete(false);

      const advanceToNext = () => {
        if (runTokenRef.current !== token) return;
        const nextIdx = turnIdx + 1;
        if (nextIdx >= turns.length) {
          setIsPlaying(false);
          setActiveTurnIndex(null);
          setIsComplete(true);
          return;
        }
        timerRef.current = setTimeout(() => {
          if (runTokenRef.current === token) {
            playTurn(nextIdx);
          }
        }, 420);
      };

      const canSpeak =
        speakAudioRef.current &&
        typeof window !== "undefined" &&
        "speechSynthesis" in window &&
        typeof SpeechSynthesisUtterance !== "undefined";

      if (canSpeak) {
        try {
          const sentences = splitIntoSentences(turn.text);
          const availableVoices =
            voicesRef.current.length > 0
              ? voicesRef.current
              : window.speechSynthesis.getVoices();
          const { aiVoice, callerVoice } =
            pickDistinctIndianVoices(availableVoices);
          const selectedVoice = turn.speaker === "AI" ? aiVoice : callerVoice;
          const usingSameVoice =
            !aiVoice || !callerVoice || aiVoice.voiceURI === callerVoice.voiceURI;

          const speakSentenceAt = (sentenceIdx: number) => {
            if (runTokenRef.current !== token) return;
            if (sentenceIdx >= sentences.length) {
              advanceToNext();
              return;
            }

            const sentenceText = sentences[sentenceIdx];
            const utterance = new SpeechSynthesisUtterance(sentenceText);
            utterance.lang = selectedVoice?.lang || "en-IN";
            utterance.rate =
              turn.speaker === "AI"
                ? playbackSpeedRef.current
                : Math.max(0.85, playbackSpeedRef.current * 0.96);
            utterance.pitch = usingSameVoice
              ? turn.speaker === "AI"
                ? 1.08
                : 0.86
              : turn.speaker === "AI"
                ? 1.02
                : 0.96;

            if (selectedVoice) {
              utterance.voice = selectedVoice;
            }

            let started = false;

            const clearSentenceTimers = () => {
              if (startWatchdogRef.current) {
                clearTimeout(startWatchdogRef.current);
                startWatchdogRef.current = null;
              }
              if (safetyTimerRef.current) {
                clearTimeout(safetyTimerRef.current);
                safetyTimerRef.current = null;
              }
            };

            utterance.onstart = () => {
              started = true;
              if (startWatchdogRef.current) {
                clearTimeout(startWatchdogRef.current);
                startWatchdogRef.current = null;
              }
            };

            utterance.onend = () => {
              clearSentenceTimers();
              utteranceRef.current = null;
              if (runTokenRef.current !== token) return;
              timerRef.current = setTimeout(() => {
                speakSentenceAt(sentenceIdx + 1);
              }, 140);
            };

            utterance.onerror = () => {
              clearSentenceTimers();
              utteranceRef.current = null;
              if (runTokenRef.current !== token) return;
              const remainingText = sentences.slice(sentenceIdx).join(" ");
              timerRef.current = setTimeout(
                advanceToNext,
                estimateSpeechMs(remainingText, playbackSpeedRef.current)
              );
            };

            utteranceRef.current = utterance;
            if (window.speechSynthesis.paused) {
              window.speechSynthesis.resume();
            }
            window.speechSynthesis.speak(utterance);

            startWatchdogRef.current = setTimeout(() => {
              if (!started && runTokenRef.current === token) {
                clearSentenceTimers();
                utteranceRef.current = null;
                window.speechSynthesis.cancel();
                const remainingText = sentences.slice(sentenceIdx).join(" ");
                timerRef.current = setTimeout(
                  advanceToNext,
                  estimateSpeechMs(remainingText, playbackSpeedRef.current)
                );
              }
            }, 1600);

            const sentenceSafetyMs = Math.max(
              7000,
              Math.round((sentenceText.length * 140) / playbackSpeedRef.current) +
                3000
            );
            safetyTimerRef.current = setTimeout(() => {
              if (runTokenRef.current === token) {
                clearSentenceTimers();
                utteranceRef.current = null;
                window.speechSynthesis.cancel();
                speakSentenceAt(sentenceIdx + 1);
              }
            }, sentenceSafetyMs);
          };

          const wasSpeaking =
            window.speechSynthesis.speaking || window.speechSynthesis.pending;
          if (wasSpeaking) {
            window.speechSynthesis.cancel();
            timerRef.current = setTimeout(() => speakSentenceAt(0), 60);
          } else {
            speakSentenceAt(0);
          }
          return;
        } catch {
          // Fall through to reading-pace timer
        }
      }

      timerRef.current = setTimeout(
        advanceToNext,
        estimateSpeechMs(turn.text, currentSpeed)
      );
    },
    [clearTimersAndSpeech, scenario]
  );

  function handleSelectScenario(id: string) {
    clearTimersAndSpeech();
    setIsPlaying(false);
    setActiveTurnIndex(null);
    setSelectedId(id);
    setVisibleCount(2);
    setIsComplete(false);
  }

  function handleToggleCall() {
    if (isPlaying) {
      clearTimersAndSpeech();
      setIsPlaying(false);
      return;
    }

    setIsPlaying(true);
    if (isComplete || activeTurnIndex === null) {
      playTurn(0);
    } else {
      playTurn(activeTurnIndex);
    }
  }

  function handleReset() {
    clearTimersAndSpeech();
    setIsPlaying(false);
    setActiveTurnIndex(null);
    setVisibleCount(2);
    setIsComplete(false);
  }

  function handleToggleAudio() {
    const nextValue = !speakAudio;
    speakAudioRef.current = nextValue;
    setSpeakAudio(nextValue);

    if (isPlaying && activeTurnIndex !== null) {
      playTurn(activeTurnIndex);
    } else if (
      !nextValue &&
      typeof window !== "undefined" &&
      "speechSynthesis" in window
    ) {
      window.speechSynthesis.cancel();
    }
  }

  function handleChangeSpeed(speed: number) {
    playbackSpeedRef.current = speed;
    setPlaybackSpeed(speed);

    if (isPlaying && activeTurnIndex !== null) {
      playTurn(activeTurnIndex);
    }
  }

  const displayedLines = currentTranscript.slice(0, visibleCount);
  const currentActiveSpeaker =
    activeTurnIndex !== null
      ? currentTranscript[activeTurnIndex]?.speaker
      : null;

  return (
    <section
      id="live-demo"
      className="relative overflow-hidden bg-[#080F35] py-20 sm:py-24 text-white"
    >
      {/* Subtle decorative gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-10 h-80 w-80 rounded-full bg-[#2563EB]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 h-80 w-80 rounded-full bg-[#F97316]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-200">
              <Info className="h-3.5 w-3.5 text-[#FBBF24]" />
              Interactive Simulation Preview
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Don&apos;t Just Read About AI.{" "}
              <span className="qlenta-gradient-text-light">Experience It.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300">
              Explore how a Qlenta voice agent handles natural conversations in
              Indian English while capturing structured lead notes.
            </p>
          </div>
        </Reveal>

        {/* Scenario Switcher */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {demoScenarios.map((item) => {
            const active = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScenario(item.id)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
                  active
                    ? "qlenta-cta-gradient text-white shadow-lg shadow-[#2563EB]/25"
                    : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.industry}
              </button>
            );
          })}
        </div>

        {/* Demo Stage */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12 items-stretch">
          {/* Left: Voice Console */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-md">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1 text-xs font-semibold text-blue-200">
                  <Globe className="h-3.5 w-3.5 text-[#FBBF24]" />
                  {scenario.languageTag}
                </span>

                <button
                  type="button"
                  onClick={handleToggleAudio}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 hover:bg-white/10 cursor-pointer"
                  title="Toggle browser speech synthesis playback"
                >
                  {speakAudio ? (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-[#FBBF24]" />
                      Audio On
                    </>
                  ) : (
                    <>
                      <VolumeX className="h-3.5 w-3.5 text-slate-400" />
                      Audio Off
                    </>
                  )}
                </button>
              </div>

              <div className="my-8 flex flex-col items-center text-center">
                <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-white p-4 shadow-xl">
                  {isPlaying && (
                    <span
                      aria-hidden="true"
                      className="animate-pulse-ring absolute inset-0 rounded-full border-2 border-[#F97316]"
                    />
                  )}
                  <img
                    src="/images/qlenta-mark.png"
                    alt="Qlenta simulated AI assistant"
                    className="h-16 w-16 object-contain"
                  />
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">
                  {scenario.agentLabel}
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  {isPlaying
                    ? currentActiveSpeaker === "AI"
                      ? `Turn ${(activeTurnIndex ?? 0) + 1} of ${currentTranscript.length} • Qlenta AI speaking...`
                      : `Turn ${(activeTurnIndex ?? 0) + 1} of ${currentTranscript.length} • ${scenario.callerLabel} speaking...`
                    : isComplete
                      ? "Simulation sequence complete"
                      : activeTurnIndex !== null
                        ? `Paused at turn ${activeTurnIndex + 1} of ${currentTranscript.length}`
                        : "Press Start Simulated Call to play full conversation"}
                </p>

                {/* Waveform Visualization */}
                <div
                  aria-hidden="true"
                  className="mt-5 flex h-12 items-center justify-center gap-1.5"
                >
                  {DEMO_WAVE_BARS.map((h, i) => (
                    <span
                      key={i}
                      className={`w-1.5 rounded-full transition-all duration-300 ${
                        isPlaying ? "animate-wave-bar" : ""
                      }`}
                      style={{
                        height: isPlaying ? `${Math.round(h * 0.72)}px` : "10px",
                        animationDelay: `${i * 75}ms`,
                        background:
                          i < 6
                            ? "#2563EB"
                            : i < 11
                              ? "#7C3AED"
                              : i < 15
                                ? "#EC4899"
                                : "#F97316",
                      }}
                    />
                  ))}
                </div>

                {/* Speed Control */}
                <div className="mt-5 flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5">
                  <Gauge className="h-3.5 w-3.5 text-blue-300 mr-1" />
                  <span className="text-[11px] font-medium text-slate-300 mr-1">
                    Speed
                  </span>
                  {SPEED_OPTIONS.map((opt) => {
                    const active = playbackSpeed === opt.value;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => handleChangeSpeed(opt.value)}
                        aria-pressed={active}
                        className={`rounded-lg px-2 py-0.5 text-[11px] font-semibold transition cursor-pointer ${
                          active
                            ? "bg-[#2563EB] text-white"
                            : "text-slate-300 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleToggleCall}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition cursor-pointer ${
                    isPlaying
                      ? "bg-[#EC4899] hover:bg-pink-600"
                      : "qlenta-cta-gradient"
                  }`}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-4 w-4" />
                      Pause Simulation
                    </>
                  ) : isComplete ? (
                    <>
                      <RotateCcw className="h-4 w-4" />
                      Replay Simulation
                    </>
                  ) : activeTurnIndex !== null ? (
                    <>
                      <Play className="h-4 w-4" />
                      Resume Simulation
                    </>
                  ) : (
                    <>
                      <Phone className="h-4 w-4" />
                      Start Simulated Call
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset simulation"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 cursor-pointer"
                >
                  {isPlaying ? (
                    <PhoneOff className="h-4 w-4 text-orange-300" />
                  ) : (
                    <RotateCcw className="h-4 w-4" />
                  )}
                </button>
              </div>

              <p className="text-center text-[11px] text-slate-400">
                Simulated demo using distinct browser voices for AI agent and
                caller — not connected to a live phone line.
              </p>
            </div>
          </div>

          {/* Right: Transcript & Structured Summary */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-white/15 bg-white p-6 sm:p-8 text-slate-900 shadow-2xl">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    Simulated Conversation Transcript
                  </p>
                  <h4 className="text-base font-bold text-[#0B1B6F]">
                    {scenario.summaryTitle}
                  </h4>
                </div>
                <span className="rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-1 text-xs font-medium text-[#475569]">
                  {displayedLines.length} / {currentTranscript.length} turns
                </span>
              </div>

              <div className="mt-5 space-y-3.5 min-h-[250px]">
                {displayedLines.map((line, index) => {
                  const isAI = line.speaker === "AI";
                  const isCurrentlyActive =
                    isPlaying && activeTurnIndex === index;
                  return (
                    <div
                      key={`${scenario.id}-${index}`}
                      className={`flex flex-col ${
                        isAI ? "items-start" : "items-end"
                      }`}
                    >
                      <div className="mb-1 flex items-center gap-2 text-[11px] font-semibold text-[#475569]">
                        <span
                          className={
                            isAI ? "text-[#0B1B6F]" : "text-[#F97316]"
                          }
                        >
                          {isAI ? "Qlenta AI Agent" : scenario.callerLabel}
                        </span>
                        <span className="text-slate-400">{line.timestamp}</span>
                        {isCurrentlyActive && (
                          <span className="rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-bold text-[#2563EB]">
                            Speaking
                          </span>
                        )}
                      </div>
                      <div
                        className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed transition ${
                          isAI
                            ? "rounded-tl-sm bg-[#F8FAFC] border border-[#E2E8F0] text-slate-800"
                            : "rounded-tr-sm bg-[#EFF6FF] border border-[#2563EB]/20 text-[#0B1B6F]"
                        } ${
                          isCurrentlyActive
                            ? "ring-2 ring-[#2563EB]/35 shadow-sm"
                            : ""
                        }`}
                      >
                        {line.text}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Captured Structured Data Preview */}
            <div className="mt-6 border-t border-[#E2E8F0] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B1B6F]">
                  Captured Call Output (Example)
                </p>
                <span className="text-[11px] text-[#475569]">
                  Synced to CRM / Notification Channel
                </span>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {scenario.capturedFields.map((field) => (
                  <div
                    key={field.label}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5"
                  >
                    <p className="text-[11px] font-medium text-[#475569]">
                      {field.label}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#0B1B6F]">
                      {field.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl bg-[#EFF6FF] px-4 py-3.5 border border-[#2563EB]/15">
                <p className="text-xs sm:text-sm font-medium text-[#0B1B6F]">
                  Want a custom voice simulation tailored to your business script?
                </p>
                <button
                  type="button"
                  onClick={() =>
                    openEnquiry({
                      source: "live-demo-cta",
                      defaultIndustry: scenario.industry,
                      heading: "Try a Custom AI Conversation",
                      subheading: `Request a custom ${scenario.industry} voice agent walkthrough tailored to your business scripts and languages.`,
                    })
                  }
                  className="qlenta-cta-gradient inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-md cursor-pointer"
                >
                  Try an AI Conversation
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
