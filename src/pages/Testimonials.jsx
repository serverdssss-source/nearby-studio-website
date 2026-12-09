import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import './Testimonials.css';

const videos = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
  id: n,
  src: `/TS/TS-${n}.mp4`,
}));

const formatTime = (s) => {
  if (!Number.isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
};

function TestimonialVideo({ src, label, autoStart, videoRef, onPlay }) {
  const localRef = useRef(null);
  const cardRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(autoStart);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  const setRefs = (el) => {
    localRef.current = el;
    videoRef(el);
  };

  // Start muted (browsers only allow muted autoplay)
  useEffect(() => {
    const video = localRef.current;
    if (!autoStart || !video) return;
    video.muted = true;
    video.play().catch(() => {});
  }, [autoStart]);

  const togglePlay = () => {
    const video = localRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const toggleMute = () => {
    const video = localRef.current;
    if (!video) return;
    video.muted = !video.muted;
    if (!video.muted) video.volume = 1;
  };

  const seek = (e) => {
    const video = localRef.current;
    if (!video) return;
    video.currentTime = Number(e.target.value);
  };

  const toggleFullscreen = () => {
    const video = localRef.current;
    const card = cardRef.current;
    if (!video || !card) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else if (card.requestFullscreen) {
      card.requestFullscreen();
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen(); // iPhone
    }
  };

  const progress = duration ? (current / duration) * 100 : 0;

  return (
    <div className="testimonial-card" ref={cardRef}>
      <video
        ref={setRefs}
        className="testimonial-video"
        src={`${src}#t=0.1`}
        playsInline
        preload={autoStart ? 'auto' : 'metadata'}
        autoPlay={autoStart}
        muted={autoStart}
        loop={autoStart}
        onClick={togglePlay}
        onPlay={() => { setPlaying(true); onPlay(); }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        aria-label={label}
      />

      <div className="tv-controls">
        <button type="button" className="tv-btn" onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'}>
          {playing ? (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>
          )}
        </button>

        <input
          type="range"
          className="tv-seek"
          min="0"
          max={duration || 0}
          step="0.1"
          value={current}
          onChange={seek}
          style={{ '--progress': `${progress}%` }}
          aria-label="Seek"
        />

        <span className="tv-time">{formatTime(current)} / {formatTime(duration)}</span>

        <button type="button" className="tv-btn" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
          {muted ? (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" /><line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></svg>
          )}
        </button>

        <button type="button" className="tv-btn" onClick={toggleFullscreen} aria-label="Full screen">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3" /></svg>
        </button>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const videoRefs = useRef([]);

  // Pause every other video when one starts playing
  const handlePlay = (index) => {
    videoRefs.current.forEach((video, i) => {
      if (video && i !== index && !video.paused) video.pause();
    });
  };

  return (
    <>
      <Navbar />
      <section className="testimonials-section">
        <div className="testimonials-container">
          <h1 className="testimonials-title">Testimonials</h1>
          <p className="testimonials-intro">
            Hear from the creators, brands and podcasters who have shot at Nearby Studio in Rajajinagar, Bengaluru.
          </p>

          <div className="testimonials-grid">
            {videos.map((video, index) => (
              <TestimonialVideo
                key={video.id}
                src={video.src}
                label={`Client testimonial ${video.id}`}
                autoStart={index === 0}
                videoRef={(el) => (videoRefs.current[index] = el)}
                onPlay={() => handlePlay(index)}
              />
            ))}
          </div>

          <div className="testimonials-cta">
            <p>Ready to create your own content?</p>
            <Link to="/book" className="testimonials-cta-button">Book the Studio</Link>
          </div>
        </div>
      </section>
      <ContactForm />
    </>
  );
}
