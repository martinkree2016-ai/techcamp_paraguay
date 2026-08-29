const canvas=document.getElementById("game"),ctx=canvas.getContext("2d"),scoreEl=document.getElementById("score"),levelNameEl=document.getElementById("levelName");
const levels=window.CLIMBER_LEVELS||[];
let levelIndex=0,player,score,running,lastTime,moveLeft=false,moveRight=false,landedOn=new Set();

function validLevel(raw,index){
  const fallback={name:`Level ${index+1}`,accent:"#fbbf24",platforms:[]};
  if(!raw||!Array.isArray(raw.platforms))return fallback;
  return {...fallback,...raw,name:String(raw.name||fallback.name).slice(0,14),platforms:raw.platforms.map(p=>({x:Number(p.x)||0,y:Number(p.y)||0,width:Math.max(55,Number(p.width)||100),color:p.color||raw.accent||fallback.accent}))};
}
function currentLevel(){return validLevel(levels[levelIndex],levelIndex)}
function resetGame(){player={x:70,y:445,w:34,h:42,vx:0,vy:-12};score=0;running=true;lastTime=performance.now();landedOn=new Set();scoreEl.textContent="0";levelNameEl.textContent=currentLevel().name;updateLevelButtons()}
function selectLevel(index){levelIndex=index;resetGame()}

function buildLevelButtons(){
  const box=document.getElementById("gameLevels");box.replaceChildren();
  levels.forEach((_,i)=>{const b=document.createElement("button");b.className="level-select";b.addEventListener("click",()=>selectLevel(i));box.append(b)});updateLevelButtons();
}
function updateLevelButtons(){document.querySelectorAll(".level-select").forEach((b,i)=>{b.textContent=`${i+1} · ${validLevel(levels[i],i).name}`;b.classList.toggle("active",i===levelIndex)})}
function platforms(){return [{x:0,y:495,width:900,color:"#64748b"},...currentLevel().platforms]}
function collideLanding(oldBottom,p){return player.vy>=0&&oldBottom<=p.y&&player.y+player.h>=p.y&&player.x+player.w>p.x&&player.x<p.x+p.width}
function restartOrMove(direction,on){if(!running&&on)resetGame();if(direction<0)moveLeft=on;else moveRight=on}

function update(dt){
  if(!running)return;
  const accel=0.85,max=6.2; if(moveLeft)player.vx-=accel*dt;if(moveRight)player.vx+=accel*dt;if(!moveLeft&&!moveRight)player.vx*=Math.pow(.82,dt);player.vx=Math.max(-max,Math.min(max,player.vx));
  player.x+=player.vx*dt;if(player.x<0){player.x=0;player.vx=0}if(player.x+player.w>canvas.width){player.x=canvas.width-player.w;player.vx=0}
  const oldBottom=player.y+player.h;player.vy+=.58*dt;player.y+=player.vy*dt;
  platforms().forEach((p,i)=>{if(collideLanding(oldBottom,p)){player.y=p.y-player.h;player.vy=-12.2;if(i>0&&!landedOn.has(i)){landedOn.add(i);score++;scoreEl.textContent=score}}});
  const goal=currentLevel().platforms.reduce((best,p)=>!best||p.y<best.y?p:best,null);
  if(goal&&player.y<goal.y-55&&player.x+player.w>goal.x&&player.x<goal.x+goal.width){levelIndex=(levelIndex+1)%levels.length;resetGame()}
  if(player.y>canvas.height+80)running=false;
}
function draw(){
  const level=currentLevel(),g=ctx.createLinearGradient(0,0,0,canvas.height);g.addColorStop(0,"#0f1431");g.addColorStop(1,"#29305b");ctx.fillStyle=g;ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="#ffffff18";for(let i=0;i<36;i++){const x=(i*137)%900,y=(i*83)%420;ctx.fillRect(x,y,2,2)}
  platforms().forEach((p,i)=>{ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,p.width,14);ctx.fillStyle="#ffffff45";ctx.fillRect(p.x,p.y,p.width,3);if(i>0){ctx.fillStyle="#fff";ctx.font="bold 13px system-ui";ctx.fillText(`${i}: x=${p.x} y=${p.y}`,p.x+5,p.y-7)}});
  const goal=level.platforms.reduce((best,p)=>!best||p.y<best.y?p:best,null);if(goal){ctx.fillStyle="#fbbf24";ctx.fillRect(goal.x+goal.width-18,goal.y-42,4,42);ctx.beginPath();ctx.moveTo(goal.x+goal.width-14,goal.y-42);ctx.lineTo(goal.x+goal.width+18,goal.y-31);ctx.lineTo(goal.x+goal.width-14,goal.y-20);ctx.fill()}
  ctx.fillStyle=level.accent;ctx.fillRect(player.x,player.y,player.w,player.h);ctx.fillStyle="#11152b";ctx.fillRect(player.x+6,player.y+9,7,7);ctx.fillRect(player.x+22,player.y+9,7,7);ctx.fillStyle="#fff";ctx.fillRect(player.x+9,player.y+27,16,4);
  ctx.fillStyle="#fff";ctx.font="bold 17px system-ui";ctx.fillText(`LEVEL ${levelIndex+1}: ${level.name}`,18,28);
  if(!running){ctx.fillStyle="#050713cc";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle="#fff";ctx.textAlign="center";ctx.font="bold 32px system-ui";ctx.fillText("ABGESTÜRZT",canvas.width/2,220);ctx.font="18px system-ui";ctx.fillText("Neu starten oder eine Richtung drücken",canvas.width/2,260);ctx.textAlign="start"}
}
function loop(now){const dt=Math.min(2,(now-lastTime)/16.67);lastTime=now;update(dt);draw();requestAnimationFrame(loop)}
function bindHold(id,direction){const b=document.getElementById(id);["pointerdown","touchstart"].forEach(ev=>b.addEventListener(ev,e=>{e.preventDefault();restartOrMove(direction,true)}));["pointerup","pointerleave","pointercancel","touchend"].forEach(ev=>b.addEventListener(ev,e=>{e.preventDefault();restartOrMove(direction,false)}))}
bindHold("leftBtn",-1);bindHold("rightBtn",1);document.getElementById("restartBtn").addEventListener("click",resetGame);
window.addEventListener("keydown",e=>{if(e.code==="ArrowLeft"){e.preventDefault();restartOrMove(-1,true)}if(e.code==="ArrowRight"){e.preventDefault();restartOrMove(1,true)}});window.addEventListener("keyup",e=>{if(e.code==="ArrowLeft")restartOrMove(-1,false);if(e.code==="ArrowRight")restartOrMove(1,false)});
buildLevelButtons();resetGame();requestAnimationFrame(loop);
