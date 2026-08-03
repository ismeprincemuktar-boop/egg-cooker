import React, { useState } from 'react';
import { Image, Video, Upload, Link as LinkIcon, Eye, Check } from 'lucide-react';

interface MediaPlaceholderProps {
  id: string; // e.g. "IMAGE 1", "IMAGE 2", "VIDEO 1", etc.
  type?: 'image' | 'video';
  aspectRatio?: 'aspect-video' | 'aspect-square' | 'aspect-[4/3]' | 'aspect-[3/2]';
  className?: string;
  description?: string;
  badge?: string;
}

export const MediaPlaceholder: React.FC<MediaPlaceholderProps> = ({
  id,
  type = id.toLowerCase().includes('video') ? 'video' : 'image',
  aspectRatio = 'aspect-video',
  className = '',
  description,
  badge,
}) => {
  const [customUrl, setCustomUrl] = useState<string>('');
  const [inputUrl, setInputUrl] = useState<string>('');
  const [showInputModal, setShowInputModal] = useState<boolean>(false);
  const [useSamplePreview, setUseSamplePreview] = useState<boolean>(false);

  // High quality sample egg cooker images if user wants demo preview mode
  const sampleImages: Record<string, string> = {};

  // Direct image URLs provided by user
  const defaultMedia: Record<string, string> = {
    'IMAGE 1': 'https://i.ibb.co/jP8K7kkb/ac6d8d20cffec53146f95da68b7838ca.webp',
    'IMAGE 2': 'https://i.ibb.co/vN60yrL/4798890825352d14964c7a6bff3da2fe.webp',
    'IMAGE 3': 'https://i.ibb.co/HT8226qJ/7f9380f0c48e762d88fb868b210e2e92-1.webp',
    'IMAGE 4': 'https://i.ibb.co/Lzgsk1Zb/86d1b0959f41eda1268f386490f8d18d.webp',
    'IMAGE 5': 'https://i.ibb.co/ymkrt2nG/99b43ae0b8d28bfae58b21f394657f14.webp',
    'IMAGE 6': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1YY1_29GgfTY1KIn9yObmKrLFWcbAudiFYIO20iePlw&s',
    'IMAGE 7': 'https://i.ibb.co/xS7vcBcB/3c6f8d56f84b902171015bc2bdd6ffc7.webp',
    'IMAGE 8': 'https://i.ibb.co/6cvTzDXT/41937a0d3d75c8bcd2b73914c37c4a99.webp',
    'IMAGE 9': 'https://i.ibb.co/XxpXP6J1/91247a5f7a47fef2c9a90cf9ce2efd03.webp',
    'IMAGE 10': 'https://i.ibb.co/vN60yrL/4798890825352d14964c7a6bff3da2fe.webp',
    'FINAL CALL IMAGE 10': 'https://i.ibb.co/jP8K7kkb/ac6d8d20cffec53146f95da68b7838ca.webp',
    'FINAL CALL IMAGE': 'https://i.ibb.co/jP8K7kkb/ac6d8d20cffec53146f95da68b7838ca.webp',

    'VIDEO 1': 'https://youtube.com/shorts/is5Qq1mdnFo?feature=share',
    'VIDEO 2': 'https://youtube.com/shorts/n5lkZghz6Vo?feature=share',
    'VIDEO 3': 'https://youtube.com/shorts/E8xkJfyXtf8?feature=share',
    'VIDEO 4': 'https://youtube.com/shorts/9SOA3MPkd3I?feature=share',
    'VIDEO 5': 'https://youtube.com/shorts/g3torKPCh3k?feature=share',
  };

  const IBGBB_MAP: Record<string, string> = {
    'https://ibb.co/d4YccFDh': 'https://i.ibb.co/HT8226qJ/7f9380f0c48e762d88fb868b210e2e92-1.webp',
    'https://ibb.co/Z6gbLxMt': 'https://i.ibb.co/Lzgsk1Zb/86d1b0959f41eda1268f386490f8d18d.webp',
    'https://ibb.co/dspRFZ01': 'https://i.ibb.co/ymkrt2nG/99b43ae0b8d28bfae58b21f394657f14.webp',
    'https://ibb.co/DDRX6v6v': 'https://i.ibb.co/xS7vcBcB/3c6f8d56f84b902171015bc2bdd6ffc7.webp',
    'https://ibb.co/8nzfqPYf': 'https://i.ibb.co/6cvTzDXT/41937a0d3d75c8bcd2b73914c37c4a99.webp',
    'https://ibb.co/s9Qj4c3n': 'https://i.ibb.co/XxpXP6J1/91247a5f7a47fef2c9a90cf9ce2efd03.webp',
    'https://ibb.co/ZQpq4wc': 'https://i.ibb.co/vN60yrL/4798890825352d14964c7a6bff3da2fe.webp',
    'https://ibb.co/zTmcKVVQ': 'https://i.ibb.co/jP8K7kkb/ac6d8d20cffec53146f95da68b7838ca.webp',
  };

  const handleApplyUrl = () => {
    if (inputUrl.trim()) {
      setCustomUrl(inputUrl.trim());
      setShowInputModal(false);
    }
  };

  const rawUrl = customUrl || defaultMedia[id] || sampleImages[id] || null;
  const activeMediaUrl = rawUrl && IBGBB_MAP[rawUrl] ? IBGBB_MAP[rawUrl] : rawUrl;

  const getTikTokId = (url: string) => {
    const match = url.match(/video\/(\d+)/) || url.match(/embed\/v2\/(\d+)/);
    return match ? match[1] : null;
  };

  const getYouTubeId = (url: string) => {
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/);
    return match ? match[1] : null;
  };

  const tikTokId = activeMediaUrl ? getTikTokId(activeMediaUrl) : null;
  const youtubeId = activeMediaUrl ? getYouTubeId(activeMediaUrl) : null;

  return (
    <div
      className={`relative group rounded-2xl overflow-hidden shadow-lg border border-amber-200/60 bg-gradient-to-br from-amber-50 via-orange-50/40 to-yellow-50/60 text-stone-800 ${aspectRatio} ${className}`}
    >
      {activeMediaUrl ? (
        tikTokId ? (
          <iframe
            src={`https://www.tiktok.com/embed/v2/${tikTokId}`}
            className="w-full h-full border-0"
            allowFullScreen
            scrolling="no"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        ) : youtubeId ? (
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}`}
            className="w-full h-full border-0"
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        ) : type === 'video' && activeMediaUrl.includes('.mp4') ? (
          <video
            src={activeMediaUrl}
            controls
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={activeMediaUrl}
            alt={id}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none bg-gradient-to-br from-stone-900/90 via-stone-800/95 to-amber-950/90 text-white">
          {/* Subtle grid pattern background */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Top Badge */}
          <div className="relative z-10 mb-3 flex items-center gap-2">
            <span className="px-3 py-1 text-xs font-bold tracking-widest uppercase rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 backdrop-blur-md">
              {badge || (type === 'video' ? 'DEMO VIDEO' : 'PRODUCT PHOTO')}
            </span>
          </div>

          {/* Center Icon & Main ID Label */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center mb-3 shadow-inner group-hover:scale-110 transition-transform duration-300">
              {type === 'video' ? (
                <Video className="w-8 h-8 text-amber-400 animate-pulse" />
              ) : (
                <Image className="w-8 h-8 text-amber-400" />
              )}
            </div>

            <h3 className="text-2xl md:text-3xl font-black tracking-tight text-amber-200 font-mono drop-shadow">
              {id}
            </h3>

            {description && (
              <p className="mt-2 text-xs md:text-sm text-stone-300 max-w-xs font-medium leading-relaxed">
                {description}
              </p>
            )}
          </div>

          {/* Bottom Interactive Quick Controls */}
          <div className="relative z-10 mt-4 flex items-center gap-2">
            {sampleImages[id] && (
              <button
                onClick={() => setUseSamplePreview(!useSamplePreview)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-stone-800/80 hover:bg-stone-700 text-stone-300 border border-stone-600 transition-colors flex items-center gap-1.5"
                title="Toggle visual sample image"
              >
                <Eye className="w-3.5 h-3.5" />
                {useSamplePreview ? 'Show Placeholder Label' : 'Preview Demo Image'}
              </button>
            )}

            <button
              onClick={() => setShowInputModal(true)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 transition-colors flex items-center gap-1.5"
              title="Set custom URL"
            >
              <LinkIcon className="w-3.5 h-3.5" />
              Set Custom Media
            </button>
          </div>
        </div>
      )}



      {/* Input Modal */}
      {showInputModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-stone-900 border border-stone-700 rounded-2xl p-6 text-white shadow-2xl">
            <h4 className="text-lg font-bold text-amber-400 flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Upload / Replace {id}
            </h4>
            <p className="mt-1 text-xs text-stone-400">
              Paste a URL for {id} or click apply to override.
            </p>

            <div className="mt-4 space-y-3">
              <input
                type="url"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="https://example.com/my-egg-cooker.jpg"
                className="w-full px-4 py-2.5 rounded-xl bg-stone-800 border border-stone-700 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setShowInputModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-stone-800 text-stone-300 hover:bg-stone-700"
              >
                Cancel
              </button>
              <button
                onClick={handleApplyUrl}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 text-stone-950 hover:bg-amber-400 flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" /> Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
