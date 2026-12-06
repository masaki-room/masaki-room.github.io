/* =========================================================
   更新はここだけ（本番では「かんたん更新ページ」から変更できます）
   ========================================================= */
const SITE = {
  name: "真咲",
  catch: "",
  catch2: "",
  ctaText: "配信を見にいく",
  season: "winter",           // "none" / "winter"(雪) ※季節・イベント装飾の切り替え
  watchUrl: "https://www.mirrativ.com/user/158657695",
  news: [
    ["2026.11.25", "INFO", "公式サイトを公開しました。"],
    ["2026.11.25", "INFO", "歌える曲リストとリクエスト機能を追加しました。"]
  ],
  // 配信予定は「HP更新ページ」から追加します（{d:"2026-11-29",t:"22:00〜",ti:"歌枠",p:"Mirrativ"}）
  schedule: [],
  scheduleNote: "※予定は変更になることがあります。最新情報はXでお知らせします。",
  songsUrl: "https://utalis.github.io/u/masaki06-utamita",
  songs: [ // リクエスト欄の候補（※サンプル。本番は歌える曲リストに合わせて差し替え）
    ["サンプル曲 1","アーティスト名","J-POP"],
    ["サンプル曲 2","アーティスト名","ボカロ"],
    ["サンプル曲 3","アーティスト名","アニソン"]
  ],
  links: [
    ["X", "@masaki_0624513", "https://x.com/masaki_0624513"],
    ["YouTube", "チャンネル", "https://www.youtube.com/channel/UCgAyIApoO42E0QedKv5QtaA"],
    ["Mirrativ", "配信ページ", "https://www.mirrativ.com/user/158657695"],
    ["歌える曲リスト", "歌える曲の一覧・リクエスト", "songs.html"]
  ],
  profile: [
    ["名前・読み方", "真咲（まさき）"],
    ["誕生日", "9/12"],
    ["性格", "クール、低音女子"],
    ["趣味・特技", "歌（カラオケ）、ダンス、イラスト"],
    ["活動内容", "歌枠（メイン）、ゲーム配信"],
    ["イメージカラー", "紫"],
    ["ファンネーム", "まさリス"],
    ["好きなもの", "寿司、唐揚げ、チャーハン"],
    ["推し歌い手", "いれいす 様"],
    ["一言メッセージ", "真咲として新たにスタートした私を、応援しにきてくれると助かります！"]
  ]
};
const PAGES=[["index.html","HOME","トップ"],["profile.html","PROFILE","プロフィール"],["schedule.html","SCHEDULE","配信予定"],["songs.html","SONGS","歌える曲"],["omikuji.html","OMIKUJI","おみくじ・スタンプ"],["links.html","LINKS","リンク"]];
const FORTUNES = [
  {r:"大吉", m:"今夜は想いがまっすぐ届く日。\n気になることに踏み出して。", l:"ラッキー：紫の光"},
  {r:"吉",   m:"静かな夜に、いい流れがやってくる。\nゆっくり歩けば大丈夫。", l:"ラッキー：蝶のモチーフ"},
  {r:"中吉", m:"小さな楽しみが重なる一日。\n好きな曲を聴いて整えて。", l:"ラッキー：音符"},
  {r:"小吉", m:"焦らなければ、ちゃんと追いつく。\n深呼吸をひとつ。", l:"ラッキー：夜空の散歩"},
  {r:"末吉", m:"控えめがちょうどいい日。\n夜ふかしは、ほどほどに。", l:"ラッキー：温かい飲み物"},
  {r:"凶",   m:"今日は休むのも作戦。\n明日の自分にバトンを渡そう。", l:"ラッキー：早めのおやすみ"}
];
const FW=[18,28,22,18,10,4];

/* ===== helpers ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
function toast(t){const e=$("#toast");if(!e)return;e.textContent=t;e.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("show"),2400)}
const cur=(location.pathname.split("/").pop()||"index.html");

/* ===== shared chrome ===== */
(function(){
  document.body.insertAdjacentHTML("afterbegin",
   `<canvas id="stars"></canvas><div id="fx"></div>
    <nav><a class="logo" href="index.html"><img src="img/logo.png" alt="真咲 MASAKI OFFICIAL"></a>
      <ul>${PAGES.slice(1).map(p=>`<li><a href="${p[0]}" class="${p[0]===cur?'cur':''}">${p[1]}</a></li>`).join("")}</ul>
      <button class="burger" id="burger" aria-label="menu"><i></i></button></nav>
    <div class="mmenu" id="mmenu"><button class="mclose" id="mclose" aria-label="閉じる"><i></i></button>${PAGES.map(p=>`<a href="${p[0]}">${p[1]}<small>${p[2]}</small></a>`).join("")}</div>
    <div class="toast" id="toast"></div>`);
  const mm=()=>{$("#burger").classList.remove("open");$("#mmenu").classList.remove("open")};
  $("#burger").onclick=()=>{$("#burger").classList.toggle("open");$("#mmenu").classList.toggle("open")};
  $("#mclose").onclick=mm;$("#mmenu").addEventListener("click",e=>{if(e.target.id==="mmenu"||e.target.closest("a"))mm()});
  addEventListener("keydown",e=>{if(e.key==="Escape")mm()});
  document.body.insertAdjacentHTML("beforeend",`<footer><div>© 2026 MASAKI. All Rights Reserved.</div><details class="credits"><summary>CREDITS</summary><div class="credit">Site by イロハミント（湊音ヒロ）</div><div class="credit">素材：蝶のイラスト／チコデザ</div><div class="credit">歌える曲リスト：UTAEMO</div></details></footer>`);
})();

/* ===== opening (premium v3) ===== */
(function(){
  if(cur!=="index.html"&&cur!=="")return;
  let seen=false;try{seen=sessionStorage.getItem("mk_op")}catch(e){}
  if(seen)return;
  document.body.classList.add("op-wait");
  const o=document.createElement("div");o.id="op3";
  o.innerHTML=`${Array.from({length:9},(_,i)=>`<i class="c st" style="--i:${i}"><b class="sk"></b></i>`).join("")}<i class="flash"></i><i class="fl"></i>
  <div class="oc"><div class="olg"><img src="img/logo.png" alt=""></div>
  <div class="onum"><b id="opn">000</b><span>%</span></div><div class="obar"><i id="opb"></i></div>
  <div class="otap">TAP TO ENTER</div></div><div class="ocorner tl"></div><div class="ocorner br"></div>`;
  document.body.appendChild(o);document.body.style.overflow="hidden";
  const n=$("#opn"),bar=$("#opb"),lg=o.querySelector(".olg img");
  let done=false,t0=performance.now(),D=2600,ready=false;
  const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  (function step(now){const p=Math.min((now-t0)/D,1),v=Math.round(ease(p)*100);n.textContent=String(v).padStart(3,"0");bar.style.width=v+"%";o.style.setProperty("--p",(v/100).toFixed(3));lg.style.clipPath=`inset(0 ${100-v}% 0 0)`;
    if(p<1)requestAnimationFrame(step);else{ready=true;o.classList.add("ready")}})(t0);
  const close=()=>{if(done||!ready)return;done=true;o.classList.add("open");
    for(let i=0;i<18;i++){const bt=i%3!==2,e=document.createElement(bt?"img":"span");if(bt)e.src="img/butterfly.webp";else e.textContent=i%2?"♪":"♫";e.className="bf";
      const ang=Math.random()*Math.PI*2,r=Math.min(innerWidth,innerHeight)*(.3+Math.random()*.55);
      e.style.cssText=`--s:${bt?20+Math.random()*30:18+Math.random()*16}px;--x:${Math.cos(ang)*r*1.1}px;--y:${Math.sin(ang)*r*1.2-30}px;--r:${(Math.random()-.5)*160}deg;--d:${(Math.random()*.25).toFixed(2)}s`;o.appendChild(e)}try{sessionStorage.setItem("mk_op","1")}catch(e){}
    setTimeout(()=>{document.body.classList.remove("op-wait");document.body.style.overflow=""},650);setTimeout(()=>o.remove(),2600)};
  o.addEventListener("click",close);
  setTimeout(()=>{ready=true;close()},9000);
})();

/* ===== page parts ===== */
const H=(sel,html)=>{const e=$(sel);if(e)e.innerHTML=html};
if($("#h-name")){$("#h-name").textContent=SITE.name;{const L=$(".hero .lead");if(SITE.catch||SITE.catch2)L.innerHTML=esc(SITE.catch)+"<br>"+esc(SITE.catch2);else L.remove()}const a=$("#h-cta");a.href=SITE.watchUrl;a.target="_blank";a.rel="noopener";a.textContent=SITE.ctaText}
const en=["MON","TUE","WED","THU","FRI","SAT","SUN"];
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function weekDays(){const now=new Date(),dow=(now.getDay()+6)%7;const mon=new Date(now);mon.setDate(now.getDate()-dow);mon.setHours(0,0,0,0);const out=[];for(let i=0;i<7;i++){const d=new Date(mon);d.setDate(mon.getDate()+i);const k=ymd(d);out.push({d,i,list:(SITE.schedule||[]).filter(x=>x.d===k).sort((p,q)=>String(p.t).localeCompare(String(q.t))),isToday:i===dow,past:i<dow})}return out}
function renderDyn(){
  const news=(SITE.news||[]).slice().sort((x,y)=>String(y[0]).localeCompare(String(x[0])));
  H("#newsList",news.length?news.map(n=>`<li><time>${esc(n[0])}</time><span class="tag">${esc(n[1])}</span><span>${esc(n[2])}</span></li>`).join(""):"<li><span>お知らせはまだありません。</span></li>");
  H("#week",weekDays().map(({d,i,list,isToday})=>`<div class="day ${isToday?'today':''} ${list.length?'':'off'}"><div class="d">${d.getMonth()+1}/${d.getDate()}<small>${en[i]}</small></div><div class="t">${list.length?list.map(s=>`<b>${esc(s.ti)}</b><span>${esc(s.t)} ／ ${esc(s.p)}</span>`).join(""):`<span>予定なし</span>`}</div><div>${isToday&&list.length?'<span class="badge live">TODAY</span>':list.length?'<span class="badge">LIVE</span>':''}</div></div>`).join(""));
  if($("#weekRange")){const w=weekDays();const a=w[0].d,b=w[6].d;$("#weekRange").innerHTML=`<b>${a.getMonth()+1}/${a.getDate()}</b> — <b>${b.getMonth()+1}/${b.getDate()}</b>`}
  if($("#weekNote"))$("#weekNote").textContent=SITE.scheduleNote;
  if($("#nextLive")){const t=ymd(new Date());const up=(SITE.schedule||[]).filter(x=>x.d>=t).sort((p,q)=>(p.d+p.t).localeCompare(q.d+q.t))[0];
    if(up){const d=new Date(up.d+"T00:00:00");$("#nextLive").innerHTML=`<div class="big"><small>NEXT LIVE</small>${d.getMonth()+1}/${d.getDate()} ${en[(d.getDay()+6)%7]} ${esc(up.t)}</div><div>${esc(up.ti)}<br><span style="opacity:.7;font-size:13px">${esc(up.p)}</span></div><a class="cta sm" href="${esc(SITE.watchUrl)}" target="_blank" rel="noopener">配信へ</a>`}
    else $("#nextLive").innerHTML=`<div>配信予定は決まり次第お知らせします。Xもチェックしてね。</div>`}
  H("#p-dl",SITE.profile.map(i=>`<div class="row"><dt>${esc(i[0])}</dt><dd>${esc(i[1])}</dd></div>`).join(""));
  if(SITE.photo){const im=document.querySelector(".pcard img");if(im)im.src=SITE.photo}
}
renderDyn();
/* ===== 「HP更新ページ」で保存した内容を読み込む（Supabase・公開読み取り） ===== */
const SB_URL="https://uglxilcwbgqoofnzngux.supabase.co/rest/v1/rpc/",SB_KEY="sb_publishable_R83zSq90hslRd5jl04sIPg_hZlLxfRC";
function sbCall(fn,args){return fetch(SB_URL+fn,{method:"POST",headers:{apikey:SB_KEY,"Content-Type":"application/json"},body:JSON.stringify(args||{})}).then(r=>{if(!r.ok)throw new Error(fn);return r.json()})}
function applyPub(j){if(!j||typeof j!=="object")return;
  if(Array.isArray(j.news))SITE.news=j.news;
  if(Array.isArray(j.schedule))SITE.schedule=j.schedule;
  if(typeof j.schedule_note==="string"&&j.schedule_note)SITE.scheduleNote=j.schedule_note;
  if(Array.isArray(j.profile)&&j.profile.length)SITE.profile=j.profile;
  if(typeof j.photo==="string"&&j.photo.startsWith("data:image/"))SITE.photo=j.photo;
  renderDyn()}
(function(){let c=null;try{c=JSON.parse(localStorage.getItem("mk_pub")||"null")}catch(e){}applyPub(c);
  sbCall("masaki_public").then(j=>{try{localStorage.setItem("mk_pub",JSON.stringify(j))}catch(e){}applyPub(j)}).catch(()=>{})})();
H("#linkList",SITE.links.map(l=>`<a class="lk-card" href="${esc(l[2])}"${/^https?:/.test(l[2])?' target="_blank" rel="noopener"':""}><b>${esc(l[0])}</b><span>${esc(l[1])}</span></a>`).join(""));
document.querySelectorAll(".songsLink").forEach(a=>{a.href=SITE.songsUrl;a.target="_blank";a.rel="noopener"});
/* song list (UTAEMO data, native) */
function songRow(c){c=(c||"").normalize("NFD")[0]||"";const R=[["あ","あいうえお"],["か","かきくけこ"],["さ","さしすせそ"],["た","たちつてと"],["な","なにぬねの"],["は","はひふへほ"],["ま","まみむめも"],["や","やゆよ"],["ら","らりるれろ"],["わ","わをん"]];for(const r of R)if(r[1].includes(c))return r[0];return "他"}
const MARK={favorite:"FAVORITE",learning:"練習中",ohako:"十八番",signature:"十八番"};
function initSongs(D){
  const songs=D.songs.slice().sort((x,y)=>x.y.localeCompare(y.y,"ja")||x.ty.localeCompare(y.ty,"ja"));
  SITE.songs=songs.map(s=>[s.t,s.a,""]);if(window.fillReqSongs)fillReqSongs();
  if($("#slL")){
    let row="全",q="",mode="all";
    const arts=new Set(songs.map(s=>s.a));
    $("#slN").textContent=songs.length;$("#slA").textContent=arts.size;
    $("#slU").textContent="UPDATED "+String(D.updatedAt).slice(0,10).replace(/-/g,".");
    const rk=s=>songRow(mode==="t"?s.ty:s.y);
    const buildChips=()=>{
      const rows=["全",...["あ","か","さ","た","な","は","ま","や","ら","わ","他"].filter(r=>songs.some(s=>rk(s)===r))];
      if(!rows.includes(row))row="全";
      $("#slC").innerHTML=rows.map(r=>`<button type="button" data-r="${r}" class="${r===row?"on":""}">${r==="全"?"ALL":r}</button>`).join("")};
    buildChips();
    const draw=(only)=>{
      let L=songs.filter(s=>(row==="全"||rk(s)===row)&&(!q||(mode==="t"?s.t+s.ty:mode==="a"?s.a+s.y:s.t+s.a+s.ty+s.y).toLowerCase().includes(q)));
      if(only)L=[only];
      const x=$("#slX");if(x)x.hidden=!only;
      const g={};L.forEach(s=>(g[s.a]=g[s.a]||[]).push(s));
      $("#slL").innerHTML=L.length?Object.keys(g).map(a=>`<li class="sl-art"><div class="sl-an">${esc(a)}<small>${g[a].length}曲</small></div>${g[a].map(s=>`<div class="sl-song"><span>${esc(s.t)}</span>${s.m?`<em class="mk-${s.m}">${MARK[s.m]||""}</em>`:""}<button type="button" class="sl-cm" data-t="${esc(s.t)}" data-a="${esc(s.a)}" aria-label="コメント用にコピー">コメント用コピー</button></div>`).join("")}</li>`).join(""):`<li class="sl-none">見つかりませんでした。リクエスト欄からどうぞ。</li>`;
    };
    if(!$("#slX")){const x=document.createElement("div");x.id="slX";x.hidden=true;x.innerHTML='<span>RANDOM PICK</span><button type="button">解除して一覧に戻る ✕</button>';$("#slL").before(x);x.querySelector("button").addEventListener("click",()=>draw())}
    $("#slC").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;row=b.dataset.r;[...$("#slC").children].forEach(x=>x.classList.toggle("on",x===b));draw()});
    $("#slQ").addEventListener("input",e=>{q=e.target.value.trim().toLowerCase();draw()});
    $("#slR").addEventListener("click",()=>{const base=songs.filter(s=>(row==="全"||rk(s)===row));if(base.length){draw(base[Math.floor(Math.random()*base.length)])}});
    $("#slL").addEventListener("click",e=>{const b=e.target.closest(".sl-cm");if(!b)return;
      const txt="【リクエスト】"+b.dataset.t+"／"+b.dataset.a;
      const ok=()=>{const o=b.textContent;b.textContent="コピー済み ✓";b.classList.add("done");setTimeout(()=>{b.textContent=o;b.classList.remove("done")},1800)};
      const fb=()=>{const t=document.createElement("textarea");t.value=txt;t.style.cssText="position:fixed;opacity:0";document.body.appendChild(t);t.select();try{document.execCommand("copy")}catch(_){}t.remove();ok()};
      (navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt).then(ok,fb):fb())});
    $("#slM").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;mode=b.dataset.k;[...$("#slM").querySelectorAll("button")].forEach(x=>x.classList.toggle("on",x===b));buildChips();$("#slQ").placeholder=mode==="t"?"曲名で探す":mode==="a"?"アーティストで探す":"曲名・アーティストで探す";draw()});
    draw();
  }
}
/* UTAEMO「HPに反映する」連携（あんて｡HPと同じ方式）: 公開・読み取り専用フィード。失敗時は songs-data.js を表示 */
const UT_FEED="https://utaeru-api.manabit.workers.dev/api/hp/masaki-hp/songs",UT_KEY="mk_utaemo";
function utMap(j){
  if(!j||j.schemaVersion!==1||!Array.isArray(j.songs))return null;
  const P=["signature","favorite","learning"];
  const songs=j.songs.filter(x=>x&&typeof x.t==="string"&&x.t).map(x=>({t:x.t,a:x.a||"",y:x.y||x.a||"",ty:x.ty||x.t,m:(Array.isArray(x.m)&&P.find(k=>x.m.includes(k)))||""}));
  return {updatedAt:String(j.publishedAt||"").slice(0,10)||(window.SONGDATA||{}).updatedAt,credit:(window.SONGDATA||{}).credit,songs};
}
function startSongs(){
  const fallback=()=>{let c=null;try{c=utMap(JSON.parse(localStorage.getItem(UT_KEY)||"null"))}catch(e){}return c||window.SONGDATA};
  if(!$("#slL")){if(window.SONGDATA)initSongs(window.SONGDATA);return}
  const ctl=window.AbortController?new AbortController():null,tm=ctl?setTimeout(()=>ctl.abort(),8000):0;
  fetch(UT_FEED,{cache:"no-cache",credentials:"omit",signal:ctl?ctl.signal:undefined}).then(r=>{clearTimeout(tm);
    if(r.status===404){try{localStorage.removeItem(UT_KEY)}catch(e){}return null}
    if(!r.ok)throw 0;return r.json()}).then(j=>{
    if(j===null)return window.SONGDATA;
    const m=utMap(j);if(!m)throw 0;try{localStorage.setItem(UT_KEY,JSON.stringify(j))}catch(e){}return m
  }).catch(()=>{clearTimeout(tm);return fallback()}).then(D=>{if(D)initSongs(D)});
}
startSongs();

/* request */
if($("#reqForm")){
  window.fillReqSongs=()=>{$("#rSong").innerHTML=`<option value="" disabled selected>曲を選ぶ</option>`+SITE.songs.map((s,i)=>`<option value="${i}">${esc(s[0])} / ${esc(s[1])}</option>`).join("")+`<option value="other">リストにない曲（ひとことに記入）</option>`};fillReqSongs();
  const renderSent=()=>{const l=ls.get("mk_req",[]);$("#sent").innerHTML=l.slice(-3).reverse().map(r=>`<li>♪ ${esc(r.song)} <span style="opacity:.6">— ${esc(r.name)}</span></li>`).join("")};
  $("#reqForm").addEventListener("submit",e=>{e.preventDefault();const f=e.target,btn=f.querySelector("button[type=submit]");const v=$("#rSong").value,song=v==="other"?"（リスト外）":SITE.songs[v][0]+" / "+SITE.songs[v][1];
    const name=$("#rName").value.trim(),msg=$("#rMsg").value.trim();if(btn)btn.disabled=true;
    sbCall("masaki_req_add",{n:name,s:song,m:msg}).then(()=>{const l=ls.get("mk_req",[]);l.push({name,song:song.split(" / ")[0],at:Date.now()});ls.set("mk_req",l);f.reset();renderSent();toast("リクエストを送りました")}).catch(()=>toast("送信できませんでした。少し待ってもう一度どうぞ")).finally(()=>{if(btn)btn.disabled=false})});
  renderSent();
}

/* omikuji + stamp */
function pick(){let t=FW.reduce((a,b)=>a+b),r=Math.random()*t;for(let i=0;i<FW.length;i++){if((r-=FW[i])<0)return FORTUNES[i]}return FORTUNES[1]}
const N=10;
function renderStamps(){
  if(!$("#stamps"))return;
  const st=ls.get("mk_stamp",{days:[],done:0});const c=st.days.length;
  let h="";for(let i=0;i<N;i++)h+=i<c?`<div class="st on"><img src="img/butterfly.webp" alt=""></div>`:`<div class="st">${i+1}</div>`;
  $("#stamps").innerHTML=h;
  $("#stInfo").innerHTML=c>=N?`<b>COMPLETE!</b> コンプリートおめでとう。配信中に画面を見せてね。`:`あと <b>${N-c}</b> 個でコンプリート${st.done?`（達成 ${st.done} 回）`:""}`;
  const done=st.days.includes(today());const b=$("#stampBtn");b.disabled=done;b.style.opacity=done?.5:1;b.textContent=done?"今日はもう押しました":"今日のスタンプを押す";
}
function stampDay(auto){const st=ls.get("mk_stamp",{days:[],done:0});if(st.days.includes(today()))return;if(st.days.length>=N){st.days=[];st.done=(st.done||0)+1}st.days.push(today());ls.set("mk_stamp",st);renderStamps();toast(auto?"おみくじのお礼に、スタンプを1つ押しました":"スタンプを押しました")}
if($("#draw")){
  const show=f=>{$("#slip").innerHTML=`<div class="r">${f.r}</div><div class="m">${esc(f.m).replace(/\n/g,"<br>")}</div><div class="lk">${esc(f.l)}</div>`};
  const lock=()=>{$("#draw").textContent="今日はもう引きました";$("#draw").disabled=true;$("#draw").style.opacity=.5};
  const s=ls.get("mk_omi",null);if(s&&s.d===today()){show(s.f);lock()}
  $("#draw").onclick=()=>{const s=ls.get("mk_omi",null);if(s&&s.d===today())return;const f=pick();ls.set("mk_omi",{d:today(),f});lock();const ob=$("#obox");if(ob)ob.classList.add("shake");setTimeout(()=>{if(ob)ob.classList.remove("shake");show(f);stampDay(true)},750)};
  $("#stampBtn").onclick=()=>stampDay(false);
  renderStamps();
}

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

/* stars */
(function(){
  const cv=$("#stars"),cx=cv.getContext("2d");let W,H,stars=[],sh=null;
  function size(){const r=devicePixelRatio||1;W=cv.width=innerWidth*r;H=cv.height=innerHeight*r;stars=[];const n=Math.round(innerWidth*innerHeight/5500);for(let i=0;i<n;i++)stars.push({x:Math.random()*W,y:Math.random()*H,r:(Math.random()*1.2+.3)*r,p:Math.random()*6.28,s:Math.random()*.02+.005,c:Math.random()<.25?"167,126,232":"217,200,245"})}
  size();addEventListener("resize",size);
  const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
  (function loop(){cx.clearRect(0,0,W,H);for(const s of stars){s.p+=s.s;cx.fillStyle=`rgba(${s.c},${.35+.65*Math.abs(Math.sin(s.p))})`;cx.beginPath();cx.arc(s.x,((s.y-(window.__sy||0))%H+H)%H,s.r,0,6.283);cx.fill()}
    if(!reduce){if(!sh&&Math.random()<.003){const r=devicePixelRatio||1;sh={x:Math.random()*W*.8+W*.2,y:Math.random()*H*.3,l:0,v:12*r}}
      if(sh){const g=cx.createLinearGradient(sh.x,sh.y,sh.x+sh.l,sh.y-sh.l*.5);g.addColorStop(0,"rgba(255,255,255,.9)");g.addColorStop(1,"rgba(167,126,232,0)");cx.strokeStyle=g;cx.lineWidth=1.6;cx.beginPath();cx.moveTo(sh.x,sh.y);cx.lineTo(sh.x+sh.l,sh.y-sh.l*.5);cx.stroke();sh.x-=sh.v;sh.y+=sh.v*.5;sh.l=Math.min(sh.l+6,140);if(sh.x<-200||sh.y>H)sh=null}}
    requestAnimationFrame(loop)})();
})();

/* butterflies, notes, season */
(function(){
  const fx=$("#fx");
  const bfs=[{t:"12%",s:36,dx:34,dy:6,dl:0},{t:"38%",s:24,dx:44,dy:8,dl:-14},{t:"62%",s:30,dx:38,dy:7,dl:-26},{t:"80%",s:20,dx:52,dy:9,dl:-8}];
  fx.innerHTML=bfs.map(b=>`<div class="bf" style="top:${b.t};--s:${b.s}px;--dx:${b.dx}s;--dy:${b.dy}s;--dl:${b.dl}s"><div class="in"><img src="img/butterfly.webp" alt=""></div></div>`).join("");
  const sym=["♪","♫","♩","♬"];let h="";
  for(let i=0;i<9;i++)h+=`<span class="nt" style="left:${Math.round(Math.random()*95)}%;--s:${16+Math.round(Math.random()*16)}px;--du:${12+Math.round(Math.random()*10)}s;--dl:${-Math.round(Math.random()*20)}s">${sym[i%4]}</span>`;
  if(SITE.season==="winter")for(let i=0;i<22;i++)h+=`<span class="snow" style="left:${Math.round(Math.random()*100)}%;--s:${8+Math.round(Math.random()*10)}px;--du:${9+Math.round(Math.random()*9)}s;--dl:${-Math.round(Math.random()*18)}s">${i%3?"•":"❄"}</span>`;
  fx.insertAdjacentHTML("beforeend",h);
})();
if($("#watch2")){const a=$("#watch2");a.href=SITE.watchUrl;a.target="_blank";a.rel="noopener"}

/* ===== v3: glitch / mode / cursor ===== */
(function(){
  const $=(s,r=document)=>r.querySelector(s);
  // mono mode
  try{if(localStorage.getItem("mk_mono")==="1")document.body.classList.add("mono")}catch(e){}
  const mb=document.createElement("button");mb.className="modebtn";
  const lab=()=>{mb.textContent=document.body.classList.contains("mono")?"MODE : MONO":"MODE : VIOLET";};
  mb.addEventListener("click",()=>{document.body.classList.toggle("mono");try{localStorage.setItem("mk_mono",document.body.classList.contains("mono")?"1":"0")}catch(e){};lab()});
  document.body.appendChild(mb);lab();
  function kick(){}
  // cursor glow
  (function(){const q=s=>document.querySelector(s),red=matchMedia("(prefers-reduced-motion:reduce)").matches;function cu(el){const to=parseInt(el.textContent,10);if(!to||red||el._cu===to)return;el._cu=to;const t0=performance.now(),d=900;el._busy=true;(function f(t){const p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,3);el.textContent=Math.round(to*e);if(p<1)requestAnimationFrame(f);else{el.textContent=to;el._busy=false}})(t0);}["#slN","#slA"].forEach(s=>{const el=q(s);if(!el)return;new MutationObserver(()=>{if(!el._busy)cu(el)}).observe(el,{childList:true,characterData:true,subtree:true})});if(!red){const b=document.createElement("div");b.className="ptb";document.body.appendChild(b);let on=false;try{on=sessionStorage.getItem("mk_pt")==="1";sessionStorage.removeItem("mk_pt")}catch(e){}if(on){b.className="ptb in";requestAnimationFrame(()=>requestAnimationFrame(()=>{b.className="ptb out"}))}document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[href]");if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;if(a.target&&a.target!=="_self")return;let u;try{u=new URL(a.href,location.href)}catch(x){return}if(u.origin!==location.origin||u.pathname===location.pathname||!/\.html$|\/$/.test(u.pathname))return;e.preventDefault();try{sessionStorage.setItem("mk_pt","1")}catch(x){}b.className="ptb cover";setTimeout(()=>{location.href=a.href},380);});addEventListener("pageshow",ev=>{if(ev.persisted)b.className="ptb"});}const sl=q("#slip");if(sl)new MutationObserver(()=>{const r=sl.querySelector(".r");if(!r||sl.querySelector(".sh-x"))return;const a=document.createElement("a");a.className="sh-x";a.target="_blank";a.rel="noopener";a.href="https://twitter.com/intent/tweet?text="+encodeURIComponent("真咲 MASAKI OFFICIAL のおみくじ："+r.textContent.trim())+"&url="+encodeURIComponent(location.origin+"/omikuji.html");a.textContent="結果をXに投稿";sl.appendChild(a);}).observe(sl,{childList:true});})();(function(){const red=matchMedia("(prefers-reduced-motion:reduce)").matches;const rb=document.createElement("div");rb.className="rb";document.body.appendChild(rb);let tk=false;function up(){tk=false;const h=document.documentElement.scrollHeight-innerHeight,y=scrollY;rb.style.transform="scaleX("+(h>0?Math.min(1,y/h):0)+")";window.__sy=red?0:y*.06*(devicePixelRatio||1)}addEventListener("scroll",()=>{if(!tk){tk=true;requestAnimationFrame(up)}},{passive:true});addEventListener("resize",up);up();const L=document.querySelector("#slL");if(L&&!L.children.length){L.innerHTML=Array(5).fill('<li class="skl"><i></i><i></i><i></i></li>').join("")}document.addEventListener("pointerdown",e=>{const b=e.target.closest&&e.target.closest(".cta,.sl-cm");if(!b||b.disabled||red)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,p=document.createElement("span");p.className="rip";p.style.cssText="left:"+(e.clientX-r.left-s/2)+"px;top:"+(e.clientY-r.top-s/2)+"px;width:"+s+"px;height:"+s+"px";b.appendChild(p);setTimeout(()=>p.remove(),650);});})();(function(){const red=matchMedia("(prefers-reduced-motion:reduce)").matches,q=s=>document.querySelector(s);const hero=q(".hero");if(hero){hero.insertAdjacentHTML("beforeend",'<div class="h-fog"></div><svg class="cst" viewBox="0 0 320 140" aria-hidden="true"><polyline pathLength="1" points="10,104 70,62 130,86 190,30 250,56 310,16"/><polyline pathLength="1" points="130,86 152,126 214,112"/><g><circle cx="10" cy="104" r="2.6"/><circle cx="70" cy="62" r="2.2"/><circle cx="130" cy="86" r="3"/><circle cx="190" cy="30" r="2.4"/><circle cx="250" cy="56" r="2.2"/><circle cx="310" cy="16" r="2.6"/><circle cx="152" cy="126" r="2"/><circle cx="214" cy="112" r="2.2"/></g></svg>');const t="MASAKI ／ VTUBER ／ STREAMER ／ SINGER ／ ";hero.insertAdjacentHTML("afterend",'<div class="bigmq" aria-hidden="true"><div><span>'+t+'</span><span>'+t+'</span></div></div>');if(!red){let tk=false;const f=()=>{tk=false;hero.style.setProperty("--hp",Math.min(1,Math.max(0,scrollY/(hero.offsetHeight*.85))))};addEventListener("scroll",()=>{if(!tk){tk=true;requestAnimationFrame(f)}},{passive:true});f()}}if(!red){["","b"].forEach(c=>{const d=document.createElement("div");d.className="lb "+c;document.body.appendChild(d)})}const eqh=q("#slL")&&q(".ph small");if(eqh)eqh.insertAdjacentHTML("beforeend",'<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>');const sl=q("#slip");if(sl)new MutationObserver(()=>{const r=sl.querySelector(".r");if(!r||sl._r===r)return;sl._r=r;sl.dataset.k=r.textContent.trim();sl.classList.add("has");if(!red){sl.classList.remove("fl");void sl.offsetWidth;sl.classList.add("fl");setTimeout(()=>sl.classList.remove("fl"),950)}}).observe(sl,{childList:true});})();const cg=document.createElement("div");cg.id="cg";document.body.appendChild(cg);
  addEventListener("pointermove",e=>{cg.style.transform=`translate(${e.clientX}px,${e.clientY}px)`});
})();
;(function(){const im=document.querySelector(".pcard img");if(!im)return;const c=im.closest(".pcard");const h=document.createElement("span");h.className="pz-h";h.textContent="TAP TO ZOOM";c.appendChild(h);c.addEventListener("click",()=>{const o=document.createElement("div");o.className="pz";const i=document.createElement("img");i.src=im.src;i.alt=im.alt;o.appendChild(i);const x=document.createElement("button");x.className="pz-x";x.setAttribute("aria-label","閉じる");x.textContent="×";o.appendChild(x);document.body.appendChild(o);document.body.style.overflow="hidden";requestAnimationFrame(()=>o.classList.add("on"));const k=e=>{if(e.key==="Escape")cl()};const cl=()=>{o.classList.remove("on");document.body.style.overflow="";setTimeout(()=>o.remove(),300);removeEventListener("keydown",k)};addEventListener("keydown",k);o.addEventListener("click",cl)})})();
;(function(){const D=[["8,60 22,52 34,56 46,48 58,34 76,30 82,46 58,34",4,12,22],["5,30 25,60 45,35 65,62 90,32",68,8,24],["20,10 30,45 50,50 70,45 80,12 70,45 55,70 45,90 50,50",38,58,18],["15,20 55,10 85,40 60,80 20,70 15,20",6,64,19],["10,15 25,30 35,50 55,60 75,55 88,70 80,90",72,56,22]];const w=document.createElement("div");w.className="cs2";D.forEach((d,n)=>{let c="";d[0].split(" ").forEach(p=>{const q=p.split(",");c+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="1.2"/>'});w.insertAdjacentHTML("beforeend",'<svg viewBox="0 0 100 100" style="--d:'+(-n*5.5)+'s;left:'+d[1]+'vw;top:'+d[2]+'vh;width:'+d[3]+'vw"><polyline pathLength="1" points="'+d[0]+'"/>'+c+'</svg>')});document.body.appendChild(w)})();
;(function(){const sl=document.querySelector('#slip');if(!sl)return;new MutationObserver(()=>{if(!sl.classList.contains('has'))return;const key=(sl.dataset.k||'')+sl.textContent.length;if(sl.dataset.bz===key)return;sl.dataset.bz=key;const k=sl.dataset.k||'',n=k==='大吉'?26:k==='凶'?0:14;const R=sl.getBoundingClientRect(),cx=R.left+R.width/2,cy=R.top+R.height/2;if(k==='大吉'){const f=document.createElement('div');f.className='ofl';document.body.appendChild(f);setTimeout(()=>f.remove(),900)}for(let i=0;i<n;i++){const p=document.createElement('i');p.className='opt';const a=Math.random()*6.283,d=90+Math.random()*180;p.style.cssText='left:'+cx+'px;top:'+cy+'px;--x:'+Math.cos(a)*d+'px;--y:'+(Math.sin(a)*d-60)+'px;--r:'+Math.random()*360+'deg;animation-delay:'+Math.random()*.15+'s';p.textContent=['♪','♫','·','✦'][i%4];document.body.appendChild(p);setTimeout(()=>p.remove(),1900)}}).observe(sl,{childList:true,attributes:true,subtree:true})})();
;(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const o=document.createElement('div');o.className='pt2';o.innerHTML='<i class="pn p1"></i><i class="pn p2"></i><i class="pn p3"></i><div class="lab"><img src="img/butterfly.webp" alt=""><b></b><u></u></div>';document.body.appendChild(o);const nm=p=>{p=p.split('/').pop().replace(/\.html$/,'');return (p&&p!=='index'?p:'masaki').toUpperCase()};const lb=t=>{const b=o.querySelector('b');b.innerHTML='';[...t].forEach((c,n)=>{const s=document.createElement('i');s.textContent=c;s.style.setProperty('--i',n);b.appendChild(s)})};let on=null;try{on=sessionStorage.getItem('mk_p2');sessionStorage.removeItem('mk_p2')}catch(e){}if(on){lb(on);o.className='pt2 on full';setTimeout(()=>{o.className='pt2 on out';setTimeout(()=>{o.className='pt2'},1000)},160)}document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;if(a.target&&a.target!=='_self')return;let u;try{u=new URL(a.href,location.href)}catch(x){return}if(u.origin!==location.origin||u.pathname===location.pathname||!/\.html$|\/$/.test(u.pathname))return;e.preventDefault();e.stopImmediatePropagation();const t=nm(u.pathname);try{sessionStorage.setItem('mk_p2',t)}catch(x){}lb(t);o.className='pt2 on cv';document.documentElement.classList.add('ptg');setTimeout(()=>{location.href=a.href},820)},true);addEventListener('pageshow',ev=>{if(ev.persisted){o.className='pt2';document.documentElement.classList.remove('ptg')}})})();
;(function(){document.querySelectorAll('.cs2').forEach(e=>e.remove());const D=[[["30,12 68,16 60,48 50,50 40,52 30,12","40,52 34,90 72,88 60,48"],4,10,18],[["78,30 80,50 58,56 52,40 78,30","52,40 38,36 24,40 8,52"],66,8,24],[["5,35 25,62 45,40 65,62 92,30"],40,60,18],[["28,18 36,28 40,42 46,54 52,66 62,80 76,86 84,76 82,64","24,30 36,28 44,24"],70,52,20],[["50,8 50,44 52,92","12,40 50,44 88,30"],6,60,17]];const w=document.createElement('div');w.className='cs2';D.forEach((d,n)=>{const seen={};let c='',pl='';d[0].forEach(p=>{pl+='<polyline pathLength="1" points="'+p+'"/>';p.split(' ').forEach(q=>{if(seen[q])return;seen[q]=1;const z=q.split(',');c+='<circle cx="'+z[0]+'" cy="'+z[1]+'" r="1.4"/>'})});w.insertAdjacentHTML('beforeend','<svg viewBox="0 0 100 100" style="--d:'+(-n*5.5)+'s;left:'+d[1]+'vw;top:'+d[2]+'vh;width:'+d[3]+'vw">'+pl+c+'</svg>')});document.body.appendChild(w)})();
;(function(){const H='<div class="credit">歌える曲リスト：<a href="https://utalis.github.io/" target="_blank" rel="noopener">UTAEMO</a>（<span class="nw">エモカラ収録曲データ提供：真君</span> ／ <span class="nw">情報元：<a href="https://separated-windscreen-557.notion.site/15b0f290a47d80a7a8ccdd12f67e530d?v=1740f290a47d802aa07f000c735a0c76" target="_blank" rel="noopener">エモカラ収録曲リスト（Notion）</a></span>）</div><div class="credit">蝶のイラスト：<a href="https://chicodeza.com/" target="_blank" rel="noopener">チコデザ</a></div><div class="credit">サイト制作：<a href="https://minatohiro-official.github.io/iroha-minto/" target="_blank" rel="noopener">イロハミント / IROHA MINTO</a>（湊音ヒロ）</div>';const f=()=>{const d=document.querySelector("footer details.credits");if(!d)return false;d.querySelectorAll(".credit").forEach(e=>e.remove());d.insertAdjacentHTML("beforeend",H);return true};if(!f()){const o=new MutationObserver(()=>{if(f())o.disconnect()});o.observe(document.documentElement,{childList:true,subtree:true})}})();
;(function(){const chk=()=>{document.querySelectorAll(".reveal:not(.in)").forEach(e=>{const r=e.getBoundingClientRect();if(r.top<innerHeight*.92&&r.bottom>0)e.classList.add("in")})};addEventListener("scroll",chk,{passive:true});addEventListener("resize",chk);chk();setInterval(chk,400)})();
;(function(){const okU=u=>/^https?:\/\/\S+$/i.test(u)||/^[\w-]+\.html$/i.test(u);
function ap(j){if(!j||typeof j!=="object")return;
if(Array.isArray(j.links)&&$("#linkList")){const l=j.links.filter(x=>Array.isArray(x)&&String(x[0]||"").trim()&&okU(String(x[2]||"")));if(l.length){SITE.links=l;H("#linkList",l.map(l=>`<a class="lk-card" href="${esc(l[2])}"${/^https?:/.test(l[2])?' target="_blank" rel="noopener"':""}><b>${esc(l[0])}</b><span>${esc(l[1]||"")}</span></a>`).join(""))}}
const s=j.site;if(s&&typeof s==="object"){
if(typeof s.cta==="string"&&s.cta.trim()){const a=$("#h-cta");if(a)a.textContent=s.cta}
if(typeof s.watch==="string"&&okU(s.watch)){SITE.watchUrl=s.watch;["#h-cta","#watch2"].forEach(q=>{const a=$(q);if(a)a.href=s.watch})}
if(s.season==="none")document.querySelectorAll(".snow").forEach(e=>e.remove())}
if(Array.isArray(j.fortunes)&&j.fortunes.length===6)j.fortunes.forEach((f,i)=>{if(f&&typeof f.m==="string"&&f.m.trim()&&FORTUNES[i]){FORTUNES[i].m=f.m;if(typeof f.l==="string")FORTUNES[i].l=f.l}})}
let c=null;try{c=JSON.parse(localStorage.getItem("mk_pub")||"null")}catch(e){}ap(c);
sbCall("masaki_public").then(ap).catch(()=>{})})();
;(function(){
{const up=document.querySelector("nav ul");if(up&&!up.querySelector('a[href="message.html"]'))up.insertAdjacentHTML("beforeend",`<li><a href="message.html" class="${cur==="message.html"?"cur":""}">MESSAGE</a></li>`);const mm=$("#mmenu");if(mm)mm.insertAdjacentHTML("beforeend",`<a href="message.html">MESSAGE<small>メッセージ</small></a>`)}
if($("#msgForm")){const renderM=()=>{const l=ls.get("mk_msg",[]);$("#msgSent").innerHTML=l.slice(-3).reverse().map(r=>`<li>✉ ${esc(r.t)}</li>`).join("")};
$("#msgForm").addEventListener("submit",e=>{e.preventDefault();const f=e.target,btn=f.querySelector("button[type=submit]"),m=$("#mMsg").value.trim(),n=$("#mName").value.trim();if(!m)return;if(btn)btn.disabled=true;
sbCall("masaki_msg_add",{n:n,m:m}).then(()=>{const l=ls.get("mk_msg",[]);l.push({t:m.slice(0,18)+(m.length>18?"…":""),at:Date.now()});ls.set("mk_msg",l);f.reset();renderM();toast("メッセージを送りました")}).catch(()=>toast("送信できませんでした。少し待ってもう一度どうぞ")).finally(()=>{if(btn)btn.disabled=false})});renderM()}
})();
