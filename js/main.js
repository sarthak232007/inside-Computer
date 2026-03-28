import { Engine } from './engine.js';
import { Camera } from './camera.js';
import { SceneManager } from './scenes.js';

window.onload = () => {
    const canvas = document.getElementById('simulationCanvas');
    const ctx = canvas.getContext('2d', { alpha: false }); 
    
    let width = window.innerWidth;
    let height = window.innerHeight;
    
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    
    const scaleCtx = () => {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(dpr, dpr);
    };
    scaleCtx();
    
    const numZones = 5;
    const maxScroll = (numZones - 1) * width;
    
    const camera = new Camera(width, height, maxScroll);
    const sceneManager = new SceneManager(width, height);
    const engine = new Engine(canvas, ctx, camera, sceneManager);
    
    window.addEventListener('resize', () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        scaleCtx();
        
        const newMaxScroll = (numZones - 1) * width;
        camera.resize(width, height, newMaxScroll);
        sceneManager.resize(width, height);
    });
    
    window.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY !== 0 ? e.deltaY : e.deltaX; 
        camera.handleScroll(delta);
    }, { passive: false });
    
    window.addEventListener('keydown', (e) => {
        if(e.key === 'ArrowRight') camera.handleScroll(300);
        if(e.key === 'ArrowLeft') camera.handleScroll(-300);
        if(e.key === 'Escape') document.getElementById('hologram-panel').classList.add('hidden');
    });
    
    window.addEventListener('mousemove', (e) => {
        engine.mouse.x = e.clientX;
        engine.mouse.y = e.clientY;
        engine.mouse.active = true;
    });
    
    window.addEventListener('mouseleave', () => {
        engine.mouse.active = false;
        engine.mouse.down = false;
    });
    
    window.addEventListener('mousedown', () => engine.mouse.down = true);
    window.addEventListener('mouseup', () => engine.mouse.down = false);
    
    window.addEventListener('click', () => {
        engine.mouse.click = true;
    });

    document.getElementById('holo-close').addEventListener('click', () => {
        document.getElementById('hologram-panel').classList.add('hidden');
    });
    
    engine.start();
};
