'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const testimonials = [
  {
    name: 'Chandra Sekhar',
    role: 'Manager, Odiware',
    quote:
      '"Shubham is an exceptional developer who truly understands business needs. His ability to own entire features from concept to production made him an invaluable asset to Odiware. His work on the HVAC ERP system alone saved our clients countless hours. He doesn\'t just write code; he builds solutions."',
  },
  {
    name: 'Tanmay Biswal',
    role: 'Tech Lead, Odiware',
    quote:
      '"Working alongside Shubham has been fantastic. He quickly adapted to our tech stack and consistently delivered high-quality, maintainable code. Whether he was tackling complex integrations or optimizing the frontend, his problem-solving skills and structured approach always stood out."',
  },
  {
    name: 'Shamgar',
    role: 'Director, HVAC Services',
    quote:
      '"Shubham built an end-to-end platform that completely transformed how we manage our sales and installations. The system he developed is fast, intuitive, and handles our complex commission structures flawlessly. He was responsive to our requirements and delivered beyond our expectations."',
  },
  /* Duplicate cards for seamless infinite loop */
  {
    name: 'Chandra Sekhar',
    role: 'Manager, Odiware',
    quote:
      '"Shubham is an exceptional developer who truly understands business needs. His ability to own entire features from concept to production made him an invaluable asset to Odiware. His work on the HVAC ERP system alone saved our clients countless hours. He doesn\'t just write code; he builds solutions."',
  },
  {
    name: 'Tanmay Biswal',
    role: 'Tech Lead, Odiware',
    quote:
      '"Working alongside Shubham has been fantastic. He quickly adapted to our tech stack and consistently delivered high-quality, maintainable code. Whether he was tackling complex integrations or optimizing the frontend, his problem-solving skills and structured approach always stood out."',
  },
  {
    name: 'Shamgar',
    role: 'Director, HVAC Services',
    quote:
      '"Shubham built an end-to-end platform that completely transformed how we manage our sales and installations. The system he developed is fast, intuitive, and handles our complex commission structures flawlessly. He was responsive to our requirements and delivered beyond our expectations."',
  },
];

const AUTO_SPEED = 0.6; // px per frame at 60fps

export default function Recommendations() {
  const container = useRef(null);
  const trackRef = useRef(null);

  // Drag + momentum + auto-scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let velX = 0;
    let lastX = 0;
    let lastTime = 0;
    let isPaused = false;   // paused by hover or drag
    let rafId = null;

    /* ── seamless loop helper ── */
    const halfWidth = track.scrollWidth / 2;
    const loopScroll = () => {
      if (track.scrollLeft >= halfWidth) {
        track.scrollLeft -= halfWidth;
      }
    };

    /* ── main animation loop ── */
    const tick = () => {
      if (!isDown && !isPaused) {
        track.scrollLeft += AUTO_SPEED;
        loopScroll();
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    /* ── drag handlers ── */
    const onDown = (e) => {
      isDown = true;
      isPaused = true;
      track.style.cursor = 'grabbing';
      startX = (e.touches ? e.touches[0].pageX : e.pageX) - track.offsetLeft;
      scrollLeft = track.scrollLeft;
      lastX = startX;
      lastTime = Date.now();
      velX = 0;
    };

    const onMove = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = (e.touches ? e.touches[0].pageX : e.pageX) - track.offsetLeft;
      const now = Date.now();
      const dt = now - lastTime || 1;
      velX = (x - lastX) / dt;
      lastX = x;
      lastTime = now;
      track.scrollLeft = scrollLeft - (x - startX);
      loopScroll();
    };

    const onUp = () => {
      if (!isDown) return;
      isDown = false;
      track.style.cursor = 'grab';

      // momentum glide, then resume auto-scroll
      const glide = () => {
        if (Math.abs(velX) < 0.15) {
          isPaused = false; // hand back to auto-scroll
          return;
        }
        track.scrollLeft -= velX * 16;
        loopScroll();
        velX *= 0.90;
        requestAnimationFrame(glide);
      };
      glide();
    };

    /* ── hover pause ── */
    const onEnter = () => { if (!isDown) isPaused = true; };
    const onLeave = () => { if (!isDown) isPaused = false; };

    track.addEventListener('mouseenter', onEnter);
    track.addEventListener('mouseleave', onLeave);
    track.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    track.addEventListener('touchstart', onDown, { passive: true });
    track.addEventListener('touchmove', onMove, { passive: false });
    track.addEventListener('touchend', onUp);

    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener('mouseenter', onEnter);
      track.removeEventListener('mouseleave', onLeave);
      track.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      track.removeEventListener('touchstart', onDown);
      track.removeEventListener('touchmove', onMove);
      track.removeEventListener('touchend', onUp);
    };
  }, []);

  /* ── GSAP scroll-reveal ── */
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to('.recommendations__title', {
      opacity: 1, y: 0, duration: 0.7,
      scrollTrigger: { trigger: '.recommendations__header', start: 'top 80%', toggleActions: 'play none none reverse' },
    });

    gsap.fromTo('.recommendations__track', { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: '.recommendations__track', start: 'top 88%', toggleActions: 'play none none reverse' },
    });
  }, { scope: container });

  return (
    <section
      ref={container}
      id="recommendations"
      className="recommendations"
      style={{ position: 'relative', overflow: 'hidden', padding: '120px 0 100px', background: '#fff' }}
    >
      {/* Header */}
      <div className="recommendations__header container" style={{ textAlign: 'center', marginBottom: '60px' }}>
        <p style={{ color: '#3b82f6', fontSize: '0.9rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
          <span style={{ marginRight: '6px' }}>✦</span> RECOMMENDATIONS
        </p>
        <h2
          className="recommendations__title"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontFamily: 'var(--font-hand)', fontWeight: 700, color: 'var(--text-on-black)', opacity: 0, transform: 'translateY(20px)' }}
        >
          what people say about me
        </h2>
        <p style={{ color: 'var(--text-muted-black)', marginTop: '16px', fontSize: '1.1rem', maxWidth: '600px', margin: '16px auto 0' }}>
          A few words from people I've designed with, shipped alongside, and problem-solved next to.
        </p>
      </div>


      {/* Horizontal scroll track — hidden scrollbar, infinite loop */}
      <div
        ref={trackRef}
        className="recommendations__track"
        style={{
          display: 'flex',
          gap: '28px',
          overflowX: 'scroll',
          overflowY: 'hidden',
          padding: '16px 6vw 32px',
          cursor: 'grab',
          userSelect: 'none',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
          opacity: 0,
        }}
      >
        {testimonials.map((t, i) => (
          <div
            key={i}
            style={{
              flex: '0 0 clamp(300px, 50vw, 620px)',
              background: '#fff',
              border: '1px solid rgba(0,0,0,0.07)',
              borderRadius: '8px',
              boxShadow: '0 20px 48px -12px rgba(0,0,0,0.10)',
              padding: '44px 48px',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              pointerEvents: 'none',
            }}
          >
            <span style={{ fontSize: '3.5rem', lineHeight: 1, color: '#3b82f6', opacity: 0.2, fontFamily: 'Georgia, serif', display: 'block', marginBottom: '-8px' }}>"</span>

            <p style={{ fontFamily: 'var(--font-hand)', fontSize: 'clamp(1rem, 1.8vw, 1.15rem)', color: 'var(--text-on-white)', lineHeight: 1.9, margin: 0 }}>
              {t.quote}
            </p>

            <div style={{ borderTop: '1px dashed rgba(0,0,0,0.1)', paddingTop: '20px' }}>
              <h4 style={{ fontFamily: 'var(--font-hand)', fontSize: '1.1rem', color: 'var(--text-on-white)', margin: '0 0 4px' }}>{t.name}</h4>
              <p style={{ fontFamily: 'var(--font-hand)', fontSize: '0.88rem', color: '#999', fontStyle: 'italic', margin: 0 }}>{t.role}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`.recommendations__track::-webkit-scrollbar { display: none; }`}</style>
    </section>
  );
}
