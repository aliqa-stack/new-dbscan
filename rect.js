import {canvas, ctx} from './main.js'

export class Rect {
    constructor(x,y,width, height){
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height
    }

    draw(){
        ctx.fillStyle = "blue";
        ctx.fillRect(this.x, this.y, this.width, this.height)
    }
}