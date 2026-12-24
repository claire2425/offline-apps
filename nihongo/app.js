'use strict';
{
/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=s=>esc(s).replace(/\{([^|{}]+)\|([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>').replace(/⟦/g,'<mark>').replace(/⟧/g,'</mark>');
const J=(s,c='')=>`<span lang="ja"${c?` class="${c}"`:''}>${R(s)}</span>`;
const N=s=>String(s).split('`').map((x,i)=>i%2?J(x,'jp'):esc(x)).join('');
const P=s=>s.replace(/\{([^|{}]+)\|[^}]+\}/g,'$1').replace(/[⟦⟧]/g,'');
const Y=s=>s.replace(/\{[^|{}]+\|([^}]+)\}/g,'$1').replace(/[⟦⟧]/g,'');
let RO={};
const rkey=s=>s.replace(/[⟦⟧]/g,'');
/* the learner's surname: data holds {姓|せい} and 〔姓〕, filled in with the chosen name */
const TK='{姓|せい}',NX={ツァ:'tsa',ツェ:'tse',ツォ:'tso',ドゥ:'du'};let NM={list:[],intro:[]},NSL=[],NRL=[],nmOn='';
const nmNow=()=>S.set.nm||{t:'林',j:'林',k:'りん'};
const nmFill=s=>{const n=nmNow();return s.split(TK).join(`{${n.j}|${n.k}}`).split('〔姓〕').join(n.t)};
const nmRoma=k=>{let o='';for(let i=0;i<k.length;){const c=k[i],d=k.slice(i,i+2);if(c=='ー'){o+='-';i++;continue}if(c=='っ'||c=='ッ'){o+='~';i++;continue}const t=d.length==2&&(NX[d]||kI[d]?.r||kI[toH(d)]?.r);o+=t||kI[c]?.r||kI[toH(c)]?.r||c;i+=t?2:1}
 return o.replace(/ou|oo/g,'ō').replace(/uu/g,'ū').replace(/([aiueo])-/g,(m,v)=>({a:'ā',i:'ī',u:'ū',e:'ē',o:'ō'})[v]).replace(/~(.)/g,'$1$1').replace(/[-~]/g,'')};
const nmScan=o=>{for(const k in o){const v=o[k];if(typeof v=='string'){if(v.includes(TK)||v.includes('〔姓〕'))NSL.push([o,k,v])}else if(v&&typeof v=='object')nmScan(v)}};
const nmApply=()=>{const n=nmNow(),key=n.t+n.j+n.k;if(!NM.list.length||key==nmOn)return;nmOn=key;NSL.forEach(([o,k,v])=>o[k]=nmFill(v));NRL.forEach(([k,v])=>RO[nmFill(k)]=v.replace('§',nmRoma(n.k)));AMB.add(n.j+n.k)};
const ro=s=>S.set.ro&&RO[rkey(s)]?`<small class="ro" lang="en">${esc(RO[rkey(s)])}</small>`:'';
const X=s=>R(s)+ro(s); // Japanese with furigana, plus romaji when the learner asks for it
const rnd=n=>Math.floor(Math.random()*n);
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuf(a).slice(0,n);
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const I={
 back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 spk:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4.5v-15L8 9H4zm12.2-.9a5.5 5.5 0 010 7.8l1.4 1.4a7.5 7.5 0 000-10.6z"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/></svg>',
 find:'<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>',
 gear:'<svg viewBox="0 0 24 24"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.4"/><circle cx="9" cy="17" r="2.4"/></svg>',
 word:'<svg viewBox="0 0 24 24"><rect x="4" y="6" width="13" height="14" rx="2"/><path d="M8 3.5h10.5a2 2 0 012 2V17M8 11h5M8 15h3"/></svg>',
 gram:'<svg viewBox="0 0 24 24"><rect x="3" y="9" width="7" height="6" rx="1.5"/><rect x="14" y="9" width="7" height="6" rx="1.5"/><path d="M10 12h4"/></svg>',
 prac:'<svg viewBox="0 0 24 24"><path d="M4 20l1-5L16 4l4 4L9 19z"/></svg>',
 exam:'<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="6"/><path d="M8 14l-1 7 5-2.5L17 21l-1-7M9.5 9l2 2 3.5-3.5"/></svg>',
 play:'<svg viewBox="0 0 24 24"><path d="M8 5l12 7-12 7z"/></svg>',chk:'<svg viewBox="0 0 24 24"><path d="M5 12.5l5 5L20 7"/></svg>'};
const TAB=[['learn','路線','<path d="M6 4v16M18 4v16"/><circle class="f" cx="6" cy="8" r="3"/><circle class="f" cx="18" cy="15" r="3"/>'],['travel','會話','<path class="f" d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>'],['play','遊戲','<rect class="f" x="3" y="7" width="18" height="11" rx="5"/><path d="M8 10.5v4M6 12.5h4M15.5 11.5h.01M17.5 14h.01"/>'],['exam','驗收','<circle class="f" cx="12" cy="9" r="6"/><path d="M8 14l-1 7 5-2.5L17 21l-1-7"/>'],['find','查詢','<circle class="f" cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>']];
const LN={A:['五十音線','あ','完全沒學過就從這裡開始：認字、聽發音、用手指寫。'],N5:['N5 線','N5','最基本的單字和句子，會了就能自我介紹、買東西、問路。'],N4:['N4 線','N4','日常生活的對話，開始學動詞的各種變化。'],T:['旅行線','旅','出國馬上用得到的會話，旅行前先走這條。'],N3:['N3 線','N3','從日常會話走向一般文章，和 N2 之間的橋梁。'],N2:['N2 線','N2','職場、社會、新聞都會出現的單字和文法。'],N1:['N1 線','N1','書面語、抽象詞和細微的語感差異。'],K:['敬語線','敬','尊敬語、謙讓語，以及店家和車站的說法。']};
const LK=['A','N5','N4','N3','N2','N1','K','T'],LV=['N5','N4','N3','N2','N1'],MIN={N5:15,N4:20,N3:30,N2:25,N1:30};
/* the station master: a snow rabbit (yukiusagi) */
const bun=(m='ok')=>`<img class="bun" src="img/bun-${m}.webp" width="190" height="210" alt="">`;
const miniTrain='<svg viewBox="0 0 38 22"><rect x="1" y="2" width="36" height="15" rx="5" fill="#2f60c3"/><rect x="1" y="11.500" width="36" height="1.800" fill="#ee5c78"/><path d="M5 5h7v5H5zM15 5h7v5h-7zM25 5h8v5h-8z" fill="#e3edfb"/><circle cx="10" cy="18" r="3" fill="#1b2a49"/><circle cx="28" cy="18" r="3" fill="#1b2a49"/></svg>';
const mark=ok=>ok?'<svg class="mk" viewBox="0 0 26 26"><circle cx="13" cy="13" r="9" stroke="var(--ok)"/></svg>':'<svg class="mk" viewBox="0 0 26 26"><path d="M5 5l16 16M21 5L5 21" stroke="var(--pink)"/></svg>';

/* ---------- state ---------- */
const KEY='nihongo-train-v1',BLANK=()=>({v:1,srs:{},stamps:{},steps:{},stars:{},days:{},games:{},mock:{},chk:{},place:null,line:'A',path:null,set:{furi:1,ro:0,big:0,rate:.9,sfx:1,goal:20,vs:0,vn:''},at:0});
let S=BLANK();try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&o.v)S={...BLANK(),...o,set:{...BLANK().set,...o.set}}}catch(e){}
let ref=null,timer=0;
const merge=(a,b)=>{const m={...a,line:a.line,set:(b.at||0)>(a.at||0)?{...a.set,...b.set}:a.set,at:Math.max(a.at||0,b.at||0)};
 m.srs={...b.srs};for(const k in a.srs)if(!m.srs[k]||a.srs[k][2]>=m.srs[k][2])m.srs[k]=a.srs[k];
 m.stamps={...b.stamps};for(const k in a.stamps)if(!m.stamps[k]||a.stamps[k].s>m.stamps[k].s)m.stamps[k]=a.stamps[k];
 m.steps={...b.steps};for(const k in a.steps)m.steps[k]={...m.steps[k],...a.steps[k]};
 m.stars={...b.stars};for(const k in a.stars)if(!m.stars[k]||a.stars[k][1]>=m.stars[k][1])m.stars[k]=a.stars[k];
 m.days={...b.days};for(const k in a.days)m.days[k]=Math.max(m.days[k]||0,a.days[k]);
 m.games={...b.games};for(const k in a.games)m.games[k]=k=='pair'&&m.games[k]?Math.min(m.games[k],a.games[k]):Math.max(m.games[k]||0,a.games[k]);
 m.mock={...b.mock};for(const k in a.mock)if(!m.mock[k]||a.mock[k].t>=m.mock[k].t)m.mock[k]=a.mock[k];
 m.chk={...b.chk,...a.chk};m.path=a.path||b.path;m.place=!a.place?b.place:!b.place?a.place:a.place.t>=b.place.t?a.place:b.place;return m};
const save=()=>{S.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(ref){clearTimeout(timer);timer=setTimeout(()=>ref.set({s:JSON.stringify(S),at:S.at}).catch(()=>{}),900)}};
const cloud=async()=>{try{if(!window.claude?.use)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 const r=db.doc('data/users/'+id+'/progress');const s=await r.get();if(s.metadata?.fromCache&&!s.exists)return;ref=r;
 if(s.exists){S=merge(S,{...BLANK(),...JSON.parse(s.data().s)});try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(V.name=='welcome'&&(S.path||S.place||Object.keys(S.srs).length))go('learn');else if(['learn','exam','station'].includes(V.name))draw()}if(S.at)save()}catch(e){}};

/* ---------- data ---------- */
let KA=[],SK={},U=[],VO=[],GR=[],TR=[],KG=[],ST=[],RD=[],LS=[],DG=[],SO=[],EX=[];const vI={},gI={},uI={},kI={},IDX={};
const lineOf=id=>'TKA'.includes(id[0])?id[0]:id.slice(0,2);
const stations=l=>l=='A'?KA:l=='T'?TR:l=='K'?KG:U.filter(u=>u.lv==l);
const num=id=>String(id.split('-')[1]).padStart(2,'0');
const words=id=>VO.filter(v=>v.u==id),grams=id=>GR.filter(g=>g.u==id);
const stamped=id=>S.stamps[id]&&S.stamps[id].s>=80;
const nextSt=l=>stations(l).find(s=>!stamped(s.id));

/* ---------- audio ---------- */
let tts=null,voice=null,noVoice=false,ac=null,seq=0,cut=0;
const hasSS='speechSynthesis' in window;
const VPREF=/kyoko|o-ren|hattori|otoya|siri|nanami|keita|google|haruka|ichiro|ayumi/i;
const jaV=()=>{if(!hasSS)return[];const s=new Set();return speechSynthesis.getVoices().filter(v=>/^ja/i.test(v.lang)&&!s.has(v.voiceURI)&&s.add(v.voiceURI)).sort((a,b)=>VPREF.test(b.name)-VPREF.test(a.name))};
const vName=v=>v.name.replace(/^(Microsoft|Google)\s*/,'').replace(/\s*[(（].*$/,'').replace(/\s*(Online|Desktop|Mobile)?\s*-?\s*Japanese.*$/i,'').trim()||'日文';
const findV=()=>{if(!hasSS)return;const v=jaV();voice=v.find(x=>x.voiceURI==S.set.vn)||v[0]||null;if(voice)noVoice=false};
if(hasSS){findV();speechSynthesis.addEventListener?.('voiceschanged',()=>{findV();if($('#vsys'))vsDraw()})}
/* recorded voice: one file per station, cut into clips. A media element also plays when an iPhone is set to silent. */
const VCN='jptrain-voice',VX=new Map(),VPK=[],VM=new Map();let AU=null,auStop=null,auOn=false;
const fnv=t=>{let h=0x811c9dc5;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);h=Math.imul(h^(c&255),0x01000193)>>>0;h=Math.imul(h^(c>>8),0x01000193)>>>0}return h.toString(16).padStart(8,'0')};
const nt=s=>s.replace(/（[^）]*）/g,''),clipOf=(t,who)=>{t=nt(t);const k=P(t)+'|'+Y(t);return who=='男'&&VX.get(fnv('m'+k))||VX.get(fnv(k))};
const voiceInit=v=>{VX.clear();VPK.length=0;for(const[n,f,b,c]of v){const i=VPK.push({n,f,b})-1;let o=0;for(const x of c.split(',')){const l=parseInt(x.slice(8),36);VX.set(x.slice(0,8),[i,o,l]);o+=l}}};
const vcache=async()=>{try{return'caches'in window?await caches.open(VCN):null}catch(e){return null}};
const packGet=async i=>{if(VM.has(i)){const b=VM.get(i);VM.delete(i);VM.set(i,b);return b}const f=VPK[i].f,c=await vcache();let r=c&&await c.match(f).catch(()=>null);
 if(!r){r=await fetch(f);if(!r.ok)throw new Error('voice');if(c)try{await c.put(f,r.clone())}catch(e){}}
 const b=await r.arrayBuffer();VM.set(i,b);if(VM.size>8)VM.delete(VM.keys().next().value);return b};
const SIL='data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAABwAAA2AAVVVVVVVVVVVVVVVVVVVxcXFxcXFxcXFxcXFxcY6Ojo6Ojo6Ojo6Ojo6Oqqqqqqqqqqqqqqqqqqqqx8fHx8fHx8fHx8fHx8fj4+Pj4+Pj4+Pj4+Pj4///////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQCQAAAAAAAAANgmVDCFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//NExAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExFMAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKYAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
const auInit=()=>{if(!AU){AU=new Audio();AU.preload='auto';AU.setAttribute('playsinline','')}return AU};
const wake=()=>{if(auOn||!VX.size)return;auOn=true;loud();const a=auInit();if(a.src&&!a.src.startsWith('data:'))return;a.src=SIL;a.play().catch(()=>{auOn=false})};
['touchend','click','keydown'].forEach(e=>addEventListener(e,wake,{capture:true,passive:true}));
const playClip=async([i,o,l])=>{const me=seq,b=await packGet(i);if(me!=seq)return;const a=auInit(),u=URL.createObjectURL(new Blob([b.slice(o,o+l)],{type:'audio/mpeg'}));
 return new Promise((ok,no)=>{const end=f=>{a.onended=a.onerror=null;auStop=null;URL.revokeObjectURL(u);f()};auStop=()=>{a.pause();end(ok)};a.onended=()=>end(ok);a.onerror=()=>end(()=>no(new Error('clip')));
  a.src=u;const k=S.set.rate/.9;a.defaultPlaybackRate=a.playbackRate=k;a.preservesPitch=a.webkitPreservesPitch=true;a.play().catch(e=>{if(auStop)end(()=>no(e))})})};
const packHave=async()=>{const c=await vcache();if(!c)return null;const s=new Set((await c.keys()).map(r=>new URL(r.url).pathname.split('/').pop()));return VPK.map(p=>s.has(p.f.split('/').pop()))};
let dlOn=false;const packAll=async(ix,cb)=>{if(dlOn)return;dlOn=true;const c=await vcache();let n=0,bad=0;try{if(c)for(const i of ix){if(!dlOn)break;const f=VPK[i].f;try{if(!await c.match(f)){const r=await fetch(f);if(!r.ok)throw 0;await c.put(f,r)}n++}catch(e){if(++bad>3)break}cb?.(n,ix.length)}}finally{dlOn=false}return n==ix.length};
const packTidy=async()=>{const c=await vcache();if(!c||!VPK.length)return;const ok=new Set(VPK.map(p=>p.f.split('/').pop()));for(const r of await c.keys())if(!ok.has(new URL(r.url).pathname.split('/').pop()))await c.delete(r)};
const nmPack=()=>'name-'+(nmNow().t||'').charCodeAt(0).toString(16);
const packCore=()=>{const w=new Set(['kana','travel','dialog','names',nmPack()]);return VPK.map((p,i)=>w.has(p.n)?i:-1).filter(i=>i>=0)};
/* fetch a station's voice as soon as it is opened, so the first tap plays at once */
const preload=id=>{if(S.set.vs)return;const l=id[0],n=l=='T'?'travel':l=='A'?'kana':l=='K'?'keigo':id,w=l=='N'&&VO.find(v=>v.u==id),i=(w?clipOf(w.wr)?.[0]:null)??VPK.findIndex(p=>p.n==n);if(i>=0&&!VM.has(i))packGet(i).catch(()=>{})};
const canTalk=()=>!!VX.size||(!noVoice&&(hasSS||!!tts));
/* words with several readings: send the kana so the voice matches what is shown */
const AMB=new Set('一日ついたち 丈夫じょうぶ 世論よろん 両替所りょうがえじょ 並な 今こん 仙山線せんざんせん 代が 免まぬが 全八回ぜんはっかい 分ふん 十分じゅうぶん 厳おごそ 執着しゅうちゃく 堪こら 塩水しおみず 外そと 大会社だいがいしゃ 大雪おおゆき 家いえ 宿やど 密ひそ 巧たく 市場いちば 市場しじょう 年とし 弛たる 強し 心中しんちゅう 怒いか 怒おこ 悪口わるくち 手数てすう 抱いだ 抱だ 描か 擦こす 擦す 方かた 施策しさく 施行しこう 日本人にほんじん 日用品にちようひん 早急さっきゅう 明日あした 欲深よくぶか 止と 止や 正義せいぎ 毛け 気味ぎみ 気障きざ 水すい 汚よご 注つ 温泉行おんせんゆ 玩具がんぐ 留とど 疎おろそ 発足ほっそく 真下ました 種たね 空あ 空す 竿さお 第一週だいいっしゅう 紅葉こうよう 紅葉もみじ 紛まぎ 細こま 経緯けいい 緩ゆる 脅おど 表おもて 角かど 辛から 達者たっしゃ 避さ 都と 重複ちょうふく 鈍にぶ 開あ 雑木ぞうき 頃ごろ 預あず 額ひたい 風車ふうしゃ 鯨くじら'.split(' '));
/* iPhone: ask for the playback category so sound is not treated like a ringtone */
const loud=()=>{try{if(navigator.audioSession&&navigator.audioSession.type!='playback')navigator.audioSession.type='playback'}catch(e){}};
const sayOne=async(s,who)=>{loud();s=nt(s);const c=clipOf(s,who);if(S.set.vs&&!noVoice)try{return await sayTTS(s,who)}catch(e){if(!c)throw e;noVoice=true;toast(e?.message=='novoice'?'這台手機沒有日文系統聲音，先用錄音播放':'系統聲音沒有回應，先用錄音播放')}if(c)try{return await playClip(c)}catch(e){if(e?.name=='NotAllowedError')throw e}return sayTTS(s,who)};
const sayTTS=(s,who)=>new Promise((ok,no)=>{
 const viaClaude=()=>{if(!tts)return no(new Error(voice?'slow':'novoice'));tts.speak(Y(s),{rate:Math.max(.7,S.set.rate)}).then(ok,no)};
 findV();const vs=hasSS?speechSynthesis.getVoices():[];
 if(!hasSS||(vs.length&&!voice))return viaClaude();
 const u=new SpeechSynthesisUtterance(P(s.replace(/\{([^|}]+)\|([^}]+)\}/g,(m,k,r)=>AMB.has(k+r)?r:m)).replace(/[〜]/g,''));const vm=/hattori|otoya|ichiro|keita/i,vf=/kyoko|o-ren|nanami|haruka|ayumi/i,o=who&&voice&&(who=='男'?vm:vf),pv=o&&!o.test(voice.name)?jaV().find(x=>o.test(x.name)):null,uv=pv||voice;
 u.lang='ja-JP';if(uv)u.voice=uv;u.rate=S.set.rate;u.pitch=!who||pv||(o&&o.test(voice.name))?1:who=='男'?.75:1.15;
 let go=false;const t=setTimeout(()=>{if(!go){speechSynthesis.cancel();viaClaude()}},tts?2500:7000);
 u.onstart=()=>{go=true;clearTimeout(t)};u.onend=()=>{clearTimeout(t);ok()};u.onerror=e=>{clearTimeout(t);if(e.error=='canceled'||e.error=='interrupted')return ok();if(!go)viaClaude();else ok()};
 window._u=u;if(Date.now()-cut<120)setTimeout(()=>speechSynthesis.speak(u),90);else speechSynthesis.speak(u)});
const hush=()=>{seq++;auStop?.();if(hasSS&&(speechSynthesis.speaking||speechSynthesis.pending)){speechSynthesis.cancel();cut=Date.now()}try{tts?.stop()}catch(e){}$$('.spk.on,.play.on').forEach(b=>b.classList.remove('on'))};
const say=async(list,btn)=>{hush();const me=seq;if(typeof list=='string')list=[[null,list]];btn?.classList.add('on');
 try{for(const[w,t]of list){if(me!=seq)return;await sayOne(t,w)}}catch(e){if(me==seq&&e?.code!='stopped'){if(e?.message=='novoice'||e?.code=='not_granted'){noVoice=true;toast('找不到日文語音，可以到設定看「沒有聲音？」')}else toast('現在放不出聲音，請再按一次')}}
 btn?.classList.remove('on')};
const tone=(f,t,d=.12,g=.12)=>{const o=ac.createOscillator(),v=ac.createGain();o.type='triangle';o.frequency.value=f;v.gain.setValueAtTime(0,ac.currentTime+t);v.gain.linearRampToValueAtTime(g,ac.currentTime+t+.015);v.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+t+d);o.connect(v).connect(ac.destination);o.start(ac.currentTime+t);o.stop(ac.currentTime+t+d+.05)};
const sfx=k=>{if(!S.set.sfx)return;try{loud();ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();
 if(k=='ok'){tone(784,0);tone(1175,.09,.2)}else if(k=='no'){tone(262,0,.18);tone(220,.12,.22)}else if(k=='tap')tone(660,0,.06,.05);else[523,659,784,1047,988,784,1047].forEach((f,i)=>tone(f,i*.13,.32,.1))}catch(e){}};

/* ---------- learning record ---------- */
const GAPD=[0,1,3,7,14,30,60];
const learn=(id,ok)=>{if(!id)return;const c=S.srs[id],t=Date.now(),d=day();
 if(!c)S.srs[id]=ok?[1,day(1),t,1,1]:[0,d,t,1,0];
 else{const due=c[1]<=d;let b=c[0];if(!ok)b=0;else if(due)b=Math.min(6,b+1);S.srs[id]=[b,!ok?d:due?day(GAPD[b]):c[1],t,c[3]+1,c[4]+(ok?1:0)]}
 S.days[d]=(S.days[d]||0)+1;save()};
const due=()=>Object.keys(S.srs).filter(k=>S.srs[k][1]<=day()&&IDX[k]).sort((a,b)=>S.srs[a][0]-S.srs[b][0]||S.srs[a][2]-S.srs[b][2]);
const been=d=>S.days[d]||S.chk[d];
const streak=()=>{let n=0,o=been(day())?0:-1;while(been(day(o))){n++;o--}return n};

/* ---------- daily check-in: seven punches make a card, a full card earns a season stamp ---------- */
const rot=(n,p,x=60,y=33,o=0)=>Array.from({length:n},(_,i)=>`<g transform="translate(${x} ${y}) rotate(${o+i*360/n})">${p}</g>`).join('');
const CS=[['雪うさぎ','ゆきうさぎ','雪兔','<path d="M38 46c-2-16 9-24 22-24s24 8 22 24z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M50 24c-9-4-11-11-9-16 7 1 12 7 13 14M70 24c9-4 11-11 9-16-7 1-12 7-13 14"/><circle cx="52" cy="35" r="2.6"/><circle cx="68" cy="35" r="2.6"/>'],
['梅','うめ','梅花',rot(5,'<circle cy="-11" r="7.5"/>')+'<circle cx="60" cy="33" r="4.5" fill="var(--snow)"/>'],
['桜','さくら','櫻花',rot(5,'<path d="M0-2C-9-7-9-17-4-21L0-17 4-21C9-17 9-7 0-2z"/>')],
['若葉','わかば','嫩葉','<path d="M58 48c0-10 0-14 2-20" fill="none" stroke="currentColor" stroke-width="3"/><path d="M60 30C44 32 38 22 38 12c14-1 22 6 22 18zM61 36c1-13 9-19 22-18 0 11-8 19-22 18z"/>'],
['紫陽花','あじさい','繡球花',[[48,24],[60,18],[72,24],[52,36],[68,36],[60,28]].map(([x,y])=>rot(4,'<circle cy="-3.4" r="3"/>',x,y)).join('')+'<path d="M40 46c6-6 14-6 20 0-6 4-14 4-20 0zM60 46c6-6 14-6 20 0-6 4-14 4-20 0z"/>'],
['風鈴','ふうりん','風鈴','<path d="M44 26a16 16 0 0132 0c0 3-2 5-5 5H49c-3 0-5-2-5-5z"/><path d="M60 5v5M60 31v7" stroke="currentColor" stroke-width="2.6"/><path d="M55 38h10v11H55z"/>'],
['花火','はなび','煙火',rot(12,'<path d="M0-7v-9" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cy="-20" r="1.9"/>')+'<circle cx="60" cy="33" r="3"/>'],
['朝顔','あさがお','牽牛花','<circle cx="60" cy="29" r="19"/>'+rot(5,'<path d="M0-3L-2.6-17h5.2z" fill="var(--snow)"/>',60,29)],
['満月','まんげつ','滿月','<circle cx="60" cy="27" r="18"/><path d="M36 40h34M50 46h36" stroke="var(--snow)" stroke-width="6"/><path d="M34 40h32M52 46h34" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'],
['紅葉','もみじ','紅葉',[-104,-62,0,62,104].map((g,i)=>`<path transform="translate(60 34) rotate(${g})" d="M0 3L-6-9 0-${i==2?27:i==1||i==3?23:16} 6-9z"/>`).join('')+'<path d="M60 34v14" stroke="currentColor" stroke-width="2.6"/>'],
['温泉','おんせん','溫泉','<path d="M42 30c-8 12 4 18 18 18s26-6 18-18" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M50 36c-5-6 5-10 0-18M60 38c-5-7 5-13 0-24M70 36c-5-6 5-10 0-18" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>'],
['雪だるま','ゆきだるま','雪人','<circle cx="60" cy="38" r="12" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="60" cy="19" r="8.500" fill="none" stroke="currentColor" stroke-width="3"/><path d="M51 11h18M54 11V5h12v6z" stroke="currentColor" stroke-width="2.4"/><circle cx="57" cy="19" r="1.4"/><circle cx="63" cy="19" r="1.4"/><circle cx="60" cy="35" r="1.6"/><circle cx="60" cy="41" r="1.600"/>']];
const cstamp=(i,d,cls='')=>{const[n,,z,p]=CS[i%CS.length],f=n.length<=2?25:n.length==3?21:17;return`<svg class="stamp ${cls}" viewBox="0 0 120 120" role="img" aria-label="${z}打卡紀念章" style="transform:rotate(${i%2?5:-6}deg)"><circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="60" cy="60" r="49.500" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 3"/><g fill="currentColor">${p}</g><path d="M17 53h86M17 82h86" stroke="currentColor" stroke-width="1.6"/><text x="60" y="${67.5+f*.36}" font-size="${f}">${n}</text><text x="60" y="94" font-size="10">打卡 ${(i+1)*7} 天</text><text x="60" y="105" font-size="8.500">${d.replace(/-/g,'.')}</text></svg>`};
const chkDays=()=>Object.keys(S.chk).sort(),chkFull=()=>Math.floor(chkDays().length/7);
const punch='<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M11 27c-1-9 4-13 9-13s10 4 9 13z"/><path d="M16 15c-4-2-5-5-4-8 3 1 5 3 6 7M24 15c4-2 5-5 4-8-3 1-5 3-6 7"/></svg>';
const todayPh=()=>{const l=TR.flatMap(u=>u.ph.map((p,i)=>[u,i,p])).filter(x=>x[2].k=='S'&&!x[2].j.includes('姓')),n=Math.floor(new Date(day()+'T12:00').getTime()/864e5);return l[n*7%l.length]};
const chkSheet=(fresh)=>{const l=chkDays(),on=!!S.chk[day()],n=l.length,base=Math.floor((n-(on?1:0))/7)*7,card=l.slice(base),left=7-card.length,t=todayPh(),nx=CS[(base/7)%CS.length];
 sheet(`<div class="chk"><h2>${on?left?'打卡完成':'集滿 7 天':'今天的打卡'}</h2>
 <div class="pcard"><div class="ph1"><b>雪國號打卡乘車券</b><span>第 ${base/7+1} 張</span></div><ol>${Array.from({length:7},(_,i)=>{const d=card[i],now=!on&&i==card.length;return`<li class="${d?'on':now?'now':''}${fresh&&d==day()?' hit':''}">${now?`<button data-do="chk" aria-label="打卡">打卡</button>`:`<i>${d?punch:i==6?'章':i+1}</i>`}<small>${d?+d.slice(5,7)+'/'+ +d.slice(8):now?'今天':''}</small></li>`}).join('')}</ol>
 <p>${left?`再打卡 ${left} 天，就能拿到「<span lang="ja">${nx[0]}</span>」紀念章`:'紀念章已經收進印章簿'}</p></div>
 <div class="cnts"><div><b>${streak()}</b><span>連續天數</span></div><div><b>${n}</b><span>累計打卡</span></div><div><b>${chkFull()}</b><span>打卡紀念章</span></div></div>
 ${on?`<h3 class="nmh" style="margin:4px 0 0">今日一句</h3><ul class="ph day1"><li>${spk(t[2].j)}<span><span class="j" lang="ja">${X(t[2].j)}</span><span class="z">${esc(t[2].z)}</span></span><i></i></li></ul><button class="btn" data-do="close">開始今天的學習</button>`:`<button class="btn pk" data-do="chk">打卡</button><button class="btn gh" data-do="close">晚點再說</button>`}</div>`)};
const doChk=()=>{if(S.chk[day()])return chkSheet();S.chk[day()]=Date.now();save();const full=chkDays().length%7==0;if(V.name=='learn'||V.name=='exam'){const y=scrollY;draw();scrollTo(0,y)}
 chkSheet(1);sfx(full?'win':'ok');try{navigator.vibrate?.(full?[40,60,40,60,120]:30)}catch(e){}if(full)setTimeout(fest,calmM?100:750)};
const calmM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fest=()=>{const i=Math.max(0,chkFull()-1),s=CS[i%CS.length];$('#fest')?.remove();const d=document.createElement('div');d.id='fest';d.className='fest';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<div class="rays"></div>${calmM?'':Array.from({length:34},(_,k)=>`<i class="cf c${k%5}" style="left:${(k*37+11)%100}%;animation-delay:${(k%12)*.16}s;animation-duration:${2.6+k%5*.45}s;--r:${(k%2?1:-1)*(240+k*23%300)}deg"></i>`).join('')}
 <div class="fc"><p class="k">集滿 7 天</p><div class="disc">${cstamp(i,day(),'slam')}</div><h2 lang="ja"><ruby>${s[0]}<rt>${s[1]}</rt></ruby></h2><p>獲得「${s[2]}」打卡紀念章</p></div><div class="fbun">${bun('joy')}</div><div class="ftrain">${miniTrain}</div><button class="btn" data-do="unfest">收進印章簿</button>`;document.body.append(d);sfx('win');if(canTalk())setTimeout(()=>say(`{${s[0]}|${s[1]}}`),1500);$('button',d).focus({preventScroll:true})};
let chkAsk='';
const chkPop=()=>{if(location.hostname=='localhost'&&!/chk/.test(location.search))return;setTimeout(()=>{if(V.name!='learn'||S.chk[day()]||chkAsk==day()||!$('#sheet').hidden)return;chkAsk=day();chkSheet()},650)};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible'&&TR.length)chkPop()});

/* ---------- questions ---------- */
const CJ=/[一-鿿]/g,WEAK=new Set('的是不');
const share=(a,b)=>{const s=new Set((a.match(CJ)||[]).filter(c=>!WEAK.has(c)));return(b.match(CJ)||[]).some(c=>s.has(c))};
const clash=(a,b)=>a.w==b.w||a.r==b.r||a.av.includes(b.i)||share(a.m,b.m);
const opt=(good,bad)=>{const o=shuf([{h:good,ok:1},...bad.map(h=>({h}))]);return{o:o.map(x=>x.h),a:o.findIndex(x=>x.ok)}};
const distinct=(v,pool,n,same)=>{const out=[];for(const x of shuf(pool)){if(clash(v,x)||out.some(y=>clash(x,y))||(same&&x.g!=v.g))continue;out.push(x);if(out.length==n)break}return out};
const levelPool=v=>VO.filter(x=>x.lv==v.lv);
const fullV=v=>({fs:v.ex,fz:v.ez,why:`<b class="t"><span lang="ja">${esc(v.w)}${v.w==v.r?'':`（${esc(v.r)}）`}</span>：${esc(v.m)}</b>`});
const vq=(v,type)=>{
 const pool=levelPool(v);
 if(!type){const t=[];if(v.rd)t.push('read','read');if(v.kj)t.push('kanji');if(!v.tv){t.push('mean','word');if(v.cl)t.push('cloze','cloze')}if(canTalk())t.push('ear');if(!t.length)t.push('mean');type=t[rnd(t.length)]}
 const b={k:'c',id:'v:'+v.w,say:v.wr,...fullV(v)};
 if(type=='read'&&v.rd)return{...b,lab:'漢字讀音',lead:'這個詞怎麼唸？',st:`<div class="big" lang="ja">${esc(v.w)}</div>`,mute:1,ja:1,...opt(esc(v.r),pick(v.rd,3).map(esc))};
 if(type=='kanji'&&v.kj)return{...b,lab:'漢字寫法',lead:'畫線的假名，漢字怎麼寫？',st:v.cl?`<p class="sent" lang="ja">${gapV(v,1)}</p><p class="zh">${esc(v.ez)}</p>`:`<div class="big" lang="ja">${esc(v.r)}</div><p class="zh">${esc(v.m)}</p>`,mute:1,ja:1,...opt(esc(v.w),pick(v.kj,3).map(esc))};
 if(type=='word'){const d=distinct(v,pool,3,1);if(d.length==3)return{...b,lab:'中翻日',lead:'日文是哪一個？',st:`<p class="zbig">${esc(v.m)}</p>`,mute:1,ja:1,...opt(X(v.wr),d.map(x=>X(x.wr)))}}
 if(type=='cloze'){const d=distinct(v,pool,3,1);if(d.length==3)return{...b,lab:'看中文填空',lead:'空格要放哪一個？',st:`<p class="sent" lang="ja">${gapV(v)}</p><p class="zh">${esc(v.ez)}</p>`,mute:1,ja:1,...opt(X(v.wr),d.map(x=>X(x.wr)))}}
 const d=distinct(v,pool,3,1);const dd=d.length==3?d:distinct(v,pool,3);
 if(type=='ear')return{...b,lab:'聽單字',lead:'你聽到的是什麼意思？',ear:v.wr,st:'',...opt(esc(v.m),dd.map(x=>esc(x.m)))};
 return{...b,lab:'日翻中',lead:'這個詞是什麼意思？',st:`<div class="big" lang="ja">${X(v.wr)}</div>`,...opt(esc(v.m),dd.map(x=>esc(x.m)))}};
const gapV=(v,kn)=>{const p=P(v.ex),i=p.indexOf(v.w);let n=0,o='';const parts=v.ex.match(/\{[^}]+\}|[^{]/g);let done=false;for(const x of parts){const l=P(x).length;if(n>=i&&n<i+v.w.length){if(!done){o+=kn?`<span class="gap kn">${esc(v.r)}</span>`:'<span class="gap">？</span>';done=true}}else o+=R(x);n+=l}return o};
const fillG=(g,h)=>`${R(g.q[0])}<span class="gap">${h}</span>${R(g.q[1])}`;
const gq=(g,type)=>{const pool=GR.filter(x=>x.lv==g.lv);type=type||['gap','gap','tr','mean'][rnd(4)];
 const b={k:'c',id:'g:'+g.p};
 if(type=='gap'){const o=shuf(g.or.map((h,i)=>({h:R(h),ok:!i})));return{...b,lab:'文法填空',lead:'選出最適合的說法',st:`<p class="sent" lang="ja">${fillG(g,'？')}</p>`,ja:1,mute:1,o:o.map(x=>x.h),a:o.findIndex(x=>x.ok),say:g.qf,fs:g.qf,fz:g.qz,why:`<b class="t">${J(g.p)}：${esc(g.m)}</b>${N(g.x)}`}}
 if(type=='mean'){const d=[];for(const x of shuf(pool)){if(x.p==g.p||share(x.m,g.m)||d.some(y=>share(x.m,y.m)))continue;d.push(x);if(d.length==3)break}
  if(d.length==3)return{...b,lab:'文法意思',lead:'這個句型是什麼意思？',st:`<div class="big" lang="ja" style="font-size:clamp(28px,8.5vw,42px)">${R(g.pr)}</div>`,...opt(esc(g.m),d.map(x=>esc(x.m))),say:g.ex[0][0],fs:g.ex[0][0],fz:g.ex[0][1],why:N(g.n)}}
 const e=g.ex[rnd(2)],d=[];for(const x of shuf(pool)){const z=x.ex[rnd(2)][1];if(x.p==g.p||z==e[1]||d.includes(z))continue;d.push(z);if(d.length==3)break}
 return{...b,lab:'讀懂句子',lead:'這句話是什麼意思？',st:`<p class="sent" lang="ja">${X(e[0])}</p>`,...opt(esc(e[1]),d.map(esc)),say:e[0],fs:e[0],fz:e[1],why:`<b class="t">${J(g.p)}：${esc(g.m)}</b>${N(g.n)}`}};
const tq=(u,i,type)=>{const p=u.ph[i],b={k:'c',id:`t:${u.id}:${i}`,say:p.j,fs:p.j,fz:p.z};const same=u.ph.filter((x,k)=>x.k==p.k&&k!=i);
 const why=p.r?`可以這樣回：<b class="t">${J(p.r)}</b>${esc(p.rz)}`:'';
 if(p.k=='S'&&type!='mean')return{...b,why,lab:u.zh,lead:'日文要怎麼說？',st:`<p class="zbig">${esc(p.z)}</p>`,mute:1,ja:1,...opt(X(p.j),pick(same,3).map(x=>X(x.j)))};
 return{...b,why,lab:u.zh,lead:p.k=='H'?'對方這樣說，是什麼意思？':'這句話是什麼意思？',ear:p.k=='H'?p.j:null,st:`<p class="sent" lang="ja">${X(p.j)}</p>`,...opt(esc(p.z),pick(same,3).map(x=>esc(x.z)))}};
const kq=(u,i)=>{const q=u.quiz[i],zh=!/（　）/.test(q.q)&&/店員說|看到|正確敬語/.test(q.q);const o=shuf(q.or.map((h,k)=>({h:R(h),ok:!k})));const ja=/[ぁ-ん]/.test(q.o[0]);
 const full=/（　）/.test(q.qr)?q.qr.replace('（　）',`${q.or[0]}`):null;
 return{k:'c',id:`k:${u.id}:${i}`,lab:u.zh,lead:zh?'選出正確答案':'選出最適合的說法',st:zh?`<p class="zbig" style="font-size:22px">${esc(q.q)}</p>`:`<p class="sent" lang="ja">${R(q.qr).replace('（　）','<span class="gap">？</span>')}</p>`,ja,mute:1,o:o.map(x=>x.h),a:o.findIndex(x=>x.ok),say:full?full.replace(/（[^）]*）/g,''):ja?q.or[0]:null,fs:full||(zh?null:q.qr),fz:q.z,why:N(q.x)}};
const sortQ=()=>pick(SO,4).map(s=>({k:'c',lab:'敬語分類',lead:'這個詞用在誰的動作上？',st:`<div class="big" lang="ja" style="font-size:clamp(30px,9vw,44px)">${R(s.w)}</div>`,o:['對方的動作（尊敬語）','自己的動作（謙讓語）'],a:s.k=='s'?0:1,say:s.w,fs:s.w,fz:s.m,why:s.k=='s'?'尊敬語用來抬高對方的動作。':'謙讓語用來說自己這一方的動作。'}));
const sq=i=>{const s=ST[i];return{k:'t',id:'s:'+i,lab:'排句子',lead:'依序點選，排成正確的句子',pre:s.a,post:s.b,t:shuf(s.t),ans:s.t,z:s.z,say:s.full,fs:s.full,fz:s.z,why:N(s.x)}};
const KN={'情報検索':'讀解：找出資訊','内容理解（中文）':'讀解：中篇文章','内容理解（短文）':'讀解：短篇文章','主張理解':'讀解：作者的主張','統合理解':'讀解：比較兩篇','即時応答':'即時回應','課題理解':'接下來做什麼','ポイント理解':'抓重點','概要理解':'聽出主旨','内容理解（長文）':'讀解：長篇文章','文章の文法':'文法：文章填空','発話表現':'這時候怎麼說','統合理解（聴解）':'綜合判斷'};
const rq=(r,i)=>{const q=r.qs[i],o=shuf(q.o.map((h,k)=>({h:R(h),ok:!k})));return{k:'c',id:`r:${RD.indexOf(r)}:${i}`,lab:KN[r.kind],lead:J(q.q),pass:`<h3 lang="ja">${esc(r.title)}</h3><div lang="ja">${R(r.text)}</div>`,ja:1,mute:1,o:o.map(x=>x.h),a:o.findIndex(x=>x.ok),fs:null,fz:null,why:N(q.x),tr:r.tr}};
const lq=i=>{const l=LS[i],o=shuf(l.o.map((h,k)=>({h,ok:!k}))),quick=!l.q;return{k:'l',id:'l:'+i,lab:'聽力：'+KN[l.kind],lead:quick?l.kind=='発話表現'?'聽完情境，選出這時候該說的話':'聽完後，選出最自然的回應':J(l.q),quick,lines:l.lines,ol:o.map(x=>x.h),o:o.map(x=>X(x.h)),ja:1,mute:1,a:o.findIndex(x=>x.ok),fs:null,fz:null,why:N(l.x),tr:l.tr}};
const xq=i=>{const x=EX[i],u=x.k=='use',o=shuf(x.o.map((h,k)=>({h:R(h),ok:!k})));return{k:'c',id:'x:'+i,lab:u?'用法':'換句話說',lead:u?'哪一句的用法是正確的？':/⟦/.test(x.s)?'和畫線部分意思最接近的是哪一個？':'意思最接近的是哪一句？',st:u?`<div class="big" lang="ja" style="font-size:clamp(30px,9vw,44px)">${R(x.w)}</div>`:`<p class="sent" lang="ja">${R(x.s)}</p>`,ja:1,mute:1,o:o.map(y=>y.h),a:o.findIndex(y=>y.ok),say:u?x.o[0]:x.s,fs:u?x.o[0]:x.s,fz:x.z,why:(u?`<b class="t">${J(x.w)}：${esc(x.m)}</b>`:'')+N(x.x)}};
const byId=id=>{const e=IDX[id];return e&&e()};
const unitQs=(id,exam)=>{const l=lineOf(id);
 if(l=='A')return kanaQs(uI[id],exam);
 if(l=='T'){const u=uI[id],s=u.ph.map((p,i)=>[p,i]);if(exam&&!u.ph.some(p=>p.k=='H'))return shuf(s).map((x,i)=>tq(u,x[1],i%2?'mean':''));if(exam)return shuf([...pick(s.filter(x=>x[0].k=='S'),6),...pick(s.filter(x=>x[0].k=='H'),4)].map(x=>tq(u,x[1])));return shuf(s).map(x=>tq(u,x[1]))}
 if(l=='K'){const u=uI[id];return shuf([...u.quiz.map((q,i)=>kq(u,i)),...sortQ()])}
 const w=words(id),g=grams(id);if(exam)return shuf([...pick(w,g.length?l=='N2'||l=='N1'?8:7:10).map(v=>vq(v)),...g.map(x=>gq(x,'gap'))]);
 return[...shuf(w.map(v=>vq(v))),...shuf(g.map(x=>gq(x,Math.random()<.5?'tr':'mean')))]};
const MK={N5:[12,8,3,3,7],N4:[12,8,3,3,8],N3:[14,10,4,4,10],N2:[12,8,3,3,6],N1:[12,8,3,3,6]};
const spread=(a,n)=>{const g={};shuf(a).forEach(x=>(g[x[0].kind]=g[x[0].kind]||[]).push(x));const o=[],k=Object.values(g);for(let i=0;o.length<n&&k.some(x=>x.length);i++){const x=k[i%k.length].pop();if(x)o.push(x)}return o.sort((x,y)=>x[1]-y[1])};
const mockQs=l=>{const[w,g,st,rd,ls]=MK[l],tag=(a,s)=>a.map(q=>({...q,sec:s})),at=A=>A.map((x,i)=>[x,i]).filter(x=>x[0].lv==l);
 return[...tag(pick(VO.filter(v=>v.lv==l&&(v.rd||!v.tv)),w).map(v=>vq(v,v.kj&&Math.random()<.25?'kanji':v.rd&&(v.tv||Math.random()<.4)?'read':!v.tv&&v.cl?'cloze':'mean')),'文字語彙'),...tag(pick(at(EX),l=='N5'||l=='N4'?2:3).map(x=>xq(x[1])),'文字語彙'),
 ...tag([...pick(GR.filter(x=>x.lv==l),g).map(x=>gq(x,'gap')),...pick(at(ST),st).map(x=>sq(x[1])),...pick(RD.filter(x=>x.lv==l&&x.kind=='文章の文法'),1).flatMap(x=>x.qs.map((q,i)=>rq(x,i)))],'文法'),
 ...tag(spread(at(RD).filter(x=>x[0].kind!='文章の文法'),rd).flatMap(([x])=>x.qs.map((q,i)=>rq(x,i))),'讀解'),...tag(spread(at(LS),ls).map(x=>lq(x[1])),'聽解')]};
const placeQs=()=>[...pick(KA[0].items.concat(KA[1].items,KA[2].items),1),...pick(KA[8].items.concat(KA[9].items),1)].map(k=>({...aq(k,'kr'),sec:'A'})).concat(LV.flatMap(l=>[...pick(VO.filter(v=>v.lv==l&&(v.rd||(v.cl&&!v.tv))),3).map(v=>({...vq(v,v.rd&&(v.tv||!v.cl||Math.random()<.5)?'read':'cloze'),sec:l})),...pick(GR.filter(g=>g.lv==l),1).map(g=>({...gq(g,'gap'),sec:l}))]));

/* ---------- views ---------- */
let V={name:'learn'},run=null;const app=$('#app');
const FULL=new Set(['run','cards','gram','dlg','pair','blitz','result','kana','rules','welcome']);
/* iOS 26 can leave everything fixed to the screen a keyboard's height too high once the keyboard has closed (WebKit 297779).
   Fields lose focus before they are removed; if the page is still left shifted, scroll 1 px and back, and until that works move the bars by the gap. */
const typing=()=>{const a=document.activeElement;return!!a&&(a.tagName=='TEXTAREA'||a.tagName=='SELECT'||a.tagName=='INPUT')};
const kbOff=()=>{if(typing())document.activeElement.blur()};
const vv=window.visualViewport;let vvT=0,vvN=0,vvTouch=0;
const vvFix=()=>{if(!vv)return;const st=document.documentElement.style,h=document.documentElement.clientHeight,gap=typing()||vv.scale>1.01?0:Math.round(vv.offsetTop+vv.height-Math.max(h,innerHeight));
 if(gap<2){st.removeProperty('--vv');vvN=0;return}
 st.setProperty('--vv',gap+'px');if(vvTouch||vvN>4)return;vvN++;const y=scrollY;scrollTo(0,y>0?y-1:1);requestAnimationFrame(()=>{scrollTo(0,y);vvSoon(120)})};
const vvSoon=(ms=140)=>{clearTimeout(vvT);vvT=setTimeout(vvFix,ms)};
if(vv){vv.addEventListener('resize',()=>vvSoon());vv.addEventListener('scroll',()=>vvSoon());addEventListener('scroll',()=>{if(vv.offsetTop>1||vvN)vvSoon()},{passive:true});
 addEventListener('touchstart',()=>{vvTouch=1;vvN=0},{passive:true});for(const t of['touchend','touchcancel'])addEventListener(t,e=>{vvTouch=e.touches.length;vvSoon()},{passive:true});
 addEventListener('focusout',()=>{vvN=0;vvSoon(350)});addEventListener('pageshow',()=>vvSoon())}
const go=(name,o={},keep)=>{kbOff();hush();V={name,...o};if(name=='station')preload(o.id);const h={learn:'learn',travel:'travel',play:'play',exam:'exam',find:'find',station:o.id}[name];if(h&&!keep){lastHash='#'+h;try{location.hash=h}catch(e){}}draw();scrollTo(0,0)};
let lastHash='';
const VIEW={};
const draw=()=>{nmApply();document.body.classList.toggle('full',FULL.has(V.name));document.body.classList.toggle('home',V.name=='learn');document.body.classList.toggle('nofuri',!S.set.furi);
 const t=V.name=='station'?(V.id[0]=='T'&&V.from=='travel'?'travel':'learn'):V.name;$('#tabs').innerHTML=TAB.map(([k,n,s])=>`<button data-do="tab" data-x="${k}"${t==k?' aria-current="page"':''}><svg viewBox="0 0 24 24">${s}</svg>${n}</button>`).join('');
 document.body.classList.toggle('bigt',!!S.set.big);app.innerHTML=VIEW[V.name]();mount();$$('.chips,.lines',app).forEach(c=>{const p=$('[aria-pressed=true]',c);if(p&&p.offsetLeft+p.offsetWidth-c.offsetLeft>c.clientWidth)c.scrollLeft=p.offsetLeft-c.offsetLeft-18})};
let tt=0;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
const total=()=>LK.reduce((n,l)=>n+stations(l).length,0),got=()=>LK.reduce((n,l)=>n+stations(l).filter(s=>stamped(s.id)).length,0);
const scene=()=>{const p=got()/Math.max(1,total());return`<header class="scene"><img class="d" src="img/hero.webp" alt=""><img class="n" src="img/hero-d.webp" alt="" loading="lazy"><img id="train" src="img/train.webp" alt="" style="left:${((6+p*94)/3.9).toFixed(2)}%">
<div class="hi"><h1>雪日語</h1><p>跟雪兔一起，從五十音開到 N1</p></div><button class="gear" data-do="settings" aria-label="設定">${I.gear}<span>設定</span></button><i class="sn"></i></header>`};
VIEW.learn=()=>{const d=due().length,l=S.line,n=nextSt(l),t=S.days[day()]||0,ten=TR[0];let tk;
 if(d>=5)tk=[`先複習 ${Math.min(d,20)} 題`,'到了該再看一次的時候，現在複習最記得住。','review','開始複習'];
 else if(n)tk=[`下一站：<span lang="ja">${esc(n.jp)}</span>`,`${LN[l][0]} ${num(n.id)}，${esc(n.zh)}`,'open:'+n.id,'出發'];
 else tk=[`${LN[l][0]}全線通車`,'到驗收區試試整回的模擬測驗。','tab:exam','前往'];
 return scene()+`<section class="ticket"><div class="top"><h2>${tk[0]}</h2><p>${tk[1]}</p><button class="go" data-do="${tk[2].split(':')[0]}" data-x="${tk[2].split(':')[1]||''}">${tk[3]}</button></div><div class="tear"></div>
 <div class="stats"><div><b>${t}／${S.set.goal}</b><span>今天題數</span></div><button data-do="chkcard">${S.chk[day()]?`<b>${streak()} 天</b><span>連續打卡</span>`:`<b class="todo">打卡</b><span>連續 ${streak()} 天</span>`}</button><button data-do="review"><b>${d}</b><span>待複習</span></button></div></section>
 ${stamped(ten.id)||Object.keys(S.srs).length>150?'':`<button class="slim" data-do="open" data-x="${ten.id}"><span><b>要出國了？先學最常用的 10 句</b><small>有發音，也有可以給店員看的大字</small></span><i>${I.play}</i></button>`}
 <div class="lines" role="group" aria-label="選擇路線">${LK.map(k=>`<button data-l="${k}" data-do="line" data-x="${k}" aria-pressed="${k==l}"><i>${LN[k][1]}</i><span>${LN[k][0]}</span><u style="--p:${stations(k).filter(s=>stamped(s.id)).length/stations(k).length*100}%"></u></button>`).join('')}</div>
 <p class="ldesc">${LN[l][2]}</p>
 ${stMap(l,n)}`};
const stRow=(s,n)=>{const ok=stamped(s.id),st=S.steps[s.id]||{},c=Object.keys(st).length;return`<li><button data-do="open" data-x="${s.id}"><span class="dot${ok?' done':n&&n.id==s.id?' here':''}"></span><span><h3 lang="ja">${esc(s.jp)}</h3><small>${num(s.id)}　${esc(s.zh)}</small></span>${ok?stamp(s,S.stamps[s.id].d):`<span class="prog">${c?'學習中':n&&n.id==s.id?'下一站':''}</span>`}</button></li>`};
let chOpen={};addEventListener('click',e=>{const d=e.target.closest?.('.chs summary')?.parentNode;if(d)chOpen[d.dataset.k]=!d.open});const stMap=(l,n)=>{const a=stations(l),g=[];for(const s of a){const k=g[g.length-1];if(!k||(s.ch||'')!=k.t)g.push({t:s.ch||'',s:[s]});else k.s.push(s)}
 const ol=x=>`<ol class="map" data-l="${l}">${x.map(s=>stRow(s,n)).join('')}</ol>`;if(g.length<2)return ol(a);
 return`<div class="chs" data-l="${l}">${g.map((x,i)=>{const d=x.s.filter(s=>stamped(s.id)).length,k=l+i,o=chOpen[k]??(n?x.s.includes(n):!i),w=x.s.reduce((t,s)=>t+words(s.id).length,0);return`<details data-k="${k}"${o?' open':''}><summary><b>${esc(x.t)}</b><small>${x.s.length} 站，${w} 個單字</small><em>${d}／${x.s.length}</em><i style="--p:${d/x.s.length*100}%"></i></summary>${ol(x.s)}</details>`}).join('')}</div>`};
const stamp=(s,d,cls='')=>{const l=lineOf(s.id),n=s.jp.length,fs=n<=3?25:n<=5?18:n<=7?13.5:11;const sh={A:'<path d="M60 6c12 0 18 10 18 18 8-5 20-4 26 6s1 21-7 25c8 4 13 15 7 25s-18 11-26 6c0 8-6 28-18 28s-18-20-18-28c-8 5-20 4-26-6s-1-21 7-25c-8-4-13-15-7-25s18-11 26-6c0-8 6-18 18-18z"/>',N5:'<path d="M60 5l50 26v36c0 24-22 40-50 48C32 107 10 91 10 67V31z"/><path d="M60 12l44 23v32c0 20-19 34-44 41-25-7-44-21-44-41V35z" stroke-width="1.6"/>',N4:'<path d="M10 38L60 6l50 32v70H10z"/><path d="M16 42l44-28 44 28v60H16z" stroke-width="1.6"/>',T:'<circle cx="60" cy="60" r="55"/><circle cx="60" cy="60" r="49" stroke-width="1.6"/>',N3:'<path d="M60 4l48 28v56l-48 28L12 88V32z"/><path d="M60 11l42 24.5v49L60 109 18 84.500V35.500z" stroke-width="1.6"/>',N2:'<rect x="7" y="7" width="106" height="106" rx="20"/><rect x="13" y="13" width="94" height="94" rx="15" stroke-width="1.6"/>',N1:'<path d="M38 5h44l33 33v44l-33 33H38L5 82V38z"/><path d="M41 12h38l29 29v38l-29 29H41L12 79V41z" stroke-width="1.6"/>',K:'<path d="M60 5c10 0 14 8 22 10s18 0 23 9 0 16 4 24 6 14 0 24-14 9-18 17-7 18-17 20-12-4-14-4-10 8-20 4-8-14-16-20S8 82 6 72s6-14 8-24 2-20 12-25 14 0 20-6 6-12 14-12z"/>'}[l];
 return`<svg class="stamp ${cls}" viewBox="0 0 120 120" role="img" aria-label="${esc(s.zh)}紀念章" style="transform:rotate(${(s.jp.charCodeAt(0)%13)-6}deg)"><g fill="none" stroke="currentColor" stroke-width="4">${sh}</g><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><path d="M42 45c-1-11 7-17 18-17s19 6 18 17z"/><path d="M52 29c-6-3-8-8-6-12 5 1 8 5 9 10M68 29c6-3 8-8 6-12-5 1-8 5-9 10"/></g><g fill="currentColor"><circle cx="54" cy="38" r="1.9"/><circle cx="66" cy="38" r="1.9"/></g><path d="M20 50h80M20 80h80" stroke="currentColor" stroke-width="1.6"/><text x="60" y="${65+fs*.34}" font-size="${fs}">${esc(s.jp)}</text><text x="60" y="94" font-size="10.5">${esc({T:'旅行',K:'敬語',A:'五十音'}[l]||l)} ${num(s.id)}</text><text x="60" y="105" font-size="8.500">${esc((d||'').replace(/-/g,'.'))}</text></svg>`};
const bar=(t,x='back')=>`<div class="bar"><button class="ic" data-do="${x}" aria-label="返回">${I.back}</button><h2>${t}</h2></div>`;
VIEW.station=()=>{const id=V.id,s=uI[id],l=lineOf(id),a=stations(l),i=a.indexOf(s),st=S.steps[id]||{},ok=S.stamps[id];
 const sign=`<div class="sign" data-l="${l}"><div class="in"><div class="num"><b>${LN[l][1]}</b>${num(id)}</div><h1 lang="ja">${esc(s.jp)}</h1><p class="kana" lang="ja">${esc(s.kana)}</p><p class="zh">${esc(s.zh)}</p></div><div class="band"><button data-do="open" data-x="${a[i-1]?.id||''}" ${a[i-1]?'':'disabled'} lang="ja">${a[i-1]?'‹ '+esc(a[i-1].jp):''}</button><i></i><button data-do="open" data-x="${a[i+1]?.id||''}" ${a[i+1]?'':'disabled'} lang="ja">${a[i+1]?esc(a[i+1].jp)+' ›':''}</button></div></div>`;
 const row=(k,ic,b,sm,cls='')=>`<button class="${st[k]||(k=='e'&&stamped(id))?'ok ':''}${cls}" data-do="step" data-x="${k}"><span class="n">${I[ic]}</span><span><b>${b}</b><small>${sm}</small></span><em>${k=='e'?ok?`最佳 ${ok.s} 分`:'':st[k]?'完成':''}</em></button>`;
 let steps='',more='';
 if(l=='A'){const c=s.rules?'rules':s.items[0].k?'kana':'signs';
  steps=c=='kana'?row('w','gram','認識假名',`${s.items.length} 個，聽發音${s.items.some(k=>SK[k.k])?'，用手指描筆順':'，看例子'}`):c=='rules'?row('w','gram','看懂規則','4 個規則，用成對的單字來比較'):row('w','word','單字卡',`${s.items.length} 個街上常見的字`);
  steps+=row('p','prac','練習',c=='kana'&&s.items.some(k=>SK[k.k])?'選擇題加默寫，答錯會再出一次':'答錯會再出一次')+row('e','exam','驗收','80 分以上蓋章','exam');
  more=`<div class="tip">${bun()}<p>${N(s.intro)}</p></div>`+(c=='kana'?`<h2 class="sec">點一下聽發音</h2><div class="kgrid">${s.items.map(k=>kcell(k)).join('')}</div><div class="pad" style="padding-top:18px"><button class="btn gh" data-do="chart">看完整五十音表</button></div>`:c=='signs'?`<ul class="ph">${s.items.map(w=>`<li>${spk(w[0])}<span><span class="j" lang="ja">${esc(w[0])}</span><span class="z">${esc(w[1])}</span><small class="ro">${esc(w[2])}（${esc(w[3])}）</small></span><i></i></li>`).join('')}</ul>`:'')}
 else if(l=='T'){steps=row('p','prac','練習：聽懂和說出口',`${s.ph.length} 句，答錯會再出一次`);
  const dg=DG.filter(d=>DL[d.id]==id);if(dg.length)steps=dg.map(d=>`<button class="${S.games['d:'+d.id]!=null?'ok':''}" data-do="dlg" data-x="${d.id}"><span class="n">${TABI(1)}</span><span><b>情境對話：${esc(d.zh)}</b><small>和${esc(WHO[d.who]||d.who)}對話，選出你的回答</small></span><em>${S.games['d:'+d.id]!=null?'完成':''}</em></button>`).join('')+steps;
  steps+=row('e','exam','驗收','10 題，80 分以上蓋章','exam');
  more=`<div class="tip">${bun()}<p>${N(s.tip)}</p></div>${id=='T-6'||id=='T-12'?introBlk():''}<h2 class="sec">我要說</h2>${phList(id,p=>p.k=='S')}${s.ph.some(p=>p.k=='H')?`<h2 class="sec">我會聽到</h2>${phList(id,p=>p.k=='H')}`:''}`}
 else if(l=='K'){steps=row('p','prac','練習','邊做邊看解說')+row('e','exam','驗收','80 分以上蓋章','exam');
  more=`<div class="tip">${bun()}<p>${esc(s.intro)}</p></div><h2 class="sec">對照表</h2><div class="pad">${ktable(s)}</div><h2 class="sec">例句</h2><div class="gl">${s.ex.map(e=>exRow(e)).join('')}</div><h2 class="sec">容易弄錯的地方</h2><div class="facts">${s.notes.map(n=>`<p>${N(n)}</p>`).join('')}</div>`}
 else{const w=words(id),g=grams(id);steps=row('w','word','單字卡',`${w.length} 個單字，先猜再翻面`)+(g.length?row('g','gram','文法解說',`${g.length} 個句型，每個都馬上試一題`):'')+row('p','prac','綜合練習','答錯會再出一次，附解說')+row('e','exam','驗收',`${unitQs(id,1).length} 題，80 分以上蓋章`,'exam');
  more=`${id=='N5-1'?introBlk():''}<h2 class="sec">這一站的內容</h2><div class="lk">${w.map(v=>vRow(v)).join('')}${g.map(x=>gRow(x)).join('')}</div>`}
 return bar(LN[l][0],'back')+sign+`<div class="steps" data-l="${l}">${steps}</div><div class="slot">${stamped(id)?stamp(s,ok.d):'<div class="empty">紀念章</div>'}<p>${stamped(id)?`${ok.d.replace(/-/g,'/')} 通過，最佳成績 ${ok.s} 分。`:ok?`上次最佳 ${ok.s} 分，差一點就能蓋章。`:'通過這一站的驗收，就能蓋上紀念章。'}</p></div>`+more};
const DL={restaurant:'T-7',hotel:'T-6',ticket:'T-2',snow:'T-4',conbini:'T-8',drug:'T-11',souvenir:'T-9',street:'T-10'},WHO={'係員':'站務員','駅員':'站務員','フロント':'櫃台人員','薬剤師':'藥劑師','地元の人':'當地人','受付':'櫃台人員','取引先':'客戶','友達':'朋友'};
const TABI=()=>`<svg viewBox="0 0 24 24">${TAB[1][2]}</svg>`;
const spk=(s,l='播放發音')=>`<button class="spk" data-do="say" data-s="${esc(s)}" aria-label="${l}">${I.spk}</button>`;
const exRow=e=>`<div class="ex">${spk(e[0])}<div><p class="j" lang="ja">${X(e[0])}</p><p class="z">${esc(e[1])}</p></div></div>`;
const ktable=s=>`<table class="ktb"><thead><tr>${s.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.rows.map(r=>`<tr>${r.map(c=>`<td${/[ぁ-んァ-ヶ]/.test(c)&&!c.includes('`')?' lang="ja"':''}>${c.includes('`')?N(c):R(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const PN={'名':'名詞','する':'する動詞','動(他)':'他動詞','動(自)':'自動詞','動(自他)':'自他動詞','動':'動詞','副':'副詞','い形':'い形容詞','な形':'な形容詞','接續':'接續詞','疑問':'疑問詞','慣用':'慣用語','連體':'連體詞','感嘆':'感嘆詞','四字':'四字熟語'},posN=p=>String(p||'').split('・').map(x=>PN[x]||x).join('、');
const vRow=v=>`<details><summary class="wr">${spk(v.wr,'播放單字')}<span><span class="j" lang="ja">${R(v.wr)}</span><span class="z">${esc(v.m)}</span></span><span class="tag" data-l="${v.lv}">${v.lv}</span></summary><div class="in"><p class="pn">${esc(posN(v.p))}</p>${exRow([v.ex,v.ez])}</div></details>`;
const gRow=g=>`<details><summary><span><span class="j" lang="ja">${R(g.pr)}</span><span class="z">${esc(g.m)}</span></span><span class="tag" data-l="${g.lv}">${g.lv} 文法</span></summary><div class="in">${conn(g.c)}<p class="note">${N(g.n)}</p>${g.ex.map(exRow).join('')}</div></details>`;
const phRow=(u,i)=>{const p=u.ph[i],id=`${u.id}:${i}`,on=S.stars[id]?.[0];return`<li>${spk(p.j)}<button data-do="show" data-x="${id}"><span class="j" lang="ja">${X(p.j)}</span><span class="z">${esc(p.z)}</span>${p.r?`<span class="rp">回答：<span lang="ja">${X(p.r)}</span><br>${esc(p.rz)}</span>`:''}</button><button class="ic star" data-do="star" data-x="${id}" aria-pressed="${!!on}" aria-label="收藏">${I.star}</button></li>`};
const introBlk=()=>{const n=nmNow();return`<h2 class="sec">你的自我介紹</h2><button class="slim nm" data-do="names"><span><b>${S.set.nm?`你姓<span lang="ja"><ruby>${esc(n.j)}<rt>${esc(n.k)}</rt></ruby></span>`:'選你的姓氏'}</b><small>${S.set.nm?'點這裡可以換姓氏或唸法':'選好之後，句子會換成你的姓'}</small></span><i>${I.prac}</i></button><ul class="ph">${NM.intro.map(([j,z],i)=>`<li>${spk(j)}<button data-do="show" data-x="intro:${i}"><span class="j" lang="ja">${X(j)}</span><span class="z">${esc(z)}</span></button><i></i></li>`).join('')}</ul>`};
let nmM=0,nmE='';
const names=()=>{const n=nmNow();sheet(`<h2>你姓什麼？</h2><p class="nmp">選好後，自我介紹和飯店對話都會換成你的姓。</p>
 <div class="seg nms">${['日文讀音','接近中文'].map((x,i)=>`<button data-do="nmode" data-x="${i}" aria-pressed="${nmM==i}">${x}</button>`).join('')}</div><p class="nmp">${nmM?'用片假名寫出接近中文的發音，會最像你平常唸的姓。':'用日文的漢字讀音來唸，日本人看到漢字時多半會這樣唸。'}</p>
 <div class="ngrid">${NM.list.map(([t,j,o,k],i)=>{const y=nmM?k:o;return`<button data-do="nset" data-x="${i}" aria-pressed="${!!S.set.nm&&n.t==t&&n.k==y}"><b>${t}</b><small lang="ja">${y}</small>${S.set.ro?`<em lang="en">${esc(nmRoma(y))}</em>`:''}</button>`}).join('')}</div>
 <h3 class="nmh">清單裡沒有，或想改唸法</h3><div class="nmf"><label>姓氏<input id="nmt" maxlength="4" value="${esc(S.set.nm?n.t:'')}" autocomplete="off"></label><label>唸法（假名）<input id="nmk" maxlength="12" value="${esc(S.set.nm?n.k:'')}" autocomplete="off" lang="ja"></label></div>${nmE?`<p class="nme">${nmE}</p>`:''}
 <button class="btn gh" data-do="nown">用這個姓</button><button class="btn" data-do="close">完成</button>`)};
const phList=(uid,f)=>{const u=uI[uid];return`<ul class="ph">${u.ph.map((p,i)=>f(p)?phRow(u,i):'').join('')}</ul>`};
/* glossary for connection terms */
const GLO={'動詞辞書形':['動詞的原形，字典裡查到的樣子。','{食|た}べる、{行|い}く、する'],'辞書形':['動詞的原形，字典裡查到的樣子。','{食|た}べる、{行|い}く、する'],'ます形':['動詞去掉「ます」剩下的部分。','{食|た}べ（ます）、{行|い}き（ます）、し（ます）'],'て形':['動詞接「て／で」的形。','{食|た}べて、{行|い}って、{読|よ}んで'],'た形':['動詞的過去形。','{食|た}べた、{行|い}った、{読|よ}んだ'],'ない形':['動詞的否定形。','{食|た}べない、{行|い}かない、しない'],'可能形':['表示「能夠、會」的形。','{食|た}べられる、{行|い}ける、できる'],'意向形':['表示「…吧、想要…」的形。','{食|た}べよう、{行|い}こう、しよう'],'使役て形':['「讓…做」的形，再接て。','{食|た}べさせて、{行|い}かせて、させて'],'ば形':['假設形，「如果…的話」。','{食|た}べれば、{行|い}けば、{安|やす}ければ'],'普通形':['不用「です・ます」的說法，包含現在、否定、過去。','{行|い}く、{行|い}かない、{行|い}った、{高|たか}い、{静|しず}かだ'],'い形語幹':['い形容詞去掉「い」。','{安|やす}い→{安|やす}、{怪|あや}しい→{怪|あや}し'],'形容詞語幹':['形容詞去掉「い」或「な」。','おいしい→おいし、{元気|げんき}な→{元気|げんき}'],'い形':['以「い」結尾的形容詞。','{高|たか}い、{寒|さむ}い、{楽|たの}しい'],'な形':['接名詞時要加「な」的形容詞。','{静|しず}か（な）、{便利|べんり}（な）'],'名詞':['人、事、物的名稱。','{旅行|りょこう}、{学生|がくせい}、{雪|ゆき}'],'助数詞':['計算數量時接在數字後的單位。','{一日|いちにち}、{一円|いちえん}、{一瞬|いっしゅん}'],'形容詞':['い形容詞和な形容詞的合稱。','{高|たか}い、{静|しず}かだ']};
const GRX=new RegExp('('+Object.keys(GLO).sort((a,b)=>b.length-a.length).join('|')+')','g');
const conn=c=>`<div><div class="conn">${c.split(GRX).filter(x=>x).map(x=>GLO[x]?`<button data-do="glo" data-x="${x}" lang="ja">${x}</button>`:`<span lang="ja">${esc(x)}</span>`).join('')}</div></div>`;

/* cards */
VIEW.cards=()=>{const L=V.list,v=vI[L[V.i]];
 return`<div class="run">${rtop(V.i,L.length)}<div class="deck"><div class="card" id="card">${spk(v.wr,'播放單字')}<div class="w" lang="ja">${X(v.wr)}</div>${V.f?`<p class="m">${esc(v.m)}</p><p class="pos">${esc(posN(v.p))}</p><div class="exb"><div class="ex">${spk(v.ex)}<div><p class="j" lang="ja">${hiV(v)}${ro(v.ex)}</p><p class="z">${esc(v.ez)}</p></div></div></div>`:'<p class="pos">先想想看它的意思，再翻面</p>'}</div></div><div class="foot">${V.f?`<div class="two"><button class="btn gh" data-do="know" data-x="0">還不熟</button><button class="btn" data-do="know" data-x="1">記住了</button></div>`:'<button class="btn pk" data-do="flip">翻面</button>'}</div></div>`};
const hiV=v=>{const p=P(v.ex),i=p.indexOf(v.w);if(i<0)return R(v.ex);let n=0,o='';for(const x of v.ex.match(/\{[^}]+\}|[^{]/g)){const l=P(x).length;o+=n>=i&&n<i+v.w.length?`<mark>${R(x)}</mark>`:R(x);n+=l}return o};
const rtop=(i,n,extra='')=>`<div class="rtop"><button class="ic" data-do="quit" aria-label="離開">${I.x}</button><div class="track"><i style="width:${i/n*100}%"></i><div style="position:absolute;left:19px;right:19px;top:0"><svg viewBox="0 0 38 22" style="left:${i/n*100}%">${miniTrain.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg></div></div><span class="cnt">${extra||`${Math.min(i+1,n)}／${n}`}</span></div>`;
/* grammar lesson */
VIEW.gram=()=>{const g=gI[V.list[V.i]],a=V.ans,e=g.ex[1];
 return`<div class="run">${rtop(V.i,V.list.length)}<div class="gl"><div><h1 lang="ja">${R(g.pr)}</h1><p class="mean">${esc(g.m)}</p></div><section><h2>怎麼接（點一下看說明）</h2>${conn(g.c)}</section>${exRow(g.ex[0])}<div class="tip" style="margin:0">${bun()}<p class="note">${N(g.n)}</p></div>
 <section><h2>換你試試：這句是什麼意思？</h2><div class="ex">${spk(e[0])}<p class="j" lang="ja">${X(e[0])}</p></div><div class="opts" style="margin-top:12px">${V.o.map((o,i)=>`<button data-n="${i+1}" data-do="gans" data-x="${i}" ${a!=null?'disabled':''} class="${a==null?'':o==e[1]?'yes':i==a?'no':'dim'}">${esc(o)}</button>`).join('')}</div>${a!=null?`<p style="margin-top:12px;font-weight:700">${V.o[a]==e[1]?'答對了。':'再看一次畫線的地方，'+'意思是「'+esc(g.m)+'」。'}</p>`:''}</section></div>
 ${a==null?'':`<div class="foot"><button class="btn" data-do="gnext">${V.i+1<V.list.length?'下一個句型':'完成'}</button></div>`}</div>`};
const gOpts=g=>{const e=g.ex[1];return shuf([e[1],...pick(GR.filter(x=>x.lv==g.lv&&x.p!=g.p),2).map(x=>x.ex[1][1])])};

/* run */
const start=(title,qs,o={})=>{run={title,qs,i:0,log:[],combo:0,...o,t0:Date.now()};if(o.mins)run.end=Date.now()+o.mins*6e4;go('run',{},1);enter()};
const enter=()=>{const q=run.qs[run.i];if(q&&q.ear&&!run.exam&&canTalk())say(q.ear,$('.play,.spk'))};
const optBtns=(q,a)=>`<div class="opts${q.quick&&a==null&&canTalk()&&!V.txt?' quick':''}">${q.o.map((h,i)=>{const hide=q.quick&&a==null&&canTalk()&&!V.txt;return`<button data-n="${i+1}" data-do="ans" data-x="${i}" ${a!=null?'disabled':''} ${q.ja?'':''} class="${a==null?'':i==q.a?'yes':i==a?'no':'dim'}">${hide?`第 ${i+1} 個回應`:q.ja?`<span lang="ja">${h}</span>`:h}</button>`}).join('')}</div>`;
VIEW.run=()=>{const q=run.qs[run.i],a=V.a,ex=run.exam,n=run.qs.length;let b='';
 if(q.pass)b+=`<span class="lab">${esc(q.lab)}</span><div class="pass">${q.pass}</div><div class="lead">${q.lead}</div>`;
 if(q.k=='t'){const u=V.u||[];const box=q.ans.map((_,i)=>`<span class="s${u[i]!=null?' f':''}">${u[i]!=null?esc(q.t[u[i]]):'　'}</span>`).join('');b+=`<div class="stage"><p class="zh">${esc(q.z)}</p><p class="line-ans" lang="ja">${R(q.pre)}${box}${R(q.post)}</p></div><div class="tiles">${q.t.map((t,i)=>`<button data-do="tile" data-x="${i}" lang="ja" ${u.includes(i)||a!=null?'disabled':''}>${esc(t)}</button>`).join('')}</div>${a==null?`<div class="two"><button class="btn gh" data-do="undo">退一格</button><button class="btn" data-do="tdone" ${u.length<q.ans.length?'disabled style="opacity:.4"':''}>確定</button></div>`:''}`}
 else if(q.k=='w'){b+=`<div class="stage pads"><p class="zbig">${esc(q.r)}</p><div id="pad"></div></div>${a==null?`<div class="two"><button class="btn gh" data-do="wclear">重寫</button><button class="btn gh" data-do="wshow">看筆順</button></div>`:''}`}
 else if(q.k=='l'){const t=!canTalk()||V.txt||(a!=null&&!ex);b+=`<div class="stage"><button class="play" data-do="lplay" aria-label="播放">${I.play}</button>${t?`<div class="script">${q.lines.map(([w,s])=>`<p lang="ja"><b>${w}</b>${X(s)}</p>`).join('')}</div>`:'<button class="link" data-do="txt">聽不清楚？看文字作答</button>'}</div>`+optBtns(q,a)}
 else{const earMode=q.ear&&!q.st;b+=earMode?`<div class="stage"><button class="play" data-do="ear" aria-label="播放">${I.play}</button>${canTalk()&&!V.txt?'<button class="link" data-do="txt">現在不方便聽，顯示文字</button>':`<div class="big" lang="ja">${q.et?esc(q.et):X(q.ear)}</div>`}</div>`:q.st?`<div class="stage">${q.st}${!q.mute&&q.say&&canTalk()?spk(q.say):''}</div>`:'';b+=optBtns(q,a)}
 const last=run.i+1>=n;
 return`<div class="run"><div class="rtop" style="padding:0">${rtop(run.i,n,run.end?'<span id="clock"></span>':'').replace('class="rtop"','class="rtop" style="flex:1"')}</div>${run.combo>=3&&!ex?`<div class="combo">連對 ${run.combo}</div>`:''}<div class="q">${q.pass?'':`<div class="lead"><span class="lab">${esc(q.lab)}</span>${q.lead}</div>`}${b}${ex&&run.skip?'<button class="link" data-do="ans" data-x="-1">不知道，跳過</button>':''}</div>${a!=null&&!ex?feed(q,V.ok,last):''}</div>`};
const YES=['答對了','沒錯','很好','正確'],NO=['差一點','再看一次','沒關係，記起來'];
const detail=q=>`${q.fs?`<div class="full">${q.say?spk(q.say):''}<div><p class="j" lang="ja">${X(q.fs)}</p>${q.fz?`<p class="ztr z">${esc(q.fz)}</p>`:''}</div></div>`:''}${q.fk?`<div class="full">${spk(q.fk.v)}<div><p class="j big1" lang="ja">${esc(q.fk.k)} <small>${esc(q.fk.r)}</small></p></div></div>`:''}${q.why?`<p class="why">${q.why}</p>`:''}${q.tr?`<p class="ztr z">${esc(q.tr)}</p>`:''}`;
const feed=(q,ok,last)=>`<div class="fb ${ok?'':'bad'}"><div class="h">${bun(ok?'joy':'bad')}<div>${ok?YES[run.i%4]:NO[run.i%3]}${ok?'':`<small>${q.k=='w'?'照著筆順再寫一次就會記得':q.k=='t'?`正確順序：<span lang="ja">${esc(q.ans.join(' '))}</span>`:`正確答案：${q.ja?`<span lang="ja">${q.o[q.a]}</span>`:q.o[q.a]}`}</small>`}</div></div>${detail(q)}<button class="btn" data-do="next" style="margin-top:12px">${last?'看結果':'繼續'}</button></div>`;
const answer=(ok,a)=>{const q=run.qs[run.i];hush();run.log.push({i:run.i,ok,a});if(!q.re)learn(q.id,ok);else if(ok){}if(run.exam){next();return}
 run.combo=ok?run.combo+1:0;sfx(ok?'ok':'no');if(!ok&&!q.re&&run.requeue!==false)run.qs.push({...q,re:1,...reshuf(q)});V.a=a;V.ok=ok;draw();const f=$('.fb');f?.querySelector('.btn')?.focus({preventScroll:true});if(!q.pass)scrollTo({top:document.body.scrollHeight});if(ok&&q.say&&!q.ear&&canTalk())say(q.say)};
const reshuf=q=>{if(q.k!='c'&&q.k!='l')return q.k=='t'?{t:shuf(q.t)}:{};const o=shuf(q.o.map((h,i)=>({h,l:q.ol?.[i],ok:i==q.a})));return{o:o.map(x=>x.h),...(q.ol?{ol:o.map(x=>x.l)}:{}),a:o.findIndex(x=>x.ok)}};
const next=()=>{run.i++;V={name:'run'};if(run.i>=run.qs.length)return finish();draw();scrollTo(0,0);enter()};
const finish=()=>{hush();const first=run.log.filter(l=>!run.qs[l.i].re),ok=first.filter(l=>l.ok).length,n=run.exam?run.qs.length:first.length,pc=Math.round(ok/n*100);run.res={ok,n,pc,first};
 if(run.kind=='unit'){const s=S.stamps[run.id];run.was=stamped(run.id);if(!s||pc>s.s)S.stamps[run.id]={s:pc,d:s&&s.s>=80?s.d:day()}}
 if(run.kind=='signs')S.steps[run.id]={...S.steps[run.id],w:1};if(run.kind=='prac')S.steps[run.id]={...S.steps[run.id],p:1};
 if(run.kind=='mock'){const sec={};run.qs.forEach((q,i)=>{const e=sec[q.sec]=sec[q.sec]||[0,0];e[1]++;if(run.log.find(l=>l.i==i)?.ok)e[0]++});run.sec=sec;S.mock[run.lv]={t:Date.now(),d:day(),pc,sec,best:Math.max(pc,S.mock[run.lv]?.best||0)}}
 if(run.kind=='place'){const c={A:0,N5:0,N4:0,N3:0,N2:0,N1:0};run.log.forEach(l=>{if(l.ok)c[run.qs[l.i].sec]++});const lv=!c.A?'A':LV.find(x=>c[x]<3)||'N1';S.place={lv,c,t:Date.now()};S.line=lv;S.path=S.path||'some'}
 if(run.kind=='game')S.games[run.g]=Math.max(S.games[run.g]||0,ok);save();if(pc>=80)sfx('win');go('result',{},1)};
VIEW.result=()=>{const r=run.res,k=run.kind,pass=r.pc>=80;let top,btn='';const s=uI[run.id];
 const nx=s&&stations(lineOf(run.id))[stations(lineOf(run.id)).indexOf(s)+1];
 if(k=='unit'){top=pass?`${stamp(s,S.stamps[run.id].d,'slam')}<h1>${run.was?'再次通過':'通過，蓋章'}</h1><p>答對 ${r.ok}／${r.n}，${r.pc} 分</p>`:`${bun('bad')}<h1>還差一點</h1><p>答對 ${r.ok}／${r.n}，${r.pc} 分。80 分就能蓋章。</p>`;
  btn=pass?(nx?`<button class="btn" data-do="open" data-x="${nx.id}">前往下一站</button>`:`<button class="btn" data-do="tab" data-x="exam">前往驗收區</button>`)+`<button class="btn gh" data-do="open" data-x="${run.id}">回到這一站</button>`:`<button class="btn pk" data-do="fix">只練答錯的</button><button class="btn gh" data-do="step2" data-x="${run.id}">再驗收一次</button>`}
 else if(k=='place'){const p=S.place;top=`${bun('joy')}<h1>建議從${p.lv=='A'?'五十音線':' '+p.lv+' 線'}上車</h1><p>前面的路線隨時可以回頭坐。</p><div class="bars" style="width:100%;padding:12px 0">${['A',...LV].map(l=>`<div data-l="${l}"><span>${l=='A'?'假名':l}</span><i style="--p:${p.c[l]/(l=='A'?2:4)*100}%"></i><span>${p.c[l]}／${l=='A'?2:4}</span></div>`).join('')}</div>`;btn=`<button class="btn" data-do="tab" data-x="learn">看路線圖</button>`}
 else if(k=='mock'){top=`<p class="sc">${r.pc}<small>%</small></p><h1>${run.lv} 模擬驗收</h1><p>${pass?'掌握得很好，可以挑戰下一級。':r.pc>=60?'基礎有了，把較弱的部分補起來。':'先回到路線圖，把這一級走過一遍。'}</p><div class="bars" data-l="${run.lv}" style="width:100%;padding:12px 0">${Object.entries(run.sec).map(([n,[a,b]])=>`<div><span>${n}</span><i style="--p:${a/b*100}%"></i><span>${a}／${b}</span></div>`).join('')}</div><p class="z" style="color:var(--sub);font-size:14.5px">這是答對率，和 JLPT 的換算分數不同。</p>`;btn=`<button class="btn" data-do="fix">只練答錯的</button><button class="btn gh" data-do="tab" data-x="exam">回驗收區</button>`}
 else{top=`${bun(pass?'joy':'ok')}<h1>${k=='review'?'複習完成':k=='game'?'這一回結束':'練習完成'}</h1><p>第一次就答對 ${r.ok}／${r.n}</p>`;
  btn=k=='signs'?`<button class="btn" data-do="open" data-x="${run.id}">回到這一站</button>`:k=='prac'?`<button class="btn pk" data-do="step2" data-x="${run.id}">接著驗收</button><button class="btn gh" data-do="open" data-x="${run.id}">回到這一站</button>`:k=='game'?`<button class="btn" data-do="game" data-x="${run.g}">再玩一回</button><button class="btn gh" data-do="tab" data-x="play">選別的遊戲</button>`:`<button class="btn" data-do="tab" data-x="learn">回路線圖</button>`}
 const log=run.exam?run.qs.map((q,i)=>({i,...(run.log.find(l=>l.i==i)||{ok:false,a:-1})})):r.first.filter(l=>!l.ok);
 return`<div class="res"><div class="top">${top}</div><div class="bye">${btn}</div>${log.length?`<section class="rev"><h2 class="sec" style="padding:8px 0 10px">${run.exam?'逐題檢討':'答錯的題目'}</h2>${log.map(l=>{const q=run.qs[l.i];return`<details><summary>${mark(l.ok)}<span>${q.k=='w'?`默寫：${esc(q.r)}`:q.k=='t'?esc(q.z):q.pass||q.k=='l'?q.lead:q.fs?`<span lang="ja">${R(q.fs)}</span>`:q.lead}</span></summary><div class="in">${q.k=='l'?`<div class="script">${q.lines.map(([w,s])=>`<p lang="ja"><b>${w}</b>${R(s)}</p>`).join('')}</div>`:''}${q.k=='t'||q.k=='w'?'':`<p>正確答案：${q.ja?`<span lang="ja" class="jp">${q.o[q.a]}</span>`:`<b>${q.o[q.a]}</b>`}</p>${!l.ok&&l.a>=0?`<p>你的答案：${q.ja?`<span lang="ja">${q.o[l.a]}</span>`:q.o[l.a]}</p>`:''}`}${detail(q)}</div></details>`}).join('')}</section>`:''}</div>`};

/* travel */
let fT='all',qT='';
VIEW.travel=()=>`<div class="page-h"><div><h1>旅行會話</h1><p>點句子放大給店員看，點喇叭聽發音</p></div></div>
 <label class="search">${I.find}<input id="tq" type="search" placeholder="用中文或日文找句子" value="${esc(qT)}" autocomplete="off"></label>
 <div class="chips"><button data-do="ft" data-x="all" aria-pressed="${fT=='all'}">全部</button><button data-do="ft" data-x="star" aria-pressed="${fT=='star'}">收藏</button>${TR.map(t=>`<button data-do="ft" data-x="${t.id}" aria-pressed="${fT==t.id}">${esc(t.zh)}</button>`).join('')}</div>
 ${fT=='all'&&!qT?`<h2 class="sec">情境對話</h2><div class="scenes">${DG.map(d=>`<button data-do="dlg" data-x="${d.id}"><span class="dp">${dpic(d.id)}</span><b>${esc(d.zh)}</b><small>${S.games['d:'+d.id]!=null?`一次答對 ${S.games['d:'+d.id]}／${d.turns.length}`:`${d.turns.length} 個回合`}</small></button>`).join('')}</div>${introBlk()}`:''}<div id="tlist">${tList()}</div>`;
const tList=()=>{const q=qT.trim().toLowerCase();let h='';for(const t of TR){if(fT!='all'&&fT!='star'&&fT!=t.id)continue;const r=t.ph.map((p,i)=>[p,i]).filter(([p,i])=>(fT!='star'||S.stars[`${t.id}:${i}`]?.[0])&&(!q||(P(p.j)+Y(p.j)+p.z).toLowerCase().includes(q)));if(r.length)h+=`<h2 class="sec">${esc(t.zh)}</h2>${fT==t.id?`<div class="tip">${bun()}<p>${N(t.tip)}</p></div>`:''}<ul class="ph">${r.map(([p,i])=>phRow(t,i)).join('')}</ul>${fT==t.id?`<div class="pad" style="padding-top:18px"><button class="btn" data-do="open" data-x="${t.id}">練習這個場景</button></div>`:''}`}
 return h||`<div class="tip" style="margin-top:24px">${bun()}<p>${fT=='star'&&!q?'還沒有收藏。點句子右邊的星星，旅行時就能最快找到。':'找不到符合的句子，換個短一點的詞試試。'}</p></div>`};
const dpic=id=>({clinic:'<svg viewBox="0 0 100 80"><rect x="24" y="12" width="52" height="56" rx="10" fill="#fff"/><path d="M44 26h12v10h10v12H56v10H44V48H34V36h10z" fill="#ee7c93"/></svg>',lost:'<svg viewBox="0 0 100 80"><path d="M22 20h56v16H22z" fill="#ee7c93"/><path d="M58 36h16v32H58z" fill="#ee7c93"/><path d="M58 52h16M58 60h16" stroke="#fff" stroke-width="3"/><circle cx="32" cy="58" r="13" fill="#fff"/><path d="M32 50v9M32 65v1" stroke="#2f60c3" stroke-width="4" stroke-linecap="round"/></svg>',office:'<svg viewBox="0 0 100 80"><rect x="18" y="34" width="64" height="36" rx="8" fill="#fff"/><path d="M20 36c0-20 60-20 60 0v6H64v-6c0-5-28-5-28 0v6H20z" fill="#22386a"/><g fill="#2f60c3"><circle cx="40" cy="52" r="3"/><circle cx="50" cy="52" r="3"/><circle cx="60" cy="52" r="3"/><circle cx="40" cy="62" r="3"/><circle cx="50" cy="62" r="3"/><circle cx="60" cy="62" r="3"/></g></svg>',friend:'<svg viewBox="0 0 100 80"><path d="M14 12h46q8 0 8 8v18q0 8-8 8H34L22 56V46h-8q-6 0-6-8V20q0-8 6-8z" fill="#fff"/><path d="M88 32H54q-6 0-6 6v16q0 6 6 6h20l10 9v-9h4q6 0 6-6V38q0-6-6-6z" fill="#ffd76e"/></svg>',restaurant:'<svg viewBox="0 0 100 80"><path d="M14 44h72c-2 18-14 28-36 28S16 62 14 44z" fill="#fff"/><path d="M20 44c4-14 56-14 60 0z" fill="#ffd76e"/><path d="M60 12L44 42M70 14L50 42" stroke="#fff" stroke-width="4"/><path d="M30 20q6 6 0 12" stroke="#fff" stroke-width="3" fill="none"/></svg>',hotel:'<svg viewBox="0 0 100 80"><rect x="18" y="14" width="46" height="60" fill="#fff"/><g fill="#2f60c3"><path d="M26 22h8v8h-8zM40 22h8v8h-8zM26 36h8v8h-8zM40 36h8v8h-8z"/></g><path d="M34 54h12v20H34z" fill="#ffd76e"/><rect x="66" y="46" width="22" height="28" rx="4" fill="#22386a"/><path d="M72 46v-8h10v8" stroke="#22386a" stroke-width="3" fill="none"/></svg>',ticket:'<svg viewBox="0 0 100 80"><path d="M10 24l66-10 6 40-66 10z" fill="#fff"/><path d="M20 32l34-5M22 42l22-3" stroke="#2f60c3" stroke-width="4"/><path d="M62 24l4 26" stroke="#ee7c93" stroke-width="5"/></svg>',snow:'<svg viewBox="0 0 100 80"><rect x="16" y="24" width="68" height="36" rx="8" fill="#fff"/><path d="M16 46h68v5H16z" fill="#ee7c93"/><path d="M24 30h14v11H24zM43 30h14v11H43zM62 30h14v11H62z" fill="#22386a"/><path d="M6 66c20-10 70-10 88 0v10H6z" fill="#e3edfb"/><path d="M14 24c14-12 58-12 72 0z" fill="#e3edfb"/></svg>',conbini:'<svg viewBox="0 0 100 80"><path d="M50 10c10 0 34 38 34 50s-6 12-34 12-34 0-34-12 24-50 34-50z" fill="#fff"/><path d="M36 48h28v24H36z" fill="#22386a"/></svg>',drug:'<svg viewBox="0 0 100 80"><rect x="28" y="22" width="44" height="50" rx="8" fill="#fff"/><rect x="34" y="8" width="32" height="14" rx="4" fill="#22386a"/><path d="M50 34v24M38 46h24" stroke="#ee7c93" stroke-width="8"/></svg>',souvenir:'<svg viewBox="0 0 100 80"><rect x="18" y="34" width="64" height="38" fill="#fff"/><path d="M14 24h72v12H14z" fill="#ffd76e"/><path d="M46 24h8v48h-8z" fill="#22386a"/><path d="M50 24c-22-20-28 0 0 0 28 0 22-20 0 0z" fill="none" stroke="#22386a" stroke-width="4"/></svg>',street:'<svg viewBox="0 0 100 80"><path d="M50 8c14 0 24 10 24 23 0 16-24 41-24 41S26 47 26 31C26 18 36 8 50 8z" fill="#fff"/><circle cx="50" cy="31" r="9" fill="#22386a"/></svg>'}[id]||'');

/* dialog */
const T0=i=>V.d.turns[i];
VIEW.dlg=()=>{const d=V.d,h=[];h.push(`<p class="setb">${esc(d.set)}</p>`);
 V.msg.forEach(m=>{if(m.k=='s')h.push(`<p class="setb">${esc(m.s)}</p>`);if(m.k=='n')h.push(`<p class="who">${esc(WHO[d.who]||d.who)}</p><div class="bub">${spk(m.s)}<div><span class="j" lang="ja">${X(m.s)}</span><span class="z">${V.zh||m.done?esc(m.z):`<button class="link" style="padding:4px 0;min-height:32px" data-do="dzh">看中文</button>`}</span></div></div>`);
  if(m.k=='m')h.push(`<div class="bub me"><div><span class="j" lang="ja">${X(m.s)}</span></div></div>`);if(m.k=='x')h.push(`<div class="xpl ${m.ok?'':'bad'}">${m.ok?'':'<b>這句不適合。</b>'}${N(m.s)}</div>`)});
 const t=T0(V.t);
 return`<div class="dlg">${rtop(Math.min(V.t,d.turns.length),d.turns.length)}<div class="chat">${h.join('')}</div><div class="ask">${V.end?`<div class="goal done">${bun('joy')}<span>對話完成，一次就答對 ${V.first}／${d.turns.length} 句。</span></div><div class="two"><button class="btn gh" data-do="dlg" data-x="${d.id}">再來一次</button><button class="btn" data-do="back">完成</button></div>`:V.wait?`<button class="btn" data-do="dgo">${V.t+1<d.turns.length||d.end?'繼續對話':'結束對話'}</button>`:`<p class="goal"><span>你的狀況：</span>${esc(t.g)}</p><div class="opts">${V.o.map((o,i)=>`<button data-n="${i+1}" data-do="dans" data-x="${i}" ${V.bad.includes(i)?'disabled class="dim"':''}><span lang="ja">${X(o)}</span></button>`).join('')}</div>`}</div></div>`};
const dstart=id=>{const d=DG.find(x=>x.id==id);const f=V.name=='station'?V.id:null;go('dlg',{d,t:0,msg:[],bad:[],first:0,zh:0,o:[],from:f},1);dturn()};
const dturn=()=>{const t=T0(V.t);V.msg.forEach(m=>m.done=1);V.bad=[];V.wait=0;V.o=shuf(t.o);if(t.s)V.msg.push({k:'s',s:t.s});if(t.n){V.msg.push({k:'n',s:t.n,z:t.nz});draw();if(canTalk())say(t.n)}else draw();endS()};
const endS=()=>requestAnimationFrame(()=>scrollTo({top:document.body.scrollHeight,behavior:'smooth'}));

/* games */
const GM=[['pair','配對','六組日文和中文，越快配完越好','<svg viewBox="0 0 60 60"><rect x="4" y="10" width="30" height="38" rx="5" fill="#fff" transform="rotate(-8 19 29)"/><rect x="27" y="14" width="30" height="38" rx="5" fill="#ffd76e" transform="rotate(8 42 33)"/><text x="19" y="37" text-anchor="middle" font-size="19" font-weight="900" fill="#2f60c3" lang="ja">雪</text></svg>'],['blitz','快速列車','60 秒內判斷意思對不對，連對會加分','<svg viewBox="0 0 60 60"><path d="M4 40c10-24 26-26 50-24v24z" fill="#fff"/><path d="M4 40h50v5H4z" fill="#22386a"/><path d="M22 26c6-5 12-6 18-6v8H20z" fill="#22386a"/><path d="M2 52h20M28 52h28" stroke="#fff" stroke-width="3"/></svg>'],['tiles','排句子','把打散的四塊排回正確順序','<svg viewBox="0 0 60 60"><g fill="#fff"><rect x="5" y="8" width="22" height="16" rx="4"/><rect x="32" y="8" width="22" height="16" rx="4" opacity=".6"/><rect x="5" y="30" width="30" height="16" rx="4" opacity=".6"/><rect x="40" y="30" width="14" height="16" rx="4"/></g></svg>'],['sort','敬語分邊','對方的動作？自己的動作？','<svg viewBox="0 0 60 60"><circle cx="18" cy="18" r="9" fill="#fff"/><path d="M4 48c0-12 6-18 14-18s14 6 14 18z" fill="#fff"/><path d="M40 46c-4-10 0-16 8-18" stroke="#fff" stroke-width="5" fill="none"/><circle cx="50" cy="26" r="7" fill="#ffd76e"/></svg>'],['listen','車站廣播','聽對話和短句，選出回應或重點','<svg viewBox="0 0 60 60"><path d="M8 24v14h10l20 14V10L18 24z" fill="#fff"/><path d="M46 22q8 9 0 18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>'],['write','默寫假名','看拼音，用手指寫出來，會檢查筆順','<svg viewBox="0 0 60 60"><rect x="7" y="7" width="46" height="46" rx="8" fill="#fff"/><path d="M30 10v40M10 30h40" stroke="#cfdff6" stroke-width="2" stroke-dasharray="4 4"/><path d="M18 22c8 2 18 0 26-3M29 14c-3 14-2 24 2 32M40 26c-6 14-16 20-21 15s8-16 17-14 10 13 0 18" stroke="#2f60c3" stroke-width="4" fill="none" stroke-linecap="round"/></svg>'],['exam','考題挑戰','漢字寫法、換句話說、用法，和檢定一樣的題型','<svg viewBox="0 0 60 60"><rect x="10" y="6" width="40" height="48" rx="6" fill="#fff"/><path d="M18 20h24M18 30h24M18 40h14" stroke="#2f60c3" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="44" r="11" fill="#ffd76e"/><path d="M39 44l4 4 7-8" stroke="#22386a" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>'],['read','車廂讀物','讀短文和公告，練讀解','<svg viewBox="0 0 60 60"><path d="M6 12c10-3 18-2 24 3 6-5 14-6 24-3v36c-10-3-18-2-24 3-6-5-14-6-24-3z" fill="#fff"/><path d="M30 15v36" stroke="#2f60c3" stroke-width="3"/></svg>']];
let gl=null;const GLS=[['A','五十音'],['N5','N5'],['N4','N4'],['N3','N3'],['N2','N2'],['N1','N1'],['all','混合']],GFOR={A:['pair','blitz','write'],N5:['pair','blitz','tiles','exam','listen','read','write'],N1:['pair','blitz','tiles','sort','exam','listen','read']};
VIEW.play=()=>{gl=gl||(GLS.some(g=>g[0]==S.line)?S.line:S.place?.lv||'N5');const gm=GM.filter(g=>(GFOR[gl]||['pair','blitz','tiles','exam','sort','listen','read']).includes(g[0]));return`<div class="page-h"><div><h1>遊戲</h1><p>邊玩邊複習，結果也會記進複習進度</p></div></div>
 <div class="chips" role="group" aria-label="難度">${GLS.map(([k,n])=>`<button data-do="gl" data-x="${k}" aria-pressed="${gl==k}">${n}</button>`).join('')}</div>
 <div class="games">${gm.map(([k,n,d,p])=>{const b=S.games[k=='pair'?'pair':k];const ka=gl=='A'&&{pair:'假名和拼音，越快配完越好',blitz:'60 秒內判斷唸法對不對，連對會加分'}[k];return`<button data-do="game" data-x="${k}"><span class="pic">${p}</span><span><b>${n}</b><small>${ka||d}</small></span><em>${b!=null?`最佳<strong>${k=='pair'?b+' 秒':k=='blitz'?b+' 分':b+' 題'}</strong>`:''}</em></button>`}).join('')}</div>
 <h2 class="sec">情境對話</h2><div class="scenes">${DG.map(d=>`<button data-do="dlg" data-x="${d.id}"><span class="dp">${dpic(d.id)}</span><b>${esc(d.zh)}</b><small>${d.turns.length} 個回合</small></button>`).join('')}</div>`};
const gp=()=>gl=='all'?VO:VO.filter(v=>v.lv==gl);
const game=k=>{gl=gl||'N5';
 if(k=='write')return start('默寫假名',pick(kPool().filter(i=>SK[i.k]),8).map(i=>aq(i,'write')),{kind:'game',g:k});
 if(k=='pair'&&gl=='A'){const out=[];for(const i of shuf(kPool()))if(!out.some(x=>x.r==i.r)&&out.length<6)out.push(i);return go('pair',{c:shuf(out.flatMap(i=>[{w:i.k,id:'a:'+i.k,h:J(i.k,'kk')},{w:i.k,id:'a:'+i.k,h:`<span class="kk">${esc(i.r)}</span>`}])),sel:null,left:6,t0:Date.now(),miss:0},1)}
 if(k=='pair'){const out=[];for(const v of shuf(gp().filter(v=>!v.tv&&!share(v.w,v.m)))){if(out.some(x=>clash(x,v)))continue;out.push(v);if(out.length==6)break}const c=shuf(out.flatMap(v=>[{w:v.w,id:'v:'+v.w,h:J(v.wr)},{w:v.w,id:'v:'+v.w,h:esc(v.m)}]));return go('pair',{c,sel:null,left:6,t0:Date.now(),miss:0},1)}
 if(k=='blitz'){const b={end:Date.now()+6e4,n:0,s:0,combo:0};bpick(b);return go('blitz',b,1)}
 const lv=x=>gl=='all'||x.lv==gl;const o={kind:'game',g:k};
 const none=a=>a.length?a:(toast('這個難度還沒有這種題目'),null);
 if(k=='tiles')return start('排句子',pick(ST.map((s,i)=>[s,i]).filter(x=>lv(x[0])),8).map(x=>sq(x[1])),o);
 if(k=='sort')return start('敬語分邊',shuf(SO).slice(0,12).flatMap(s=>[{k:'c',lab:'敬語分邊',lead:'這個詞用在誰的動作上？',st:`<div class="big" lang="ja" style="font-size:clamp(30px,9vw,46px)">${R(s.w)}</div>`,o:['對方的動作（尊敬語）','自己的動作（謙讓語）'],a:s.k=='s'?0:1,say:s.w,fs:s.w,fz:s.m,why:s.k=='s'?'尊敬語：抬高對方的動作時用。':'謙讓語：說自己這一方的動作時用。'}]),{...o,requeue:true});
 if(k=='exam'){const e=pick(EX.map((x,i)=>[x,i]).filter(x=>lv(x[0])),5).map(x=>xq(x[1])),w=pick(gp().filter(v=>v.kj),8-e.length).map(v=>vq(v,'kanji'));return none(e.concat(w))&&start('考題挑戰',shuf(e.concat(w)),o)}
 if(k=='listen')return start('車站廣播',pick(LS.map((s,i)=>[s,i]).filter(x=>lv(x[0])),6).map(x=>lq(x[1])),{...o,requeue:false});
 if(k=='read'){const r=pick(RD.filter(lv),2);return start('車廂讀物',r.flatMap(x=>x.qs.map((q,i)=>rq(x,i))),{...o,requeue:false})}};
VIEW.pair=()=>V.done?`<div class="res"><div class="top">${bun('joy')}<h1>${V.done} 秒配完</h1><p>${V.rec?'新紀錄。':`最佳紀錄 ${S.games.pair} 秒。`}${V.miss?`翻錯 ${V.miss} 次。`:'全部一次配對成功。'}</p></div><div class="bye"><button class="btn" data-do="game" data-x="pair">再玩一回</button><button class="btn gh" data-do="tab" data-x="play">選別的遊戲</button></div></div>`:`<div class="run">${rtop(6-V.left,6,'<span id="clock"></span>')}<p class="pad lead" style="padding:8px 18px">點選${V.c[0].id[0]=='a'?'同一個音':'意思相同'}的兩張</p><div class="grid">${V.c.map((c,i)=>`<button data-do="pc" data-x="${i}" class="${c.g?'gone':''}">${c.h}</button>`).join('')}</div></div>`;
const bpick=b=>{if(gl=='A'){const p=kPool(),i=p[rnd(p.length)],w=shuf(p).find(x=>x.r!=i.r);b.t=Math.random()<.5;b.v={w:i.k,m:i.r,wr:i.k,kana:1};b.m={m:b.t?i.r:w.r};return}const v=pick(gp().filter(v=>!v.tv&&!share(v.w,v.m)&&v!=b.v),1)[0];b.v=v;b.t=Math.random()<.5;b.m=b.t?v:distinct(v,levelPool(v),1,1)[0]||distinct(v,levelPool(v),1)[0]};const bq=()=>{bpick(V);draw()};
VIEW.blitz=()=>V.done?`<div class="res"><div class="top">${bun('joy')}<p class="sc">${V.s}<small> 分</small></p><h1>${V.rec?'新紀錄':'到站'}</h1><p>60 秒答了 ${V.n} 題，最佳紀錄 ${S.games.blitz} 分。</p></div><div class="bye"><button class="btn" data-do="game" data-x="blitz">再玩一回</button><button class="btn gh" data-do="tab" data-x="play">選別的遊戲</button></div>${V.wrong?.length?`<section class="rev lk" style="padding:0"><h2 class="sec" style="padding:8px 0 10px">答錯的${V.wrong.some(w=>vI[w])?'單字':'假名'}</h2>${V.wrong.some(w=>vI[w])?V.wrong.map(w=>vRow(vI[w])).join(''):`<div class="kgrid" style="padding:0">${V.wrong.map(w=>kcell(kI[w])).join('')}</div>`}</section>`:''}</div>`:`<div class="run"><div class="rtop"><button class="ic" data-do="quit" aria-label="離開">${I.x}</button><div class="track"><i id="bt"></i><div style="position:absolute;left:19px;right:19px;top:0"><svg id="bs" viewBox="0 0 38 22" style="transition:none">${miniTrain.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg></div></div><span class="cnt">${V.s} 分</span></div>${V.combo>=3?`<div class="combo">連對 ${V.combo}</div>`:''}<div class="q"><div class="stage" id="bst"><div class="big" lang="ja">${R(V.v.wr)}</div><p style="font-size:24px;font-weight:700">${esc(V.m.m)}</p></div></div><div class="ox"><button data-do="ox" data-x="1"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14"/></svg>${V.v.kana?'對':'意思相同'}</button><button data-do="ox" data-x="0"><svg viewBox="0 0 40 40"><path d="M8 8l24 24M32 8L8 32"/></svg>${V.v.kana?'不對':'不一樣'}</button></div></div>`;
setInterval(()=>{const now=Date.now();
 if(V.name=='pair'&&!V.done){const c=$('#clock');if(c)c.textContent=Math.floor((now-V.t0)/1000)+' 秒'}
 if(V.name=='blitz'&&!V.done){const l=(V.end-now)/6e4;if(l<=0){V.done=1;V.rec=V.s>(S.games.blitz||0);if(V.rec)S.games.blitz=V.s;save();sfx('win');draw();return}const b=$('#bt'),s=$('#bs');if(b)b.style.width=(1-l)*100+'%';if(s)s.style.left=(1-l)*100+'%'}
 if(V.name=='run'&&run?.end){const c=$('#clock'),l=run.end-now;if(l<=0){run.end=0;toast('時間到，直接計分');return finish()}if(c)c.textContent=Math.floor(l/6e4)+':'+String(Math.floor(l/1000)%60).padStart(2,'0')}},200);

/* exam */
VIEW.exam=()=>{const n=got(),t=total();return`<div class="page-h"><div><h1>驗收</h1><p>作答中不顯示對錯，結束後逐題檢討</p></div></div>
 <div class="lvs">${LV.map(l=>{const k=S.mock[l],m=MIN[l];return`<section class="lv" data-l="${l}"><div class="a"><b>${l}</b><div><strong>模擬驗收</strong>約 ${mockN(l)} 題，限時 ${m} 分鐘${k?`<br>上次 ${k.pc}%，最佳 ${k.best}%`:''}</div></div>${k?`<div class="bars">${Object.entries(k.sec).map(([n,[a,b]])=>`<div><span>${n}</span><i style="--p:${a/b*100}%"></i><span>${a}／${b}</span></div>`).join('')}</div>`:''}<button class="go" data-do="mock" data-x="${l}">${k?'再測一次':'開始'}</button></section>`}).join('')}
 <button class="btn gh" data-do="place">${S.place?`重新測程度（上次建議 ${S.place.lv=='A'?'五十音':S.place.lv}）`:'先測程度，約 5 分鐘'}</button></div>
 <h2 class="sec">印章簿　${n}／${t}</h2>${LK.map(l=>`<details class="alb"${l==S.line?' open':''}><summary><b>${LN[l][0]}</b><em>${stations(l).filter(s=>stamped(s.id)).length}／${stations(l).length}</em></summary><div class="album">${stations(l).map(s=>stamped(s.id)?`<button data-do="open" data-x="${s.id}">${stamp(s,S.stamps[s.id].d)}</button>`:`<button data-do="open" data-x="${s.id}" class="empty">${num(s.id)}</button>`).join('')}</div></details>`).join('')}
 <h2 class="sec" id="cst">打卡紀念章　${chkFull()} 枚</h2><p class="ldesc">每打卡 7 天拿到一枚，不連續也算。${CS.length} 種圖案輪流出現。</p><div class="album">${Array.from({length:Math.max(CS.length,chkFull())},(_,i)=>i<chkFull()?`<button data-do="cword" data-x="${i}">${cstamp(i,chkDays()[i*7+6])}</button>`:`<button data-do="chkcard" class="empty">${(i+1)*7} 天</button>`).join('')}</div>
 <h2 class="sec">JLPT 考試須知</h2><div class="facts"><p><b>及格條件：</b>滿分 180 分。N5 要 80 分、N4 要 90 分、N3 要 95 分、N2 要 90 分、N1 要 100 分。</p><p><b>單科門檻：</b>N3 到 N1 的言語知識、讀解、聽解三科各要 19 分以上。N5 和 N4 是言語知識加讀解合計 38 分以上、聽解 19 分以上。有一科不到就不及格。</p><p><b>考試時間：</b>每年兩次，通常在 7 月和 12 月的第一個星期日。報名日期每年不同，請看台灣主辦單位語言訓練測驗中心的公告。</p><p><b>關於這裡的分級：</b>JLPT 沒有公布官方單字或文法清單，這裡依一般教材的分法整理，題目都是自編的，不是考古題。</p></div>`};
const mockN=l=>{const[w,g,st,rd,ls]=MK[l];return w+g+st+Math.round(rd*2.2)+ls};

/* lookup */
let qF='',fF='all',nF=40;
VIEW.find=()=>`<div class="page-h"><div><h1>查詢</h1><p>單字、文法、敬語、會話一起找</p></div></div><label class="search">${I.find}<input id="fq" type="search" placeholder="例如：雪、わけ、預約" value="${esc(qF)}" autocomplete="off"></label><div class="chips">${[['all','全部'],['v','單字'],['g','文法'],['k','敬語'],['t','會話'],['a','五十音'],['N5','N5'],['N4','N4'],['N3','N3'],['N2','N2'],['N1','N1']].map(([k,n])=>`<button data-do="ff" data-x="${k}" aria-pressed="${fF==k}">${n}</button>`).join('')}</div><div class="lk" id="flist">${fList()}</div>`;
const fRows=()=>{const q=qF.trim().toLowerCase(),r=[],ok=(...s)=>!q||s.join(' ').toLowerCase().includes(q),f=(k,l)=>fF=='all'||fF==k||fF==l;
 for(const g of GR)if(f('g',g.lv)&&ok(g.p,g.m,g.p.replace(/[〜（）]/g,'')))r.push(()=>gRow(g));
 for(const v of VO)if(f('v',v.lv)&&ok(v.w,v.r,v.m))r.push(()=>vRow(v));
 for(const k of KG)for(const w of k.rows)if(f('k')&&ok(P(w.join(' ')),Y(w.join(' ')),k.zh))r.push(()=>`<details data-l="K"><summary><span><span class="j" lang="ja">${w[1].includes('`')?N(w[1]):R(w[1])}</span><span class="z">${w[0].includes('`')?N(w[0]):R(w[0])}</span></span><span class="tag" data-l="K">敬語</span></summary><div class="in">${w[2]?`<p>${w[2].includes('`')?N(w[2]):R(w[2])}</p>`:''}<button class="btn gh" data-do="open" data-x="${k.id}">看「${esc(k.zh)}」整課</button></div></details>`);
 for(const t of TR)t.ph.forEach((p,i)=>{if(f('t')&&ok(P(p.j),Y(p.j),p.z))r.push(()=>`<ul class="ph" style="padding:0">${phRow(t,i)}</ul>`)});return r};
const fList=()=>{if(fF=='a')return chart();const r=fRows();return(r.length?r.slice(0,nF).map(x=>x()).join(''):`<div class="tip" style="margin:24px 0">${bun()}<p>找不到「${esc(qF)}」。試試平假名或中文意思。</p></div>`)+(r.length>nF?`<button class="btn gh" style="margin-top:18px" data-do="more">再顯示 40 筆（共 ${r.length} 筆）</button>`:'')};
addEventListener('claude:export',e=>{if(V.name!='find')return;e.detail.setRows('#flist',[...VO.map(v=>({日文:v.w,讀音:v.r,中文:v.m,等級:v.lv,例句:P(v.ex),翻譯:v.ez})),...GR.map(g=>({日文:g.p,讀音:'',中文:g.m,等級:g.lv,例句:P(g.ex[0][0]),翻譯:g.ex[0][1]}))])});

/* ---------- kana: questions, chart, handwriting ---------- */
const toK=s=>s.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)),toH=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const kPool=()=>{const s=Object.keys(S.srs).filter(k=>k[0]=='a'&&kI[k.slice(2)]).map(k=>kI[k.slice(2)]);return s.length>=10?s:[...new Set([...s,...KA[0].items,...KA[1].items])]};
const kDis=(it,n)=>{const out=[],ok=x=>x&&x.r!=it.r&&x.k!=it.k&&!out.some(y=>y.r==x.r);for(const c of shuf([...it.s])){const x=kI[c];if(ok(x))out.push(x)}out.length=Math.min(out.length,2);const u=uI[it.u].items;for(const x of shuf(u).concat(shuf(Object.values(kI).filter(k=>/[ァ-ヶ]/.test(k.k)==/[ァ-ヶ]/.test(it.k)&&k.k.length==it.k.length))))if(out.length<n&&ok(x))out.push(x);return out.slice(0,n)};
const kWhy=it=>`${it.w?`<b class="t">例：<span lang="ja">${esc(it.w)}</span>（${esc(it.wr)}）${esc(it.wz)}</b>`:''}${N(it.n)}`;
const aq=(it,type)=>{const kata=/[ァ-ヶ]/.test(it.k)&&it.k.length==1&&!'ヲ'.includes(it.k);
 if(!type){const t=['kr','kr','rk'];if(canTalk())t.push('ear','ear');if(kata)t.push('hk','hk');if(it.w&&it.w.length>1)t.push('wd');type=t[rnd(t.length)]}
 const b={k:'c',id:'a:'+it.k,lab:'五十音',fk:{k:it.k,r:it.r,v:it.v},why:kWhy(it),say:it.v,mute:1};
 if(type=='write'&&SK[it.k])return{...b,k:'w',lead:kata?'寫出這個音的片假名':'寫出這個音的平假名',r:it.r,ch:it.k};
 if(type=='rk')return{...b,lead:'這個音是哪一個？',st:`<div class="big">${esc(it.r)}</div>`,ja:1,...opt(`<span class="kk">${it.k}</span>`,kDis(it,3).map(x=>`<span class="kk">${x.k}</span>`))};
 if(type=='ear')return{...b,lead:'你聽到哪一個？',ear:it.v,et:it.r,st:'',ja:1,...opt(`<span class="kk">${it.k}</span>`,kDis(it,3).map(x=>`<span class="kk">${x.k}</span>`))};
 if(type=='hk'&&kata){const h=toH(it.k);return{...b,lead:'和它同音的平假名是哪一個？',st:`<div class="big" lang="ja">${it.k}</div>`,ja:1,...opt(`<span class="kk">${h}</span>`,kDis(it,3).map(x=>`<span class="kk">${toH(x.k)}</span>`))}}
 if(type=='wd'&&it.w&&it.w.length>1){const d=[];for(const x of shuf(uI[it.u].items))if(x.w&&x.w.length>1&&x.w!=it.w&&d.length<3&&!d.some(y=>y.w==x.w))d.push(x);return{...b,lead:'日文怎麼寫？',st:`<p class="zbig">${esc(it.wz)}</p><p class="ro" style="font-size:22px">${esc(it.wr)}</p>`,say:it.w,ja:1,...opt(esc(it.w),d.map(x=>esc(x.w)))}}
 return{...b,lead:'這個假名怎麼唸？',st:`<div class="big kbig" lang="ja">${it.k}</div>`,...opt(esc(it.r),kDis(it,3).map(x=>esc(x.r)))}};
const spellQ=(u,i)=>{const[z,o]=u.qs[i];return{k:'c',id:'p:'+i,lab:'拼寫',lead:'哪一個寫法正確？',st:`<p class="zbig">${esc(z)}</p>${canTalk()?spk(o[0]):''}`,ja:1,mute:1,say:o[0],...opt(esc(o[0]),o.slice(1).map(esc)),fs:o[0],fz:z,why:'唸出來數一數有幾拍，小的 っ、拉長的音和 ん 都各占一拍。'}};
const signQ=(u,w,type)=>{const o=pick(u.items.filter(x=>x[0]!=w[0]),3),b={k:'c',id:'a:'+w[0],lab:'街上的片假名',mute:1,say:w[0],fs:w[0],fz:`${w[1]}（${w[2]}，來自 ${w[3]}）`};
 return type=='mean'||Math.random()<.6?{...b,lead:'看到這個字，是什麼意思？',st:`<div class="big" lang="ja" style="font-size:clamp(28px,9vw,44px)">${esc(w[0])}</div>`,...opt(esc(w[1]),o.map(x=>esc(x[1])))}:{...b,lead:'日文是哪一個？',st:`<p class="zbig">${esc(w[1])}</p>`,ja:1,...opt(esc(w[0]),o.map(x=>esc(x[0])))}};
const kanaQs=(u,exam)=>{if(u.rules){const q=shuf(u.qs.map((x,i)=>spellQ(u,i)));return exam?q.slice(0,10):q}
 if(!u.items[0].k){const q=shuf(u.items).map(w=>signQ(u,w));return exam?q.slice(0,10):q}
 const it=shuf(u.items);if(exam)return[...it,...shuf(u.items)].slice(0,10).map(k=>aq(k));
 const wr=pick(u.items.filter(k=>SK[k.k]&&k.k!='ヲ'),u.items[0].k.length==1&&u.id!='A-6'?3:0).map(k=>aq(k,'write'));return[...it.slice(0,14).map(k=>aq(k)),...wr]};
const kcell=k=>`<button class="kc" data-do="say" data-s="${k.v}" aria-label="${k.r}"><b lang="ja">${k.k}</b><small>${k.r}</small></button>`;
let KT='h';
const ROWS=['あいうえお','かきくけこ','さしすせそ','たちつてと','なにぬねの','はひふへほ','まみむめも','や.ゆ.よ','らりるれろ','わ...を','ん....'],ROWV=['がぎぐげご','ざじずぜぞ','だぢづでど','ばびぶべぼ','ぱぴぷぺぽ'],ROWY='きしちにひみりぎじびぴ';
const chart=()=>{const c=k=>{const i=kI[k];return i?kcell({k:KT=='h'?k:toK(k),v:i.v,r:i.r}):'<i></i>'};
 return`<div class="seg" style="margin:6px 0 14px">${[['h','平假名'],['k','片假名']].map(([k,n])=>`<button data-do="kh" data-x="${k}" aria-pressed="${KT==k}" style="flex:1;text-align:center">${n}</button>`).join('')}</div><p class="ztr">點一下就會唸給你聽</p><h2 class="sec" style="padding:14px 0 10px">清音</h2><div class="kchart">${ROWS.flatMap(r=>[...r]).map(c).join('')}</div><h2 class="sec" style="padding:22px 0 10px">濁音和半濁音</h2><div class="kchart">${ROWV.flatMap(r=>[...r]).map(c).join('')}</div><h2 class="sec" style="padding:22px 0 10px">拗音</h2><div class="kchart y">${[...ROWY].flatMap(x=>['ゃ','ゅ','ょ'].map(y=>c(x+y))).join('')}</div><p class="ztr" style="padding-top:18px">筆順資料：KanjiVG（Ulrich Apel，CC BY-SA 3.0）</p>`};

/* handwriting pad: shows the stroke order and checks each stroke's start, end and path */
let PAD=null;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,NS='http://www.w3.org/2000/svg';
const pad=(host,ch,{guide=true,auto=true,done}={})=>{const d=SK[ch];host.innerHTML=`<svg class="padsvg" viewBox="0 0 109 109" role="img" aria-label="手寫板"><path class="gr" d="M54.5 3v103M3 54.5h103"/><g class="gh"></g><g class="dn"></g><g class="an"></g><path class="ink"/></svg>`;
 const s=$('svg',host),mk=(p,c,g)=>{const e=document.createElementNS(NS,'path');e.setAttribute('d',p);if(c)e.setAttribute('class',c);g.append(e);return e};
 const gh=$('.gh',s),dn=$('.dn',s),an=$('.an',s),ink=$('.ink',s);const ref=d.map(p=>{const e=mk(p,'',gh),L=e.getTotalLength();const pts=Array.from({length:17},(_,i)=>{const q=e.getPointAtLength(L*i/16);return[q.x,q.y]});return{p,L,pts}});if(!guide)gh.style.display='none';
 let i=0,miss=0,row=0,pts=null,tm=[];const P0={peek:0,get done(){return i>=d.length}};
 const stop=()=>{tm.forEach(clearTimeout);tm=[];an.innerHTML=''};
 P0.play=()=>{stop();let t=0;ref.forEach((r,k)=>{const D=calm?0:Math.max(260,r.L*9);tm.push(setTimeout(()=>{const e=mk(r.p,'mv',an);if(!calm){e.style.strokeDasharray=r.L;e.animate([{strokeDashoffset:r.L},{strokeDashoffset:0}],{duration:D,fill:'both'})}const n=document.createElementNS(NS,'text');n.textContent=k+1;n.setAttribute('x',Math.max(5,r.pts[0][0]-7));n.setAttribute('y',Math.max(9,r.pts[0][1]-2));an.append(n)},t));t+=D+160});tm.push(setTimeout(stop,t+900))};
 P0.reset=()=>{stop();i=0;miss=0;row=0;dn.innerHTML='';ink.removeAttribute('d')};P0.stop=stop;
 const at=e=>{const b=s.getBoundingClientRect();return[(e.clientX-b.left)/b.width*109,(e.clientY-b.top)/b.height*109]};
 const res=a=>{const c=[0];for(let k=1;k<a.length;k++)c.push(c[k-1]+Math.hypot(a[k][0]-a[k-1][0],a[k][1]-a[k-1][1]));const L=c.at(-1);let j=0;return{L,pts:Array.from({length:17},(_,k)=>{const t=L*k/16;while(j<c.length-2&&c[j+1]<t)j++;const f=c[j+1]>c[j]?(t-c[j])/(c[j+1]-c[j]):0;return[a[j][0]+(a[j+1][0]-a[j][0])*f,a[j][1]+(a[j+1][1]-a[j][1])*f]})}};
 const far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 P0.check=a=>{const u=res(a),r=ref[i];if(!r||u.L<3)return false;const m=u.pts.reduce((n,p,k)=>n+far(p,r.pts[k]),0)/17,back=u.pts.reduce((n,p,k)=>n+far(p,r.pts[16-k]),0)/17,dir=(u.pts[16][0]-u.pts[0][0])*(r.pts[16][0]-r.pts[0][0])+(u.pts[16][1]-u.pts[0][1])*(r.pts[16][1]-r.pts[0][1]);return m<15&&(dir>0||m<back*.8)&&far(u.pts[0],r.pts[0])<24&&far(u.pts[16],r.pts[16])<24&&u.L>r.L*.4&&u.L<r.L*2.2};
 const end=()=>{if(!pts)return;const a=pts;pts=null;ink.removeAttribute('d');if(a.length<2)return;if(P0.check(a)){mk(ref[i].p,'ok',dn);i++;row=0;sfx('tap');if(i>=d.length)done?.(miss,P0.peek)}else{miss++;row++;s.classList.add('bad');setTimeout(()=>s.classList.remove('bad'),300);if(row>=2){const e=mk(ref[i].p,'hint',an);tm.push(setTimeout(()=>e.remove(),1100));const c=document.createElementNS(NS,'circle');c.setAttribute('cx',ref[i].pts[0][0]);c.setAttribute('cy',ref[i].pts[0][1]);c.setAttribute('r',4);an.append(c);tm.push(setTimeout(()=>c.remove(),1100))}}};
 s.addEventListener('pointerdown',e=>{if(i>=d.length)return;e.preventDefault();stop();s.setPointerCapture?.(e.pointerId);pts=[at(e)]});
 s.addEventListener('pointermove',e=>{if(!pts)return;(e.getCoalescedEvents?.()||[e]).concat().forEach(x=>pts.push(at(x)));ink.setAttribute('d','M'+pts.map(p=>p.map(n=>n.toFixed(1)).join(' ')).join('L'))});
 s.addEventListener('pointerup',end);s.addEventListener('pointercancel',end);s.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
 if(auto)P0.play();return P0};
const mount=()=>{PAD?.stop();PAD=null;const h=$('#pad');if(!h)return;
 if(V.name=='kana'){const it=uI[V.id].items[V.i];PAD=pad(h,it.k,{done:()=>{sfx('ok');learn('a:'+it.k,true);$('#kmsg').textContent='寫對了';$('#kmsg').className='kmsg ok'}})}
 else if(V.name=='run'){const q=run.qs[run.i];PAD=pad(h,q.ch,{guide:V.a!=null,auto:V.a!=null&&!V.ok,done:(m,pk)=>{if(V.a==null)answer(m<=2&&!pk,0)}})}};
VIEW.kana=()=>{const s=uI[V.id],it=s.items[V.i],sv=SK[it.k];
 return`<div class="run">${rtop(V.i,s.items.length)}<div class="kl"><div class="kh"><div><p class="kr">${esc(it.r)}</p>${it.o?`<p class="ztr">字源：${esc(it.o)}${it.k=='ン'?'（一說）':''}</p>`:''}</div>${sv?'':`<div class="kone" lang="ja">${it.k}</div>`}${spk(it.v,'播放發音')}</div>
 ${sv?`<div id="pad"></div><div class="krow"><p class="kmsg" id="kmsg">照著淺色的字，用手指描描看</p><button class="link" data-do="replay">看筆順</button></div>`:''}
 ${it.w?`<div class="ex kex">${spk(it.w)}<div><p class="j" lang="ja">${esc(it.w)}</p><p class="ro">${esc(it.wr)}</p><p class="z">${esc(it.wz)}</p></div></div>`:''}${it.n?`<div class="tip" style="margin:0">${bun()}<p>${N(it.n)}</p></div>`:''}</div>
 <div class="foot"><div class="two"><button class="btn gh" data-do="kprev" ${V.i?'':'disabled style="opacity:.35"'}>上一個</button><button class="btn" data-do="knext">${V.i+1<s.items.length?'下一個':'完成'}</button></div></div></div>`};
VIEW.rules=()=>{const s=uI[V.id],r=s.rules[V.i],c=(w,ro,z)=>`<div class="cmp"><button class="play sm" data-do="say" data-s="${esc(w)}" aria-label="播放 ${esc(w)}">${I.spk}</button><p class="j" lang="ja">${esc(w)}</p><p class="ro">${esc(ro)}</p><p class="beats">${beats(w).map(b=>`<i lang="ja">${b}</i>`).join('')}</p><p>${esc(z)}</p></div>`;
 return`<div class="run">${rtop(V.i,s.rules.length)}<div class="gl"><div><h1 style="font-size:28px">${esc(r[0]).replace('っ','<span lang="ja">っ</span>')}</h1><p class="note" style="margin-top:8px">${N(r[1])}</p></div><section><h2>聽聽看差在哪裡，每一格是一拍</h2><div class="cmps">${c(r[2],r[3],r[4])}${c(r[5],r[6],r[7])}</div></section></div><div class="foot"><button class="btn" data-do="rnext">${V.i+1<s.rules.length?'下一個規則':'完成'}</button></div></div>`};
const beats=w=>w.match(/.[ゃゅょャュョァィゥェォ]?/g)||[];
VIEW.welcome=()=>`<div class="wel"><div class="top">${bun('joy')}<h1>要從哪裡上車？</h1><p>之後都可以在設定裡重新選。</p></div>
 <button data-do="path" data-x="zero" data-l="A"><i lang="ja">あ</i><span><b>完全沒學過</b><small>從五十音開始，標羅馬拼音和中文</small></span></button>
 <button data-do="path" data-x="some" data-l="N5"><i>測</i><span><b>學過一點</b><small>先做 22 題，幫你找到適合的路線</small></span></button>
 <button data-do="path" data-x="trip" data-l="T"><i>旅</i><span><b>馬上要出國</b><small>先學最常用的 10 句，再看各種場景</small></span></button>
 <button class="link" data-do="path" data-x="free">我自己選路線</button><button class="link" data-do="bk">我有備份碼，還原紀錄</button></div>`;

/* sheets */
const sheet=h=>{kbOff();const s=$('#sheet');s.innerHTML=`<div role="dialog" aria-modal="true">${h}</div>`;s.hidden=false;$('button',s)?.focus({preventScroll:true})};
const closeS=()=>{kbOff();$('#sheet').hidden=true};
const mb=b=>b>1e6?(b/1e6).toFixed(b>1e7?0:1)+' MB':Math.ceil(b/1e3)+' KB';
const vstat=async()=>{const h=await packHave(),e=$('#vst'),b=$('#vdl');if(!e)return;if(!h){e.textContent='這裡不能存語音，連網時可以播放';return}const need=VPK.filter((p,i)=>!h[i]),n=need.reduce((t,p)=>t+p.b,0);e.textContent=need.length?`已下載 ${h.length-need.length}／${h.length} 包，還有 ${mb(n)}`:`全部下載好了，沒網路也能聽`;b.hidden=!need.length;b.textContent=dlOn?'停止':'全部下載'};
const remT={home:'要先用 Safari 加入主畫面，再從主畫面打開',deny:'通知被關掉了，請到手機「設定」打開雪日語的通知',none:'這個瀏覽器不支援通知'};
const remF={deny:'手機沒有允許通知。請到 iPhone「設定 → 通知 → 雪日語」打開，再試一次。',phone:'手機連不上 Apple 的通知服務。請換個網路（例如關掉 Wi-Fi，改用行動網路）再試一次。',full:'提醒人數已滿。'};let remE='',remO=0;
const remDraw=async()=>{const u=window.pwa?.push;if(!u)return;const t=await u.state(),e=$('#rem');if(!e)return;const h=u.hour(),can=t=='on'||t=='off',w=u.pending();e.hidden=false;u.onsync=()=>{if($('#rem')&&!$('#sheet').hidden)remDraw()};
 e.innerHTML=`<div class="setr"><span>每日提醒<small>${remT[t]||(t=='on'?`每天 ${h}:00 通知你，附一個今日單字`:'每天通知你一次，附一個今日單字')}</small></span><button class="sw" role="switch" aria-checked="${t=='on'}" data-do="rem" data-x="${t}" aria-label="每日提醒"></button></div>${remE?`<p class="nme" id="reme">${esc(remE)}</p>`:''}${can?`<div class="setr"><span>提醒時間<small>${t=='on'&&w?'已經記下，正在等網路設定好':'依手機所在地的時間'}</small></span><button class="btn gh nmb" data-do="remo" aria-expanded="${!!remO}">${h}:00 ▾</button></div>${remO?`<div class="hrs" role="group" aria-label="選提醒時間">${Array.from({length:18},(_,i)=>i+6).map(x=>`<button data-do="remh" data-x="${x}" aria-pressed="${x==h}">${x}:00</button>`).join('')}</div>`:''}`:''}${t=='on'?`<div class="setr"><span>測試通知<small>按下後回到主畫面，等幾秒</small></span><button class="btn gh nmb" data-do="remt">傳一則</button></div>`:''}`};
const vsDraw=()=>{const e=$('#vsys');if(!e||!VX.size)return;findV();const v=jaV(),on=!!S.set.vs;e.innerHTML=`<div class="setr"><span>語音<small>${!on?'咬字和聲調比較自然，靜音時也聽得到':!v.length&&!tts?'這台手機沒有日文系統聲音，會改用錄音':'用手機內建的聲音，不用下載。偶爾會唸錯漢字，靜音時可能沒有聲音'}</small></span><div class="seg">${[[0,'錄音'],[1,'系統']].map(([k,n])=>`<button data-do="vs" data-x="${k}" aria-pressed="${on==!!k}">${n}</button>`).join('')}</div></div>${on&&v.length>1?`<div class="hrs vsl" role="group" aria-label="選系統聲音">${v.map(x=>`<button data-do="vn" data-x="${esc(x.voiceURI)}" aria-pressed="${x==voice}">${esc(vName(x))}</button>`).join('')}</div>`:''}`};
const vsTry=()=>say('こんにちは。{音声|おんせい}のテストです。');
const settings=()=>(remE='',remO=0,setTimeout(vstat,0),setTimeout(remDraw,0),setTimeout(vsDraw,0),sheet(`<h2>App 設定</h2>
 <div class="setr"><span>漢字上方標假名<small>驗收的讀音題會自動隱藏</small></span><button class="sw" role="switch" aria-checked="${!!S.set.furi}" data-do="set" data-x="furi" aria-label="標假名"></button></div>
 <div class="setr"><span>標羅馬拼音<small>給還不熟假名的人，用在會話和 N5</small></span><button class="sw" role="switch" aria-checked="${!!S.set.ro}" data-do="set" data-x="ro" aria-label="標羅馬拼音"></button></div>
 <div class="setr"><span>放大文字</span><button class="sw" role="switch" aria-checked="${!!S.set.big}" data-do="set" data-x="big" aria-label="放大文字"></button></div>
 <div class="setr"><span>自我介紹的姓氏<small>用在自我介紹和飯店對話</small></span><button class="btn gh nmb" data-do="names">${S.set.nm?`${esc(S.set.nm.t)}（${esc(S.set.nm.k)}）`:'選姓氏'}</button></div>
 <div class="setr"><span>音效</span><button class="sw" role="switch" aria-checked="${!!S.set.sfx}" data-do="set" data-x="sfx" aria-label="音效"></button></div>
 <div id="vsys"></div>
 <div class="setr"><span>發音速度</span><div class="seg">${[[.7,'慢'],[.9,'普通'],[1.05,'自然']].map(([v,n])=>`<button data-do="rate" data-x="${v}" aria-pressed="${S.set.rate==v}">${n}</button>`).join('')}</div></div>
 <div class="setr"><span>每天題數</span><div class="seg">${[10,20,40].map(v=>`<button data-do="goal" data-x="${v}" aria-pressed="${S.set.goal==v}">${v}</button>`).join('')}</div></div>
 <div id="rem" hidden></div>
 ${VPK.length&&'caches'in window?`<div class="setr"><span>離線語音<small id="vst">讀取中</small></span><button class="btn gh nmb" id="vdl" data-do="vdl" hidden>全部下載</button></div>`:''}
 ${window.pwa?`<div class="setr"><span>檢查更新<small>目前版本：${esc(pwa.ver)}</small></span><button class="btn gh nmb" data-do="upd">檢查</button></div>`:''}
 <div class="setr"><span>學習紀錄<small>換手機或重新加入主畫面前先備份</small></span><button class="btn gh nmb" data-do="bk">備份與還原</button></div>
 <button class="btn gh" data-do="say" data-s="こんにちは。{音声|おんせい}のテストです。">測試日文發音</button><button class="btn gh" data-do="nosound">沒有聲音？</button><button class="btn gh" data-do="welcome">重新選擇起點</button>${VX.size?`<p class="cred">發音是 AI 合成的日文語音，不是真人錄音。男女聲都使用以 JVS corpus（東京大學 高道慎之介 等）訓練的 ESPnet 語音模型（kan-bayashi，CC BY 4.0），限非商業使用。</p>`:''}<p class="cred">五十音筆順圖來自 KanjiVG（CC BY-SA 3.0）。</p><claude-share hidden><button class="btn gh">分享這個 App</button></claude-share><button class="btn" data-do="close">完成</button>`));

/* backup: the whole record as one line of text, to move it to another icon, phone or version */
let bkCode='',bkIn=null;
const b64=u=>{let r='';for(let i=0;i<u.length;i+=8192)r+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(r)},unb=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
const gz=async(u,T)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer());
const bkMake=async()=>{const u=new TextEncoder().encode(JSON.stringify(S));try{return'NT1.'+b64(await gz(u,new CompressionStream('gzip')))}catch(e){return'NT0.'+b64(u)}};
const bkRead=async t=>{t=t.replace(/\s/g,'');const m=t.match(/NT([01])\.([A-Za-z0-9+/=]+)/);if(!m)throw 0;let u=unb(m[2]);if(m[1]=='1')u=await gz(u,new DecompressionStream('gzip'));const o=JSON.parse(new TextDecoder().decode(u));if(!o||!o.v||typeof o.srs!='object'||typeof o.stamps!='object')throw 0;return o};
const bkInfo=o=>`印章 ${Object.keys(o.stamps||{}).length} 個，打卡 ${Object.keys(o.chk||{}).length} 天，學過 ${Object.keys(o.srs||{}).length} 項`;
const bkSheet=async()=>{sheet(`<h2>備份與還原</h2><h3 class="nmh" style="margin:0">備份</h3><p class="nmp" style="margin:0">目前紀錄：${bkInfo(S)}。按下去會複製一串備份碼，貼到備忘錄或另一個入口就能搬過去。</p><button class="btn" data-do="bkcopy">複製備份碼</button><h3 class="nmh" style="margin:10px 0 0">還原</h3><div class="nmf" style="display:block;margin:0"><label>貼上備份碼<textarea id="bkt" rows="3" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="NT1.…"></textarea></label></div><p class="nme" id="bke" hidden></p><button class="btn gh" data-do="bkcheck">讀取備份碼</button><button class="btn gh" data-do="close">關閉</button>`);bkCode=await bkMake()};

/* actions */
const back=()=>{const f=V.from;if(V.name=='station'){return go(V.ret||'learn')}if(V.name=='dlg'){if(V.end){S.games['d:'+V.d.id]=Math.max(V.first,S.games['d:'+V.d.id]||0);save()}return f?go('station',{id:f}):go('travel')}go('learn')};
const step=(id,k)=>{const s=uI[id];
 if(k=='w'&&id[0]=='A')return s.rules?go('rules',{id,i:0},1):s.items[0].k?(go('kana',{id,i:0},1),canTalk()&&say(s.items[0].v)):start(s.zh,shuf(s.items.map(w=>signQ(s,w,'mean'))),{kind:'signs',id});
 if(k=='w')return go('cards',{list:words(id).map(v=>v.w),i:0,f:0,id,again:[]},1);
 if(k=='g'){const l=grams(id).map(g=>g.p);return go('gram',{list:l,i:0,id,ans:null,o:gOpts(gI[l[0]])},1)}
 if(k=='p')return start(s.zh,unitQs(id),{kind:'prac',id});
 return start(s.zh,unitQs(id,1),{kind:'unit',id,exam:1})};
const nosound=()=>{findV();const has=!!voice||!!tts;sheet(`<h2>沒有聲音？</h2><p class="nmp"><b>日文語音：${has?'這台手機有':'這台手機沒有找到'}</b></p><ol class="fix">
<li><b>先連網聽一次</b>語音第一次播放要下載，連上網路再按一次喇叭。設定裡的「離線語音」可以一次下載好。</li>
<li><b>關掉靜音模式</b>大部分發音在靜音時也聽得到。如果還是沒有，請關掉側邊的靜音開關，或控制中心的鈴鐺圖示。</li>
<li><b>把音量調大</b>按喇叭之後，馬上按手機側邊的音量加大鍵。</li>
<li><b>檢查藍牙</b>聲音可能跑到耳機或喇叭，先關掉藍牙再試。</li>
<li><b>重新打開 App</b>把 App 往上滑掉，再打開一次。</li>
${has?'':'<li><b>安裝日文語音</b>iPhone：設定，輔助使用，朗讀的設定裡，聲音選日文並下載。Android：在設定搜尋「文字轉語音」，下載日文語音資料。</li>'}</ol>
<button class="btn" data-do="say" data-s="こんにちは。{音声|おんせい}のテストです。">再試一次</button><button class="btn gh" data-do="settings">回到設定</button>`)};
const nmSave=n=>{const y=$('#sheet>div')?.scrollTop||0,sy=scrollY;nmE='';S.set.nm=n;save();if(!FULL.has(V.name))draw();else nmApply();scrollTo(0,sy);names();$('#sheet>div').scrollTop=y;if(canTalk())say(NM.intro[0][0])};
const DO={rem:async(x,b)=>{if(remT[x])return toast(remT[x]);if(b.disabled)return;b.disabled=true;remE='';if(x=='on'){await pwa.push.off();toast('每日提醒關掉了')}else{const p=pwa.push.on();toast('正在打開提醒');const r=await p;if(r=='ok')toast(`打開了，每天 ${pwa.push.hour()}:00 會提醒你`);else{remE=remF[r]+(pwa.push.why?`（代碼：${pwa.push.why}）`:'');toast('提醒還沒打開')}}remDraw()},
 remo:()=>{remO=remO?0:1;remDraw()},remh:x=>{remO=0;pwa.push.setHour(+x);toast(`提醒時間改成 ${x}:00`);remDraw()},
 remt:async(x,b)=>{b.disabled=true;toast(await pwa.push.test()=='ok'?'送出了，回到主畫面等幾秒':'沒有送成功，請確認網路後再試');b.disabled=false},
 bk:()=>bkSheet(),bkcopy:async()=>{const t=bkCode||await bkMake();try{await navigator.clipboard.writeText(t);toast('備份碼複製好了，請貼到備忘錄')}catch(e){const a=$('#bkt');a.value=t;a.focus();a.select();let k=false;try{k=document.execCommand('copy')}catch(e){}toast(k?'備份碼複製好了，請貼到備忘錄':'請長按選取下面這串文字再複製')}},
 bkcheck:async()=>{const e=$('#bke');e.hidden=true;try{bkIn=await bkRead($('#bkt').value)}catch(x){e.textContent='這串備份碼讀不出來，請確認有完整貼上。';e.hidden=false;return}sheet(`<h2>要還原這份紀錄嗎？</h2><p>備份裡有：${bkInfo(bkIn)}。</p><p class="nmp" style="margin:0">現在這裡的紀錄（${bkInfo(S)}）會被取代。</p><button class="btn" data-do="bkgo">還原</button><button class="btn gh" data-do="bk">取消</button>`)},
 bkgo:()=>{if(!bkIn)return;const n=BLANK();S={...n,...bkIn,set:{...n.set,...bkIn.set}};bkIn=null;S.path=S.path||'x';save();closeS();go('learn');toast('紀錄還原好了')},vdl:async()=>{if(dlOn){dlOn=false;return}const b=$('#vdl');const p=packAll(VPK.map((_,i)=>i),(n,t)=>{const e=$('#vst');if(e)e.textContent=`下載中 ${n}／${t}`});if(b)b.textContent='停止';const ok=await p;toast(ok?'語音全部下載好了':'下載停止了，之後可以再繼續');vstat()},chk:doChk,chkcard:()=>chkSheet(),cword:x=>{const s=CS[x%CS.length];toast(`${s[0]}（${s[1]}）：${s[2]}`);if(canTalk())say(`{${s[0]}|${s[1]}}`)},unfest:()=>{$('#fest')?.remove();closeS();if(V.name!='exam')go('exam');requestAnimationFrame(()=>$('#cst')?.scrollIntoView({behavior:calmM?'auto':'smooth',block:'start'}))},
 tab:x=>go(x),open:(x)=>{if(x)go('station',{id:x,ret:V.name=='station'?V.ret:V.name=='travel'||V.name=='exam'?V.name:'learn'})},line:x=>{S.line=x;save();const y=scrollY,l=$('.lines').scrollLeft;draw();$('.lines').scrollLeft=l;scrollTo(0,y)},
 back,step:x=>step(V.id,x),step2:x=>step(x,'e'),say:(x,b)=>say(b.dataset.s,b),settings,close:closeS,
 set:(x,b)=>{S.set[x]=S.set[x]?0:1;save();b.setAttribute('aria-checked',!!S.set[x]);document.body.classList.toggle('nofuri',!S.set.furi);if(x=='sfx')sfx('ok');if((x=='ro'||x=='big')&&!FULL.has(V.name)){const y=scrollY;draw();scrollTo(0,y)}},
 upd:()=>window.pwa?.update(),nosound,names:()=>{nmE='';names()},nmode:x=>{const y=$('#sheet>div')?.scrollTop;nmM=+x;nmE='';names();$('#sheet>div').scrollTop=y||0},nset:x=>{const[t,j,o,k]=NM.list[x];nmSave({t,j:j||t,k:nmM?k:o})},nown:()=>{const t=$('#nmt').value.trim(),k=$('#nmk').value.trim();if(!t||!/^[ぁ-ゖァ-ヶー]+$/.test(k)){nmE='請填姓氏，唸法只能用平假名或片假名。';return names()}const e=NM.list.find(x=>x[0]==t||x[1]==t);nmSave({t,j:e?e[1]||e[0]:t,k})},
 vs:x=>{S.set.vs=+x;noVoice=false;save();vsDraw();vsTry()},vn:x=>{S.set.vn=x;save();vsDraw();vsTry()},rate:x=>{S.set.rate=+x;save();settings()},goal:x=>{S.set.goal=+x;save();settings();if(V.name=='learn')draw()},
 welcome:()=>{closeS();go('welcome',{},1)},path:x=>{S.path=x;S.set.ro=x=='zero'?1:S.set.ro;if(x=='zero'){S.line='A'}save();if(x=='some')return DO.place();if(x=='trip'){S.line='T';save();return go('station',{id:'T-0',ret:'learn'})}go('learn');chkPop()},
 chart:()=>{fF='a';go('find')},kh:x=>{KT=x;draw()},
 knext:()=>{const s=uI[V.id];if(V.i+1>=s.items.length){S.steps[V.id]={...S.steps[V.id],w:1};save();sfx('win');toast('看完了，接著做練習');return go('station',{id:V.id})}go('kana',{id:V.id,i:V.i+1},1);if(canTalk())say(s.items[V.i].v)},kprev:()=>{if(V.i)go('kana',{id:V.id,i:V.i-1},1)},kgo:x=>{const[i,n]=x.split(':');go('kana',{id:i,i:+n},1);if(canTalk())say(uI[i].items[+n].v)},replay:()=>PAD?.play(),wclear:()=>PAD?.reset(),wshow:()=>{PAD?.play();PAD&&(PAD.peek=1)},
 rnext:()=>{const s=uI[V.id];if(V.i+1>=s.rules.length){S.steps[V.id]={...S.steps[V.id],w:1};save();sfx('win');toast('規則看完了，接著做練習');return go('station',{id:V.id})}go('rules',{id:V.id,i:V.i+1},1)},
 place:()=>start('分級測驗',placeQs(),{kind:'place',exam:1,skip:1}),
 review:()=>{const d=due().slice(0,20);if(!d.length)return toast('目前沒有要複習的，去開新的一站吧');start('複習',d.map(byId).filter(Boolean),{kind:'review'})},
 mock:x=>start(x+' 模擬驗收',mockQs(x),{kind:'mock',lv:x,exam:1,mins:MIN[x]}),
 fix:()=>{const bad=run.qs.filter((q,i)=>!run.log.find(l=>l.i==i)?.ok&&!q.re).map(q=>({...q,re:0,...reshuf(q)}));if(!bad.length)return toast('全部答對，沒有要重練的');start('重練',bad,{kind:run.kind=='unit'?'prac':'review',id:run.id})},
 ans:x=>{if(V.a!=null)return;const q=run.qs[run.i];answer(+x==q.a,+x)},next,
 tile:x=>{V.u=[...(V.u||[]),+x];sfx('tap');draw()},undo:()=>{V.u=(V.u||[]).slice(0,-1);draw()},tdone:()=>{const q=run.qs[run.i];if((V.u||[]).length<q.ans.length)return;answer(V.u.every((u,i)=>q.t[u]==q.ans[i]),0)},
 ear:(x,b)=>say(run.qs[run.i].ear,b),txt:()=>{V.txt=1;draw()},lplay:(x,b)=>{const q=run.qs[run.i];say([...q.lines,...(q.quick?q.ol.flatMap((o,i)=>[[null,['いち','に','さん'][i]+'。'],[q.lines[0][0]=='男'?'女':'男',o]]):[])],b)},
 flip:()=>{V.f=1;draw();if(canTalk())say(vI[V.list[V.i]].wr)},know:x=>{const w=V.list[V.i];learn('v:'+w,x=='1');if(x!='1'&&!V.again.includes(w)){V.again.push(w);V.list=[...V.list,w]}V.i++;V.f=0;if(V.i>=V.list.length){S.steps[V.id]={...S.steps[V.id],w:1};save();sfx('win');toast(grams(V.id).length?'單字卡看完了，接著看文法':'單字卡看完了，接著做練習');return go('station',{id:V.id})}draw()},
 gans:x=>{if(V.ans!=null)return;V.ans=+x;const g=gI[V.list[V.i]],ok=V.o[V.ans]==g.ex[1][1];learn('g:'+g.p,ok);sfx(ok?'ok':'no');const y=scrollY;draw();scrollTo(0,y);requestAnimationFrame(()=>scrollTo({top:document.body.scrollHeight,behavior:'smooth'}))},
 gnext:()=>{V.i++;if(V.i>=V.list.length){S.steps[V.id]={...S.steps[V.id],g:1};save();sfx('win');toast('文法看完了，來做綜合練習');return go('station',{id:V.id})}V.ans=null;V.o=gOpts(gI[V.list[V.i]]);hush();draw();scrollTo(0,0)},
 glo:x=>{const g=GLO[x];sheet(`<h2 lang="ja">${x}</h2><p style="font-size:17px">${g[0]}</p><p lang="ja" style="font-size:20px;font-weight:700;line-height:2">${R(g[1])}</p><button class="btn" data-do="close">知道了</button>`)},
 ft:x=>{fT=x;const l=$('.chips').scrollLeft;draw();$('.chips').scrollLeft=l},star:(x,b)=>{const on=!S.stars[x]?.[0];S.stars[x]=[on?1:0,Date.now()];save();b.setAttribute('aria-pressed',on);toast(on?'已收藏':'已取消收藏')},
 show:x=>{const[u,i]=x.split(':'),p=u=='intro'?{j:NM.intro[i][0],z:NM.intro[i][1]}:uI[u].ph[i];const d=document.createElement('div');d.className='show';d.id='show';d.innerHTML=`<button class="ic x" data-do="unshow" aria-label="關閉">${I.x}</button><div class="txt"><p lang="ja">${R(p.j)}</p>${ro(p.j)}<small>${esc(p.z)}</small></div><button class="btn" data-do="say" data-s="${esc(p.j)}">播放給對方聽</button>`;document.body.append(d);$('button',d).focus()},unshow:()=>$('#show')?.remove(),
 dlg:x=>dstart(x),dzh:()=>{V.zh=1;draw()},dgo:()=>{V.t++;if(V.t>=V.d.turns.length){const e=V.d.end;V.end=1;V.wait=0;if(e)V.msg.push({k:'n',s:e.n,z:e.nz});V.msg.forEach(m=>m.done=1);S.games['d:'+V.d.id]=Math.max(V.first,S.games['d:'+V.d.id]||0);save();draw();endS();if(e&&canTalk())say(e.n);else sfx('win')}else dturn()},
 dans:x=>{const t=T0(V.t),o=V.o[+x],ok=o==t.o[0];V.msg=V.msg.filter(m=>!(m.k=='x'&&!m.ok)&&!(m.k=='m'&&m.bad));V.msg.push({k:'m',s:o,bad:!ok});if(ok){if(!V.bad.length)V.first++;V.msg.push({k:'x',ok:1,s:t.x});V.wait=1;S.days[day()]=(S.days[day()]||0)+1;save()}else{V.bad.push(+x);V.msg.push({k:'x',ok:0,s:t.x})}sfx(ok?'ok':'no');draw();endS();if(ok&&canTalk())say(o)},
 gl:x=>{gl=x;draw()},game,pc:x=>{x=+x;const b=$$('.grid button');if(V.sel==null){V.sel=x;b[x].classList.add('sel');sfx('tap');return}if(V.sel==x){b[x].classList.remove('sel');V.sel=null;return}const a=V.sel;V.sel=null;b[a].classList.remove('sel');if(V.c[a].w==V.c[x].w){V.c[a].g=V.c[x].g=1;b[a].classList.add('gone');b[x].classList.add('gone');V.left--;learn(V.c[a].id,true);sfx('ok');if(!V.left){V.done=Math.max(1,Math.round((Date.now()-V.t0)/1000));V.rec=!S.games.pair||V.done<S.games.pair;if(V.rec)S.games.pair=V.done;save();sfx('win');setTimeout(draw,450)}}else{V.miss++;sfx('no');[a,x].forEach(i=>{b[i].classList.add('err');setTimeout(()=>b[i].classList.remove('err'),320)})}},
 ox:x=>{if(V.lock||V.done)return;const ok=(x=='1')==V.t;V.n++;V.combo=ok?V.combo+1:0;if(ok)V.s+=V.combo>=5?3:V.combo>=3?2:1;else(V.wrong=V.wrong||[]).includes(V.v.w)||V.wrong.push(V.v.w);learn((V.v.kana?'a:':'v:')+V.v.w,ok);sfx(ok?'ok':'no');$('#bst').classList.add(ok?'flashY':'flashN');V.lock=1;if(!ok){const p=$('#bst p');p.textContent='正確：'+V.v.m}const v=V;setTimeout(()=>{if(V!==v||V.done)return;V.lock=0;bq()},ok?220:1100)},
 ff:x=>{fF=x;nF=40;const l=$('.chips').scrollLeft;draw();$('.chips').scrollLeft=l},more:()=>{nF+=40;$('#flist').innerHTML=fList()},
 quit:()=>{if(V.name=='dlg'&&!V.end&&V.t==0&&!V.bad.length)return back();if((V.name=='run'&&run.log.length)||(V.name=='dlg'&&!V.end&&V.t))return sheet(`<h2>要離開嗎？</h2><p>${V.name=='run'&&run.exam?'這次的驗收不會計分。':'已經答過的題目會保留在複習進度裡。'}</p><div class="two"><button class="btn gh" data-do="leave">離開</button><button class="btn" data-do="close">繼續作答</button></div>`);DO.leave()},
 leave:()=>{closeS();const id=V.id||run?.id;if(V.name=='dlg')return V.from?go('station',{id:V.from}):go('travel');if(V.name=='pair'||V.name=='blitz'||(V.name=='run'&&run.kind=='game'))return go('play');if((V.name=='run'&&(run.kind=='unit'||run.kind=='prac'||run.kind=='signs')||V.name=='cards'||V.name=='gram'||V.name=='kana'||V.name=='rules')&&uI[id])return go('station',{id});if(V.name=='run'&&run.kind=='mock')return go('exam');go('learn')}};
document.addEventListener('click',e=>{if(e.target.id=='sheet')return closeS();const b=e.target.closest('[data-do]');if(!b||b.disabled)return;e.preventDefault();DO[b.dataset.do]?.(b.dataset.x,b)});
document.addEventListener('input',e=>{if(e.target.id=='tq'){const w=!!qT;qT=e.target.value;if(w!=!!qT){draw();const i=$('#tq');i.focus();i.setSelectionRange(qT.length,qT.length)}else $('#tlist').innerHTML=tList()}if(e.target.id=='fq'){qF=e.target.value;nF=40;$('#flist').innerHTML=fList()}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'){if($('#show'))return DO.unshow();if(!$('#sheet').hidden)return closeS();if(FULL.has(V.name)&&V.name!='result')DO.quit();return}if(e.target.matches('input')||e.isComposing)return;
 if(/^[1-4]$/.test(e.key)){const b=$$('.opts button:not(:disabled)').find(b=>b.dataset.n==e.key);b?.click()}if(V.name=='blitz'&&(e.key=='ArrowLeft'||e.key=='ArrowRight'))DO.ox(e.key=='ArrowLeft'?'1':'0');if(V.name=='cards'&&e.key==' '){e.preventDefault();if(!V.f)DO.flip()}});
/* swipe on word cards */
let sx=null;document.addEventListener('pointerdown',e=>{if(V.name=='cards'&&V.f&&e.target.closest('#card')&&!e.target.closest('button'))sx=e.clientX});
document.addEventListener('pointermove',e=>{if(sx==null)return;const c=$('#card');if(c){const d=e.clientX-sx;c.style.transition='none';c.style.transform=`translateX(${d}px) rotate(${d/30}deg)`}});
const endSw=e=>{if(sx==null)return;const d=e.clientX-sx;sx=null;const c=$('#card');if(!c)return;c.style.transition='';if(e.type=='pointerup'&&Math.abs(d)>90)DO.know(d>0?'1':'0');else c.style.transform=''};document.addEventListener('pointerup',endSw);document.addEventListener('pointercancel',endSw);
addEventListener('hashchange',()=>{if(location.hash==lastHash)return;route()});
const route=()=>{const h=location.hash.slice(1);lastHash='#'+h;if(uI[h])return go('station',{id:h},1);if(['learn','travel','play','exam','find'].includes(h))return go(h,{},1);if(!S.path&&!S.place&&!Object.keys(S.srs).length)return go('welcome',{},1);go('learn',{},1)};

/* boot */
const boot=async hot=>{try{
 const f=n=>fetch(`data/${n}.json`).then(r=>{if(!r.ok)throw new Error(n);return r.json()});
 let sk,rm;[KA,sk,rm,U,VO,GR,TR,KG,ST,RD,LS,DG,SO,NM,EX]=await Promise.all(['kana','strokes','romaji','units','vocab','grammar','travel','keigo','star','reading','listening','dialog','sort','names','exam'].map(f));try{voiceInit(await f('voice'))}catch(e){}
 NSL=[];nmOn='';nmScan([TR,DG,NM.intro]);NRL=rm.filter(x=>x[0].includes(TK));
 SK=Object.fromEntries(sk);RO=Object.fromEntries(rm);[...KA,...U,...TR,...KG].forEach(u=>uI[u.id]=u);KA.forEach(u=>{(u.items||[]).forEach((k,i)=>{if(k.k){k.u=u.id;k.i=i;kI[k.k]=k;IDX['a:'+k.k]=()=>aq(k)}else IDX['a:'+k[0]]=()=>signQ(u,k)});u.qs?.forEach((q,i)=>IDX['p:'+i]=()=>spellQ(u,i))});VO.forEach((v,i)=>{v.i=i;v.lv=v.u.slice(0,2);vI[v.w]=v;IDX['v:'+v.w]=()=>vq(v)});GR.forEach(g=>{g.lv=g.u.slice(0,2);gI[g.p]=g;IDX['g:'+g.p]=()=>gq(g)});
 TR.forEach(u=>u.ph.forEach((p,i)=>IDX[`t:${u.id}:${i}`]=()=>tq(u,i)));KG.forEach(u=>u.quiz.forEach((q,i)=>IDX[`k:${u.id}:${i}`]=()=>kq(u,i)));ST.forEach((s,i)=>IDX['s:'+i]=()=>sq(i));RD.forEach((r,k)=>r.qs.forEach((q,i)=>IDX[`r:${k}:${i}`]=()=>rq(r,i)));LS.forEach((l,i)=>IDX['l:'+i]=()=>lq(i));EX.forEach((x,i)=>IDX['x:'+i]=()=>xq(i));
 if(hot?.run&&hot?.V?.name&&hot.V.name!='dlg'){run=hot.run;V=hot.V;draw()}else route();chkPop();
 setTimeout(()=>{if(VPK.length&&navigator.onLine&&!navigator.connection?.saveData)packTidy().then(()=>packAll(packCore())).catch(()=>{})},5000);
 cloud();if(window.claude?.use)claude.use('tts').then(t=>{tts=t},()=>{});
}catch(e){const l=$('#loading')||app;l.innerHTML='教材載入失敗，可能是網路不穩。<br><button class="btn" style="margin-top:16px" onclick="location.reload()">重新載入</button>'}};
window.claude?.hot?.snapshot?.(()=>({V:FULL.has(V.name)&&V.name!='dlg'?V:null,run}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
if(location.hostname=='localhost')window.__t={xq,mockQs2:0,DOx:0,clipOf,VX,VPK,packAll,packHave,get V(){return V},get run(){return run},get S(){return S},vq,gq,tq,kq,sq,rq,lq,aq,signQ,spellQ,get PAD(){return PAD},unitQs,mockQs,placeQs,share,clash,data:()=>({KA,SK,RO,U,VO,GR,TR,KG,ST,RD,LS,DG,SO,NM,EX}),nmRoma,nmApply,P,Y,go,DO,distinct,chkSheet,fest,CS,streak};
}
