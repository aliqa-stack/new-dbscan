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
const minPts = 4;
const eps = 5;
const Distance = 100
const s = 40;
let kotak;

//unused function
function collision(n1, n2){
    return(
        n1.x < n2.x + n2.width &&
        n1.y < n2.y + n2.height &&
        n2.x < n1.x + n1.width &&
        n2.y < n1.y + n1.height
    )
}

function checkN(n1, n2){

    const Dx = Math.max(0, n2.x - (n1.x + n1.width), n1.x - (n2.x + n2.width));
    const Dy = Math.max(0, n2.y - (n1.y + n1.height), n1.y - (n2.y + n2.height))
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

//function searchClose(n1, n2){
    //const check = closeN(n1,n2, treshold);
    //if(check === "to far away"){
        //for(let n of Neighbors){
            
        //}
    //}

//}

let tele = false;
const test = new Rect(50,50,50,50);
const test2 = new Rect(600,500,50,50);
let check = test.x;

  


test.draw();
test2.draw();

function drawRand(count){
    for(let i = 0; i < count; i++){
        const height = random(0, canvas.height)
        const width = random(0, canvas.width)
        const x = random(0, canvas.width - width)
        const Y = random(0, canvas.height - height)
        kotak = new Rect(x, Y, s, s);
        kotak.draw()
        Neighbors.push(kotak);
        //createRect(x, y)
    }
    return kotak;
}

//used but not not the main part
function getClosen(){
    const newRect = drawRand(1);
    for(let i = 0; i < Neighbors.length; i++){
                const result = closeN(newRect, Neighbors[i], treshold)
                console.log(result)
                if(result === "close enough"){
                }else{
                }
            }
        }
        
 function searchClose(n){
            let isRect =[]
            for(let p of Neighbors){
                if(checkN(n, p) <= eps){
                    isRect.push(p)
                    
                }
            }
            return isRect;
}
        
function Getn(){
            for(let p of Neighbors){
                p.cluster = null;
                p.isCore = false;
            }
            let clusterID = 1;
            for(let i of Neighbors ){
                let tetangga = searchClose(i);
                if(i.cluster !== null) continue;
                
                if(tetangga.length < minPts){
                    noise.push(i)
                    i.cluster = null;
                }else {
                    closest.push(i);
                    i.cluster = clusterID
                    i.isCore = true;
                    console.log(" memenuhi pts")
                    
                    const seed = [...tetangga]
                    for(let p = 0; p < seed.length; p++){
                        const current = seed[p];
                        
                        if(current.cluster !== null) continue;
                        current.cluster = clusterID;

                        const currentNe = searchClose(current)
                        if(currentNe.length >= minPts){
                            seed.push(...currentNe);
                        }
                    }
                    clusterID++;
                }
    }

    ctx.clearRect(0,0,canvas.width, canvas.height)
    for(let p of Neighbors){
        p.draw();
    }
    
    
}

window.addEventListener("keydown", (event)=>{
    if(event.code === "Space" || event.key === " "){
        event.preventDefault();
        //check the condition 
        const chekP = pindah ? getClosen() : false;
        Getn()
       pindah = true;
       // console.log(noise)
       console.log(Neighbors)
       
    }
    if(event.code === "KeyW"){
        console.log("presed W")
    if (tele){
        if(check === 50){
            check = test2.x;

        }
    }
        tele = true;

    }
 })

 check = test2.x;