'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { slides } from './slides';

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showOverview, setShowOverview] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const totalSlides = slides.length;

  const goToSlide = useCallback((index) => {
    if (index < 0 || index >= totalSlides) return;
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  }, [currentSlide, totalSlides]);

  const nextSlide = useCallback(() => {
    if (currentSlide < totalSlides - 1) {
      setDirection(1);
      setCurrentSlide((prev) => prev + 1);
    }
  }, [currentSlide, totalSlides]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide((prev) => prev - 1);
    }
  }, [currentSlide]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  }, []);

  // Keyboard navigation - use English key codes since Hebrew layout may differ
  useEffect(() => {
    const handleKey = (e) => {
      if (showOverview) {
        if (e.key === 'Escape' || e.key === 'o' || e.key === 'O') {
          setShowOverview(false);
        }
        return;
      }
      switch (e.key) {
        case 'ArrowLeft':
          // RTL: left arrow goes forward
          nextSlide();
          break;
        case 'ArrowRight':
          // RTL: right arrow goes back
          prevSlide();
          break;
        case 'ArrowDown':
        case ' ':
        case 'PageDown':
          e.preventDefault();
          nextSlide();
          break;
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault();
          prevSlide();
          break;
        case 'Home':
          goToSlide(0);
          break;
        case 'End':
          goToSlide(totalSlides - 1);
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
        case 'o':
        case 'O':
          setShowOverview(true);
          break;
        case 'Escape':
          if (isFullscreen) {
            document.exitFullscreen?.();
            setIsFullscreen(false);
          }
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [nextSlide, prevSlide, goToSlide, totalSlides, toggleFullscreen, isFullscreen, showOverview]);

  // Track fullscreen changes from browser
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const slide = slides[currentSlide];

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? -1000 : 1000,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#0a0a0f',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
        direction: 'rtl',
        userSelect: 'none',
      }}
    >
      {/* Progress bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          left: 0,
          height: '4px',
          background: 'rgba(255,255,255,0.1)',
          zIndex: 100,
        }}
      >
        <motion.div
          animate={{
            width: `${((currentSlide + 1) / totalSlides) * 100}%`,
          }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
            boxShadow: '0 0 12px rgba(102, 126, 234, 0.8)',
          }}
        />
      </div>

      {/* Slide area */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px',
        }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 280, damping: 30 },
              opacity: { duration: 0.3 },
              scale: { duration: 0.3 },
            }}
            style={{
              position: 'absolute',
              width: '100%',
              maxWidth: '1200px',
              height: 'calc(100% - 80px)',
              maxHeight: '800px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <SlideContent slide={slide} index={currentSlide} total={totalSlides} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation buttons */}
      <button
        onClick={prevSlide}
        disabled={currentSlide === 0}
        aria-label="שקופית קודמת"
        style={{
          position: 'absolute',
          right: '24px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.2)',
          background: 'rgba(255,255,255,0.08)',
          color: 'white',
          fontSize: '24px',
          cursor: currentSlide === 0 ? 'not-allowed' : 'pointer',
          opacity: currentSlide === 0 ? 0.3 : 1,
          backdropFilter: 'blur(10px)',
          transition: 'all 0.2s',
          zIndex: 50,
        }}
        onMouseEnter={(e) => {
          if (currentSlide !== 0) e.currentTarget.style.background = 'rgba(255,255,255,0.18)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
        }}
      >
        ›
      </button>

      <button
        onClick={nextSlide}
        disabled={currentSlide === totalSlides - 1}
        aria-label="שקופית הבאה"
        style={{
          position: 'absolute',
          left: '24px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.2)',
          background: 'rgba(255,255,255,0.08)',
          color: 'white',
          fontSize: '24px',
          cursor: currentSlide === totalSlides - 1 ? 'not-allowed' : 'pointer',
          opacity: currentSlide === totalSlides - 1 ? 0.3 : 1,
          backdropFilter: 'blur(10px)',
          transition: 'all 0.2s',
          zIndex: 50,
        }}
        onMouseEnter={(e) => {
          if (currentSlide !== totalSlides - 1)
            e.currentTarget.style.background = 'rgba(255,255,255,0.18)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
        }}
      >
        ‹
      </button>

      {/* Bottom toolbar */}
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          padding: '10px 20px',
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: '100px',
          backdropFilter: 'blur(20px)',
          color: 'white',
          fontSize: '14px',
          zIndex: 50,
        }}
      >
        <span style={{ fontWeight: 600, letterSpacing: '0.5px' }}>
          {currentSlide + 1} / {totalSlides}
        </span>
        <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.2)' }} />
        <button
          onClick={() => setShowOverview(true)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '14px',
            padding: '4px 10px',
            borderRadius: '20px',
            transition: 'background 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          title="סקירת שקופיות (O)"
        >
          ⊞ סקירה
        </button>
        <button
          onClick={toggleFullscreen}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '14px',
            padding: '4px 10px',
            borderRadius: '20px',
            transition: 'background 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          title="מסך מלא (F)"
        >
          {isFullscreen ? '⤢ יציאה' : '⛶ מסך מלא'}
        </button>
      </div>

      {/* Hints */}
      <div
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          color: 'rgba(255,255,255,0.4)',
          fontSize: '12px',
          fontFamily: 'monospace',
          zIndex: 50,
          pointerEvents: 'none',
        }}
      >
        ← → space • F • O • Esc
      </div>

      {/* Overview */}
      <AnimatePresence>
        {showOverview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(10, 10, 15, 0.95)',
              backdropFilter: 'blur(20px)',
              zIndex: 200,
              padding: '40px',
              overflow: 'auto',
            }}
            onClick={() => setShowOverview(false)}
          >
            <h2
              style={{
                color: 'white',
                textAlign: 'center',
                fontSize: '24px',
                marginBottom: '30px',
                fontWeight: 300,
                letterSpacing: '1px',
              }}
            >
              סקירת שקופיות
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '20px',
                maxWidth: '1400px',
                margin: '0 auto',
              }}
            >
              {slides.map((s, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.03, y: -4 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    goToSlide(i);
                    setShowOverview(false);
                  }}
                  style={{
                    aspectRatio: '16 / 9',
                    borderRadius: '12px',
                    background: s.background || 'linear-gradient(135deg, #2c3e50, #34495e)',
                    border:
                      i === currentSlide
                        ? '3px solid #667eea'
                        : '1px solid rgba(255,255,255,0.15)',
                    cursor: 'pointer',
                    padding: '16px',
                    color: 'white',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      fontSize: '12px',
                      opacity: 0.6,
                      fontFamily: 'monospace',
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    {s.icon && <div style={{ fontSize: '28px', marginBottom: '6px' }}>{s.icon}</div>}
                    <div
                      style={{
                        fontSize: '16px',
                        fontWeight: 700,
                        lineHeight: 1.3,
                        marginBottom: '4px',
                      }}
                    >
                      {s.title}
                    </div>
                    {s.subtitle && (
                      <div
                        style={{
                          fontSize: '12px',
                          opacity: 0.75,
                          lineHeight: 1.4,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {s.subtitle}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SlideContent({ slide, index, total }) {
  const base = {
    background: slide.background || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: slide.color || 'white',
    width: '100%',
    height: '100%',
    borderRadius: '24px',
    padding: '60px',
    boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
    overflow: 'hidden',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
  };

  switch (slide.layout) {
    case 'title':
      return (
        <div
          style={{
            ...base,
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <BackgroundDecor />
          {slide.icon && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              style={{ fontSize: '100px', marginBottom: '20px' }}
            >
              {slide.icon}
            </motion.div>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{
              fontSize: 'clamp(3rem, 6vw, 5.5rem)',
              fontWeight: 900,
              margin: 0,
              lineHeight: 1.1,
              textShadow: '0 4px 20px rgba(0,0,0,0.3)',
            }}
          >
            {slide.title}
          </motion.h1>
          {slide.subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              style={{
                fontSize: 'clamp(1.2rem, 2vw, 1.8rem)',
                margin: '30px 0 0 0',
                opacity: 0.92,
                maxWidth: '800px',
                lineHeight: 1.5,
              }}
            >
              {slide.subtitle}
            </motion.p>
          )}
          {slide.tagline && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              style={{
                marginTop: '40px',
                padding: '8px 20px',
                background: 'rgba(255,255,255,0.15)',
                borderRadius: '100px',
                fontSize: '0.95rem',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                backdropFilter: 'blur(10px)',
              }}
            >
              {slide.tagline}
            </motion.div>
          )}
        </div>
      );

    case 'content':
      return (
        <div style={{ ...base, justifyContent: 'center' }}>
          <BackgroundDecor />
          {slide.eyebrow && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              style={{
                fontSize: '0.9rem',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                opacity: 0.7,
                marginBottom: '12px',
                fontWeight: 600,
              }}
            >
              {slide.eyebrow}
            </motion.div>
          )}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              fontWeight: 800,
              margin: '0 0 40px 0',
              lineHeight: 1.1,
            }}
          >
            {slide.title}
          </motion.h2>
          {slide.body && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              style={{
                fontSize: '1.35rem',
                lineHeight: 1.7,
                opacity: 0.92,
                margin: 0,
                maxWidth: '900px',
              }}
            >
              {slide.body}
            </motion.p>
          )}
        </div>
      );

    case 'features':
      return (
        <div style={{ ...base, justifyContent: 'center' }}>
          <BackgroundDecor />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 800,
              margin: '0 0 40px 0',
              textAlign: 'center',
            }}
          >
            {slide.title}
          </motion.h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${Math.min(slide.items.length, 3)}, 1fr)`,
              gap: '24px',
            }}
          >
            {slide.items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  borderRadius: '16px',
                  padding: '28px 22px',
                  border: '1px solid rgba(255,255,255,0.18)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <div style={{ fontSize: '42px', marginBottom: '14px' }}>{item.icon}</div>
                <h3
                  style={{
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    margin: '0 0 10px 0',
                    lineHeight: 1.2,
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: '1rem', lineHeight: 1.5, margin: 0, opacity: 0.88 }}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      );

    case 'stats':
      return (
        <div
          style={{
            ...base,
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <BackgroundDecor />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 800,
              margin: '0 0 50px 0',
            }}
          >
            {slide.title}
          </motion.h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${slide.stats.length}, 1fr)`,
              gap: '40px',
              width: '100%',
              maxWidth: '1000px',
            }}
          >
            {slide.stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.15, type: 'spring' }}
              >
                <div
                  style={{
                    fontSize: 'clamp(3rem, 6vw, 5rem)',
                    fontWeight: 900,
                    lineHeight: 1,
                    background: 'linear-gradient(180deg, #fff 0%, rgba(255,255,255,0.6) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '8px',
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: '1.1rem',
                    opacity: 0.85,
                    letterSpacing: '0.5px',
                  }}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      );

    case 'steps':
      return (
        <div style={{ ...base, justifyContent: 'center' }}>
          <BackgroundDecor />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 800,
              margin: '0 0 50px 0',
              textAlign: 'center',
            }}
          >
            {slide.title}
          </motion.h2>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '20px',
              position: 'relative',
            }}
          >
            {slide.steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.15 }}
                style={{ flex: 1, textAlign: 'center', position: 'relative' }}
              >
                <div
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.18)',
                    border: '2px solid rgba(255,255,255,0.35)',
                    margin: '0 auto 20px auto',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '32px',
                    fontWeight: 900,
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  {i + 1}
                </div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, margin: '0 0 10px 0' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.95rem', opacity: 0.85, lineHeight: 1.5, margin: 0 }}>
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      );

    case 'quote':
      return (
        <div
          style={{
            ...base,
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <BackgroundDecor />
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.2, scale: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              fontSize: '180px',
              lineHeight: 0.5,
              fontFamily: 'Georgia, serif',
              marginBottom: '20px',
            }}
          >
            ״
          </motion.div>
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{
              fontSize: 'clamp(1.6rem, 3vw, 2.5rem)',
              lineHeight: 1.4,
              fontWeight: 300,
              fontStyle: 'italic',
              margin: '0 0 30px 0',
              maxWidth: '900px',
            }}
          >
            {slide.quote}
          </motion.blockquote>
          {slide.author && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              style={{ fontSize: '1.1rem', opacity: 0.75, letterSpacing: '1px' }}
            >
              — {slide.author}
            </motion.div>
          )}
        </div>
      );

    case 'cta':
      return (
        <div
          style={{
            ...base,
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <BackgroundDecor />
          {slide.icon && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              style={{ fontSize: '80px', marginBottom: '20px' }}
            >
              {slide.icon}
            </motion.div>
          )}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 900,
              margin: '0 0 20px 0',
              lineHeight: 1.1,
            }}
          >
            {slide.title}
          </motion.h2>
          {slide.subtitle && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{
                fontSize: '1.4rem',
                opacity: 0.9,
                margin: '0 0 40px 0',
                maxWidth: '700px',
                lineHeight: 1.5,
              }}
            >
              {slide.subtitle}
            </motion.p>
          )}
          {slide.cta && (
            <motion.a
              href={slide.cta.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              style={{
                display: 'inline-block',
                padding: '20px 50px',
                background: 'white',
                color: '#667eea',
                fontSize: '1.3rem',
                fontWeight: 800,
                borderRadius: '100px',
                textDecoration: 'none',
                boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
              }}
            >
              {slide.cta.label}
            </motion.a>
          )}
          {slide.contact && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              style={{
                marginTop: '50px',
                display: 'flex',
                gap: '30px',
                justifyContent: 'center',
                flexWrap: 'wrap',
                fontSize: '1rem',
                opacity: 0.9,
              }}
            >
              {slide.contact.map((c, i) => (
                <span key={i}>{c}</span>
              ))}
            </motion.div>
          )}
        </div>
      );

    default:
      return (
        <div style={{ ...base, justifyContent: 'center', alignItems: 'center' }}>
          <h2 style={{ fontSize: '3rem' }}>{slide.title}</h2>
        </div>
      );
  }
}

function BackgroundDecor() {
  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: '-100px',
          left: '-100px',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-150px',
          right: '-150px',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
    </>
  );
}
