export class Engine {
    constructor(canvas, ctx, camera, sceneManager) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.camera = camera;
        this.sceneManager = sceneManager;
        this.isRunning = false;
        this.lastTime = 0;
        
        this.mouse = { x: 0, y: 0, active: false, click: false, down: false };
        
        this.fpsEl = document.getElementById('fps-val');
        this.frames = 0;
        this.lastFpsTime = 0;
    }

    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.lastTime = performance.now();
            this.lastFpsTime = performance.now();
            requestAnimationFrame(this.loop.bind(this));
        }
    }

    stop() {
        this.isRunning = false;
    }

    loop(time) {
        if (!this.isRunning) return;

        const dt = Math.min((time - this.lastTime) / 1000, 0.1);
        this.lastTime = time;

        this.update(dt);
        this.render();

        this.updateFPS(time);

        this.mouse.click = false;
        
        requestAnimationFrame(this.loop.bind(this));
    }

    update(dt) {
        this.camera.update(dt);
        this.sceneManager.update(dt, this.camera, this.mouse);
    }

    render() {
        this.ctx.globalCompositeOperation = 'source-over';
        this.ctx.clearRect(0, 0, this.canvas.width / window.devicePixelRatio, this.canvas.height / window.devicePixelRatio);
        
        this.ctx.save();
        this.ctx.translate(-this.camera.x, -this.camera.y);
        
        this.sceneManager.render(this.ctx, this.camera);
        
        this.ctx.restore();
    }

    updateFPS(time) {
        this.frames++;
        if (time - this.lastFpsTime >= 1000) {
            if (this.fpsEl) this.fpsEl.innerText = this.frames;
            this.frames = 0;
            this.lastFpsTime = time;
        }
    }
}
