// js/background.js
(function() {
    const canvas = document.getElementById('lms-bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;
    
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    
    window.addEventListener('resize', () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
    });

    // Helper: Rounded Rectangle
    function drawRoundedRect(c, x, y, w, h, r) {
        c.beginPath();
        c.moveTo(x + r, y);
        c.lineTo(x + w - r, y);
        c.quadraticCurveTo(x + w, y, x + w, y + r);
        c.lineTo(x + w, y + h - r);
        c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        c.lineTo(x + r, y + h);
        c.quadraticCurveTo(x, y + h, x, y + h - r);
        c.lineTo(x, y + r);
        c.quadraticCurveTo(x, y, x + r, y);
        c.closePath();
    }

    // 1. Parallax Dust Particles Definition
    const particles = [];
    const particleCount = 70;
    for (let i = 0; i < particleCount; i++) {
        // Depth layers: 0 (background, small/slow), 1 (midground), 2 (foreground, blurred/fast)
        const depth = Math.floor(Math.random() * 3);
        let size, speedY, speedX, alpha, blur;
        
        if (depth === 0) {
            size = Math.random() * 0.8 + 0.4;
            speedY = -(Math.random() * 0.08 + 0.03);
            speedX = (Math.random() * 0.06 - 0.03);
            alpha = Math.random() * 0.25 + 0.1;
            blur = 0;
        } else if (depth === 1) {
            size = Math.random() * 1.2 + 0.8;
            speedY = -(Math.random() * 0.16 + 0.08);
            speedX = (Math.random() * 0.12 - 0.06);
            alpha = Math.random() * 0.35 + 0.15;
            blur = 0;
        } else {
            size = Math.random() * 2.2 + 1.8;
            speedY = -(Math.random() * 0.32 + 0.18);
            speedX = (Math.random() * 0.2 - 0.1);
            alpha = Math.random() * 0.18 + 0.06;
            blur = 3; // For soft focus
        }
        
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size, speedY, speedX, alpha, blur, depth,
            pulseSpeed: Math.random() * 0.015 + 0.005,
            pulsePhase: Math.random() * Math.PI
        });
    }

    // 2. Blurred Light Blooms (Cyan and Electric Blue)
    const blooms = [
        { x: width * 0.78, y: height * 0.22, rx: 0.12, ry: 0.16, baseRadius: 280, colorDark: 'rgba(6, 182, 212, 0.12)', colorLight: 'rgba(6, 182, 212, 0.035)', angle: 0, speed: 0.0004 },
        { x: width * 0.18, y: height * 0.78, rx: 0.15, ry: 0.12, baseRadius: 250, colorDark: 'rgba(37, 99, 235, 0.1)', colorLight: 'rgba(37, 99, 235, 0.028)', angle: Math.PI, speed: 0.0003 },
        { x: width * 0.55, y: height * 0.45, rx: 0.22, ry: 0.2, baseRadius: 200, colorDark: 'rgba(124, 92, 252, 0.08)', colorLight: 'rgba(124, 92, 252, 0.02)', angle: Math.PI / 2, speed: 0.0005 }
    ];

    // 3. Translucent Floating Frosted Glass Panels
    const glassPanels = [
        { x: width * 0.15, y: height * 0.25, w: 260, h: 180, angle: 0.08, vx: 0.02, vy: -0.01, speedAngle: 0.0001 },
        { x: width * 0.78, y: height * 0.65, w: 220, h: 140, angle: -0.06, vx: -0.015, vy: 0.015, speedAngle: -0.00012 }
    ];

    // 4. Ghosted Ambient Watermarks (LMS Outlines)
    const watermarks = [
        { type: 'calendar', x: width * 0.15, y: height * 0.58, size: 38, angle: 0.1, speedAngle: 0.0001, vx: 0.03, vy: -0.02 },
        { type: 'clock', x: width * 0.82, y: height * 0.28, size: 34, angle: -0.15, speedAngle: -0.00008, vx: -0.02, vy: 0.03 },
        { type: 'checkmark', x: width * 0.65, y: height * 0.8, size: 35, angle: 0.05, speedAngle: 0.00012, vx: -0.025, vy: -0.015 },
        { type: 'page', x: width * 0.32, y: height * 0.24, size: 36, angle: -0.08, speedAngle: -0.0001, vx: 0.02, vy: 0.02 },
        { type: 'arrow', x: width * 0.48, y: height * 0.72, size: 32, angle: 0.2, speedAngle: 0.00015, vx: 0.018, vy: -0.025 }
    ];

    // Watermark Draw Helpers
    function drawCalendarWatermark(c, x, y, size, color, alpha) {
        c.save();
        c.strokeStyle = color;
        c.globalAlpha = alpha;
        c.lineWidth = 1.0;
        
        drawRoundedRect(c, x - size/2, y - size/2, size, size, 4);
        c.stroke();
        
        c.beginPath();
        c.moveTo(x - size/2, y - size/6);
        c.lineTo(x + size/2, y - size/6);
        c.stroke();
        
        c.beginPath();
        c.arc(x - size/4, y - size/2, 1, 0, Math.PI*2);
        c.arc(x + size/4, y - size/2, 1, 0, Math.PI*2);
        c.stroke();
        
        c.fillStyle = color;
        const d = size / 4;
        c.beginPath();
        for (let r = 0; r < 2; r++) {
            for (let col = -1; col <= 1; col++) {
                c.arc(x + col * d, y + r * d + d/3, 0.8, 0, Math.PI*2);
            }
        }
        c.fill();
        c.restore();
    }

    function drawClockWatermark(c, x, y, size, color, alpha) {
        c.save();
        c.strokeStyle = color;
        c.globalAlpha = alpha;
        c.lineWidth = 1.0;
        
        c.beginPath();
        c.arc(x, y, size/2, 0, Math.PI*2);
        c.stroke();
        
        c.beginPath();
        c.arc(x, y, 1, 0, Math.PI*2);
        c.fillStyle = color;
        c.fill();
        
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + size * 0.15, y - size * 0.15);
        c.moveTo(x, y);
        c.lineTo(x, y + size * 0.22);
        c.stroke();
        c.restore();
    }

    function drawCheckmarkWatermark(c, x, y, size, color, alpha) {
        c.save();
        c.strokeStyle = color;
        c.globalAlpha = alpha;
        c.lineWidth = 1.0;
        
        c.beginPath();
        c.arc(x, y, size/2, 0, Math.PI*2);
        c.stroke();
        
        c.beginPath();
        c.moveTo(x - size * 0.18, y);
        c.lineTo(x - size * 0.04, y + size * 0.14);
        c.lineTo(x + size * 0.18, y - size * 0.14);
        c.stroke();
        c.restore();
    }

    function drawPageWatermark(c, x, y, size, color, alpha) {
        c.save();
        c.strokeStyle = color;
        c.globalAlpha = alpha;
        c.lineWidth = 1.0;
        
        const w = size * 0.78;
        const h = size;
        drawRoundedRect(c, x - w/2, y - h/2, w, h, 3);
        c.stroke();
        
        c.beginPath();
        c.moveTo(x - w * 0.3, y - h * 0.22);
        c.lineTo(x + w * 0.3, y - h * 0.22);
        c.moveTo(x - w * 0.3, y);
        c.lineTo(x + w * 0.1, y);
        c.moveTo(x - w * 0.3, y + h * 0.22);
        c.lineTo(x + w * 0.2, y + h * 0.22);
        c.stroke();
        c.restore();
    }

    function drawArrowWatermark(c, x, y, size, color, alpha) {
        c.save();
        c.strokeStyle = color;
        c.globalAlpha = alpha;
        c.lineWidth = 1.0;
        
        c.beginPath();
        c.arc(x, y + size/2, size, -Math.PI*0.7, -Math.PI*0.3);
        c.stroke();
        
        const arrowX = x + size * Math.cos(-Math.PI*0.3);
        const arrowY = y + size/2 + size * Math.sin(-Math.PI*0.3);
        
        c.fillStyle = color;
        c.beginPath();
        c.moveTo(arrowX - 4, arrowY);
        c.lineTo(arrowX + 2, arrowY - 2);
        c.lineTo(arrowX, arrowY + 4);
        c.closePath();
        c.fill();
        c.restore();
    }

    let gridPhase = 0;
    let wavePhase = 0;

    // Animation Loop
    function animate() {
        requestAnimationFrame(animate);
        
        // Detect current theme
        const theme = document.documentElement.getAttribute('data-theme') || 'dark';
        const isDark = theme === 'dark';
        
        // 1. Draw Deep Base Gradient & Center-Bottom Stage Glow
        if (isDark) {
            // Base Navy to Midnight gradient
            ctx.fillStyle = '#02030a';
            ctx.fillRect(0, 0, width, height);
            
            const linearBase = ctx.createLinearGradient(0, 0, 0, height);
            linearBase.addColorStop(0, '#02030a');
            linearBase.addColorStop(1, '#060818');
            ctx.fillStyle = linearBase;
            ctx.fillRect(0, 0, width, height);
            
            // Bottom-center stage lighting glow
            const stageGlow = ctx.createRadialGradient(width * 0.5, height * 0.95, 0, width * 0.5, height * 0.95, height * 0.6);
            stageGlow.addColorStop(0, 'rgba(14, 24, 60, 0.65)');
            stageGlow.addColorStop(0.5, 'rgba(6, 9, 26, 0.25)');
            stageGlow.addColorStop(1, 'rgba(2, 2, 8, 0)');
            ctx.fillStyle = stageGlow;
            ctx.fillRect(0, 0, width, height);
        } else {
            ctx.fillStyle = '#f4f6fa';
            ctx.fillRect(0, 0, width, height);
            
            const linearBase = ctx.createLinearGradient(0, 0, 0, height);
            linearBase.addColorStop(0, '#f4f6fa');
            linearBase.addColorStop(1, '#eef2f7');
            ctx.fillStyle = linearBase;
            ctx.fillRect(0, 0, width, height);
            
            const stageGlow = ctx.createRadialGradient(width * 0.5, height * 0.95, 0, width * 0.5, height * 0.95, height * 0.6);
            stageGlow.addColorStop(0, 'rgba(124, 92, 252, 0.055)');
            stageGlow.addColorStop(1, 'rgba(240, 244, 255, 0)');
            ctx.fillStyle = stageGlow;
            ctx.fillRect(0, 0, width, height);
        }
        
        // 2. Draw Blurred Light Blooms (Cyan/Electric Blue)
        blooms.forEach(o => {
            o.angle += o.speed;
            const ox = o.x + Math.cos(o.angle) * width * o.rx;
            const oy = o.y + Math.sin(o.angle) * height * o.ry;
            const radius = o.baseRadius + Math.sin(o.angle * 2.2) * 25;
            
            const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, radius);
            const color = isDark ? o.colorDark : o.colorLight;
            grad.addColorStop(0, color);
            grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(ox, oy, radius, 0, Math.PI * 2);
            ctx.fill();
        });
        
        // 3. Draw Perspective Receding Grid
        gridPhase = (gridPhase + 0.12) % 100;
        ctx.save();
        ctx.lineWidth = 1.0;
        
        const vanishingX = width * 0.5;
        const vanishingY = height * 0.32;
        
        // Perspective Horizontal Lines
        const lineCount = 18;
        for (let i = 0; i < lineCount; i++) {
            const k = (i + gridPhase / 100) / lineCount;
            const y = vanishingY + Math.pow(k, 2.5) * (height - vanishingY);
            const opacity = Math.pow(k, 1.8) * (isDark ? 0.08 : 0.05);
            ctx.strokeStyle = isDark ? `rgba(59, 130, 246, ${opacity})` : `rgba(99, 102, 241, ${opacity * 0.65})`;
            
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }
        
        // Perspective Radial Lines
        const pLineCount = 28;
        for (let i = 0; i <= pLineCount; i++) {
            const ratio = i / pLineCount;
            const bottomX = (ratio - 0.5) * width * 2.8 + vanishingX;
            const opacity = isDark ? 0.055 : 0.035;
            ctx.strokeStyle = isDark ? `rgba(59, 130, 246, ${opacity})` : `rgba(99, 102, 241, ${opacity * 0.65})`;
            
            ctx.beginPath();
            ctx.moveTo(vanishingX, vanishingY);
            ctx.lineTo(bottomX, height);
            ctx.stroke();
        }
        
        // Pulsing circuit-like node intersections
        const pulseTime = Date.now() * 0.0012;
        ctx.fillStyle = isDark ? '#3b82f6' : '#7c5cfc';
        
        const intersectionPoints = [
            { rx: 0.32, ry: 0.5 },
            { rx: 0.68, ry: 0.5 },
            { rx: 0.22, ry: 0.72 },
            { rx: 0.78, ry: 0.72 },
            { rx: 0.42, ry: 0.8 },
            { rx: 0.58, ry: 0.8 },
            { rx: 0.15, ry: 0.92 },
            { rx: 0.85, ry: 0.92 }
        ];
        
        intersectionPoints.forEach((pt, idx) => {
            const y = vanishingY + pt.ry * (height - vanishingY);
            const x = vanishingX + (pt.rx - 0.5) * width * (1 + pt.ry * 1.6);
            
            const pulse = 1.0 + 0.4 * Math.sin(pulseTime + idx * 0.7);
            const opacity = (isDark ? 0.04 : 0.02) + (isDark ? 0.07 : 0.04) * (0.5 + 0.5 * Math.sin(pulseTime + idx * 0.7));
            
            ctx.save();
            ctx.globalAlpha = opacity;
            ctx.beginPath();
            ctx.arc(x, y, 2.5 * pulse, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
        ctx.restore();
        
        // 4. Draw Floating Frosted Glass Panels
        glassPanels.forEach(p => {
            p.angle += p.speedAngle;
            p.x += p.vx;
            p.y += p.vy;
            
            if (p.x < p.w/2 || p.x > width - p.w/2) p.vx *= -1;
            if (p.y < p.h/2 || p.y > height - p.h/2) p.vy *= -1;
            
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            
            ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.007)' : 'rgba(255, 255, 255, 0.22)';
            ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.022)' : 'rgba(255, 255, 255, 0.12)';
            ctx.lineWidth = 1.0;
            
            ctx.shadowColor = isDark ? 'rgba(99, 102, 241, 0.04)' : 'rgba(99, 102, 241, 0.02)';
            ctx.shadowBlur = 12;
            
            drawRoundedRect(ctx, -p.w/2, -p.h/2, p.w, p.h, 10);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        });
        
        // 5. Draw Faint Ambient Watermarks (LMS Outlines)
        const watermarkColor = isDark ? '#3b82f6' : '#7c5cfc';
        const watermarkAlpha = isDark ? 0.038 : 0.022;
        
        watermarks.forEach(w => {
            w.angle += w.speedAngle;
            w.x += w.vx;
            w.y += w.vy;
            
            if (w.x < w.size || w.x > width - w.size) w.vx *= -1;
            if (w.y < w.size || w.y > height - w.size) w.vy *= -1;
            
            ctx.save();
            ctx.translate(w.x, w.y);
            ctx.rotate(w.angle);
            ctx.translate(-w.x, -w.y);
            
            if (w.type === 'calendar') {
                drawCalendarWatermark(ctx, w.x, w.y, w.size, watermarkColor, watermarkAlpha);
            } else if (w.type === 'clock') {
                drawClockWatermark(ctx, w.x, w.y, w.size, watermarkColor, watermarkAlpha);
            } else if (w.type === 'checkmark') {
                drawCheckmarkWatermark(ctx, w.x, w.y, w.size, watermarkColor, watermarkAlpha);
            } else if (w.type === 'page') {
                drawPageWatermark(ctx, w.x, w.y, w.size, watermarkColor, watermarkAlpha);
            } else if (w.type === 'arrow') {
                drawArrowWatermark(ctx, w.x, w.y, w.size, watermarkColor, watermarkAlpha);
            }
            ctx.restore();
        });
        
        // 6. Draw Lower Edge wave ribbons
        wavePhase += 0.0035;
        
        // Bottom Ribbon 1
        const ribbonGrad1 = ctx.createLinearGradient(0, height * 0.75, 0, height);
        ribbonGrad1.addColorStop(0, isDark ? 'rgba(59, 130, 246, 0.038)' : 'rgba(99, 102, 241, 0.015)');
        ribbonGrad1.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.fillStyle = ribbonGrad1;
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 15) {
            const y = height - 100 + Math.sin(x * 0.0018 + wavePhase) * 28 + Math.cos(x * 0.0009 - wavePhase) * 12;
            ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fill();
        
        // Bottom Ribbon 2
        const ribbonGrad2 = ctx.createLinearGradient(0, height * 0.82, 0, height);
        ribbonGrad2.addColorStop(0, isDark ? 'rgba(124, 92, 252, 0.045)' : 'rgba(124, 92, 252, 0.02)');
        ribbonGrad2.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.fillStyle = ribbonGrad2;
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 15) {
            const y = height - 75 + Math.sin(x * 0.0014 - wavePhase * 1.1) * 22 + Math.cos(x * 0.0022 + wavePhase * 0.75) * 8;
            ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fill();
        
        // 7. Update and Draw Parallax Particles (Light Dust)
        particles.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.pulsePhase += p.pulseSpeed;
            if (p.y < 0) p.y = height;
            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            
            const currentAlpha = p.alpha * (0.6 + 0.4 * Math.sin(p.pulsePhase));
            
            ctx.save();
            if (p.blur > 0) {
                // Foreground soft-focus dust
                ctx.shadowColor = isDark ? 'rgba(99, 102, 241, 0.25)' : 'rgba(124, 92, 252, 0.15)';
                ctx.shadowBlur = p.blur;
            }
            ctx.fillStyle = isDark ? `rgba(99, 102, 241, ${currentAlpha})` : `rgba(124, 92, 252, ${currentAlpha * 0.42})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
    }
    
    // Start animation loop
    animate();
})();
