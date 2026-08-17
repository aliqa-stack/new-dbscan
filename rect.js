import {canvas, ctx} from './main.js'



export class Rect {
    constructor(x,y,width, height){
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height
        this.cluster = null;
        this.isCore = false;
    }

    draw(){
        if(this.cluster === null){
            ctx.fillStyle = "gray";
        }else if(this.isCore){
            ctx.fillStyle = "blue";
        }else{
            ctx.fillStyle = "green";
        }
        ctx.fillRect(this.x, this.y, this.width, this.height)
        if(this.cluster != null){
        ctx.fillStyle = "black";
        ctx.font = "12px Arial";
        ctx.fillText(`C${this.cluster}`, this.x + 5, this.y - 5);
        }
    }
}

