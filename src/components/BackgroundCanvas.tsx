import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speed: number;
  windDrift: number;
  angle: number;
  angleSpeed: number;
  opacity: number;
}

export function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    
    // Explicitly set dimensions to match the window viewport size
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Density config - 200 snowflakes distributed across the full canvas area
    const snowflakesCount = 200;
    const snowflakes: Snowflake[] = [];

    // Mouse boundaries
    const mouse = {
      x: -9999,
      y: -9999,
      radius: 140,
    };

    // Initialize snowflakes across the entire width and height range
    for (let i = 0; i < snowflakesCount; i++) {
      const radius = Math.random() * 2.2 + 1.2; // 1.2px to 3.4px
      snowflakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: radius,
        speed: radius * 0.35 + 0.15,
        windDrift: Math.random() * 0.35 + 0.15,
        angle: Math.random() * Math.PI * 2,
        angleSpeed: Math.random() * 0.015 + 0.005,
        opacity: Math.random() * 0.55 + 0.35, // bright opacity (0.35 to 0.9)
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      const newWidth = window.innerWidth;
      const newHeight = window.innerHeight;
      
      // Scale coordinates proportionally to distribute snow uniformly screen-wide
      snowflakes.forEach(flake => {
        flake.x = (flake.x / width) * newWidth;
        flake.y = (flake.y / height) * newHeight;
      });

      width = canvas.width = newWidth;
      height = canvas.height = newHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Initial resize run to guarantee alignment at mount time
    handleResize();

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw and update each snowflake
      snowflakes.forEach((flake) => {
        // Fall movement
        flake.y += flake.speed;
        // Swaying drift (sine wobble)
        flake.angle += flake.angleSpeed;
        flake.x += Math.sin(flake.angle) * flake.windDrift;

        // Mouse wind push effect
        if (mouse.x !== -9999) {
          const dx = flake.x - mouse.x;
          const dy = flake.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            const angle = Math.atan2(dy, dx);
            flake.x += Math.cos(angle) * force * 2.0;
            flake.y += Math.sin(angle) * force * 0.5;
          }
        }

        // Draw snowflake circle
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.fill();

        // Wrap snowflake around on boundaries
        if (flake.y > height + 10) {
          flake.y = -10;
          flake.x = Math.random() * width;
          flake.angle = Math.random() * Math.PI * 2;
        }
        if (flake.x > width + 10) {
          flake.x = -10;
        } else if (flake.x < -10) {
          flake.x = width + 10;
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        margin: 0,
        padding: 0,
        zIndex: -1,
        pointerEvents: 'none',
      }}
    />
  );
}
