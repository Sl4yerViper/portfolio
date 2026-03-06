import React, { useState } from 'react';
import { Download, Loader2, Check } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const DownloadButton = () => {
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleDownload = async () => {
    if (status === 'loading') return;
    setStatus('loading');

    try {
      const response = await fetch(`${BACKEND_URL}/api/download-site`, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error('Download failed');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'devkaan-portfolio.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    } catch (err) {
      console.error('Download error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={status === 'loading'}
      title="Site dosyalarını indir"
      className="fixed top-5 left-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] backdrop-blur-md border border-white/[0.1] text-zinc-300 hover:text-white hover:border-cyan-500/30 hover:bg-white/[0.1] transition-colors duration-300 group disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {status === 'loading' ? (
        <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
      ) : status === 'success' ? (
        <Check className="w-4 h-4 text-emerald-400" />
      ) : (
        <Download className="w-4 h-4 text-cyan-400" />
      )}
      <span className="text-sm font-medium">
        {status === 'loading'
          ? 'İndiriliyor...'
          : status === 'success'
          ? 'İndirildi!'
          : status === 'error'
          ? 'Hata! Tekrar dene'
          : 'Siteyi İndir'}
      </span>
    </button>
  );
};

export default DownloadButton;
