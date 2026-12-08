import React, { useState } from 'react';
import { Image, Video, Upload, Link as LinkIcon, Check } from 'lucide-react';

import img11Countertop from '../assets/images/egg_cooker_countertop_showcase_1796584543924.jpg';
import img12SoftBoiled from '../assets/images/soft_boiled_egg_halves_1796584543720.jpg';
import img13EasyPeel from '../assets/images/easy_peel_egg_result_1796584544402.jpg';
import img14FamilyBreakfast from '../assets/images/kitchen_breakfast_prep_family_1796584545483.jpg';
import img15BoxSet from '../assets/images/egg_cooker_box_accessories_1796584544638.jpg';
import img16FitnessMeal from '../assets/images/fitness_protein_meal_prep_1796584546506.jpg';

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

  // Direct image & video URLs mapped cleanly
  const defaultMedia: Record<string, string> = {
    'IMAGE 1': 'https://i.ibb.co/jP8K7kkb/ac6d8d20cffec53146f95da68b7838ca.webp',
    'IMAGE 2': 'https://thumbs.dreamstime.com/b/dirty-saucepan-stove-dirty-saucepan-stove-how-to-clean-old-things-dirt-grind-scum-ugly-comfortable-works-103984808.jpg',
    'IMAGE 3': 'https://s.yimg.com/lo/mysterio/api/4bbb0e62d50843df56451bf6b4ba774a2a27348bb76479c99d6fd234fdcddbee/lightyear_networkapi/resizefill_w1200%3Bquality_80%3Bformat_webp/https%3A%2F%2Fmedia.zenfs.com%2Fen%2Ftoms_guide_826%2F33275635cda6b41d09f1e251ad8c18e6.jpg',
    'IMAGE 4': 'https://i.redd.it/z46sjqfux8mg1.png',
    'IMAGE 5': 'https://i.ibb.co/ymkrt2nG/99b43ae0b8d28bfae58b21f394657f14.webp',
    'IMAGE 6': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1YY1_29GgfTY1KIn9yObmKrLFWcbAudiFYIO20iePlw&s',
    'IMAGE 7': 'https://i.ibb.co/xS7vcBcB/3c6f8d56f84b902171015bc2bdd6ffc7.webp',
    'IMAGE 8': 'https://i.ibb.co/6cvTzDXT/41937a0d3d75c8bcd2b73914c37c4a99.webp',
    'IMAGE 9': 'https://i.ibb.co/XxpXP6J1/91247a5f7a47fef2c9a90cf9ce2efd03.webp',
    'IMAGE 10': 'https://i.ibb.co/vN60yrL/4798890825352d14964c7a6bff3da2fe.webp',
    'IMAGE 11': img11Countertop,
    'IMAGE 12': img12SoftBoiled,
    'IMAGE 13': img13EasyPeel,
    'IMAGE 14': img14FamilyBreakfast,
    'IMAGE 15': img15BoxSet,
    'IMAGE 16': img16FitnessMeal,
    'HERO PHOTO 1': 'https://i.postimg.cc/yxQCZC8z/Screenshot-2026-12-06-21-04-32-02-a04944f99a062af0791c9039e89fa6b9.jpg',
    'HERO PHOTO 2': 'https://i.postimg.cc/FzwBjr3g/1796585238501.png',
    'HERO PHOTO 3': 'https://i.postimg.cc/yY4qgjjR/3c6f8d56f84b902171015bc2bdd6ffc7.webp',
    'GALLERY_ONETOUCH': 'https://i.postimg.cc/mgKpJ25J/1796586620751.png',
    'GALLERY_PRESS_BUTTON': 'https://i.postimg.cc/VkJHKbDV/1688-image-share-da9a8cf1c9913ead53f713ea7dd74566.jpg',
    'GALLERY_PLACE_EGGS': 'https://i.postimg.cc/rwDYftQ3/1688-image-share-f9a2874f211c906a954a5f01650a8bf0.jpg',
    'GALLERY_BASE_RESERVOIR': 'https://i.postimg.cc/CxR6cfcy/1796586379472.png',
    'GALLERY_CLOSEUP': 'https://i.postimg.cc/y8DrLSvw/1796586427065.png',
    'GALLERY_SPECS': 'https://i.postimg.cc/pLm1snsH/1796586453534.jpg',
    'GALLERY_STEAMING_LID': 'https://i.postimg.cc/J0T1mkwJ/99b43ae0b8d28bfae58b21f394657f14.webp',
    'MW_STUDIO_ANGLE': 'https://i.postimg.cc/hvPqvtcc/Screenshot-2026-12-06-21-04-39-60-a04944f99a062af0791c9039e89fa6b9.jpg',
    'MW_LID_TRAY': 'https://i.postimg.cc/2ycNZNSY/1796587321353.jpg',
    'MW_COUNTER_TOAST': 'https://i.postimg.cc/SQDh5C7v/1796587241073.png',
    'MW_COOK_6_EGGS': 'https://i.postimg.cc/FzWXLXH7/1796587305934.jpg',
    'MW_DISASSEMBLED': 'https://i.postimg.cc/vTqwVwZ9/1796587252434.png',
    'MW_MEASURING_CUP': 'https://i.postimg.cc/kG1PbPgx/1796587248545.png',
    'MW_RETAIL_COUNTER': 'https://i.postimg.cc/tR2jfWNG/1796587236016.png',
    'MW_ONE_BUTTON': 'https://i.postimg.cc/tJSGxG4q/1796587308600.jpg',
    'MW_FRONT_PLUG': 'https://i.postimg.cc/Y0qw0CM9/1796587338219.png',
    'MW_FLATLAY_KIT': 'https://i.postimg.cc/8cPVczNQ/Screenshot-2026-12-06-21-05-13-66-a04944f99a062af0791c9039e89fa6b9.jpg',
    'MW_STEAMING_COUNTER': 'https://i.postimg.cc/QC4ZTZdq/1796587244763.png',
    'MW_BOX_DIAGRAM': 'https://i.postimg.cc/cC9GnGLn/1796587255524.png',
    'MW_SPECS_CARD': 'https://i.postimg.cc/QC4ZTZdC/1796587315642.jpg',
    'MW_RETAIL_STUDIO': 'https://i.postimg.cc/WzbPz1T1/Screenshot-2026-12-06-21-05-02-22-a04944f99a062af0791c9039e89fa6b9.jpg',
    'MW_FEATURE_COLLAGE': 'https://i.postimg.cc/VsD8TnW1/1796587213489.png',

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
      setImgError(false);
      setCustomUrl(inputUrl.trim());
      setShowInputModal(false);
    }
  };

  const rawUrl = customUrl || defaultMedia[id] || null;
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
          <img
            src={activeMediaUrl}
            alt={description || id}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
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
