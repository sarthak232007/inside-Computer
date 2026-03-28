import { ParticleSystem } from './particle.js';

export const INFO_DB = {
    1: {
        title: "CENTRAL PROCESSING UNIT",
        desc: "The CPU is the primary component of a computer that acts as its 'brain'. It executes instructions comprising a computer program by performing the basic arithmetic, logical, control and input/output (I/O) operations specified by the instructions. Notice the intricate gold pins making contact with the motherboard, and the aluminum Integrated Heat Spreader protecting the delicate silicon die."
    },
    2: {
        title: "RANDOM ACCESS MEMORY",
        desc: "RAM is a form of computer memory that can be read and changed in any order, typically used to store working data and machine code currently being executed. A fast, volatile workspace that clears when power is lost. The black rectangular chips on the PCB hold billions of transistors that trap temporary electrical charges to remember data bits instantly."
    },
    3: {
        title: "GRAPHICS PROCESSING UNIT",
        desc: "A GPU is a specialized electronic accelerator initially designed to rapidly manipulate memory to create images. Its highly parallel structure consisting of thousands of tiny cores makes it incredibly efficient for physics simulations, machine learning, and 3D rendering. The massive cooling fans and heatpipes are necessary to dissipate the extreme heat generated during parallel workloads."
    },
    4: {
        title: "HARD DISK / SOLID STATE DRIVE",
        desc: "The persistent storage vault of a computer. Magnetic platters or NAND flash memory cells permanently store the operating system, applications, and user files. Even when the computer loses power, data written here remains completely intact. The voice-coil actuator arm physically seeks across the unbelievably fast-spinning platter to magnetically read or write bits!"
    },
    5: {
        title: "NETWORK INTERFACE",
        desc: "A Network Interface Controller connects the computer to a network. It aggregates routing protocols, translates internal data packets into electronic or optical outward signals, and handles tremendous throughput for global connectivity. Notice the individual fiber and ethernet ports blinking to indicate active Link pulses and Data transmission packets."
    }
};

class Zone {
    constructor(id, title, desc, color, startX, width) {
        this.id = id;
        this.title = title;
        this.desc = desc;
        this.color = color;
        this.startX = startX;
        this.width = width;
        this.centerX = startX + width / 2;
        this.time = 0;
    }

    resize(width, height, i) {
        this.width = width;
        this.startX = i * width;
        this.centerX = this.startX + width / 2;
    }
    
    update(dt, mouse, ps, camera, height) {
        this.time += dt;
        
        if (mouse.click) {
            const worldMouseX = mouse.x + camera.x;
            if (worldMouseX >= this.startX && worldMouseX <= this.startX + this.width) {
                const distSq = (worldMouseX - this.centerX)**2 + (mouse.y - height/2)**2;
                if (distSq < 250*250) { 
                    this.openHolo();
                }
            }
        }
    }
    
    openHolo() {
        const panel = document.getElementById('hologram-panel');
        if (!panel) return;
        const info = INFO_DB[this.id];
        if(!info) return;
        
        document.getElementById('holo-title').innerText = info.title;
        document.getElementById('holo-title').style.color = this.color;
        document.getElementById('holo-title').style.textShadow = `0 0 10px ${this.color}`;
        document.getElementById('holo-desc').innerText = info.desc;
        panel.style.borderColor = this.color;
        panel.style.boxShadow = `0 0 30px ${this.color}44, inset 0 0 20px ${this.color}22`;
        panel.classList.remove('hidden');
    }

    render(ctx, camera, height) {}

    drawGrid(ctx, camera, height) {
        ctx.save();
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.05;
        
        const px = this.startX + (camera.x - this.startX) * 0.1;
        
        ctx.beginPath();
        for (let x = this.startX; x < this.startX + this.width; x += 100) {
            ctx.moveTo(x - px * 0.2, 0);
            ctx.lineTo(x - px * 0.2, height);
        }
        ctx.stroke();
        ctx.restore();
    }
}

class CPUZone extends Zone {
    constructor(startX, width) {
        super(1, "CPU REACTOR", "Quantum Central Processing Unit - 5THz Substrate", "#00e5ff", startX, width);
        this.pulse = 0;
    }
    
    update(dt, mouse, ps, camera, height) {
        super.update(dt, mouse, ps, camera, height);
        this.pulse = Math.sin(this.time * 3) * 0.5 + 0.5;
        
        if (Math.random() < 0.1) {
            const angle = Math.random() * Math.PI * 2;
            const dist = 500;
            const px = this.centerX + Math.cos(angle) * dist;
            const py = height / 2 + Math.sin(angle) * dist;
            const vx = (this.centerX - px) * 0.5;
            const vy = (height / 2 - py) * 0.5;
            ps.emit(px, py, vx * 0.05, vy * 0.05, 1.5, 2, this.color, 15, 'spark');
        }
    }
    
    render(ctx, camera, height) {
        this.drawGrid(ctx, camera, height);
        
        const cy = height / 2 + Math.sin(this.time) * 15; 
        
        ctx.save();
        ctx.translate(this.centerX, cy);
        ctx.rotate(Math.sin(this.time * 0.5) * 0.1);
        
        ctx.shadowBlur = 0;
        
        ctx.fillStyle = "#0f380f"; 
        ctx.strokeStyle = "#1a4a1a";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-150, -150, 300, 300, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#d4af37";
        for (let x = -130; x <= 130; x += 10) {
            for (let y = -130; y <= 130; y += 10) {
                if (Math.abs(x) > 85 || Math.abs(y) > 85) {
                    ctx.fillRect(x - 2, y - 2, 4, 4);
                }
            }
        }

        for (let i = 0; i < 40; i++) {
            let cx = (Math.random() - 0.5) * 160;
            let cy = (Math.random() - 0.5) * 160;
            if (Math.abs(cx) < 80 && Math.abs(cy) < 80) {
                ctx.fillStyle = "#8b7355"; 
                ctx.fillRect(cx, cy, 6, 12);
                ctx.fillStyle = "#e0e0e0"; 
                ctx.fillRect(cx, cy - 2, 6, 3);
                ctx.fillRect(cx, cy + 11, 6, 3);
            }
        }

        let grad = ctx.createLinearGradient(-80, -80, 80, 80);
        grad.addColorStop(0, "#e8e8e8");
        grad.addColorStop(0.5, "#999999");
        grad.addColorStop(1, "#555555");
        
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(-85, -85, 170, 170, 15);
        ctx.fill();
        ctx.strokeStyle = "#444";
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
        ctx.font = "bold 16px Orbitron";
        ctx.textAlign = "center";
        ctx.fillText("QUANTUM CORE", 0, -30);
        ctx.font = "14px Rajdhani";
        ctx.fillText("Model X-9 5THz", 0, 0);
        ctx.fillText("MADE ON EARTH", 0, 40);

        ctx.restore();
    }
}

class RAMZone extends Zone {
    constructor(startX, width) {
        super(2, "RAM SECTOR", "Volatile Memory Matrix - DDR6 High Speed Cache", "#39ff14", startX, width);
        this.sticks = [-250, 0, 250];
        this.accessTimer = 0;
    }
    
    update(dt, mouse, ps, camera, height) {
        super.update(dt, mouse, ps, camera, height);
        
        this.accessTimer -= dt;
        if (this.accessTimer <= 0) {
            this.accessTimer = Math.random() * 0.3 + 0.1;
            const stickOffset = this.sticks[Math.floor(Math.random() * this.sticks.length)];
            for(let i=0; i<8; i++) {
                ps.emit(this.centerX + stickOffset + (Math.random()-0.5)*40, 
                        Math.random() > 0.5 ? height/2 - 250 : height/2 + 250, 
                        0, (Math.random()-0.5) * 15, 
                        1.5, 4, this.color, 15, 'data');
            }
        }
        
        if (mouse.click && mouse.x+camera.x >= this.startX && mouse.x+camera.x <= this.startX+this.width) {
            const distSq = (mouse.x+camera.x - this.centerX)**2 + (mouse.y - height/2)**2;
            if (distSq >= 250*250) {
                for(let i=0; i<30; i++) {
                    ps.emit(this.centerX + (Math.random()-0.5)*500, height/2, 
                            0, (Math.random()-0.5)*15, 2, 5, "#ffffff", 20, 'data');
                }
            }
        }
    }
    
    render(ctx, camera, height) {
        this.drawGrid(ctx, camera, height);
        
        ctx.save();
        ctx.translate(this.centerX, height/2);
        
        const floatY = Math.sin(this.time) * 20;
        ctx.translate(0, floatY);
        
        this.sticks.forEach((offsetX, idx) => {
            const isActive = Math.sin(this.time*5 + idx) > 0.8; 
            
            ctx.save();
            ctx.translate(offsetX, 0);
            
            ctx.fillStyle = "#111111"; 
            let pcbGrad = ctx.createLinearGradient(-40, 0, 40, 0);
            pcbGrad.addColorStop(0, "#1a1a1a");
            pcbGrad.addColorStop(0.5, "#2a2a2a");
            pcbGrad.addColorStop(1, "#1a1a1a");
            ctx.fillStyle = pcbGrad;
            ctx.beginPath();
            ctx.roundRect(-35, -180, 70, 360, 5);
            ctx.fill();
            
            ctx.strokeStyle = "#333333";
            ctx.lineWidth = 1;
            for(let t=-150; t<150; t+=12) {
                ctx.beginPath(); 
                ctx.moveTo(-35, t); 
                ctx.lineTo(-10, t+10); 
                ctx.lineTo(10, t); 
                ctx.lineTo(35, t+10);
                ctx.stroke();
            }

            ctx.fillStyle = "#d4af37";
            for (let p = -30; p <= 30; p += 3) {
                if(p > -8 && p < 8) continue; 
                ctx.fillRect(p, 160, 2, 20);
            }

            let chipGrad = ctx.createLinearGradient(-25, 0, 25, 0);
            chipGrad.addColorStop(0, "#080808");
            chipGrad.addColorStop(0.2, "#2a2a2a"); 
            chipGrad.addColorStop(1, "#080808");

            for(let i=0; i<5; i++) {
                ctx.fillStyle = chipGrad;
                ctx.fillRect(-25, -160 + i*65, 50, 45);
                
                ctx.fillStyle = "#555555";
                ctx.font = "8px monospace";
                ctx.textAlign = "left";
                ctx.fillText("8GB DDR6", -20, -145 + i*65);
                ctx.fillText("9891-AB", -20, -135 + i*65);
                
                if(isActive) {
                    ctx.fillStyle = this.color;
                    ctx.fillRect(15, -155 + i*65, 4, 4);
                }
            }
            
            if (isActive) {
                ctx.globalCompositeOperation = "lighter";
                ctx.shadowBlur = 30;
                ctx.shadowColor = this.color;
                ctx.fillStyle = this.color;
                ctx.fillRect(-38, -180, 5, 360); 
                ctx.fillRect(-35, -180, 70, 5);  
            }

            ctx.restore();
        });
        
        ctx.restore();
    }
}

class GPUZone extends Zone {
    constructor(startX, width) {
        super(3, "GPU ENGINE", "Graphics Rendering Accelerator Card", "#b100ff", startX, width);
    }
    
    update(dt, mouse, ps, camera, height) {
        super.update(dt, mouse, ps, camera, height);
        
        if(Math.random()<0.4) {
            ps.emit(this.centerX, height/2, (Math.random()-0.5)*10, (Math.random()-0.5)*10, 1.5, 3, this.color, 15, 'data');
        }

        if (mouse.click && mouse.x+camera.x >= this.startX && mouse.x+camera.x <= this.startX+this.width) {
             const distSq = (mouse.x+camera.x - this.centerX)**2 + (mouse.y - height/2)**2;
             if (distSq >= 250*250) {
                 for(let i=0; i<30; i++) {
                     const a = Math.random()*Math.PI*2;
                     ps.emit(this.centerX, height/2, Math.cos(a)*15, Math.sin(a)*15, 2, 4, "#ff00ff", 20, 'spark');
                 }
             }
        }
    }
    
    render(ctx, camera, height) {
        this.drawGrid(ctx, camera, height);
        
        ctx.save();
        ctx.translate(this.centerX, height/2 + Math.sin(this.time)*15);
        ctx.rotate(Math.sin(this.time * 0.3) * 0.1); 
        
        ctx.fillStyle = "#d4af37";
        for (let p = -180; p <= -40; p += 4) {
            if(p > -140 && p < -130) continue; 
            ctx.fillRect(p, 90, 2, 20);
        }

        let shroudGrad = ctx.createLinearGradient(-260, -100, 260, 100);
        shroudGrad.addColorStop(0, "#111111");
        shroudGrad.addColorStop(0.5, "#2f2f2f");
        shroudGrad.addColorStop(1, "#050505");
        
        ctx.fillStyle = shroudGrad;
        
        ctx.beginPath();
        ctx.moveTo(-280, -90);
        ctx.lineTo(260, -90);
        ctx.lineTo(280, 90);
        ctx.lineTo(-260, 90);
        ctx.closePath();
        ctx.fill();
        
        ctx.strokeStyle = "#c87d46"; 
        ctx.lineWidth = 8;
        ctx.lineCap = "round";
        for (let hp = -150; hp <= 150; hp+= 75) {
            ctx.beginPath();
            ctx.moveTo(hp, -90);
            ctx.quadraticCurveTo(hp+30, -140, hp+60, -90);
            ctx.stroke();
            
            ctx.strokeStyle = "rgba(255,255,255,0.4)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(hp, -90);
            ctx.quadraticCurveTo(hp+30, -135, hp+60, -90);
            ctx.stroke();
            ctx.strokeStyle = "#c87d46"; 
            ctx.lineWidth = 8;
        }

        ctx.fillStyle = "#666666";
        for(let fins = -230; fins < 250; fins+= 8) {
            ctx.fillRect(fins, -80, 3, 160);
        }

        const drawFan = (fx, fy) => {
            ctx.save();
            ctx.translate(fx, fy);
            
            ctx.fillStyle = "#020202";
            ctx.strokeStyle = "#555555";
            ctx.lineWidth = 4;
            ctx.beginPath(); 
            ctx.arc(0,0, 75, 0, Math.PI*2); 
            ctx.fill();
            ctx.stroke();
            
            ctx.rotate(this.time * 30); 
            
            ctx.fillStyle = "rgba(40, 40, 40, 0.9)";
            for(let b=0; b<11; b++) {
                ctx.rotate((Math.PI*2)/11);
                ctx.beginPath();
                ctx.moveTo(0,0);
                ctx.quadraticCurveTo(50, -30, 70, 0);
                ctx.quadraticCurveTo(50, 30, 0, 0);
                ctx.fill();
            }
            
            let hubGrad = ctx.createRadialGradient(0,0,0, 0,0, 20);
            hubGrad.addColorStop(0, "#444444");
            hubGrad.addColorStop(1, "#111111");
            ctx.fillStyle = hubGrad;
            ctx.beginPath(); ctx.arc(0,0, 20, 0, Math.PI*2); ctx.fill();
            
            ctx.fillStyle = this.color;
            ctx.beginPath(); ctx.arc(0,0, 6, 0, Math.PI*2); ctx.fill();
            
            ctx.restore();
        };

        drawFan(-150, 0);
        drawFan(0, 0);
        drawFan(150, 0);

        ctx.globalCompositeOperation = "lighter";
        ctx.shadowBlur = 30;
        ctx.shadowColor = this.color;
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(-250, 100);
        ctx.lineTo(250, 100);
        ctx.stroke();

        ctx.restore();
    }
}

class StorageZone extends Zone {
    constructor(startX, width) {
        super(4, "STORAGE VAULT", "Persistent High-Capacity Disk Archive", "#ff6a00", startX, width);
    }
    
    update(dt, mouse, ps, camera, height) {
        super.update(dt, mouse, ps, camera, height);
        
        if(Math.random()<0.3) {
            ps.emit(this.centerX + 180, height/2, -6, (Math.random()-0.5)*3, 1.2, 2, this.color, 10, 'normal');
        }

        if (mouse.click && mouse.x+camera.x >= this.startX && mouse.x+camera.x <= this.startX+this.width) {
            const distSq = (mouse.x+camera.x - this.centerX)**2 + (mouse.y - height/2)**2;
            if (distSq >= 250*250) {
                for(let i=0; i<20; i++) {
                    ps.emit(this.centerX + 180, height/2 + (Math.random()-0.5)*150, -10, 0, 1.5, 3, "#ffffff", 20, 'data');
                }
            }
        }
    }
    
    render(ctx, camera, height) {
        this.drawGrid(ctx, camera, height);
        
        ctx.save();
        ctx.translate(this.centerX, height/2 + Math.sin(this.time)*10);
        ctx.rotate(Math.sin(this.time * 0.2) * 0.05);

        let chassisGrad = ctx.createLinearGradient(-150, -200, 150, 200);
        chassisGrad.addColorStop(0, "#e8e8e8");
        chassisGrad.addColorStop(0.5, "#acacac");
        chassisGrad.addColorStop(1, "#777777");
        
        ctx.fillStyle = chassisGrad;
        ctx.beginPath();
        ctx.roundRect(-200, -200, 400, 400, 20); 
        ctx.fill();

        ctx.fillStyle = "#333333";
        [[-170,-170], [170,-170], [-170,170], [170,170]].forEach(pos => {
            ctx.beginPath(); ctx.arc(pos[0], pos[1], 8, 0, Math.PI*2); ctx.fill();
        });

        ctx.fillStyle = "#151515";
        ctx.beginPath();
        ctx.arc(-20, 0, 160, 0, Math.PI*2);
        ctx.fill();

        ctx.save();
        ctx.translate(-20, 0);
        ctx.rotate(this.time * 25); 
        
        let platterGrad = ctx.createConicGradient(0, 0, 0);
        platterGrad.addColorStop(0.00, "#bbbbbb");
        platterGrad.addColorStop(0.25, "#ffffff");
        platterGrad.addColorStop(0.50, "#bbbbbb");
        platterGrad.addColorStop(0.75, "#ffffff");
        platterGrad.addColorStop(1.00, "#bbbbbb");

        ctx.fillStyle = platterGrad;
        ctx.beginPath(); 
        ctx.arc(0, 0, 155, 0, Math.PI*2); 
        ctx.fill();
        
        ctx.fillStyle = "#333333";
        ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = "#aaaaaa";
        for(let i=0; i<6; i++) {
             ctx.beginPath(); ctx.arc(Math.cos(i*Math.PI/3)*14, Math.sin(i*Math.PI/3)*14, 3, 0, Math.PI*2); ctx.fill();
        }
        ctx.restore(); 

        ctx.fillStyle = "#444444";
        ctx.beginPath();
        ctx.arc(120, -140, 50, -Math.PI/1.5, Math.PI/2);
        ctx.fill();
        ctx.strokeStyle = "#888888";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = "#c0c0c0";
        ctx.beginPath(); ctx.arc(120, 130, 25, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = "#444";
        ctx.beginPath(); ctx.arc(120, 130, 5, 0, Math.PI*2); ctx.fill();

        const armAngle = -0.7 + Math.sin(this.time*12)*0.2; 
        
        ctx.save();
        ctx.translate(120, 130);
        ctx.rotate(armAngle);
        
        ctx.fillStyle = "#cccccc";
        ctx.beginPath();
        ctx.moveTo(-15, 0);
        ctx.lineTo(15, 0);
        ctx.lineTo(2, -180); 
        ctx.lineTo(-2, -180);
        ctx.fill();

        ctx.fillStyle = "#333333";
        ctx.fillRect(-3, -185, 6, 10);
        
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.fillRect(-1, -185, 2, 4);

        ctx.strokeStyle = "#c08040"; 
        ctx.lineWidth = 15;
        ctx.beginPath();
        ctx.moveTo(0, 20);
        ctx.quadraticCurveTo(50, 80, 50, 200);
        ctx.stroke();

        ctx.restore();

        ctx.fillStyle = "#fcfcfc";
        ctx.fillRect(80, 50, 110, 130);
        ctx.fillStyle = "#000000";
        ctx.font = "bold 10px sans-serif";
        ctx.fillText("ENTERPRISE", 85, 70);
        ctx.fillText("10,000 RPM", 85, 85);
        ctx.fillText("DO NOT COVER", 85, 100);
        
        for(let b=0; b<30; b++){
            if(Math.random()>0.5) ctx.fillRect(85 + b*3, 120, 2, 20);
        }

        ctx.restore();
    }
}

class NetworkZone extends Zone {
    constructor(startX, width) {
        super(5, "NETWORK PORTAL", "Global Uplink Core Switch", "#00ff88", startX, width); 
        this.nodes = [];
        for(let i=0; i<15; i++) {
            this.nodes.push({
                x: (Math.random() - 0.5) * 700,
                y: (Math.random() - 0.5) * 500,
                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.8
            });
        }
    }
    
    update(dt, mouse, ps, camera, height) {
        super.update(dt, mouse, ps, camera, height);
        
        this.nodes.forEach(n => {
            n.x += n.vx;
            n.y += n.vy;
            if(n.x > 350 || n.x < -350) n.vx *= -1;
            if(n.y > 250 || n.y < -250) n.vy *= -1;
        });

        if(Math.random() < 0.25) {
            const n1 = this.nodes[Math.floor(Math.random()*this.nodes.length)];
            const n2 = this.nodes[Math.floor(Math.random()*this.nodes.length)];
            if(n1 !== n2) {
                const a = Math.atan2(n2.y - n1.y, n2.x - n1.x);
                const dist = Math.hypot(n2.x-n1.x, n2.y-n1.y);
                const speed = 15;
                ps.emit(this.centerX + n1.x, height/2 + n1.y, Math.cos(a)*speed, Math.sin(a)*speed, dist/speed/60, 3, "#ffffff", 20, 'data');
            }
        }

        if (mouse.click && mouse.x+camera.x >= this.startX && mouse.x+camera.x <= this.startX+this.width) {
            const distSq = (mouse.x+camera.x - this.centerX)**2 + (mouse.y - height/2)**2;
            if (distSq >= 250*250) {
                this.nodes.forEach(n => {
                    ps.emit(this.centerX+n.x, height/2+n.y, (Math.random()-0.5)*8, (Math.random()-0.5)*8, 1.5, 2, this.color, 15, 'normal');
                });
            }
        }
    }
    
    render(ctx, camera, height) {
        this.drawGrid(ctx, camera, height);
        
        ctx.save();
        ctx.translate(this.centerX, height/2);

        ctx.strokeStyle = "rgba(0, 255, 136, 0.2)";
        ctx.lineWidth = 1;
        for(let i=0; i<this.nodes.length; i++) {
            for(let j=i+1; j<this.nodes.length; j++) {
                const dist = Math.hypot(this.nodes[i].x-this.nodes[j].x, this.nodes[i].y-this.nodes[j].y);
                if(dist < 300) {
                    ctx.beginPath();
                    ctx.moveTo(this.nodes[i].x, this.nodes[i].y);
                    ctx.lineTo(this.nodes[j].x, this.nodes[j].y);
                    ctx.stroke();
                }
            }
        }
        
        this.nodes.forEach(n => {
            ctx.fillStyle = "rgba(0, 30, 20, 0.5)";
            ctx.strokeStyle = this.color;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(n.x, n.y, 8, 0, Math.PI*2);
            ctx.fill();
            ctx.stroke();
            
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(n.x, n.y, 3, 0, Math.PI*2);
            ctx.fill();
        });

        ctx.translate(0, Math.sin(this.time)*12);
        
        ctx.fillStyle = "#1a1a24";
        ctx.strokeStyle = "#33334d";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-300, -80, 600, 160, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#aaaaaa";
        ctx.font = "bold 20px Orbitron";
        ctx.textAlign = "left";
        ctx.fillText("NEXUS CORE // SWITCH // 100Gbps", -280, -45);

        ctx.fillStyle = "#555555";
        ctx.fillRect(-320, -70, 20, 140);
        ctx.fillRect(300, -70, 20, 140);
        
        ctx.fillStyle = "#111";
        ctx.beginPath(); ctx.arc(-310, -50, 4, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(-310, 50, 4, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(310, -50, 4, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(310, 50, 4, 0, Math.PI*2); ctx.fill();

        ctx.fillStyle = "#050505";
        for(let i=0; i<6; i++){
            for(let j=0; j<14; j++){
               ctx.beginPath(); ctx.arc(-260 + j*12, -20 + i*12, 4, 0, Math.PI*2); ctx.fill();
            }
        }

        ctx.fillStyle = "#0a0a0a";
        ctx.strokeStyle = "#555555";
        ctx.lineWidth = 2;
        
        let portSeed = Math.floor(this.time * 10);
        
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < 8; col++) {
                let px = -50 + col * 42;
                let py = -20 + row * 45;
                
                ctx.fillStyle = "#cccccc";
                ctx.fillRect(px, py, 32, 28);
                ctx.fillStyle = "#000000";
                ctx.fillRect(px+2, py+2, 28, 24);
                
                ctx.fillStyle = "#d4af37";
                for(let pin=0; pin<8; pin++){
                     ctx.fillRect(px + 4 + pin*3, py+4, 1, 6);
                }

                let blink = ((portSeed + row*8 + col) % 7) < 3; 
                let colorLED = blink ? this.color : "#114411";
                
                if (blink) {
                    ctx.globalCompositeOperation = "lighter";
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = this.color;
                } else ctx.shadowBlur = 0;
                
                ctx.fillStyle = colorLED;
                ctx.fillRect(px + 4, py - 6, 8, 4);  
                
                ctx.fillStyle = blink ? "#ffff00" : "#444400"; 
                ctx.fillRect(px + 20, py - 6, 8, 4); 
                
                ctx.globalCompositeOperation = "source-over";
                ctx.shadowBlur = 0;
            }
        }
        
        ctx.restore();
    }
}

export class SceneManager {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.zones = [
            new CPUZone(0 * width, width),
            new RAMZone(1 * width, width),
            new GPUZone(2 * width, width),
            new StorageZone(3 * width, width),
            new NetworkZone(4 * width, width)
        ];
        this.ps = new ParticleSystem(4000);
        this.currentZoneIndex = -1;
        
        this.titleEl = document.getElementById('zone-title');
        this.descEl = document.getElementById('zone-desc');
        this.uiEl = document.getElementById('ui-overlay');
        
        this.stars = Array.from({length: 300}, () => ({
            x: Math.random() * width * 5, 
            y: Math.random() * height,
            s: Math.random() * 2 + 0.5,
            a: Math.random()
        }));
    }

    resize(width, height) {
        this.width = width;
        this.height = height;
        
        let currentX = 0;
        this.zones.forEach((z, i) => {
            z.startX = currentX;
            z.width = width;
            z.centerX = z.startX + z.width / 2;
            currentX += z.width;
        });
    }

    update(dt, camera, mouse) {
        this.ps.update(dt, mouse, camera);
        
        this.zones.forEach(z => {
            if (z.startX + z.width > camera.x - z.width && z.startX < camera.x + camera.width + z.width) {
                z.update(dt, mouse, this.ps, camera, this.height);
            }
        });
        
        const centerViewX = camera.x + camera.width / 2;
        let newIndex = 0;
        for (let i = 0; i < this.zones.length; i++) {
            if (centerViewX >= this.zones[i].startX && centerViewX < this.zones[i].startX + this.zones[i].width) {
                newIndex = i;
                break;
            }
        }
        
        if (newIndex !== this.currentZoneIndex) {
            this.currentZoneIndex = newIndex;
            const z = this.zones[this.currentZoneIndex];
            
            if(this.uiEl) this.uiEl.style.opacity = 0;
            setTimeout(() => {
                if(this.titleEl) {
                    this.titleEl.innerText = z.title;
                    this.titleEl.style.color = z.color;
                    this.titleEl.style.textShadow = `0 0 20px ${z.color}`;
                }
                if(this.descEl) this.descEl.innerText = z.desc;
                if(this.uiEl) this.uiEl.style.opacity = 1;
            }, 400);
        }
    }

    render(ctx, camera) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
        this.stars.forEach(s => {
            if (s.x > camera.x - 100 && s.x < camera.x + camera.width + 100) {
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.s, 0, Math.PI*2);
                ctx.fill();
            }
        });

        this.zones.forEach(z => {
            if (z.startX + z.width > camera.x - z.width && z.startX < camera.x + camera.width + z.width) {
                z.render(ctx, camera, this.height);
            }
        });
        
        this.ps.render(ctx);
    }
}
