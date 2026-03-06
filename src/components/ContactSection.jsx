import React, { useState, useRef, useEffect } from 'react';
import { Mail, MapPin, Send, ArrowUpRight } from 'lucide-react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { personalInfo, socialLinks } from '../data/mock';
import { toast } from 'sonner';

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Mesajınız başarıyla gönderildi!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#06060a]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-4 block">
            İletişim
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Birlikte{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              harika
            </span>{' '}
            şeyler yaratalım
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Yeni bir proje fikriniz mi var? Benimle iletişime geçin ve hayalinizdeki oyunu gerçeğe dönüştürelim.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div
            className={`lg:col-span-2 space-y-8 transition-all duration-700 delay-200 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className="text-zinc-500 text-xs">E-posta</div>
                  <div className="text-white text-sm">{personalInfo.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <div className="text-zinc-500 text-xs">Konum</div>
                  <div className="text-white text-sm">{personalInfo.location}</div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-zinc-500 text-sm font-medium mb-4 uppercase tracking-wider">
                Sosyal Medya
              </h4>
              <div className="space-y-3">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.platform}
                      href={link.url}
                      className="group flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-cyan-500/20 hover:bg-white/[0.04] transition-colors duration-300"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-zinc-500 group-hover:text-cyan-400 transition-colors duration-300" />
                        <span className="text-zinc-300 text-sm group-hover:text-white transition-colors duration-300">
                          {link.platform}
                        </span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-zinc-700 group-hover:text-cyan-400 transition-colors duration-300" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`lg:col-span-3 transition-all duration-700 delay-300 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-zinc-400 text-sm mb-2 block">Adınız</label>
                  <Input
                    className="bg-white/[0.03] border-white/[0.08] text-white placeholder:text-zinc-600 focus:border-cyan-500/40 focus:ring-cyan-500/20"
                    placeholder="Adınızı girin"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-zinc-400 text-sm mb-2 block">E-posta</label>
                  <Input
                    className="bg-white/[0.03] border-white/[0.08] text-white placeholder:text-zinc-600 focus:border-cyan-500/40 focus:ring-cyan-500/20"
                    placeholder="E-posta adresiniz"
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="text-zinc-400 text-sm mb-2 block">Konu</label>
                <Input
                  className="bg-white/[0.03] border-white/[0.08] text-white placeholder:text-zinc-600 focus:border-cyan-500/40 focus:ring-cyan-500/20"
                  placeholder="Proje konusu"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>
              <div>
                <label className="text-zinc-400 text-sm mb-2 block">Mesajınız</label>
                <Textarea
                  className="bg-white/[0.03] border-white/[0.08] text-white placeholder:text-zinc-600 focus:border-cyan-500/40 focus:ring-cyan-500/20 resize-none"
                  placeholder="Projeniz hakkında bilgi verin..."
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-cyan-500 text-[#06060a] font-semibold hover:bg-cyan-400 h-12 text-base transition-colors duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <span className="flex items-center justify-center gap-2">
                  Mesaj Gönder
                  <Send className="w-4 h-4" />
                </span>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
