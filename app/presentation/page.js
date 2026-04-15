'use client';

import { useState, useEffect, useCallback } from 'react';

const slides = [
  {
    id: 'cover',
    bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    content: (
      <>
        <div style={{ fontSize: '6rem', marginBottom: '20px' }}>🚀</div>
        <h1 style={{ fontSize: '4.5rem', margin: '0 0 20px 0', fontWeight: 800, lineHeight: 1.1 }}>
          WebMaster Pro
        </h1>
        <p style={{ fontSize: '1.8rem', opacity: 0.95, margin: '0 0 40px 0' }}>
          פלטפורמת בניית אתרים מתקדמת עם בינה מלאכותית
        </p>
        <div style={{
          display: 'inline-block',
          padding: '12px 28px',
          borderRadius: '999px',
          background: 'rgba(255,255,255,0.15)',
          border: '1px solid rgba(255,255,255,0.3)',
          backdropFilter: 'blur(10px)',
          fontSize: '1.1rem'
        }}>
          לחץ על → כדי להתחיל
        </div>
      </>
    ),
  },
  {
    id: 'problem',
    bg: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    content: (
      <>
        <div style={{ fontSize: '5rem', marginBottom: '20px' }}>🤔</div>
        <h2 style={{ fontSize: '3.5rem', margin: '0 0 30px 0', fontWeight: 700 }}>
          הבעיה
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '20px',
          maxWidth: '1000px',
          margin: '40px auto 0',
        }}>
          {[
            { icon: '💸', text: 'בניית אתר עולה אלפי שקלים' },
            { icon: '⏰', text: 'תהליך שלוקח שבועות ארוכים' },
            { icon: '🛠️', text: 'דורש ידע טכני מתקדם' },
            { icon: '😩', text: 'התוצאה לא תמיד מקצועית' },
          ].map((item, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.15)',
              padding: '24px',
              borderRadius: '16px',
              textAlign: 'right',
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>{item.icon}</div>
              <p style={{ margin: 0, fontSize: '1.15rem', lineHeight: 1.5 }}>{item.text}</p>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: 'solution',
    bg: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    content: (
      <>
        <div style={{ fontSize: '5rem', marginBottom: '20px' }}>✨</div>
        <h2 style={{ fontSize: '3.5rem', margin: '0 0 20px 0', fontWeight: 700 }}>
          הפתרון שלנו
        </h2>
        <p style={{ fontSize: '1.6rem', maxWidth: '800px', margin: '0 auto 40px', lineHeight: 1.5, opacity: 0.95 }}>
          פלטפורמה אחת. תבניות מוכנות. עורך חכם. תוצאה מקצועית בדקות.
        </p>
        <div style={{
          display: 'flex',
          gap: '40px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginTop: '20px',
        }}>
          {[
            { num: '5', label: 'דקות לאתר מוכן' },
            { num: '0₪', label: 'להתחלה' },
            { num: '∞', label: 'אפשרויות עיצוב' },
          ].map((item, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', fontWeight: 800, lineHeight: 1 }}>{item.num}</div>
              <div style={{ fontSize: '1.1rem', opacity: 0.9, marginTop: '8px' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: 'features',
    bg: 'linear-gradient(135deg, #667eea 0%, #5b3fbf 100%)',
    content: (
      <>
        <h2 style={{ fontSize: '3.5rem', margin: '0 0 50px 0', fontWeight: 700 }}>
          מה מקבלים?
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '24px',
          maxWidth: '1100px',
          margin: '0 auto',
        }}>
          {[
            { icon: '🎨', title: '500+ תבניות', desc: 'עיצובים מקצועיים לכל תחום' },
            { icon: '🤖', title: 'AI חכם', desc: 'יצירת תוכן עם ChatGPT-4' },
            { icon: '📱', title: 'רספונסיבי', desc: 'מושלם בכל מכשיר' },
            { icon: '⚡', title: 'מהיר במיוחד', desc: 'ביצועים ברמה הגבוהה' },
            { icon: '🔒', title: 'אבטחה מלאה', desc: 'הגנה על נתוני הלקוחות' },
            { icon: '🌍', title: 'SEO מובנה', desc: 'דירוג גבוה בגוגל מהיום הראשון' },
          ].map((feat, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              padding: '28px 20px',
              borderRadius: '16px',
              backdropFilter: 'blur(10px)',
              textAlign: 'right',
            }}>
              <div style={{ fontSize: '2.8rem', marginBottom: '12px' }}>{feat.icon}</div>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '1.3rem', fontWeight: 700 }}>{feat.title}</h3>
              <p style={{ margin: 0, opacity: 0.9, fontSize: '1rem', lineHeight: 1.5 }}>{feat.desc}</p>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: 'templates',
    bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    content: (
      <>
        <h2 style={{ fontSize: '3.5rem', margin: '0 0 20px 0', fontWeight: 700 }}>
          תבניות לכל תחום
        </h2>
        <p style={{ fontSize: '1.4rem', opacity: 0.95, margin: '0 0 50px 0' }}>
          בחר את התבנית שמתאימה לעסק שלך
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '20px',
          maxWidth: '1100px',
          margin: '0 auto',
        }}>
          {[
            { icon: '💇‍♂️', name: 'מספרות' },
            { icon: '💪', name: 'מכוני כושר' },
            { icon: '⚖️', name: 'עורכי דין' },
            { icon: '📚', name: 'מורים פרטיים' },
            { icon: '🧘‍♀️', name: 'פסיכולוגים' },
            { icon: '🧘', name: 'יוגה' },
            { icon: '🍕', name: 'מסעדות' },
            { icon: '🏥', name: 'רפואה' },
          ].map((t, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.18)',
              border: '1px solid rgba(255,255,255,0.3)',
              padding: '24px 16px',
              borderRadius: '14px',
              textAlign: 'center',
              backdropFilter: 'blur(10px)',
            }}>
              <div style={{ fontSize: '2.8rem', marginBottom: '8px' }}>{t.icon}</div>
              <p style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600 }}>{t.name}</p>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: 'how',
    bg: 'linear-gradient(135deg, #2c3e50 0%, #4ca1af 100%)',
    content: (
      <>
        <h2 style={{ fontSize: '3.5rem', margin: '0 0 60px 0', fontWeight: 700 }}>
          איך זה עובד?
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '40px',
          maxWidth: '1100px',
          margin: '0 auto',
        }}>
          {[
            { num: '1', title: 'בחר תבנית', desc: 'עיין בגלריה ומצא את התבנית המושלמת' },
            { num: '2', title: 'ערוך בקלות', desc: 'התאם תוכן, צבעים ותמונות בעורך חכם' },
            { num: '3', title: 'פרסם לעולם', desc: 'לחץ על כפתור והאתר עולה לאוויר' },
          ].map((step, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{
                width: '90px',
                height: '90px',
                margin: '0 auto 20px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.15)',
                border: '2px solid rgba(255,255,255,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.5rem',
                fontWeight: 800,
              }}>
                {step.num}
              </div>
              <h3 style={{ margin: '0 0 12px 0', fontSize: '1.6rem', fontWeight: 700 }}>{step.title}</h3>
              <p style={{ margin: 0, opacity: 0.9, fontSize: '1.1rem', lineHeight: 1.6 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: 'pricing',
    bg: 'linear-gradient(135deg, #232526 0%, #414345 100%)',
    content: (
      <>
        <h2 style={{ fontSize: '3.5rem', margin: '0 0 50px 0', fontWeight: 700 }}>
          תוכניות מחיר
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '24px',
          maxWidth: '1000px',
          margin: '0 auto',
        }}>
          {[
            { name: 'חינם', price: '0₪', period: 'לתמיד', features: ['3 תבניות בסיס', 'תת-דומיין', 'תמיכה בסיסית'], featured: false },
            { name: 'מקצועי', price: '49₪', period: 'לחודש', features: ['כל התבניות', 'דומיין מותאם', 'AI מתקדם', 'תמיכה 24/7'], featured: true },
            { name: 'עסקי', price: '149₪', period: 'לחודש', features: ['ללא הגבלה', 'דומיין + אחסון', 'מנהל לקוח אישי', 'אנליטיקס מתקדם'], featured: false },
          ].map((plan, i) => (
            <div key={i} style={{
              background: plan.featured ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'rgba(255,255,255,0.08)',
              border: plan.featured ? '2px solid #fff' : '1px solid rgba(255,255,255,0.2)',
              padding: '32px 24px',
              borderRadius: '20px',
              transform: plan.featured ? 'scale(1.05)' : 'none',
              boxShadow: plan.featured ? '0 20px 50px rgba(102, 126, 234, 0.4)' : 'none',
            }}>
              <h3 style={{ margin: '0 0 12px 0', fontSize: '1.6rem', fontWeight: 700 }}>{plan.name}</h3>
              <div style={{ marginBottom: '20px' }}>
                <span style={{ fontSize: '3rem', fontWeight: 800 }}>{plan.price}</span>
                <span style={{ opacity: 0.7, marginRight: '8px' }}>/{plan.period}</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, textAlign: 'right' }}>
                {plan.features.map((f, j) => (
                  <li key={j} style={{ padding: '8px 0', fontSize: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    ✓ {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: 'cta',
    bg: 'linear-gradient(135deg, #ee0979 0%, #ff6a00 100%)',
    content: (
      <>
        <div style={{ fontSize: '6rem', marginBottom: '20px' }}>🎉</div>
        <h2 style={{ fontSize: '4rem', margin: '0 0 20px 0', fontWeight: 800 }}>
          מוכן להתחיל?
        </h2>
        <p style={{ fontSize: '1.6rem', opacity: 0.95, margin: '0 0 50px 0', maxWidth: '700px', marginInline: 'auto' }}>
          הצטרף לאלפי עסקים שבונים את הנוכחות הדיגיטלית שלהם איתנו
        </p>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="/templates"
            style={{
              padding: '20px 44px',
              fontSize: '1.3rem',
              fontWeight: 700,
              background: '#fff',
              color: '#ee0979',
              borderRadius: '999px',
              textDecoration: 'none',
              boxShadow: '0 12px 40px rgba(0,0,0,0.25)',
            }}
          >
            🎨 התחל עכשיו
          </a>
          <a
            href="/editor"
            style={{
              padding: '20px 44px',
              fontSize: '1.3rem',
              fontWeight: 700,
              background: 'transparent',
              color: '#fff',
              border: '2px solid #fff',
              borderRadius: '999px',
              textDecoration: 'none',
            }}
          >
            ✏️ נסה את העורך
          </a>
        </div>
        <p style={{ marginTop: '50px', fontSize: '1rem', opacity: 0.85 }}>
          📧 info@webmaster-pro.co.il &nbsp; • &nbsp; 📱 050-123-4567
        </p>
      </>
    ),
  },
];

export default function PresentationPage() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const total = slides.length;

  const goTo = useCallback((index) => {
    if (index < 0 || index >= total) return;
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  }, [current, total]);

  // In RTL UI, ArrowRight visually means "previous" (back), ArrowLeft means "next" (forward).
  const next = useCallback(() => goTo(Math.min(current + 1, total - 1)), [current, total, goTo]);
  const prev = useCallback(() => goTo(Math.max(current - 1, 0)), [current, goTo]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowLeft' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowRight' || e.key === 'PageUp') {
        e.preventDefault();
        prev();
      } else if (e.key === 'Home') {
        goTo(0);
      } else if (e.key === 'End') {
        goTo(total - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      } else if (e.key === 'Escape') {
        if (document.fullscreenElement) document.exitFullscreen();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [next, prev, goTo, total]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const slide = slides[current];
  const progress = ((current + 1) / total) * 100;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      direction: 'rtl',
      fontFamily: "'Heebo', sans-serif",
      overflow: 'hidden',
      color: '#fff',
      background: '#000',
    }}>
      {/* Slide */}
      <div
        key={slide.id}
        style={{
          position: 'absolute',
          inset: 0,
          background: slide.bg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px 40px',
          textAlign: 'center',
          animation: `slideIn-${direction > 0 ? 'next' : 'prev'} 0.5s cubic-bezier(0.4, 0, 0.2, 1)`,
        }}
      >
        <div style={{ width: '100%', maxWidth: '1200px' }}>
          {slide.content}
        </div>
      </div>

      {/* Top bar: progress + counter */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
      }}>
        <div style={{
          height: '4px',
          background: 'rgba(255,255,255,0.15)',
        }}>
          <div style={{
            height: '100%',
            width: `${progress}%`,
            background: '#fff',
            transition: 'width 0.4s ease',
          }} />
        </div>
      </div>

      {/* Top-left: home button (visually right in RTL... use absolute LTR positioning) */}
      <a
        href="/"
        style={{
          position: 'absolute',
          top: '20px',
          right: '24px',
          zIndex: 11,
          color: 'rgba(255,255,255,0.9)',
          textDecoration: 'none',
          fontSize: '0.95rem',
          padding: '8px 16px',
          background: 'rgba(0,0,0,0.25)',
          borderRadius: '999px',
          backdropFilter: 'blur(10px)',
        }}
      >
        ← דף הבית
      </a>

      {/* Counter */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '24px',
        zIndex: 11,
        color: 'rgba(255,255,255,0.9)',
        fontSize: '0.95rem',
        padding: '8px 16px',
        background: 'rgba(0,0,0,0.25)',
        borderRadius: '999px',
        backdropFilter: 'blur(10px)',
        fontVariantNumeric: 'tabular-nums',
        direction: 'ltr',
      }}>
        {current + 1} / {total}
      </div>

      {/* Bottom controls */}
      <div style={{
        position: 'absolute',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 11,
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        background: 'rgba(0,0,0,0.35)',
        padding: '10px 20px',
        borderRadius: '999px',
        backdropFilter: 'blur(10px)',
      }}>
        <button
          onClick={prev}
          disabled={current === 0}
          aria-label="שקופית קודמת"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#fff',
            fontSize: '1.5rem',
            cursor: current === 0 ? 'not-allowed' : 'pointer',
            opacity: current === 0 ? 0.4 : 1,
            padding: '4px 8px',
          }}
        >
          ›
        </button>

        <div style={{ display: 'flex', gap: '8px' }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`עבור לשקופית ${i + 1}`}
              style={{
                width: i === current ? '28px' : '10px',
                height: '10px',
                borderRadius: '999px',
                border: 'none',
                background: i === current ? '#fff' : 'rgba(255,255,255,0.4)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                padding: 0,
              }}
            />
          ))}
        </div>

        <button
          onClick={next}
          disabled={current === total - 1}
          aria-label="שקופית הבאה"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#fff',
            fontSize: '1.5rem',
            cursor: current === total - 1 ? 'not-allowed' : 'pointer',
            opacity: current === total - 1 ? 0.4 : 1,
            padding: '4px 8px',
          }}
        >
          ‹
        </button>

        <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.3)' }} />

        <button
          onClick={toggleFullscreen}
          aria-label="מסך מלא"
          title="מסך מלא (F)"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#fff',
            fontSize: '1.1rem',
            cursor: 'pointer',
            padding: '4px 8px',
          }}
        >
          {isFullscreen ? '⛶' : '⛶'}
        </button>
      </div>

      {/* Help hint - shown only on first slide */}
      {current === 0 && (
        <div style={{
          position: 'absolute',
          bottom: '90px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 11,
          color: 'rgba(255,255,255,0.7)',
          fontSize: '0.85rem',
          textAlign: 'center',
        }}>
          ניווט: ← → · רווח · F למסך מלא
        </div>
      )}

      <style jsx global>{`
        @keyframes slideIn-next {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideIn-prev {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        body { overflow: hidden; }
      `}</style>
    </div>
  );
}
