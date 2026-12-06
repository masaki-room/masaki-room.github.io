/* お返事画像（X共有用） */
(function(){
var W=1200,H=630,SANS='"Zen Kaku Gothic New",sans-serif',DISP='Oswald,sans-serif';
var im=new Image();im.src="img/butterfly.webp";im.onload=function(){draw()};var fc=new Image();fc.src="img/masaki.webp";fc.onload=function(){draw()};
var st=document.createElement("style");st.textContent=".rp-ov{position:fixed;inset:0;z-index:50;background:rgba(7,5,13,.92);overflow:auto;padding:16px}.rp-in{max-width:600px;margin:0 auto}.rp-in canvas{width:100%;height:auto;display:block;border:1px solid var(--line)}.rp-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}.rp-row .btn{margin-top:0;flex:1 1 auto;text-align:center}.rp-ck{display:flex;align-items:center;gap:8px;margin:10px 0 0;font-size:14px;letter-spacing:0;color:var(--l)}.rp-ck input{width:auto}.rp-go{margin-top:8px;margin-left:0}";document.head.appendChild(st);
var ov=document.createElement("div");ov.className="rp-ov";ov.hidden=true;
ov.innerHTML='<div class="rp-in"><canvas id="rpC" width="'+W+'" height="'+H+'"></canvas><label for="rpT">お返事（短いほどきれいです）</label><textarea id="rpT" maxlength="140" placeholder="ここにお返事を書いてください"></textarea><label class="rp-ck"><input type="checkbox" id="rpN" checked>名前を表示する（○○さん）</label><div class="rp-row"><button class="btn" id="rpS" type="button">画像を保存・共有</button><button class="btn ghost" id="rpX" type="button">Xを開く</button><button class="btn ghost" id="rpQ" type="button">閉じる</button></div><p class="hint" style="margin-top:10px">スマホは「画像を保存・共有」からXを選ぶと、そのまま画像つきで投稿できます。「Xを開く」は文面だけが入るので、画像は保存してから追加してください。</p></div>';
document.body.appendChild(ov);
var cv=ov.querySelector("#rpC"),ta=ov.querySelector("#rpT"),ck=ov.querySelector("#rpN"),cur=null;
function wrap(c,t,mw){var out=[],NS="、。，．」』）！？!?…ー,.)";String(t).split("\n").forEach(function(p){var l="";for(var i=0;i<p.length;i++){var ch=p[i];if(l&&c.measureText(l+ch).width>mw&&NS.indexOf(ch)<0){out.push(l);l=ch}else l+=ch}out.push(l)});
var n=out.length;if(n>1&&out[n-1].length===1&&out[n-2].length>3){out[n-1]=out[n-2].slice(-1)+out[n-1];out[n-2]=out[n-2].slice(0,-1)}return out}
function sp(c,v){try{c.letterSpacing=v}catch(e){}}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
var mc=document.createElement("canvas").getContext("2d");
function draw(){if(!cur)return;var px=60,who=(ck.checked&&cur.name?cur.name+" さん":"ファンの方")+" からのメッセージ";
var msg=cur.msg||(cur.song?"「"+cur.song+"」をリクエストしてくれました":"");
mc.font="700 34px "+SANS;var ml=wrap(mc,msg,W-px*2-80);if(ml.length>4){ml=ml.slice(0,4);ml[3]=ml[3].slice(0,-1)+"…"}
var txt=ta.value.trim()||"ここにお返事が入ります",fs=38,rl,rw=W-px-170-80-60;
for(;fs>=26;fs-=2){mc.font="700 "+fs+"px "+SANS;rl=wrap(mc,txt,rw);if(rl.length<=4)break}
var mh=ml.length*54+56,my=118,ry=my+mh+34,rh=Math.max(120,rl.length*fs*1.55+52),fy=ry+Math.max(rh,150)+34,h=fy+54;
cv.height=h;var c=cv.getContext("2d");
var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#241a42");g.addColorStop(1,"#0f0a1c");c.fillStyle=g;c.fillRect(0,0,W,h);
c.fillStyle="rgba(217,200,245,.07)";for(var x=20;x<W;x+=40)for(var y=20;y<h;y+=40){c.beginPath();c.arc(x,y,2,0,7);c.fill()}
var s=7;function rn(){s=(s*9301+49297)%233280;return s/233280}
for(var i=0;i<60;i++){c.fillStyle="rgba(217,200,245,"+(.15+rn()*.4).toFixed(2)+")";var q=1+rn()*1.8;c.fillRect(rn()*W,rn()*h,q,q)}
c.textBaseline="alphabetic";c.font="700 26px "+SANS;var pw=c.measureText(who).width+56;
var pg=c.createLinearGradient(px,0,px+pw,0);pg.addColorStop(0,"#8a5fdc");pg.addColorStop(1,"#a77ee8");c.fillStyle=pg;rr(c,px,46,pw,52,26);c.fill();c.fillStyle="#fff";c.fillText(who,px+28,82);
c.fillStyle="#b9a6e0";rr(c,px,my+7,W-px*2,mh,30);c.fill();c.fillStyle="#efe8fb";rr(c,px,my,W-px*2,mh,30);c.fill();
c.fillStyle="#2f2a3a";c.font="700 34px "+SANS;ml.forEach(function(t,i){c.fillText(t,px+40,my+28+38+i*54-8)});
var bx=px+170,by=ry;c.fillStyle="#7a4fe0";rr(c,bx,by+6,W-px-bx,rh,34);c.fill();
var bg=c.createLinearGradient(0,by,0,by+rh);bg.addColorStop(0,"#b08af0");bg.addColorStop(1,"#9467e6");c.fillStyle=bg;rr(c,bx,by,W-px-bx,rh,34);c.fill();
c.beginPath();c.moveTo(bx+6,by+38);c.lineTo(bx-20,by+54);c.lineTo(bx+6,by+72);c.closePath();c.fillStyle="#a37be9";c.fill();
var ax=px+55,ay=by+58;c.save();c.beginPath();c.arc(ax,ay,52,0,7);c.clip();c.fillStyle="#241a42";c.fillRect(ax-52,ay-52,104,104);
if(fc.complete&&fc.naturalWidth)c.drawImage(fc,310,0,300,300,ax-52,ay-52,104,104);c.restore();
c.lineWidth=4;c.strokeStyle="#d9c8f5";c.beginPath();c.arc(ax,ay,52,0,7);c.stroke();
c.fillStyle="#d9c8f5";c.font="700 22px "+SANS;c.textAlign="center";c.fillText("真咲",ax,ay+84);c.textAlign="left";
c.font="700 "+fs+"px "+SANS;c.fillStyle=ta.value.trim()?"#fff":"rgba(255,255,255,.45)";var th=rl.length*fs*1.55,ty=by+(rh-th)/2+fs*1.1;rl.forEach(function(t,i){c.fillText(t,bx+40,ty+i*fs*1.55-fs*.05)});
if(im.complete&&im.naturalWidth){var bh2=44,bw2=bh2*im.naturalWidth/im.naturalHeight;c.globalAlpha=.9;c.drawImage(im,px,fy-26,bw2,bh2);c.globalAlpha=1}
c.textAlign="right";c.fillStyle="rgba(217,200,245,.85)";c.font="700 22px "+SANS;var f2="masaki-room.github.io";c.fillText("真咲   /   "+f2,W-px,fy+4);c.textAlign="left"}
function open(o){cur=o;ta.value="";ov.hidden=false;document.body.style.overflow="hidden";ov.scrollTop=0;
Promise.all([document.fonts.load('700 30px "Zen Kaku Gothic New"'),document.fonts.load('400 28px "Zen Kaku Gothic New"'),document.fonts.load('500 22px Oswald')]).catch(function(){}).then(draw);draw()}
function close(){ov.hidden=true;document.body.style.overflow=""}
ta.addEventListener("input",draw);ck.addEventListener("change",draw);
ov.querySelector("#rpQ").onclick=close;
function blob(cb){cv.toBlob(cb,"image/png")}
ov.querySelector("#rpS").onclick=function(){if(!ta.value.trim()){alert("お返事を入力してください");return}draw();blob(function(b){var f=new File([b],"masaki-reply.png",{type:"image/png"});
if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],text:"メッセージにお返事しました\nhttps://masaki-room.github.io/"}).catch(function(){})}
else{var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="masaki-reply.png";document.body.appendChild(a);a.click();a.remove()}})};
ov.querySelector("#rpX").onclick=function(){window.open("https://twitter.com/intent/tweet?text="+encodeURIComponent("メッセージにお返事しました\nhttps://masaki-room.github.io/"),"_blank","noopener")};
function deco(){document.querySelectorAll("#reqList .item.req,#msgList .item.req").forEach(function(it){if(it.querySelector(".rp-go"))return;var b=it.querySelector("b");if(!b)return;
var song=it.parentNode&&it.parentNode.id==="msgList"?"":b.textContent,name="",msg="",nodes=[].slice.call(it.childNodes),i=nodes.indexOf(b);
if(nodes[i+2]&&nodes[i+2].nodeType===3)name=nodes[i+2].textContent;if(name==="（匿名）")name="";
var hs=it.querySelectorAll("span.hint");if(hs.length>1)msg=hs[0].textContent;
var bt=document.createElement("button");bt.type="button";bt.className="btn ghost s rp-go";bt.textContent="お返事画像をつくる";bt.onclick=function(){open({song:song,name:name,msg:msg})};it.appendChild(document.createElement("br"));it.appendChild(bt)})}
var tm=0;new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(deco,80)}).observe(document.body,{childList:true,subtree:true});deco();
})();
