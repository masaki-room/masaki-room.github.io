/* HP更新ページ 追加項目: メッセージ / リンク / トップの設定 / おみくじ / 歌える曲 */
(function(){
var SB="https://uglxilcwbgqoofnzngux.supabase.co/rest/v1/rpc/",KEY="sb_publishable_R83zSq90hslRd5jl04sIPg_hZlLxfRC";
var FEED="https://utaeru-api.manabit.workers.dev/api/hp/masaki-hp/songs",UT="https://utalis.github.io/u/masaki06-utamita";
var $=function(s){return document.querySelector(s)};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function call(fn,a){return fetch(SB+fn,{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify(a||{})}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function PW(){try{return sessionStorage.getItem("mk_pw")||""}catch(e){return ""}}
function okUrl(u){return /^https?:\/\/\S+$/i.test(u)||/^[\w-]+\.html$/i.test(u)}
var DEF_LINKS=[["X","@masaki_0624513","https://x.com/masaki_0624513"],["YouTube","チャンネル","https://www.youtube.com/channel/UCgAyIApoO42E0QedKv5QtaA"],["Mirrativ","配信ページ","https://www.mirrativ.com/user/158657695"],["歌える曲リスト","歌える曲の一覧・リクエスト","songs.html"]];
var DEF_SITE={cta:"配信を見にいく",watch:"https://www.mirrativ.com/user/158657695",season:"winter"};
var DEF_FORT=[
{r:"大吉",m:"今夜は想いがまっすぐ届く日。\n気になることに踏み出して。",l:"ラッキー：紫の光"},
{r:"吉",m:"静かな夜に、いい流れがやってくる。\nゆっくり歩けば大丈夫。",l:"ラッキー：蝶のモチーフ"},
{r:"中吉",m:"小さな楽しみが重なる一日。\n好きな曲を聴いて整えて。",l:"ラッキー：音符"},
{r:"小吉",m:"焦らなければ、ちゃんと追いつく。\n深呼吸をひとつ。",l:"ラッキー：夜空の散歩"},
{r:"末吉",m:"控えめがちょうどいい日。\n夜ふかしは、ほどほどに。",l:"ラッキー：温かい飲み物"},
{r:"凶",m:"今日は休むのも作戦。\n明日の自分にバトンを渡そう。",l:"ラッキー：早めのおやすみ"}];
var L=DEF_LINKS.map(function(x){return x.slice()}),S=Object.assign({},DEF_SITE),F=JSON.parse(JSON.stringify(DEF_FORT)),loaded=false;
var tiles=document.querySelector("#home .tiles");
if(!tiles)return;
tiles.insertAdjacentHTML("beforeend",'<button class="tile" data-g2="msgs"><small>MESSAGE</small>メッセージ</button><button class="tile" data-g2="links"><small>LINKS</small>リンク</button><button class="tile" data-g2="site"><small>TOP</small>トップの設定</button><button class="tile" data-g2="fort"><small>OMIKUJI</small>おみくじ</button><button class="tile" data-g2="songs2"><small>SONGS</small>歌える曲</button>');
var wrap=document.querySelector(".wrap");
wrap.insertAdjacentHTML("beforeend",
'<section id="msgs" hidden><button class="back" data-go="home">← もどる</button><div class="card"><b>届いたメッセージ</b><p class="hint">「お返事画像をつくる」から、Xに載せる画像が作れます。</p><div id="msgList" style="margin-top:10px"></div><button class="btn ghost s" id="msgReload" type="button">更新する</button></div></section>'+
'<section id="links" hidden><button class="back" data-go="home">← もどる</button><div class="card"><b>リンク</b><p class="hint">プロフィールの「リンク」ページに並ぶ項目です。</p><div id="lkList"></div><button class="btn ghost s" id="lkAdd" type="button" style="margin-top:6px">＋ 追加する</button><br><button class="btn" id="lkSave" type="button">保存する</button><div class="msg" id="lkMsg"></div></div></section>'+
'<section id="site" hidden><button class="back" data-go="home">← もどる</button><div class="card"><b>トップの設定</b><label>配信ボタンの文字</label><input id="stCta" maxlength="20" placeholder="配信を見にいく"><label>配信ページのURL</label><input id="stWatch" inputmode="url" placeholder="https://"><label>雪の飾り</label><select id="stSeason"><option value="winter">あり</option><option value="none">なし</option></select><button class="btn" id="stSave" type="button">保存する</button><div class="msg" id="stMsg"></div></div></section>'+
'<section id="fort" hidden><button class="back" data-go="home">← もどる</button><div class="card"><b>おみくじ</b><p class="hint">6種類のメッセージを書き換えられます。（運勢の名前は変わりません。改行はそのまま反映されます）</p><div id="ftList"></div><button class="btn" id="ftSave" type="button">保存する</button><div class="msg" id="ftMsg"></div></div></section>'+
'<section id="songs2" hidden><button class="back" data-go="home">← もどる</button><div class="card"><b>歌える曲</b><p id="sgInfo" class="hint">読み込み中…</p><a class="btn" id="sgOpen" href="'+UT+'" target="_blank" rel="noopener" style="text-decoration:none">UTAEMOを開く</a><p class="hint" style="margin-top:14px">曲を変えたときは、UTAEMOの「管理」→「HP連携」→「HPに反映する」を押すと、HPの曲リストが変わります。</p></div></section>');
var SECS=["msgs","links","site","fort","songs2"],OLD=["login","home","news","sched","prof","req"];
function showMine(id){OLD.forEach(function(h){var e=$("#"+h);if(e)e.hidden=true});SECS.forEach(function(s){$("#"+s).hidden=s!==id});window.scrollTo(0,0);if(!loaded)load();if(id==="songs2")feed();if(id==="msgs")window.__loadMsgs()}
document.addEventListener("click",function(e){if(e.target.closest("[data-go]"))SECS.forEach(function(s){$("#"+s).hidden=true});var t=e.target.closest("[data-g2]");if(t)showMine(t.dataset.g2)},true);
function msg(sel,t,ok){var m=$(sel);m.textContent=t;m.className="msg "+(ok?"ok":"ng")}
function save(k,v,sel){return call("masaki_save",{p:PW(),k:k,v:v}).then(function(){msg(sel,"保存しました。HPに反映されます。",true)}).catch(function(){msg(sel,"保存できませんでした。もう一度ためしてください。",false)})}
function load(){call("masaki_public").then(function(j){j=j||{};
if(Array.isArray(j.links)&&j.links.length)L=j.links.map(function(x){return [String(x[0]||""),String(x[1]||""),String(x[2]||"")]});
if(j.site&&typeof j.site==="object")S=Object.assign({},DEF_SITE,j.site);
if(Array.isArray(j.fortunes)&&j.fortunes.length===6)F=DEF_FORT.map(function(d,i){var f=j.fortunes[i]||{};return {r:d.r,m:typeof f.m==="string"&&f.m?f.m:d.m,l:typeof f.l==="string"?f.l:d.l}});
loaded=true;drawAll()}).catch(function(){loaded=true;drawAll()})}
function drawLinks(){$("#lkList").innerHTML=L.map(function(x,i){return '<div class="item" data-i="'+i+'"><button class="x" data-del="'+i+'" type="button">削除</button><label style="margin-top:0">名前（例：X、YouTube）</label><input data-f="0" value="'+esc(x[0])+'" maxlength="20"><label>ひとこと（例：@アカウント名）</label><input data-f="1" value="'+esc(x[1])+'" maxlength="40"><label>URL</label><input data-f="2" inputmode="url" value="'+esc(x[2])+'" placeholder="https://"><div style="margin-top:8px"><button class="btn ghost s" data-up="'+i+'" type="button">↑ 上へ</button> <button class="btn ghost s" data-dn="'+i+'" type="button">↓ 下へ</button></div></div>'}).join("")}
function drawSite(){$("#stCta").value=S.cta||"";$("#stWatch").value=S.watch||"";$("#stSeason").value=S.season==="none"?"none":"winter"}
function drawFort(){$("#ftList").innerHTML=F.map(function(f,i){return '<div class="item" data-i="'+i+'"><b>'+esc(f.r)+'</b><label>メッセージ</label><textarea data-f="m" maxlength="80">'+esc(f.m)+'</textarea><label>ラッキー</label><input data-f="l" value="'+esc(f.l)+'" maxlength="30"></div>'}).join("")}
function drawAll(){drawLinks();drawSite();drawFort()}
drawAll();
$("#lkList").addEventListener("input",function(e){var it=e.target.closest(".item"),f=e.target.dataset.f;if(it&&f!=null)L[+it.dataset.i][+f]=e.target.value});
$("#lkList").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var i;if(b.dataset.del!=null){i=+b.dataset.del;if(!confirm("この項目を消しますか？"))return;L.splice(i,1)}else if(b.dataset.up!=null){i=+b.dataset.up;if(i>0){var t=L[i];L[i]=L[i-1];L[i-1]=t}}else if(b.dataset.dn!=null){i=+b.dataset.dn;if(i<L.length-1){var u=L[i];L[i]=L[i+1];L[i+1]=u}}else return;drawLinks()});
$("#lkAdd").onclick=function(){L.push(["","",""]);drawLinks()};
$("#lkSave").onclick=function(){var v=L.filter(function(x){return String(x[0]).trim()||String(x[2]).trim()});for(var i=0;i<v.length;i++){if(!String(v[i][0]).trim()){msg("#lkMsg","名前が空の項目があります。",false);return}if(!okUrl(String(v[i][2]).trim())){msg("#lkMsg","「"+v[i][0]+"」のURLは、https:// から始まる形で入力してください。",false);return}}if(!v.length){msg("#lkMsg","リンクを1つ以上入れてください。",false);return}save("links",v.map(function(x){return [String(x[0]).trim(),String(x[1]).trim(),String(x[2]).trim()]}),"#lkMsg")};
$("#stSave").onclick=function(){var cta=$("#stCta").value.trim(),w=$("#stWatch").value.trim();if(w&&!okUrl(w)){msg("#stMsg","配信ページのURLは、https:// から始まる形で入力してください。",false);return}save("site",{cta:cta||DEF_SITE.cta,watch:w||DEF_SITE.watch,season:$("#stSeason").value},"#stMsg")};
$("#ftList").addEventListener("input",function(e){var it=e.target.closest(".item"),f=e.target.dataset.f;if(it&&f)F[+it.dataset.i][f]=e.target.value});
$("#ftSave").onclick=function(){for(var i=0;i<F.length;i++){if(!String(F[i].m).trim()){msg("#ftMsg","「"+F[i].r+"」のメッセージが空です。",false);return}}save("fortunes",F.map(function(f){return {r:f.r,m:String(f.m).trim(),l:String(f.l).trim()}}),"#ftMsg")};
function feed(){var el=$("#sgInfo");el.textContent="読み込み中…";fetch(FEED,{cache:"no-cache"}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){var d=j&&j.publishedAt?new Date(j.publishedAt):null;el.textContent="HPに反映されている曲：「"+(j.songCount||(j.songs||[]).length)+"曲」"+(d?"（最後の反映："+(d.getMonth()+1)+"/"+d.getDate()+" "+String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")+"）":"")}).catch(function(){el.textContent="反映状況を読み込めませんでした。"})}
})();
(function(){var $=function(s){return document.querySelector(s)};
function pad(n){return String(n).padStart(2,"0")}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var SB="https://uglxilcwbgqoofnzngux.supabase.co/rest/v1/rpc/",KEY="sb_publishable_R83zSq90hslRd5jl04sIPg_hZlLxfRC";
function call(fn,a){return fetch(SB+fn,{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify(a||{})}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function PW(){try{return sessionStorage.getItem("mk_pw")||""}catch(e){return ""}}
window.__loadMsgs=function(){var el=$("#msgList");if(!el)return;el.innerHTML='<p class="hint">読み込み中…</p>';call("masaki_msg_list",{p:PW()}).then(function(l){
el.innerHTML=l.length?l.map(function(r){var d=new Date(r.at);return '<div class="item req"><button class="x" data-md="'+r.id+'" type="button">削除</button><b>メッセージ</b><br>'+esc(r.name||"（匿名）")+'<br><span class="hint">'+esc(r.msg)+'</span><br><span class="hint">'+(d.getMonth()+1)+'/'+d.getDate()+' '+pad(d.getHours())+':'+pad(d.getMinutes())+'</span></div>'}).join(""):'<p class="hint">まだメッセージは届いていません。</p>'}).catch(function(){el.innerHTML='<p class="hint">読み込めませんでした。</p>'})};
document.addEventListener("click",function(e){var b=e.target.closest("[data-md]");if(!b)return;if(!confirm("このメッセージを消しますか？"))return;call("masaki_msg_del",{p:PW(),i:+b.dataset.md}).then(window.__loadMsgs)});
var r=$("#msgReload");if(r)r.onclick=window.__loadMsgs})();
