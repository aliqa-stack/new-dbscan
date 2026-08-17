import {Rect} from './rect.js'

export const canvas = document.getElementById("canvas");
export const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

//--GLOBAL VARIABLE--
let pindah = false;
let noise =[];
let Neighbors = [];
let closest=[];
const treshold = 50;
let minPts = 4;
const Distance = 100
const s = 40;
let kotak;

function checkN(n1, n2){

    const Dx = Math.max(0, n2.x - (n1.x + n1.width), n1.x - (n2.x + n2.width));
    const Dy = Math.max(0, n2.x - (n1.x + n1.height), n1.x - (n2.x + n2.height))
    return Math.sqrt(Dy * Dy + Dx * Dx)
}


//function createRect(x, y){
    //ctx.fillStyle = "blue";
    //ctx.fillRect(x, y, 40,40);
//}

function closeN(n1, n2, treshold){
    const distance = checkN(n1, n2)

    return distance < treshold ? "close enough" : "to far away";  
}

console.log(canvas)

function random(min, max){
return Math.floor(Math.random() * (max - min) + min) ;
}

function drawRand(count){
    for(let i = 0; i < count; i++){
        const height = random(0, canvas.height)
        const width = random(0, canvas.width)
        const x = random(0, canvas.height - height)
        const Y = random(0, canvas.width - width)
        kotak = new Rect(x, Y, s, s);
        kotak.draw()
        Neighbors.push(kotak);
        //createRect(x, y)
    }
    return kotak;
}

function getClosen(){
    const newRect = drawRand(1);
            for(let i = 0; i < Neighbors.length; i++){
                const result = closeN(newRect, Neighbors[i], treshold)
                console.log(result)
                if(result === "close enough"){
                    closest.push(result);
                }else{
                    noise.push(result)
                }
            }
}

function Getn(){
    for(let p of Neighbors){
        p.cluster = null;
        p.isCore = false;
     }
     let tetangga = getClosen();
     for(let i of tetangga){
        if(i.cluster !== null) continue;

        if(i.length < minPts){
            i.cluster = null;
        }else {
            i.isCore = true;
        }
     }

}

window.addEventListener("keydown", (event)=>{
    if(event.code === "space" || event.key === " "){
        event.preventDefault();
         //check the condition 
        const chekP = pindah ? getClosen() : false;
        pindah = true;
        console.log(noise)

    }
 })

      