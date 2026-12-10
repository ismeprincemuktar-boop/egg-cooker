import React, { useState } from 'react';
import { Image, Video, Upload, Link as LinkIcon, Check, Play } from 'lucide-react';

import heroPhoto1 from '../assets/media/hero_photo_1.webp';
import heroPhoto2 from '../assets/media/hero_photo_2.webp';
import heroPhoto3 from '../assets/media/hero_photo_3.webp';
import image2 from '../assets/media/image_2.webp';
import image3 from '../assets/media/image_3.webp';
import image4 from '../assets/media/image_4.webp';
import image11 from '../assets/media/image_11.webp';
import image12 from '../assets/media/image_12.webp';
import image13 from '../assets/media/image_13.webp';
import image14 from '../assets/media/image_14.webp';
import image15 from '../assets/media/image_15.webp';
import image16 from '../assets/media/image_16.webp';
import galleryOnetouch from '../assets/media/gallery_onetouch.webp';
import galleryPressButton from '../assets/media/gallery_press_button.webp';
import galleryPlaceEggs from '../assets/media/gallery_place_eggs.webp';
import galleryBaseReservoir from '../assets/media/gallery_base_reservoir.webp';
import galleryCloseup from '../assets/media/gallery_closeup.webp';
import gallerySpecs from '../assets/media/gallery_specs.webp';
import gallerySteamingLid from '../assets/media/gallery_steaming_lid.webp';
import mwStudioAngle from '../assets/media/mw_studio_angle.webp';
import mwLidTray from '../assets/media/mw_lid_tray.webp';
import mwCounterToast from '../assets/media/mw_counter_toast.webp';
import mwCook6Eggs from '../assets/media/mw_cook_6_eggs.webp';
import mwDisassembled from '../assets/media/mw_disassembled.webp';
import mwMeasuringCup from '../assets/media/mw_measuring_cup.webp';
import mwRetailCounter from '../assets/media/mw_retail_counter.webp';
import mwOneButton from '../assets/media/mw_one_button.webp';
import mwFrontPlug from '../assets/media/mw_front_plug.webp';
import mwFlatlayKit from '../assets/media/mw_flatlay_kit.webp';
import mwSteamingCounter from '../assets/media/mw_steaming_counter.webp';
import mwBoxDiagram from '../assets/media/mw_box_diagram.webp';
import mwSpecsCard from '../assets/media/mw_specs_card.webp';
import mwRetailStudio from '../assets/media/mw_retail_studio.webp';
import mwFeatureCollage from '../assets/media/mw_feature_collage.webp';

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
  const [retryCount, setRetryCount] = useState<number>(0);
  const [videoPlaying, setVideoPlaying] = useState<boolean>(false);

  // Bundled local WebP assets so every image compiles into Vite dist/assets with zero external dependencies
  const defaultMedia: Record<string, string> = {
    'IMAGE 1': heroPhoto1,
    'IMAGE 2': image2,
    'IMAGE 3': image3,
    'IMAGE 4': image4,
    'IMAGE 5': gallerySteamingLid,
    'IMAGE 6': gallerySpecs,
    'IMAGE 7': heroPhoto3,
    'IMAGE 8': mwDisassembled,
    'IMAGE 9': mwStudioAngle,
    'IMAGE 10': mwRetailStudio,
    'IMAGE 11': image11,
    'IMAGE 12': image12,
    'IMAGE 13': image13,
    'IMAGE 14': image14,
    'IMAGE 15': image15,
    'IMAGE 16': image16,
    'HERO PHOTO 1': heroPhoto1,
    'HERO PHOTO 2': heroPhoto2,
    'HERO PHOTO 3': heroPhoto3,
    'GALLERY_ONETOUCH': galleryOnetouch,
    'GALLERY_PRESS_BUTTON': galleryPressButton,
    'GALLERY_PLACE_EGGS': galleryPlaceEggs,
    'GALLERY_BASE_RESERVOIR': galleryBaseReservoir,
    'GALLERY_CLOSEUP': galleryCloseup,
    'GALLERY_SPECS': gallerySpecs,
    'GALLERY_STEAMING_LID': gallerySteamingLid,
    'MW_STUDIO_ANGLE': mwStudioAngle,
    'MW_LID_TRAY': mwLidTray,
    'MW_COUNTER_TOAST': mwCounterToast,
    'MW_COOK_6_EGGS': mwCook6Eggs,
    'MW_DISASSEMBLED': mwDisassembled,
    'MW_MEASURING_CUP': mwMeasuringCup,
    'MW_RETAIL_COUNTER': mwRetailCounter,
    'MW_ONE_BUTTON': mwOneButton,
    'MW_FRONT_PLUG': mwFrontPlug,
    'MW_FLATLAY_KIT': mwFlatlayKit,
    'MW_STEAMING_COUNTER': mwSteamingCounter,
    'MW_BOX_DIAGRAM': mwBoxDiagram,
    'MW_SPECS_CARD': mwSpecsCard,
    'MW_RETAIL_STUDIO': mwRetailStudio,
    'MW_FEATURE_COLLAGE': mwFeatureCollage,

    'VIDEO 1': 'https://youtube.com/shorts/is5Qq1mdnFo?feature=share',
    'VIDEO 2': 'https://youtube.com/shorts/n5lkZghz6Vo?feature=share',
    'VIDEO 3': 'https://youtube.com/shorts/E8xkJfyXtf8?feature=share',
    'VIDEO 4': 'https://youtube.com/shorts/9SOA3MPkd3I?feature=share',
    'VIDEO 5': 'https://youtube.com/shorts/g3torKPCh3k?feature=share',
  };

  const handleApplyUrl = () => {
    if (inputUrl.trim()) {
      setImgError(false);
      setRetryCount(0);
      setVideoPlaying(false);
      setCustomUrl(inputUrl.trim());
      setShowInputModal(false);
    }
  };

  const activeMediaUrl = customUrl || defaultMedia[id] || null;
  const imgSrc =
    activeMediaUrl && retryCount > 0 && !activeMediaUrl.startsWith('data:')
      ? `${activeMediaUrl}${activeMediaUrl.includes('?') ? '&' : '?'}r=${retryCount}`
      : activeMediaUrl;

  const isPrimaryHero = id === 'HERO PHOTO 1';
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
            loading="lazy"
            className="w-full h-full border-0"
            allowFullScreen
            scrolling="no"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        ) : youtubeId ? (
          videoPlaying ? (
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
              title={description || id}
              className="w-full h-full border-0"
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            />
          ) : (
            <button
              type="button"
              onClick={() => setVideoPlaying(true)}
              aria-label={`Play video: ${description || id}`}
              className="relative w-full h-full block cursor-pointer group/play focus:outline-none"
            >
              <img
                src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
                alt={description || id}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover/play:scale-[1.03] transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/35 group-hover/play:bg-black/25 transition-colors flex flex-col items-center justify-center gap-2.5 p-4">
                <span className="w-16 h-16 rounded-full bg-[#f8e71c] text-[#021d3a] shadow-2xl flex items-center justify-center group-hover/play:scale-110 transition-transform">
                  <Play className="w-7 h-7 fill-[#021d3a] ml-0.5" />
                </span>
                <span className="px-3 py-1 rounded-full bg-[#021d3a]/85 text-white text-xs font-bold tracking-wide">
                  Tap to Play Video
                </span>
              </div>
            </button>
          )
        ) : type === 'video' && activeMediaUrl.includes('.mp4') ? (
          <video
            src={activeMediaUrl}
            controls
            preload="metadata"
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={imgSrc || activeMediaUrl}
            alt={description || id}
            loading={isHero ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={isPrimaryHero ? 'high' : 'auto'}
            referrerPolicy={customUrl ? 'no-referrer' : undefined}
            onError={() => {
              if (retryCount < 2) {
                setTimeout(() => setRetryCount((prev) => prev + 1), 250);
              } else {
                setImgError(true);
              }
            }}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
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
