import React, { useState, useEffect, useMemo } from 'react';
import { Sparkles, ChevronRight, Terminal, ArrowDown } from 'lucide-react';
import { personalInfo, codeLines } from '../data/mock';

const FloatingParticles = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      size: 2 + Math.random() * 4,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 6,
      duration: 7 + Math.random() * 7,
    }));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full animate-float"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            top: `${p.top}%`,
            background: 'radial-gradient(circle, rgba(0, 212, 255, 0.3), transparent)',
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
};

const CodeEditor = () => {
  const [visibleLines, setVisibleLines] = useState(0);
  const [cursorChar, setCursorChar] = useState(0);

  useEffect(() => {
    if (visibleLines < codeLines.length) {
      const currentLine = codeLines[visibleLines];
      if (cursorChar < currentLine.text.length) {
        const timer = setTimeout(() => {
          setCursorChar(prev => prev + 1);
        }, 25);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => {
          setVisibleLines(prev => prev + 1);
          setCursorChar(0);
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, [visibleLines, cursorChar]);

  return (
    <div className="relative w-full max-w-xl rounded-xl overflow-hidden border border-white/[0.08] bg-[#1e1e2e] shadow-2xl shadow-cyan-500/5">
      <div className="flex items-center gap-2 px-4 py-3 bg-[#181825] border-b border-white/[0.06]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-500/70" />
        </div>
        <div className="flex items-center gap-2 ml-3">
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-xs text-zinc-400 font-mono">GameFramework.luau</span>
        </div>
      </div>
      <div className="flex overflow-auto max-h-[380px] p-4">
        <div className="select-none pr-4 text-right border-r border-white/[0.06] mr-4">
          {codeLines.slice(0, visibleLines + 1).map((_, i) => (
            <div key={i} className="text-xs leading-5 text-zinc-600 font-mono">
              {i + 1}
            </div>
          ))}
        </div>
        <pre className="flex-1 text-xs leading-5 font-mono text-zinc-300 whitespace-pre">
          <code>
            {codeLines.slice(0, visibleLines).map((line, i) => (
              <span key={i} className={line.color}>
                {line.text}{'\n'}
              </span>
            ))}
            {visibleLines < codeLines.length && (
              <span className={codeLines[visibleLines].color}>
                {codeLines[visibleLines].text.slice(0, cursorChar)}
              </span>
            )}
          </code>
          <span className="inline-block w-[7px] h-[14px] bg-cyan-400 ml-[1px] align-middle animate-blink" />
        </pre>
      </div>
    </div>
  );
};

const HeroSection = () => {
  const [typedSubtitle, setTypedSubtitle] = useState('');
  const [subtitleIdx, setSubtitleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const current = personalInfo.subtitles[subtitleIdx];
    let timeout;

    if (!isDeleting && charIdx < current.length) {
      timeout = setTimeout(() => {
        setTypedSubtitle(current.slice(0, charIdx + 1));
        setCharIdx(charIdx + 1);
      }, 50);
    } else if (!isDeleting && charIdx === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setTypedSubtitle(current.slice(0, charIdx - 1));
        setCharIdx(charIdx - 1);
      }, 30);
    } else if (isDeleting && charIdx === 0) {
      setIsDeleting(false);
      setSubtitleIdx((subtitleIdx + 1) % personalInfo.subtitles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, isDeleting, subtitleIdx]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-[#06060a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(0,212,255,0.08)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(16,185,129,0.05)_0%,_transparent_60%)]" />
      
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 212, 255, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-1/4 left-[16%] w-80 h-80 rounded-full bg-cyan-500/5 blur-[120px] animate-glow-pulse" />
      <div className="absolute bottom-1/4 right-[16%] w-80 h-80 rounded-full bg-emerald-500/5 blur-[120px] animate-glow-pulse" style={{ animationDelay: '1.5s' }} />

      <FloatingParticles />

      {/* Grain */}
      <div className="absolute inset-0 grain-overlay" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {/* Available badge */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-sm text-cyan-300 font-medium">{personalInfo.availableText}</span>
            </div>

            {/* Name */}
            <div
              className={`transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                <span className="text-white">Merhaba, Ben </span>
                <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                  {personalInfo.name}
                </span>
              </h1>
            </div>

            {/* Title */}
            <div
              className={`flex items-center gap-3 transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <span className="text-xl md:text-2xl text-zinc-300 font-medium">{personalInfo.title}</span>
              <Sparkles className="w-5 h-5 text-emerald-400" />
            </div>

            {/* Typed subtitle */}
            <div
              className={`text-lg md:text-xl text-zinc-500 h-8 transition-opacity duration-700 delay-[400ms] ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span>{typedSubtitle}</span>
              <span className="inline-block w-0.5 h-5 bg-cyan-400 ml-1 align-middle animate-blink" />
            </div>

            {/* CTA Buttons */}
            <div
              className={`flex flex-col sm:flex-row items-start gap-4 transition-all duration-700 delay-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <a
                href="#games"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group relative px-8 py-4 bg-cyan-500 text-[#06060a] font-semibold rounded-xl text-base hover:bg-cyan-400 transition-colors duration-300 flex items-center gap-2 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                Projelerimi Gör
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-transparent border border-zinc-700 text-zinc-300 font-medium rounded-xl text-base hover:border-zinc-500 hover:text-white transition-colors duration-300"
              >
                Benimle Çalış
              </a>
            </div>
          </div>

          {/* Code Editor */}
          <div
            className={`transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <CodeEditor />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
        <div className="flex flex-col items-center gap-2 text-zinc-600">
          <span className="text-xs uppercase tracking-widest">Keşfet</span>
          <ArrowDown className="w-4 h-4" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
