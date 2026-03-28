export class Camera {
    constructor(width, height, maxScrollX) {
        this.x = 0;
        this.y = 0;
        this.targetX = 0;
        this.width = width;
        this.height = height;
        this.maxScrollX = maxScrollX;
        
        this.scrollSpeed = 1.6;
        
        this.easing = 0.18;
    }

    resize(width, height, maxScrollX) {
        this.width = width;
        this.height = height;
        this.maxScrollX = maxScrollX;
    }

    handleScroll(deltaY) {
        this.targetX += deltaY * this.scrollSpeed;
        if (this.targetX < 0) this.targetX = 0;
        if (this.targetX > this.maxScrollX) this.targetX = this.maxScrollX;
    }

    update(dt) {
        const diff = this.targetX - this.x;
        const step = Math.min(this.easing * (dt * 60), 1);
        this.x += diff * step;

        if (this.x < 0) this.x = 0;
        if (this.x > this.maxScrollX) this.x = this.maxScrollX;
    }
}
