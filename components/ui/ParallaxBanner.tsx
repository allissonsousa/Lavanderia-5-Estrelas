"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ParallaxBannerProps = {
  image: string;
  overlay?: string;
  eyebrow: string;
  title: ReactNode;
  text: string;
  children?: ReactNode;
};

export default function ParallaxBanner({ image, overlay, eyebrow, title, text, children }: ParallaxBannerProps) {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const el = bgRef.current;
      ticking = false;
      if (!el) return;

      const parent = el.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();

      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * 0.28;
        el.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="parallax-banner">
      <div
        ref={bgRef}
        className="parallax-bg"
        style={{
          backgroundImage: `${overlay ?? "linear-gradient(rgba(13,32,41,.62), rgba(0,144,184,.45))"}, url('${image}')`,
        }}
      />
      <div className="parallax-content">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{text}</p>
        {children && <div className="parallax-actions">{children}</div>}
      </div>
    </div>
  );
}
