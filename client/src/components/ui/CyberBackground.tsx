import { useEffect, useRef } from 'react';
import { themeColor, themeRgb } from '@/lib/theme';

// Water background: the page sits on a water surface. Moving the mouse (or a finger)
// makes ripples that spread, bounce and fade; an occasional small drop keeps it alive.
// Also: depth gradient, rising bubbles, and a soft glow that follows the mouse (desktop).
// All colors come from the palette in index.css via themeColor() / themeRgb().
export default function CyberBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        const isMobile = width < 768;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const mouse = { x: width / 2, y: height / 2 };

        const colors = {
            page: themeColor("page"),
            surface: themeColor("panel", 0.55), // lighter water near the top
            deep: "rgba(0, 0, 0, 0.35)",          // darker water near the bottom
            glow: themeColor("brand", 0.06),
            glowClear: themeColor("brand", 0),
            bubbleFill: themeColor("sun", 0.18),
            bubbleRim: themeColor("sun", 0.55),
            bubbleShine: themeColor("sun", 0.8),
        };
        const [lightR, lightG, lightB] = themeRgb("brand"); // ripple highlights

        // --- RIPPLES ---
        // Classic two-buffer wave simulation on a low-resolution grid, scaled up smoothly.
        const CELL = isMobile ? 5 : 4;   // screen pixels per grid cell (bigger = cheaper)
        const DAMPING = 0.965;           // how fast ripples fade (closer to 1 = longer)
        const HIGHLIGHT = 0.9;           // ripple brightness
        const SHADOW = 0.7;              // ripple trough darkness
        let gw = 0, gh = 0;
        let cur = new Float32Array(0);
        let prev = new Float32Array(0);
        const rippleCanvas = document.createElement('canvas');
        const rippleCtx = rippleCanvas.getContext('2d')!;
        let rippleImage: ImageData | null = null;
        let rippleActive = false;

        const setupGrid = () => {
            gw = Math.ceil(width / CELL) + 2;
            gh = Math.ceil(height / CELL) + 2;
            cur = new Float32Array(gw * gh);
            prev = new Float32Array(gw * gh);
            rippleCanvas.width = gw;
            rippleCanvas.height = gh;
            rippleImage = rippleCtx.createImageData(gw, gh);
        };

        const disturb = (px: number, py: number, radius: number, strength: number) => {
            const cx = Math.round(px / CELL) + 1;
            const cy = Math.round(py / CELL) + 1;
            for (let dy = -radius; dy <= radius; dy++) {
                for (let dx = -radius; dx <= radius; dx++) {
                    const x = cx + dx, y = cy + dy;
                    if (x < 1 || y < 1 || x >= gw - 1 || y >= gh - 1) continue;
                    const d = Math.sqrt(dx * dx + dy * dy);
                    if (d > radius) continue;
                    cur[y * gw + x] += strength * (1 - d / radius);
                }
            }
            rippleActive = true;
        };

        // Returns false when the water is calm, so drawing can be skipped.
        const stepRipples = (): boolean => {
            let energy = 0;
            for (let y = 1; y < gh - 1; y++) {
                for (let x = 1; x < gw - 1; x++) {
                    const i = y * gw + x;
                    const v = ((cur[i - 1] + cur[i + 1] + cur[i - gw] + cur[i + gw]) / 2 - prev[i]) * DAMPING;
                    prev[i] = v;
                    energy += v < 0 ? -v : v;
                }
            }
            const tmp = prev; prev = cur; cur = tmp;
            return energy > gw * gh * 0.002;
        };

        const drawRipples = () => {
            if (!rippleImage) return;
            const data = rippleImage.data;
            for (let y = 1; y < gh - 1; y++) {
                for (let x = 1; x < gw - 1; x++) {
                    const i = y * gw + x;
                    // Slope of the surface: lit on one side, shaded on the other
                    const s = (cur[i - 1] - cur[i + 1]) + (cur[i - gw] - cur[i + gw]);
                    const p = i * 4;
                    if (s > 0) {
                        data[p] = lightR; data[p + 1] = lightG; data[p + 2] = lightB;
                        data[p + 3] = Math.min(255, s * HIGHLIGHT);
                    } else {
                        data[p] = 0; data[p + 1] = 0; data[p + 2] = 0;
                        data[p + 3] = Math.min(255, -s * SHADOW);
                    }
                }
            }
            rippleCtx.putImageData(rippleImage, 0, 0);
            ctx.imageSmoothingEnabled = true;
            ctx.drawImage(rippleCanvas, -CELL, -CELL, gw * CELL, gh * CELL);
        };

        // --- BUBBLES (fewer on mobile) ---
        type Bubble = { x: number; y: number; r: number; speed: number; phase: number; wobble: number };
        const makeBubble = (startAnywhere: boolean): Bubble => ({
            x: Math.random() * width,
            y: startAnywhere ? Math.random() * height : height + 10,
            r: Math.random() < 0.8 ? Math.random() * 1.6 + 0.6 : Math.random() * 2.5 + 2.2, // mostly small, a few bigger
            speed: Math.random() * 0.45 + 0.2,
            phase: Math.random() * Math.PI * 2,
            wobble: Math.random() * 0.6 + 0.2,
        });
        const bubbles: Bubble[] = Array.from({ length: isMobile ? 35 : 80 }, () => makeBubble(true));

        let depthGradient: CanvasGradient;
        let frameId = 0;
        let started = false;
        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            depthGradient = ctx.createLinearGradient(0, 0, 0, height);
            depthGradient.addColorStop(0, colors.surface);
            depthGradient.addColorStop(0.55, "rgba(0, 0, 0, 0)");
            depthGradient.addColorStop(1, colors.deep);
            setupGrid();
            // With reduced motion the scene is drawn once, so redraw it after a resize
            if (reduceMotion && started) frameId = requestAnimationFrame(render);
        };

        // Stir the water along the path between pointer positions so fast moves leave a smooth wake
        let lastPointer: { x: number; y: number } | null = null;
        const stir = (x: number, y: number) => {
            if (reduceMotion) return;
            if (lastPointer) {
                const dx = x - lastPointer.x, dy = y - lastPointer.y;
                const steps = Math.min(8, Math.ceil(Math.hypot(dx, dy) / (CELL * 3)));
                for (let k = 1; k <= steps; k++) {
                    disturb(lastPointer.x + (dx * k) / steps, lastPointer.y + (dy * k) / steps, 3, 90);
                }
            } else {
                disturb(x, y, 3, 90);
            }
            lastPointer = { x, y };
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
            stir(e.clientX, e.clientY);
        };
        const handleMouseLeave = () => { lastPointer = null; };
        const handleTouchMove = (e: TouchEvent) => {
            const touch = e.touches[0];
            if (touch) stir(touch.clientX, touch.clientY);
        };
        const handleTouchEnd = () => { lastPointer = null; };

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseleave', handleMouseLeave);
        window.addEventListener('touchstart', handleTouchMove, { passive: true });
        window.addEventListener('touchmove', handleTouchMove, { passive: true });
        window.addEventListener('touchend', handleTouchEnd);
        handleResize();

        let nextDrop = 0;
        const render = (timeMs: number) => {
            const t = timeMs / 1000;

            // 1. Water color, lighter at the top and darker at the bottom
            ctx.fillStyle = colors.page;
            ctx.fillRect(0, 0, width, height);
            ctx.fillStyle = depthGradient;
            ctx.fillRect(0, 0, width, height);

            // 2. Ripples on the surface
            if (!reduceMotion) {
                if (t > nextDrop) {
                    // A small random drop every few seconds so the water looks alive
                    disturb(Math.random() * width, Math.random() * height, 2, 60);
                    nextDrop = t + 2 + Math.random() * 3;
                }
                if (rippleActive) {
                    rippleActive = stepRipples();
                    drawRipples();
                }
            }

            // 3. Glow (follows the mouse on desktop, fixed in the center on mobile)
            const glowX = isMobile ? width / 2 : mouse.x;
            const glowY = isMobile ? height / 2 : mouse.y;
            const glowRadius = isMobile ? 300 : 400;
            const glow = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, glowRadius);
            glow.addColorStop(0, colors.glow);
            glow.addColorStop(1, colors.glowClear);
            ctx.fillStyle = glow;
            ctx.fillRect(0, 0, width, height);

            // 4. Bubbles rising and wobbling side to side
            for (let i = 0; i < bubbles.length; i++) {
                const b = bubbles[i];
                const x = b.x + Math.sin(t * 1.5 + b.phase) * b.wobble * 6;

                ctx.beginPath();
                ctx.arc(x, b.y, b.r, 0, Math.PI * 2);
                ctx.fillStyle = colors.bubbleFill;
                ctx.fill();
                if (b.r > 1.8) {
                    // Bigger bubbles get a rim and a small shine, like real bubbles
                    ctx.strokeStyle = colors.bubbleRim;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.arc(x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.25, 0, Math.PI * 2);
                    ctx.fillStyle = colors.bubbleShine;
                    ctx.fill();
                }

                if (!reduceMotion) {
                    b.y -= b.speed;
                    if (b.y < -10) bubbles[i] = makeBubble(false);
                }
            }

            if (!reduceMotion) frameId = requestAnimationFrame(render);
        };

        started = true;
        frameId = requestAnimationFrame(render);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
            window.removeEventListener('touchstart', handleTouchMove);
            window.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('touchend', handleTouchEnd);
            cancelAnimationFrame(frameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full pointer-events-none z-0"
        />
    );
}
