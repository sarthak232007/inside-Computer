export class Particle {
    constructor() {
        this.x = 0;
        this.y = 0;
        this.vx = 0;
        this.vy = 0;
        this.life = 0;
        this.maxLife = 1;
        this.size = 1;
        this.color = '#ffffff';
        this.glow = 0;
        this.active = false;
        this.type = 'normal';
        
        this.angle = 0;
        this.speed = 0;
        this.baseX = 0;
        this.baseY = 0;
    }

    spawn(x, y, vx, vy, life, size, color, glow, type = 'normal') {
        this.x = x;
        this.y = y;
        this.baseX = x;
        this.baseY = y;
        this.vx = vx;
        this.vy = vy;
        this.life = life;
        this.maxLife = life;
        this.size = size;
        this.color = color;
        this.glow = glow;
        this.type = type;
        this.active = true;
        
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 0.5 + 0.1;
    }

    update(dt, mouse, camera) {
        if (!this.active) return;
        
        this.x += this.vx * (dt * 60);
        this.y += this.vy * (dt * 60);
        
        if (this.type === 'sine') {
            this.x += Math.cos(this.angle) * this.speed;
            this.y += Math.sin(this.angle) * this.speed;
            this.angle += dt * 3;
        }
        
        if (mouse.active) {
            const mx = mouse.x + camera.x;
            const my = mouse.y + camera.y; 
            
            const dx = this.x - mx;
            const dy = this.y - my;
            const distSq = dx*dx + dy*dy;
            const repelRadius = 200;
            
            if (distSq < repelRadius * repelRadius && distSq > 0) {
                const dist = Math.sqrt(distSq);
                const force = (repelRadius - dist) / repelRadius;
                this.x += (dx / dist) * force * 5;
                this.y += (dy / dist) * force * 5;
            }
        }
        
        this.life -= dt;
        if (this.life <= 0) {
            this.active = false;
        }
    }
}

export class ParticleSystem {
    constructor(maxCount = 4000) {
        this.particles = Array.from({ length: maxCount }, () => new Particle());
        this.lastIndex = 0;
    }

    emit(x, y, vx, vy, life, size, color, glow, type = 'normal', count = 1) {
        let spawned = 0;
        const limit = this.particles.length;
        
        for (let i = 0; i < limit; i++) {
            this.lastIndex = (this.lastIndex + 1) % limit;
            const p = this.particles[this.lastIndex];
            
            if (!p.active) {
                const spreadVx = vx + (Math.random() - 0.5) * (vx !== 0 ? Math.abs(vx)*0.5 : 1);
                const spreadVy = vy + (Math.random() - 0.5) * (vy !== 0 ? Math.abs(vy)*0.5 : 1);
                
                p.spawn(x, y, spreadVx, spreadVy, life, size, color, glow, type);
                
                spawned++;
                if (spawned >= count) break;
            }
        }
    }

    update(dt, mouse, camera) {
        const pLen = this.particles.length;
        for (let i = 0; i < pLen; i++) {
            if (this.particles[i].active) {
                this.particles[i].update(dt, mouse, camera);
            }
        }
    }

    render(ctx) {
        const pLen = this.particles.length;
        for (let i = 0; i < pLen; i++) {
            const p = this.particles[i];
            if (p.active) {
                ctx.save();
                ctx.globalCompositeOperation = 'lighter';
                
                const lifeRatio = p.life / p.maxLife;
                let opacity = 1;
                if (lifeRatio > 0.8) opacity = (1 - lifeRatio) * 5; 
                else if (lifeRatio < 0.2) opacity = lifeRatio * 5;
                
                ctx.globalAlpha = Math.max(0, Math.min(1, opacity));
                
                if (p.glow > 0) {
                    ctx.shadowBlur = p.glow;
                    ctx.shadowColor = p.color;
                }
                
                ctx.fillStyle = p.color;
                
                if (p.type === 'data') {
                    ctx.fillRect(p.x - p.size/2, p.y - p.size/2, p.size, p.size);
                } else if (p.type === 'spark') {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y - p.size);
                    ctx.lineTo(p.x + p.size/2, p.y);
                    ctx.lineTo(p.x, p.y + p.size);
                    ctx.lineTo(p.x - p.size/2, p.y);
                    ctx.fill();
                } else {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, Math.max(0.1, p.size), 0, Math.PI * 2);
                    ctx.fill();
                }
                
                ctx.restore();
            }
        }
    }
}
