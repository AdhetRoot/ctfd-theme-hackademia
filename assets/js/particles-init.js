// ============================================================================
// PARTICLES-INIT.JS - CYBERPUNK CON MÚLTIPLES FORMAS
// ============================================================================

import CanvasParticles from 'canvasparticles-js';
import options from './particles-config.js';

export function initParticles() {
    const container = document.getElementById('particles-js');
    
    if (!container) {
        console.warn('Particles container not found');
        return;
    }

    try {
        const particles = new CanvasParticles('#particles-js', options);
        particles.start();
        console.log('Canvas Particles initialized successfully');
        window.__particlesInstance = particles;
    } catch (error) {
        console.error('Error initializing particles:', error);
        createFallbackParticles(container);
    }
}

// ============================================================================
// FALLBACK -MÚLTIPLES FORMAS
// ============================================================================

function createFallbackParticles(container) {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.zIndex = '0';
    canvas.style.pointerEvents = 'none';
    container.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    const particles = [];
    const numParticles = 100;
    
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }
    window.addEventListener('resize', resize);
    resize();
    
    // =========================================================================
    // CLASE PARTÍCULA CON MÚLTIPLES FORMAS
    // =========================================================================
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 1.5;
            this.vy = (Math.random() - 0.5) * 1.5;
            this.size = Math.random() * 4 + 2;
            this.green = 150 + Math.random() * 105;
            this.red = Math.random() * 30;
            this.blue = Math.random() * 30;
            this.opacity = 0.6 + Math.random() * 0.4;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.02;
            
            // Forma aleatoria: 0=círculo, 1=cuadrado, 2=triángulo, 3=estrella
            this.shape = Math.floor(Math.random() * 4);
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.rotation += this.rotationSpeed;
            
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            
            // Sombra/Glow
            ctx.shadowColor = `rgba(0, ${this.green}, 0, ${this.opacity * 0.5})`;
            ctx.shadowBlur = 15;
            
            ctx.fillStyle = `rgba(0, ${this.green}, 0, ${this.opacity})`;
            ctx.strokeStyle = `rgba(0, ${this.green}, 0, ${this.opacity * 0.5})`;
            ctx.lineWidth = 1;
            
            const s = this.size;
            
            switch(this.shape) {
                // --- CÍRCULO ---
                case 0:
                    ctx.beginPath();
                    ctx.arc(0, 0, s, 0, Math.PI * 2);
                    ctx.fill();
                    break;
                
                // --- CUADRADO ---
                case 1:
                    ctx.fillRect(-s, -s, s * 2, s * 2);
                    break;
                
                // --- TRIÁNGULO ---
                case 2:
                    ctx.beginPath();
                    ctx.moveTo(0, -s);
                    ctx.lineTo(-s, s);
                    ctx.lineTo(s, s);
                    ctx.closePath();
                    ctx.fill();
                    break;
                
                // --- ESTRELLA ---
                case 3:
                    const points = 5;
                    const outerRadius = s;
                    const innerRadius = s * 0.4;
                    ctx.beginPath();
                    for (let i = 0; i < points * 2; i++) {
                        const radius = i % 2 === 0 ? outerRadius : innerRadius;
                        const angle = (i * Math.PI) / points - Math.PI / 2;
                        const x = Math.cos(angle) * radius;
                        const y = Math.sin(angle) * radius;
                        if (i === 0) ctx.moveTo(x, y);
                        else ctx.lineTo(x, y);
                    }
                    ctx.closePath();
                    ctx.fill();
                    break;
            }
            
            ctx.restore();
            ctx.shadowBlur = 0;
        }
    }
    
    for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // --- Dibujar líneas de conexión ---
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 150) {
                    const opacity = 1 - (dist / 150);
                    const greenValue = Math.floor(180 + 75 * opacity);
                    
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, ${greenValue}, 0, ${opacity * 0.3})`;
                    ctx.shadowColor = `rgba(0, 255, 65, ${opacity * 0.1})`;
                    ctx.shadowBlur = 5;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                    ctx.shadowBlur = 0;
                }
            }
        }
        
        // --- Dibujar partículas ---
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        requestAnimationFrame(animate);
    }
    animate();
    console.log('Cyberpunk Fallback particles initialized - Multiple shapes');
}

// ============================================================================
// INICIALIZAR
// ============================================================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initParticles);
} else {
    initParticles();
}