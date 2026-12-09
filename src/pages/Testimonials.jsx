import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import './Testimonials.css';

const videos = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
  id: n,
  src: `/TS/TS-${n}.mp4`,
}));

export default function Testimonials() {
  const videoRefs = useRef([]);
  const [firstMuted, setFirstMuted] = useState(true);

  // Start the first video muted (browsers only allow muted autoplay)
  useEffect(() => {
    const first = videoRefs.current[0];
    if (!first) return;
    first.muted = true;
    first.play().catch(() => {});
  }, []);

  const toggleFirstMute = () => {
    const first = videoRefs.current[0];
    if (!first) return;
    first.muted = !first.muted;
    if (!first.muted) first.volume = 1;
    if (first.paused) first.play().catch(() => {});
  };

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
              <div className="testimonial-card" key={video.id}>
                <video
                  ref={(el) => (videoRefs.current[index] = el)}
                  className="testimonial-video"
                  src={`${video.src}#t=0.1`}
                  controls
                  playsInline
                  preload={index === 0 ? 'auto' : 'metadata'}
                  autoPlay={index === 0}
                  muted={index === 0}
                  loop={index === 0}
                  onPlay={() => handlePlay(index)}
                  onVolumeChange={index === 0 ? (e) => setFirstMuted(e.currentTarget.muted) : undefined}
                  aria-label={`Client testimonial ${video.id}`}
                />
                {index === 0 && (
                  <button
                    type="button"
                    className="testimonial-mute-btn"
                    onClick={toggleFirstMute}
                    aria-label={firstMuted ? 'Unmute video' : 'Mute video'}
                  >
                    {firstMuted ? '🔇 Tap to unmute' : '🔊 Mute'}
                  </button>
                )}
              </div>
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
