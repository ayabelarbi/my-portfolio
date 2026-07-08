import React, { useEffect, useRef } from 'react';
import { Div } from './HeroBgAnimationStyle';

const DARK_BG = '#191924';
const LIGHT_BG = '#f0f0f0';

const HeroBgAnimation = ({ darkMode }) => {
  const canvasRef = useRef(null);
  const darkModeRef = useRef(darkMode);

  useEffect(() => {
    darkModeRef.current = darkMode;
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      const bg = darkMode ? DARK_BG : LIGHT_BG;
      ctx.fillStyle = bg;
      ctx.globalAlpha = 1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  }, [darkMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    let columns, drops, fontSize;
    let lastWidth = 0;

    const resize = () => {
      const w = canvas.parentElement.offsetWidth;
      const h = canvas.parentElement.offsetHeight;

      const widthChanged = w !== lastWidth;
      lastWidth = w;

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      fontSize = 15;
      const newColumns = Math.floor(w / fontSize);

      if (widthChanged || !drops) {
        columns = newColumns;
        drops = Array.from({ length: columns }, () => Math.random() * -(h / fontSize));
      } else {
        columns = newColumns;
      }

      const bg = darkModeRef.current ? DARK_BG : LIGHT_BG;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
    };
    resize();
    window.addEventListener('resize', resize);

    const darkColors = ['#854CE6', '#a855f7', '#c084fc', '#d8b4fe', '#13ADC7'];
    const lightColors = ['#be1adb', '#854CE6', '#a855f7', '#7c3aed', '#6d28d9'];

    let animId;
    let last = 0;
    const interval = 45;

    const draw = (timestamp) => {
      animId = requestAnimationFrame(draw);
      if (timestamp - last < interval) return;
      last = timestamp;

      const w = canvas.parentElement.offsetWidth;
      const h = canvas.parentElement.offsetHeight;
      const isDark = darkModeRef.current;
      const colors = isDark ? darkColors : lightColors;
      const bg = isDark ? DARK_BG : LIGHT_BG;

      ctx.fillStyle = bg;
      ctx.globalAlpha = 0.06;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < columns; i++) {
        const char = Math.random() > 0.5 ? '1' : '0';
        const color = colors[Math.floor(Math.random() * colors.length)];
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.15 + Math.random() * 0.35;
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);
        ctx.globalAlpha = 1;

        if (drops[i] * fontSize > h && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += 0.4 + Math.random() * 0.4;
      }
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <Div>
      <canvas ref={canvasRef} />
    </Div>
  );
};

export default HeroBgAnimation;
