'use client';

import { useEffect, useRef } from 'react';

export default function ReadingProgress() {
  const ref = useRef(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current) ref.current.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div className="reading-progress" aria-hidden="true">
      <span id="readingProgress" ref={ref}></span>
    </div>
  );
}
