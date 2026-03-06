import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Users, Heart } from 'lucide-react';
import { games } from '../data/mock';
import GameDetailPopup from './GameDetailPopup';

const GameCard = ({ game, onClick }) => (
  <div
    onClick={() => onClick(game)}
    className="group relative flex-shrink-0 w-[340px] rounded-2xl bg-white/[0.02] border border-white/[0.06] overflow-hidden hover:border-cyan-500/20 transition-colors duration-500 cursor-pointer"
  >
    <div className="relative h-48 overflow-hidden">
      <img
        alt={game.title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        loading="lazy"
        src={game.image}
      />
      <div className={`absolute inset-0 bg-gradient-to-t ${game.gradientFrom} ${game.gradientTo} to-transparent opacity-60`} />
      <div className="absolute inset-0 bg-gradient-to-t from-[#06060a] via-transparent to-transparent" />
      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/10">
        <span className="text-xs text-cyan-300 font-medium">{game.genre}</span>
      </div>
    </div>
    <div className="p-5">
      <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-cyan-300 transition-colors duration-300">
        {game.title}
      </h3>
      <p className="text-zinc-500 text-sm leading-relaxed mb-4 line-clamp-2">
        {game.description}
      </p>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-xs text-zinc-400">{game.players}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5 text-red-400" />
          <span className="text-xs text-zinc-400">{game.likes}</span>
        </div>
      </div>
    </div>
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
  </div>
);

const FeaturedGames = () => {
  const [selectedGame, setSelectedGame] = useState(null);
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const currentTranslate = useRef(0);
  const animationRef = useRef(null);
  const velocity = useRef(0);
  const lastX = useRef(0);
  const lastTime = useRef(0);
  const autoScrollSpeed = useRef(-0.5);
  const isPaused = useRef(false);

  // Duplicate games for infinite scroll feel
  const duplicated = [...games, ...games, ...games];

  const getMaxScroll = useCallback(() => {
    if (!trackRef.current || !containerRef.current) return 0;
    return trackRef.current.scrollWidth - containerRef.current.clientWidth;
  }, []);

  const setTranslate = useCallback((value) => {
    if (!trackRef.current) return;
    const max = getMaxScroll();
    // Loop around
    if (value < -max) value = 0;
    if (value > 0) value = -max;
    currentTranslate.current = value;
    trackRef.current.style.transform = `translateX(${value}px)`;
  }, [getMaxScroll]);

  // Auto scroll animation
  useEffect(() => {
    let rafId;
    const animate = () => {
      if (!isPaused.current && !isDragging.current) {
        setTranslate(currentTranslate.current + autoScrollSpeed.current);
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [setTranslate]);

  const handleMouseDown = useCallback((e) => {
    isDragging.current = true;
    startX.current = e.clientX;
    scrollLeft.current = currentTranslate.current;
    lastX.current = e.clientX;
    lastTime.current = Date.now();
    velocity.current = 0;
    if (containerRef.current) {
      containerRef.current.style.cursor = 'grabbing';
    }
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.clientX;
    const walk = x - startX.current;
    
    const now = Date.now();
    const dt = now - lastTime.current;
    if (dt > 0) {
      velocity.current = (x - lastX.current) / dt * 16;
    }
    lastX.current = x;
    lastTime.current = now;

    setTranslate(scrollLeft.current + walk);
  }, [setTranslate]);

  const handleMouseUp = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    if (containerRef.current) {
      containerRef.current.style.cursor = 'grab';
    }

    // Momentum scrolling
    const decelerate = () => {
      if (Math.abs(velocity.current) < 0.5 || isDragging.current) {
        return;
      }
      velocity.current *= 0.95;
      setTranslate(currentTranslate.current + velocity.current);
      animationRef.current = requestAnimationFrame(decelerate);
    };
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    animationRef.current = requestAnimationFrame(decelerate);
  }, [setTranslate]);

  const handleMouseEnter = useCallback(() => {
    isPaused.current = true;
  }, []);

  const handleMouseLeave = useCallback(() => {
    isPaused.current = false;
    if (isDragging.current) {
      isDragging.current = false;
      if (containerRef.current) {
        containerRef.current.style.cursor = 'grab';
      }
    }
  }, []);

  // Touch support
  const handleTouchStart = useCallback((e) => {
    isPaused.current = true;
    isDragging.current = true;
    startX.current = e.touches[0].clientX;
    scrollLeft.current = currentTranslate.current;
    lastX.current = e.touches[0].clientX;
    lastTime.current = Date.now();
    velocity.current = 0;
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (!isDragging.current) return;
    const x = e.touches[0].clientX;
    const walk = x - startX.current;
    const now = Date.now();
    const dt = now - lastTime.current;
    if (dt > 0) {
      velocity.current = (x - lastX.current) / dt * 16;
    }
    lastX.current = x;
    lastTime.current = now;
    setTranslate(scrollLeft.current + walk);
  }, [setTranslate]);

  const handleTouchEnd = useCallback(() => {
    isDragging.current = false;
    isPaused.current = false;
    const decelerate = () => {
      if (Math.abs(velocity.current) < 0.5 || isDragging.current) return;
      velocity.current *= 0.95;
      setTranslate(currentTranslate.current + velocity.current);
      animationRef.current = requestAnimationFrame(decelerate);
    };
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    animationRef.current = requestAnimationFrame(decelerate);
  }, [setTranslate]);

  const handleCardClick = useCallback((game) => {
    // Only open popup if not dragging significantly
    if (Math.abs(velocity.current) < 2) {
      setSelectedGame(game);
    }
  }, []);

  return (
    <section id="games" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#06060a]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
          <span className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-4 block">
            Portföy
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Öne Çıkan <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">Oyunlarım</span>
          </h2>
          <p className="text-zinc-500 text-lg max-w-2xl">
            Geliştirdiğim ve scripting yaptığım öne çıkan Roblox projeleri.
          </p>
        </div>

        <div
          ref={containerRef}
          className="games-scroll-container relative"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            ref={trackRef}
            className="games-scroll-track"
          >
            {duplicated.map((game, i) => (
              <GameCard key={`${game.id}-${i}`} game={game} onClick={handleCardClick} />
            ))}
          </div>
        </div>
      </div>

      {selectedGame && (
        <GameDetailPopup
          game={selectedGame}
          onClose={() => setSelectedGame(null)}
        />
      )}
    </section>
  );
};

export default FeaturedGames;
