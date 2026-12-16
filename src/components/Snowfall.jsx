import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '../ThemeContext';

function naturalDistribution() {
  const r = Math.random();
  if (r < 0.3) return 0.1 + Math.random() * 0.3;
  if (r < 0.9) return 0.5 + Math.random() * 1.0;
  return 1.6 + Math.random() * 1.4;
}

export default function Snowfall({
  count = 100,
  minRadius = 1,
  maxRadius = 4,
  minSpeed = 0.5,
  maxSpeed = 2,
  wind = 0.5,
}) {
  const canvasRef = useRef(null);
  const { theme } = useTheme() || { theme: 'dark' };
  const reduceMotion = useReducedMotion();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const snowflakesRef = useRef([]);
  const animationFrameRef = useRef(0);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const initSnowflakes = (width, height) => {
      const snowflakes = [];
      const adjustedCount = Math.min(count, Math.floor((width * height) / 10000));

      for (let i = 0; i < adjustedCount; i++) {
        snowflakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: minRadius + Math.random() * (maxRadius - minRadius),
          speed: minSpeed + Math.random() * (maxSpeed - minSpeed),
          opacity: 0.25 + Math.random() * 0.6,
          wind: (Math.random() - 0.5) * wind * 0.5,
          amplitude: naturalDistribution(),
          frequency: 0.001 + Math.random() * 0.008,
          angle: Math.random() * Math.PI * 2,
        });
      }

      snowflakesRef.current = snowflakes;
    };

    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      setDimensions({ width, height });
      initSnowflakes(width, height);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [count, minRadius, maxRadius, minSpeed, maxSpeed, wind, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const canvas = canvasRef.current;
    if (!canvas || dimensions.width === 0 || dimensions.height === 0) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const snowColor =
      theme === 'dark' ? 'rgba(255, 255, 255,' : 'rgba(148, 168, 198,';

    const animate = () => {
      ctx.clearRect(0, 0, dimensions.width, dimensions.height);

      snowflakesRef.current.forEach((flake) => {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${snowColor} ${flake.opacity})`;
        ctx.fill();

        flake.y += flake.speed;
        flake.angle += flake.frequency;
        flake.x += flake.wind + Math.sin(flake.angle) * flake.amplitude;

        if (flake.y > dimensions.height) {
          flake.y = -flake.radius;
          flake.x = Math.random() * dimensions.width;
          flake.amplitude = naturalDistribution();
          flake.frequency = 0.001 + Math.random() * 0.008;
        }

        if (flake.x > dimensions.width) {
          flake.x = 0;
        } else if (flake.x < 0) {
          flake.x = dimensions.width;
        }
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [dimensions, theme, reduceMotion]);

  if (reduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 40,
      }}
    />
  );
}
