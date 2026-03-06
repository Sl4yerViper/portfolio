import React, { useEffect } from 'react';
import { X, Users, Heart, Calendar, Cpu, Star } from 'lucide-react';

const GameDetailPopup = ({ game, onClose }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" />

      {/* Modal */}
      <div
        className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-[#0d0d14] border border-white/[0.08] shadow-2xl animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={game.image}
            alt={game.title}
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${game.gradientFrom} ${game.gradientTo} to-transparent opacity-40`} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d14] via-transparent to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/20 transition-colors duration-300"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Genre badge */}
          <div className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/10">
            <span className="text-sm text-cyan-300 font-medium">{game.genre}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <h2 className="text-3xl font-bold text-white mb-4">{game.title}</h2>

          {/* Stats row */}
          <div className="flex flex-wrap items-center gap-6 mb-6">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-cyan-400" />
              <span className="text-zinc-300 text-sm">{game.players} Oyuncu</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-red-400" />
              <span className="text-zinc-300 text-sm">{game.likes} Beğeni</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span className="text-zinc-300 text-sm">{game.year}</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
              ))}
            </div>
          </div>

          {/* Description */}
          <p className="text-zinc-400 text-base leading-relaxed mb-8">
            {game.longDescription}
          </p>

          {/* Technologies */}
          <div className="mb-8">
            <h4 className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-3 flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5" />
              Kullanılan Teknolojiler
            </h4>
            <div className="flex flex-wrap gap-2">
              {game.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-3">
              Özellikler
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {game.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/[0.02] border border-white/[0.06]"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span className="text-zinc-300 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameDetailPopup;
