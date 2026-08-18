import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaPlay, FaPause, FaVolumeUp, FaVolumeMute,
  FaExpand, FaCompress, FaForward, FaBackward, FaTimes,
  FaChevronLeft, FaChevronRight,
} from 'react-icons/fa';

/* ─── video catalogue ─── */
const VIDEOS = [
  {
    id: 1,
    src: 'https://res.cloudinary.com/dsef1aaww/video/upload/v1782905191/Kalinga_Zaika_xmchav.mp4',
    title: 'Kalinga Zaika',
    subtitle: 'Our signature culinary journey',
    tag: 'Brand Story',
    color: 'from-fuchsia-500 to-pink-500',
  },
  {
    id: 2,
    src: 'https://res.cloudinary.com/dsef1aaww/video/upload/v1782906602/palatfrom_promo_qjmadi.mp4',
    title: 'Platform Promo',
    subtitle: 'Discover our full-service platform',
    tag: 'Promo',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 3,
    src: 'https://res.cloudinary.com/dsef1aaww/video/upload/v1782906134/utopia_playstation_venom_q5utxx.3gp',
    title: 'Utopia × Playstation',
    subtitle: 'Venom edition — collaborative campaign',
    tag: 'Campaign',
    color: 'from-emerald-500 to-teal-500',
  },
];

/* ─── helpers ─── */
function formatTime(s) {
  if (!s || isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  return `${m}:${Math.floor(s % 60).toString().padStart(2, '0')}`;
}

/* ══════════════════════════════════════
   Scroll Thumb — muted silent autoplay
══════════════════════════════════════ */
function ScrollThumb({ video, onClick }) {
  const ref = useRef(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
  }, []);

  return (
    <motion.div
      whileHover={{ scale: 1.04, y: -4 }}
      transition={{ duration: 0.22 }}
      onClick={() => onClick(video)}
      className="relative flex-shrink-0 w-72 sm:w-80 rounded-2xl overflow-hidden cursor-pointer shadow-2xl shadow-slate-950/60 border border-white/10 group"
      style={{ aspectRatio: '16/9' }}
    >
      <video
        ref={ref}
        src={video.src}
        className="w-full h-full object-cover"
        muted loop playsInline preload="metadata"
      />

      {/* gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

      {/* tag badge */}
      <span className={`absolute top-3 left-3 bg-gradient-to-r ${video.color} text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow`}>
        {video.tag}
      </span>

      {/* hover play circle */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
          <FaPlay size={18} className="text-white ml-1" />
        </div>
      </div>

      {/* title */}
      <div className="absolute bottom-3 left-3 right-3">
        <p className="text-white font-semibold text-sm drop-shadow line-clamp-1">{video.title}</p>
        <p className="text-slate-300 text-xs mt-0.5 line-clamp-1">{video.subtitle}</p>
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════════
   Full Modal Player
══════════════════════════════════════ */
function ModalPlayer({ video, onClose, onPrev, onNext, hasPrev, hasNext }) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const progressRef = useRef(null);
  const hideTimer = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [showVol, setShowVol] = useState(false);

  const progress = duration ? (currentTime / duration) * 100 : 0;

  const resetHide = useCallback(() => {
    setShowControls(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setShowControls(false), 3000);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    setCurrentTime(0);
    setDuration(0);
    setBuffered(0);
    v.volume = volume;
    v.muted = false;
    v.play().then(() => setPlaying(true)).catch(() => {});

    const onLoaded = () => setDuration(v.duration);
    const onTime = () => {
      setCurrentTime(v.currentTime);
      if (v.buffered.length) setBuffered((v.buffered.end(v.buffered.length - 1) / v.duration) * 100);
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onFull = () => setFullscreen(!!document.fullscreenElement);

    v.addEventListener('loadedmetadata', onLoaded);
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);
    document.addEventListener('fullscreenchange', onFull);
    resetHide();

    return () => {
      v.removeEventListener('loadedmetadata', onLoaded);
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('play', onPlay);
      v.removeEventListener('pause', onPause);
      document.removeEventListener('fullscreenchange', onFull);
      clearTimeout(hideTimer.current);
      v.pause();
    };
  }, [video.src, resetHide]);

  const togglePlay = () => {
    const v = videoRef.current;
    playing ? v.pause() : v.play();
    resetHide();
  };

  const seek = (e) => {
    const rect = progressRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    videoRef.current.currentTime = pct * duration;
    resetHide();
  };

  const skip = (s) => {
    videoRef.current.currentTime = Math.max(0, Math.min(duration, currentTime + s));
    resetHide();
  };

  const handleVolume = (e) => {
    const val = parseFloat(e.target.value);
    videoRef.current.volume = val;
    videoRef.current.muted = val === 0;
    setVolume(val);
    setMuted(val === 0);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) containerRef.current.requestFullscreen();
    else document.exitFullscreen();
  };

  // keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && !document.fullscreenElement) { onClose(); return; }
      if (e.key === ' ') { e.preventDefault(); togglePlay(); }
      if (e.key === 'ArrowLeft') skip(-10);
      if (e.key === 'ArrowRight') skip(10);
      if (e.key === 'ArrowUp') { const nv = Math.min(1, volume + 0.1); videoRef.current.volume = nv; setVolume(nv); }
      if (e.key === 'ArrowDown') { const nv = Math.max(0, volume - 0.1); videoRef.current.volume = nv; setVolume(nv); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [playing, volume, currentTime, duration]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/96 backdrop-blur-md p-4"
      onClick={onClose}
    >
      {/* Prev / Next arrows outside player */}
      {hasPrev && (
        <button
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-slate-800/80 hover:bg-slate-700 text-white rounded-full p-3 transition shadow-xl"
          title="Previous video"
        >
          <FaChevronLeft size={18} />
        </button>
      )}
      {hasNext && (
        <button
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-slate-800/80 hover:bg-slate-700 text-white rounded-full p-3 transition shadow-xl"
          title="Next video"
        >
          <FaChevronRight size={18} />
        </button>
      )}

      <motion.div
        key={video.id}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.25 }}
        ref={containerRef}
        className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-black shadow-2xl"
        style={{ aspectRatio: '16/9' }}
        onClick={(e) => e.stopPropagation()}
        onMouseMove={resetHide}
        onMouseLeave={() => setShowControls(false)}
      >
        <video
          ref={videoRef}
          src={video.src}
          className="w-full h-full object-contain bg-black"
          playsInline
          preload="auto"
        />

        {/* title overlay top-left */}
        <AnimatePresence>
          {showControls && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-0 left-0 right-0 p-4"
              style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 100%)' }}
            >
              <span className={`inline-block bg-gradient-to-r ${video.color} text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-1`}>
                {video.tag}
              </span>
              <p className="text-white font-semibold text-base">{video.title}</p>
              <p className="text-slate-300 text-xs">{video.subtitle}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Big centre play/pause */}
        <AnimatePresence>
          {!playing && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.3 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="w-20 h-20 rounded-full bg-black/60 flex items-center justify-center backdrop-blur-sm border border-white/20">
                <FaPlay size={28} className="text-white ml-1" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controls bar */}
        <AnimatePresence>
          {showControls && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex flex-col justify-end"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.15) 40%, transparent 70%)' }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* progress bar */}
              <div className="px-4 pb-2">
                <div
                  ref={progressRef}
                  onClick={seek}
                  className="relative h-1.5 w-full rounded-full bg-white/20 cursor-pointer group/pb hover:h-2.5 transition-all duration-150"
                >
                  <div className="absolute inset-y-0 left-0 rounded-full bg-white/25" style={{ width: `${buffered}%` }} />
                  <div className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${video.color}`} style={{ width: `${progress}%` }} />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-lg opacity-0 group-hover/pb:opacity-100 transition-opacity"
                    style={{ left: `calc(${progress}% - 7px)` }}
                  />
                </div>
              </div>

              {/* controls row */}
              <div className="flex items-center gap-3 px-4 pb-4">
                <button onClick={togglePlay} className="text-white hover:text-fuchsia-300 transition p-1" aria-label={playing ? 'Pause' : 'Play'}>
                  {playing ? <FaPause size={16} /> : <FaPlay size={16} />}
                </button>
                <button onClick={() => skip(-10)} className="text-white/80 hover:text-white transition p-1 relative" title="Back 10s">
                  <FaBackward size={14} />
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[8px] font-bold text-white/60">10</span>
                </button>
                <button onClick={() => skip(10)} className="text-white/80 hover:text-white transition p-1 relative" title="Forward 10s">
                  <FaForward size={14} />
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[8px] font-bold text-white/60">10</span>
                </button>

                {/* volume */}
                <div className="flex items-center gap-2" onMouseEnter={() => setShowVol(true)} onMouseLeave={() => setShowVol(false)}>
                  <button
                    onClick={() => { const nm = !muted; if(videoRef.current) videoRef.current.muted = nm; setMuted(nm); }}
                    className="text-white/80 hover:text-white p-1"
                  >
                    {muted || volume === 0 ? <FaVolumeMute size={16} /> : <FaVolumeUp size={16} />}
                  </button>
                  <AnimatePresence>
                    {showVol && (
                      <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 72 }} exit={{ opacity: 0, width: 0 }} className="overflow-hidden">
                        <input type="range" min="0" max="1" step="0.05" value={muted ? 0 : volume} onChange={handleVolume} className="w-full accent-fuchsia-500 cursor-pointer" style={{ height: '3px' }} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <span className="text-white/70 text-xs font-mono tabular-nums select-none">{formatTime(currentTime)} / {formatTime(duration)}</span>
                <div className="flex-1" />

                {/* video counter */}
                <span className="text-white/50 text-xs hidden sm:block">
                  {VIDEOS.findIndex(v => v.id === video.id) + 1} / {VIDEOS.length}
                </span>

                <button onClick={toggleFullscreen} className="text-white/80 hover:text-white p-1" title={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}>
                  {fullscreen ? <FaCompress size={15} /> : <FaExpand size={15} />}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-slate-900/80 rounded-full p-2.5 text-white hover:bg-slate-800 transition z-10"
          title="Close (Esc)"
        >
          <FaTimes size={14} />
        </button>
      </motion.div>

      {/* Video dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {VIDEOS.map((v) => (
          <button
            key={v.id}
            onClick={(e) => { e.stopPropagation(); }}
            className={`w-2 h-2 rounded-full transition-all ${v.id === video.id ? 'bg-white scale-125' : 'bg-white/30 hover:bg-white/60'}`}
          />
        ))}
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════════
   Scrolling Ticker Band
══════════════════════════════════════ */
function ScrollingBand({ onOpen }) {
  // 3 videos × 4 loops = 12 tiles for seamless scroll
  const tiles = [...VIDEOS, ...VIDEOS, ...VIDEOS, ...VIDEOS];

  return (
    <div
      className="overflow-hidden w-full select-none"
      style={{ maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)' }}
    >
      <div
        className="flex gap-5 py-2"
        style={{ animation: 'videoScrollLeft 40s linear infinite', width: 'max-content' }}
      >
        {tiles.map((video, i) => (
          <ScrollThumb key={`${video.id}-${i}`} video={video} onClick={onOpen} />
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   Main Export
══════════════════════════════════════ */
export default function VideoSection() {
  const [activeVideo, setActiveVideo] = useState(null);

  const activeIndex = activeVideo ? VIDEOS.findIndex(v => v.id === activeVideo.id) : -1;

  const openVideo = (video) => setActiveVideo(video);
  const closeVideo = () => setActiveVideo(null);
  const prevVideo = () => activeIndex > 0 && setActiveVideo(VIDEOS[activeIndex - 1]);
  const nextVideo = () => activeIndex < VIDEOS.length - 1 && setActiveVideo(VIDEOS[activeIndex + 1]);

  return (
    <>
      <style>{`
        @keyframes videoScrollLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      <section className="rounded-[2rem] border border-white/10 bg-slate-900/70 shadow-2xl shadow-slate-950/30 backdrop-blur overflow-hidden">
        {/* Header */}
        <div className="p-4 pb-2 flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-fuchsia-400">Featured Videos</p>
            <h2 className="mt-1 text-2xl font-semibold text-white">See our services in action</h2>
            <p className="mt-2 text-slate-400 text-sm max-w-xl">
              Three stories, one vision — click any preview below to watch with sound.
            </p>
          </div>
          {/* Quick-pick buttons */}
          <div className="flex flex-wrap gap-2">
            {VIDEOS.map((v) => (
              <motion.button
                key={v.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => openVideo(v)}
                className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${v.color} px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:opacity-90`}
              >
                <FaPlay size={10} />
                {v.tag}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Scrolling ticker — right to left */}
        <div className="mt-1 mb-4">
          <ScrollingBand onOpen={openVideo} />
        </div>

        {/* Video cards grid (static clickable) */}
        <div className="px-4 mb-4 grid gap-3 sm:grid-cols-3">
          {VIDEOS.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              onClick={() => openVideo(v)}
              className="relative rounded-2xl overflow-hidden cursor-pointer group shadow-xl border border-white/10"
              style={{ aspectRatio: '16/9' }}
            >
              <video
                src={v.src}
                className="w-full h-full object-cover"
                muted loop playsInline preload="metadata"
                onMouseEnter={(e) => e.target.play()}
                onMouseLeave={(e) => { e.target.pause(); e.target.currentTime = 0; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
              <span className={`absolute top-3 left-3 bg-gradient-to-r ${v.color} text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full`}>
                {v.tag}
              </span>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                  <FaPlay size={16} className="text-white ml-0.5" />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-white font-semibold text-sm drop-shadow">{v.title}</p>
                <p className="text-slate-300 text-xs mt-0.5">{v.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats strip */}
        <div className="px-4 pb-4 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-white/5 pt-3">
          {[
            { value: '2M+', label: 'Views', color: 'text-fuchsia-400' },
            { value: '98%', label: 'Satisfaction', color: 'text-cyan-400' },
            { value: '4.9★', label: 'Rating', color: 'text-amber-400' },
            { value: '500+', label: 'Brands featured', color: 'text-emerald-400' },
          ].map((s) => (
            <div key={s.label} className="text-center rounded-2xl border border-white/10 bg-slate-950/50 p-3">
              <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
              <p className="mt-0.5 text-xs text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modal player */}
      <AnimatePresence>
        {activeVideo && (
          <ModalPlayer
            video={activeVideo}
            onClose={closeVideo}
            onPrev={prevVideo}
            onNext={nextVideo}
            hasPrev={activeIndex > 0}
            hasNext={activeIndex < VIDEOS.length - 1}
          />
        )}
      </AnimatePresence>
    </>
  );
}
