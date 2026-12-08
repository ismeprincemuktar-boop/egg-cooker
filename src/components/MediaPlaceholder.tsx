import React, { useState } from 'react';
import { Image, Video, Upload, Link as LinkIcon, Check } from 'lucide-react';

interface MediaPlaceholderProps {
  id: string; // e.g. "IMAGE 1", "IMAGE 2", "VIDEO 1", etc.
  type?: 'image' | 'video';
  aspectRatio?: 'aspect-video' | 'aspect-square' | 'aspect-[4/3]' | 'aspect-[3/2]' | 'aspect-[4/5]';
  className?: string;
  description?: string;
  caption?: string;
}

export const MediaPlaceholder: React.FC<MediaPlaceholderProps> = ({
  id,
  type = id.toLowerCase().includes('video') ? 'video' : 'image',
  aspectRatio = 'aspect-square',
  className = '',
  description,
  caption,
}) => {
  const [customUrl, setCustomUrl] = useState<string>('');
  const [inputUrl, setInputUrl] = useState<string>('');
  const [showInputModal, setShowInputModal] = useState<boolean>(false);
  const [imgError, setImgError] = useState<boolean>(false);
  const [imgLoaded, setImgLoaded] = useState<boolean>(false);
  const [retryCount, setRetryCount] = useState<number>(0);

  // Optimized local WebP assets served directly from /assets/media/ for instant rendering
  const defaultMedia: Record<string, string> = {
    'IMAGE 1': '/assets/media/hero_photo_1.webp',
    'IMAGE 2': '/assets/media/image_2.webp',
    'IMAGE 3': '/assets/media/image_3.webp',
    'IMAGE 4': '/assets/media/image_4.webp',
    'IMAGE 5': '/assets/media/gallery_steaming_lid.webp',
    'IMAGE 6': '/assets/media/gallery_specs.webp',
    'IMAGE 7': '/assets/media/hero_photo_3.webp',
    'IMAGE 8': '/assets/media/mw_disassembled.webp',
    'IMAGE 9': '/assets/media/mw_studio_angle.webp',
    'IMAGE 10': '/assets/media/mw_retail_studio.webp',
    'IMAGE 11': '/assets/media/image_11.webp',
    'IMAGE 12': '/assets/media/image_12.webp',
    'IMAGE 13': '/assets/media/image_13.webp',
    'IMAGE 14': '/assets/media/image_14.webp',
    'IMAGE 15': '/assets/media/image_15.webp',
    'IMAGE 16': '/assets/media/image_16.webp',
    'HERO PHOTO 1': '/assets/media/hero_photo_1.webp',
    'HERO PHOTO 2': '/assets/media/hero_photo_2.webp',
    'HERO PHOTO 3': '/assets/media/hero_photo_3.webp',
    'GALLERY_ONETOUCH': '/assets/media/gallery_onetouch.webp',
    'GALLERY_PRESS_BUTTON': '/assets/media/gallery_press_button.webp',
    'GALLERY_PLACE_EGGS': '/assets/media/gallery_place_eggs.webp',
    'GALLERY_BASE_RESERVOIR': '/assets/media/gallery_base_reservoir.webp',
    'GALLERY_CLOSEUP': '/assets/media/gallery_closeup.webp',
    'GALLERY_SPECS': '/assets/media/gallery_specs.webp',
    'GALLERY_STEAMING_LID': '/assets/media/gallery_steaming_lid.webp',
    'MW_STUDIO_ANGLE': '/assets/media/mw_studio_angle.webp',
    'MW_LID_TRAY': '/assets/media/mw_lid_tray.webp',
    'MW_COUNTER_TOAST': '/assets/media/mw_counter_toast.webp',
    'MW_COOK_6_EGGS': '/assets/media/mw_cook_6_eggs.webp',
    'MW_DISASSEMBLED': '/assets/media/mw_disassembled.webp',
    'MW_MEASURING_CUP': '/assets/media/mw_measuring_cup.webp',
    'MW_RETAIL_COUNTER': '/assets/media/mw_retail_counter.webp',
    'MW_ONE_BUTTON': '/assets/media/mw_one_button.webp',
    'MW_FRONT_PLUG': '/assets/media/mw_front_plug.webp',
    'MW_FLATLAY_KIT': '/assets/media/mw_flatlay_kit.webp',
    'MW_STEAMING_COUNTER': '/assets/media/mw_steaming_counter.webp',
    'MW_BOX_DIAGRAM': '/assets/media/mw_box_diagram.webp',
    'MW_SPECS_CARD': '/assets/media/mw_specs_card.webp',
    'MW_RETAIL_STUDIO': '/assets/media/mw_retail_studio.webp',
    'MW_FEATURE_COLLAGE': '/assets/media/mw_feature_collage.webp',

    'VIDEO 1': 'https://youtube.com/shorts/is5Qq1mdnFo?feature=share',
    'VIDEO 2': 'https://youtube.com/shorts/n5lkZghz6Vo?feature=share',
    'VIDEO 3': 'https://youtube.com/shorts/E8xkJfyXtf8?feature=share',
    'VIDEO 4': 'https://youtube.com/shorts/9SOA3MPkd3I?feature=share',
    'VIDEO 5': 'https://youtube.com/shorts/g3torKPCh3k?feature=share',
  };

  const handleApplyUrl = () => {
    if (inputUrl.trim()) {
      setImgError(false);
      setImgLoaded(false);
      setRetryCount(0);
      setCustomUrl(inputUrl.trim());
      setShowInputModal(false);
    }
  };

  const activeMediaUrl = customUrl || defaultMedia[id] || null;
  const imgSrc =
    activeMediaUrl && retryCount > 0 && !activeMediaUrl.startsWith('data:')
      ? `${activeMediaUrl}${activeMediaUrl.includes('?') ? '&' : '?'}r=${retryCount}`
      : activeMediaUrl;

  const isHero = id.startsWith('HERO');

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
      className={`relative group rounded-2xl overflow-hidden bg-slate-900 text-white ${aspectRatio} ${className}`}
    >
      {activeMediaUrl && !imgError ? (
        tikTokId ? (
          <iframe
            src={`https://www.tiktok.com/embed/v2/${tikTokId}`}
            title={description || id}
            className="w-full h-full border-0"
            allowFullScreen
            scrolling="no"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        ) : youtubeId ? (
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={description || id}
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
          <>
            {!imgLoaded && (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-slate-800/80 animate-pulse"
              />
            )}
            <img
              src={imgSrc || activeMediaUrl}
              alt={description || id}
              loading="eager"
              decoding="async"
              fetchPriority={isHero ? 'high' : 'auto'}
              referrerPolicy={customUrl ? 'no-referrer' : undefined}
              onLoad={() => setImgLoaded(true)}
              onError={() => {
                if (retryCount < 2) {
                  setTimeout(() => setRetryCount((prev) => prev + 1), 350);
                } else {
                  setImgError(true);
                }
              }}
              className={`w-full h-full object-cover group-hover:scale-[1.03] transition-[transform,opacity] duration-300 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </>
        )
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none bg-gradient-to-br from-[#021d3a] via-[#062b52] to-slate-900 text-white">
          <div className="w-16 h-16 rounded-2xl bg-[#f8e71c]/15 border border-[#f8e71c]/40 flex items-center justify-center mb-3">
            {type === 'video' ? (
              <Video className="w-8 h-8 text-[#f8e71c]" />
            ) : (
              <Image className="w-8 h-8 text-[#f8e71c]" />
            )}
          </div>

          <h3 className="text-xl md:text-2xl font-black tracking-tight text-[#f8e71c]">
            {id}
          </h3>

          {description && (
            <p className="mt-2 text-xs md:text-sm text-slate-200 max-w-xs font-medium leading-relaxed">
              {description}
            </p>
          )}

          <button
            type="button"
            onClick={() => setShowInputModal(true)}
            className="mt-4 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#f8e71c]/15 hover:bg-[#f8e71c]/25 text-[#f8e71c] border border-[#f8e71c]/40 transition-colors flex items-center gap-1.5"
          >
            <LinkIcon className="w-3.5 h-3.5" />
            Set Custom Media
          </button>
        </div>
      )}

      {caption && activeMediaUrl && !imgError && !youtubeId && !tikTokId && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#021d3a]/90 via-[#021d3a]/50 to-transparent px-4 pt-8 pb-3 text-left pointer-events-none">
          <p className="text-xs sm:text-sm font-bold text-white leading-snug">{caption}</p>
        </div>
      )}

      {showInputModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#021d3a] border border-white/20 rounded-2xl p-6 text-white shadow-2xl text-left">
            <h4 className="text-lg font-bold text-[#f8e71c] flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Replace {id}
            </h4>
            <p className="mt-1 text-xs text-slate-300">
              Paste an image or video URL for {id} below.
            </p>

            <div className="mt-4 space-y-3">
              <input
                type="url"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="https://example.com/my-egg-cooker.jpg"
                className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm text-white focus:outline-none focus:border-[#f8e71c]"
              />
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowInputModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 text-slate-200 hover:bg-white/20"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApplyUrl}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#f8e71c] text-slate-950 hover:bg-[#fef08a] flex items-center gap-1.5"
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
