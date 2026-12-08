(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const tu="modulepreload",nu=function(n,e){return new URL(n,e).href},bl={},iu=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=Promise.allSettled(t.map(c=>{if(c=nu(c,i),c in bl)return;bl[c]=!0;const f=c.endsWith(".css"),h=f?'[rel="stylesheet"]':"";if(!!i)for(let _=o.length-1;_>=0;_--){const y=o[_];if(y.href===c&&(!f||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${h}`))return;const m=document.createElement("link");if(m.rel=f?"stylesheet":tu,f||(m.as="script"),m.crossOrigin="",m.href=c,l&&m.setAttribute("nonce",l),document.head.appendChild(m),f)return new Promise((_,y)=>{m.addEventListener("load",_),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};function su(n={}){const{immediate:e=!1,onNeedReload:t,onNeedRefresh:i,onOfflineReady:s,onRegistered:r,onRegisteredSW:o,onRegisterError:a}=n;let l,c;const f=async(p=!0)=>{await c};async function h(){if("serviceWorker"in navigator){if(l=await iu(async()=>{const{Workbox:p}=await import("./workbox-window.prod.es5-BqEJf4Xk.js");return{Workbox:p}},[],import.meta.url).then(({Workbox:p})=>new p("./sw.js",{scope:"./",type:"classic"})).catch(p=>{a?.(p)}),!l)return;l.addEventListener("activated",p=>{(p.isUpdate||p.isExternal)&&(t?t():window.location.reload())}),l.addEventListener("installed",p=>{p.isUpdate||s?.()}),l.register({immediate:e}).then(p=>{o?o("./sw.js",p):r?.(p)}).catch(p=>{a?.(p)})}}return c=h(),f}const ru={Babymarutchi:{id:"Babymarutchi",name:"베이비마루치",stage:"Baby",hungerRateMin:40,happinessRateMin:5},Kurimarutchi:{id:"Kurimarutchi",name:"쿠리마루치 (Land Kid)",stage:"Kid",field:"Land",hungerRateMin:45,happinessRateMin:20},Mizumarutchi:{id:"Mizumarutchi",name:"미즈마루치 (Water Kid)",stage:"Kid",field:"Water",hungerRateMin:45,happinessRateMin:20},Soramarutchi:{id:"Soramarutchi",name:"소라마루치 (Sky Kid)",stage:"Kid",field:"Sky",hungerRateMin:45,happinessRateMin:20},Mametchi:{id:"Mametchi",name:"마메치 (Adult - Land Perfect)",stage:"Adult",field:"Land",hungerRateMin:60,happinessRateMin:60},CustomAdultAlpha:{id:"CustomAdultAlpha",name:"커스텀 캐릭터 Alpha",stage:"Adult",field:"Land",hungerRateMin:50,happinessRateMin:50,customSlot:!0}},au={Land:[{id:"land_meat",name:"단단한 고기",category:"Meat",hungerBoost:1,dietPoints:1},{id:"land_grain",name:"황금 곡물",category:"Grain",hungerBoost:1,dietPoints:1}],Water:[{id:"water_fish",name:"은빛 물고기",category:"Fish",hungerBoost:1,dietPoints:1},{id:"water_algae",name:"청량 해초",category:"Vegetable",hungerBoost:1,dietPoints:1}],Sky:[{id:"sky_fruit",name:"바람 열매",category:"Fruit",hungerBoost:1,dietPoints:1},{id:"sky_berry",name:"구름 베리",category:"Fruit",hungerBoost:1,dietPoints:1}]};function Tl(n){const e=ru[n];if(!e)throw new Error(`Character not found: ${n}`);return e}function ou(n){return au[n]||[]}function lu(n){{if(n.fieldCells.Land>=4)return{evolved:!0,nextCharacterId:"Kurimarutchi"};if(n.fieldCells.Water>=4)return{evolved:!0,nextCharacterId:"Mizumarutchi"};if(n.fieldCells.Sky>=4)return{evolved:!0,nextCharacterId:"Soramarutchi"}}return{evolved:!1}}const Es=[{id:"plankton_flower",name:"꽃 젤리",category:"Basic",hungerBoost:1,dietPoints:0},{id:"plankton_cloud",name:"구름 젤리",category:"Basic",hungerBoost:1,dietPoints:0},{id:"plankton_crown",name:"왕관 젤리",category:"Basic",hungerBoost:1,dietPoints:0},{id:"plankton_star",name:"별 젤리",category:"Basic",hungerBoost:1,dietPoints:0},{id:"plankton_shell",name:"조개 젤리",category:"Basic",hungerBoost:1,dietPoints:0},{id:"plankton_layer",name:"층층 젤리",category:"Basic",hungerBoost:1,dietPoints:0}],cu=3,Wi=10,fi={max:100,sleepyAt:70,risePerMin:.5,fallPerMin:5,strokesToSleep:3},ks=n=>!n.isAsleep&&n.tiredness>=fi.sleepyAt,cn={max:100,start:50,dropEveryMin:30,perStroke:2,strokeGapMs:1e3,perFood:3},fu=5,el={calls:!1,evolution:!1};class vf{state;listeners=[];rules;constructor(e,t=el,i){this.state=i?JSON.parse(JSON.stringify(i)):this.createInitialState(e),this.rules=t}createInitialState(e){return{stage:"Baby",characterId:"Babymarutchi",field:"Land",hunger:6,affection:cn.start,poopCount:0,isSick:!1,sicknessCount:0,careMistakes:0,gotchiPoints:100,isCalling:!1,isRunaway:!1,lastTickTime:e,lastHungerDec:e,lastAffectionDec:e,lastAffectionStroke:0,lastPoopTime:e,callStartTime:null,fieldStayStartTime:e,fieldCells:{Land:0,Water:0,Sky:0},dietPoints:{},inventory:Object.fromEntries(Es.map(t=>[t.id,cu])),perfectCareCounts:{hunger:0,happiness:0},tiredness:0,isAsleep:!1,strokes:0,lastTirednessStep:e}}replaceState(e,t){this.state=JSON.parse(JSON.stringify(e)),this.tick(t)}getState(){return this.state}subscribe(e){return this.listeners.push(e),()=>{this.listeners=this.listeners.filter(t=>t!==e)}}notify(){const e=Object.freeze({...this.state});for(const t of this.listeners)t(e)}forceSickness(){this.state.sicknessCount+=1,this.state.isSick=!0,this.state.sicknessCount>=5&&(this.state.isRunaway=!0,this.state.stage="Egg"),this.notify()}tick(e){if(this.state.isRunaway||this.state.stage==="Egg")return;const i=Tl(this.state.characterId).hungerRateMin*60*1e3,s=cn.dropEveryMin*60*1e3;for(;e-this.state.lastHungerDec>=i;)this.state.lastHungerDec+=i,this.state.hunger>0&&(this.state.hunger-=1);for(;e-this.state.lastAffectionDec>=s;)this.state.lastAffectionDec+=s,this.state.affection>0&&(this.state.affection-=1);for(;e-this.state.lastTirednessStep>=60*1e3;)this.state.lastTirednessStep+=60*1e3,this.state.isAsleep?this.state.tiredness=Math.max(0,this.state.tiredness-fi.fallPerMin):this.state.tiredness=Math.min(fi.max,this.state.tiredness+fi.risePerMin),this.state.isAsleep&&this.state.tiredness===0&&this.wake();this.state.isAsleep&&this.state.tiredness===0&&this.wake(),this.rules.calls&&this.checkCalls(e),this.rules.evolution&&this.growFieldCells(e),this.state.lastTickTime=e,this.notify()}checkCalls(e){(this.state.hunger===0||this.state.affection===0||this.state.isSick)&&!this.state.isCalling&&this.state.callStartTime===null&&(this.state.isCalling=!0,this.state.callStartTime=e),this.state.isCalling&&this.state.callStartTime!==null&&e-this.state.callStartTime>=15*60*1e3&&(this.state.careMistakes+=1,this.state.isCalling=!1,this.state.callStartTime=null,this.state.stage!=="Baby"&&(this.state.isSick=!0))}growFieldCells(e){if(this.state.stage==="Baby"){const t=e-this.state.fieldStayStartTime,i=Math.floor(t/(15*60*1e3));if(i>0){this.state.fieldCells[this.state.field]+=i,this.state.fieldStayStartTime=e;const s=lu({fieldCells:this.state.fieldCells,dietPoints:this.state.dietPoints,careMistakes:this.state.careMistakes,perfectCareCounts:this.state.perfectCareCounts});s.evolved&&s.nextCharacterId&&(this.state.stage="Kid",this.state.characterId=s.nextCharacterId,this.state.field=Tl(s.nextCharacterId).field||"Land")}}}wake(){this.state.isAsleep=!1,this.state.strokes=0}eat(e){this.state.affection=Math.min(cn.max,this.state.affection+cn.perFood),this.state.hunger=Math.min(6,this.state.hunger+e.hungerBoost),e.dietPoints>0&&(this.state.dietPoints[e.category]=(this.state.dietPoints[e.category]||0)+e.dietPoints),this.state.hunger>0&&this.state.affection>0&&!this.state.isSick&&(this.state.isCalling=!1,this.state.callStartTime=null)}dispatch(e){switch(e.type){case"FEED_BASIC":this.state.hunger<6&&(this.state.hunger=Math.min(6,this.state.hunger+1),this.state.hunger>0&&this.state.affection>0&&!this.state.isSick&&(this.state.isCalling=!1,this.state.callStartTime=null));break;case"FEED_FOOD":this.eat(e.payload);break;case"FEED_PLANKTON":{const i=Es.find(r=>r.id===e.payload),s=this.state.inventory[e.payload]??0;i&&s>0&&this.state.hunger<6&&(this.state.inventory[e.payload]=s-1,this.eat(i));break}case"BUY_PLANKTON":Es.some(i=>i.id===e.payload)&&this.state.gotchiPoints>=Wi&&(this.state.gotchiPoints-=Wi,this.state.inventory[e.payload]=(this.state.inventory[e.payload]??0)+1);break;case"SET_HUNGER":this.state.hunger=Math.min(6,Math.max(0,e.payload));break;case"SET_TIREDNESS":this.state.tiredness=Math.min(fi.max,Math.max(0,e.payload));break;case"STROKE":ks(this.state)?(this.state.strokes+=1,this.state.strokes>=fi.strokesToSleep&&(this.state.isAsleep=!0,this.state.strokes=0)):!this.state.isAsleep&&e.at-this.state.lastAffectionStroke>=cn.strokeGapMs&&(this.state.affection=Math.min(cn.max,this.state.affection+cn.perStroke),this.state.lastAffectionStroke=e.at);break;case"PLAYED_GAME":this.state.tiredness=Math.min(fi.max,this.state.tiredness+fu);break;case"CLEAN_POOP":this.state.poopCount=0;break;case"CURE_SICKNESS":this.state.isSick=!1,this.state.hunger>0&&this.state.affection>0&&(this.state.isCalling=!1,this.state.callStartTime=null);break;case"CHANGE_FIELD":this.state.field=e.payload,this.state.fieldStayStartTime=this.state.lastTickTime;break;case"DISPATCH_EGG_HUNT":for(const i of e.payload)this.state.inventory[i.id]=(this.state.inventory[i.id]||0)+1;break;case"ADD_POINTS":this.state.gotchiPoints+=e.payload;break;case"BUY_SHOP_ITEM":const t=e.payload;this.state.gotchiPoints>=t.price&&(this.state.gotchiPoints-=t.price,t.effect==="HAPPINESS_BOOST"?this.state.affection=Math.min(cn.max,this.state.affection+25):t.effect==="FULL_HAPPINESS"?this.state.affection=cn.max:t.effect==="TOY_PLAY"?this.state.affection=Math.min(cn.max,this.state.affection+40):t.effect==="AUTO_CLEAN"&&(this.state.poopCount=0));break;case"RESET_NEW_EGG":this.state=this.createInitialState(this.state.lastTickTime);break}this.notify()}}function xf(n,e=el){return new vf(n,e)}function hu(n,e,t=el){const i=new vf(e,t,n);return i.tick(e),i}function tl(n){return new Promise((e,t)=>{n.oncomplete=n.onsuccess=()=>e(n.result),n.onabort=n.onerror=()=>t(n.error)})}function uu(n,e){let t;const i=()=>{if(t)return t;const s=indexedDB.open(n);return s.onupgradeneeded=()=>s.result.createObjectStore(e),t=tl(s),t.then(r=>{r.onclose=()=>t=void 0},()=>{t=void 0}),t};return(s,r)=>i().then(o=>r(o.transaction(e,s).objectStore(e)))}let la;function yf(){return la||(la=uu("keyval-store","keyval")),la}function Al(n,e=yf()){return e("readonly",t=>tl(t.get(n)))}function Rl(n,e,t=yf()){return t("readwrite",i=>(i.put(e,n),tl(i.transaction)))}function Cl(n,e){if(typeof n!="object"||n===null)return null;const t=n;if(typeof t.hunger!="number"||typeof t.characterId!="string")return null;const i=xf(e).getState(),s={};for(const r of Object.keys(i))s[r]=r in t?t[r]:i[r];return s.inventory={...i.inventory,...t.inventory},s}function du(n="bonvie-state"){return{async load(){return Cl(await Al(n),Date.now())},async save(e){await Rl(n,e)},async exportJson(){return JSON.stringify(await Al(n),null,2)},async importJson(e){const t=Cl(JSON.parse(e),Date.now());if(!t)throw new Error("Not a saved game");return await Rl(n,t),t}}}const pu=[{id:"item_cake",name:"딸기 케이크",price:50,icon:"🍰",description:"달콤한 케이크! 기분 +5 증가",effect:"HAPPINESS_BOOST"},{id:"item_icecream",name:"러브 아이스크림",price:120,icon:"🍦",description:"최고급 아이스크림! 기분 최대치 회복",effect:"FULL_HAPPINESS"},{id:"item_ball",name:"통통 탱탱볼",price:80,icon:"⚽",description:"신나게 튀기며 노는 장난감! 기분 +8",effect:"TOY_PLAY"},{id:"item_robot",name:"미니 청소로봇",price:150,icon:"🤖",description:"화면의 모든 똥을 즉시 자동 청소",effect:"AUTO_CLEAN"}];function $s(n,e,t,i){n.save(),n.fillStyle="#ffffff",n.beginPath(),n.arc(e.x,e.y,e.radius,0,Math.PI*2),n.fill(),n.lineWidth=1.5,n.strokeStyle="#1e1b4b",n.stroke();const s=t-e.x,r=i-e.y,o=Math.hypot(s,r),a=e.radius-e.pupilRadius-1;let l=e.x,c=e.y;if(o>0){const f=Math.atan2(r,s),h=Math.min(o*.15,a);l+=Math.cos(f)*h,c+=Math.sin(f)*h}n.fillStyle="#0f172a",n.beginPath(),n.arc(l,c,e.pupilRadius,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(l-e.pupilRadius*.35,c-e.pupilRadius*.35,e.pupilRadius*.3,0,Math.PI*2),n.fill(),n.restore()}const mu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-320 -66 640 640" width="640" height="640">
<defs><radialGradient id="blushL" cx="-120" cy="248" r="82" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd58a"/><stop offset="0.4" stop-color="#ffcf92" stop-opacity="0.8"/><stop offset="1" stop-color="#ffc49e" stop-opacity="0"/></radialGradient><radialGradient id="blushR" cx="120" cy="248" r="82" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd58a"/><stop offset="0.4" stop-color="#ffcf92" stop-opacity="0.8"/><stop offset="1" stop-color="#ffc49e" stop-opacity="0"/></radialGradient></defs>
<circle cx="-120" cy="248" r="82" fill="url(#blushL)"/><circle cx="120" cy="248" r="82" fill="url(#blushR)"/>
</svg>
`,gu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-320 -66 640 640" width="640" height="640">
<defs><path id="body" d="M0 0 C8.5 0 18.1 0.8 25.4 1.6 C32.8 2.5 37.7 3.5 44.3 5.2 C50.9 6.8 57.8 8.7 65 11.3 C72.2 13.9 80.4 17.1 87.5 20.5 C94.6 24 101.3 27.9 107.8 32 C114.3 36.1 120.7 40.8 126.3 45.3 C131.9 49.7 135.8 53 141.5 58.7 C147.2 64.4 155.9 74.4 160.4 79.7 C164.8 85 164.9 85.1 168.5 90.5 C172 96 178.1 105.8 181.7 112.3 C185.2 118.8 187.2 123.2 189.8 129.6 C192.4 136 195 142.4 197.4 150.6 C199.7 158.8 202.3 167.5 203.8 178.9 C205.3 190.2 205.3 209.1 206.3 218.5 C207.3 227.8 208 229.6 209.9 235 C211.9 240.4 211.6 241.5 218.1 250.7 C224.5 259.9 241.7 280.7 248.7 290.2 C255.6 299.6 256.6 301.6 259.7 307.7 C262.8 313.8 265.7 319.9 267.4 326.7 C269.2 333.6 270.4 342 270.4 348.8 C270.5 355.7 269.6 361.6 267.8 367.9 C266 374.2 262.2 382.1 259.7 386.7 C257.2 391.4 255.1 393.1 252.8 395.8 C250.4 398.5 249.3 400 245.5 402.8 C241.6 405.6 234 410.4 229.9 412.5 C225.7 414.7 223.3 415 220.5 415.7 C217.6 416.4 217.6 416.7 213 416.8 C208.4 416.8 198.7 417 192.7 415.8 C186.7 414.6 182.5 412.5 177.1 409.3 C171.8 406.1 160.7 396.6 160.7 396.6 C160.7 396.6 161.4 435.5 161.2 445.8 C160.9 456.1 160.2 454.2 159.2 458.2 C158.2 462.2 157.1 465.9 155.2 469.8 C153.4 473.8 151.1 478 148 481.8 C144.9 485.6 141 489.6 136.7 492.7 C132.4 495.8 127 498.6 122.4 500.6 C117.7 502.5 114.6 503.5 108.8 504.6 C102.9 505.6 95.5 506.9 87.4 507 C79.4 507.1 68.4 506.4 60.5 505 C52.6 503.6 45.7 501 40.2 498.5 C34.7 496.1 31.1 493.6 27.5 490.6 C23.9 487.6 20.8 484 18.6 480.5 C16.3 476.9 14.9 472.6 13.9 469.5 C12.8 466.3 12.9 469.7 12.4 461.6 C11.9 453.6 11.9 428.9 11 421.3 C10 413.7 8.5 417.3 6.7 416.1 C4.8 414.9 2.2 414 0 414 C-2.2 414 -4.8 414.9 -6.7 416.1 C-8.5 417.3 -10 413.7 -11 421.3 C-11.9 428.9 -11.9 453.6 -12.4 461.6 C-12.9 469.7 -12.8 466.3 -13.9 469.5 C-14.9 472.6 -16.3 476.9 -18.6 480.5 C-20.8 484 -23.9 487.6 -27.5 490.6 C-31.1 493.6 -34.7 496.1 -40.2 498.5 C-45.7 501 -52.6 503.6 -60.5 505 C-68.4 506.4 -79.4 507.1 -87.4 507 C-95.5 506.9 -102.9 505.6 -108.8 504.6 C-114.6 503.5 -117.7 502.5 -122.4 500.6 C-127 498.6 -132.4 495.8 -136.7 492.7 C-141 489.6 -144.9 485.6 -148 481.8 C-151.1 478 -153.4 473.8 -155.2 469.8 C-157.1 465.9 -158.2 462.2 -159.2 458.2 C-160.2 454.2 -160.9 456.1 -161.2 445.8 C-161.4 435.5 -160.7 396.6 -160.7 396.6 C-160.7 396.6 -171.8 406.1 -177.1 409.3 C-182.5 412.5 -186.7 414.6 -192.7 415.8 C-198.7 417 -208.4 416.8 -213 416.8 C-217.6 416.7 -217.6 416.4 -220.5 415.7 C-223.3 415 -225.7 414.7 -229.9 412.5 C-234 410.4 -241.6 405.6 -245.5 402.8 C-249.3 400 -250.4 398.5 -252.8 395.8 C-255.1 393.1 -257.2 391.4 -259.7 386.7 C-262.2 382.1 -266 374.2 -267.8 367.9 C-269.6 361.6 -270.5 355.7 -270.4 348.8 C-270.4 342 -269.2 333.6 -267.4 326.7 C-265.7 319.9 -262.8 313.8 -259.7 307.7 C-256.6 301.6 -255.6 299.6 -248.7 290.2 C-241.7 280.7 -224.5 259.9 -218.1 250.7 C-211.6 241.5 -211.9 240.4 -209.9 235 C-208 229.6 -207.3 227.8 -206.3 218.5 C-205.3 209.1 -205.3 190.2 -203.8 178.9 C-202.3 167.5 -199.7 158.8 -197.4 150.6 C-195 142.4 -192.4 136 -189.8 129.6 C-187.2 123.2 -185.2 118.8 -181.7 112.3 C-178.1 105.8 -172 96 -168.5 90.5 C-164.9 85.1 -164.8 85 -160.4 79.7 C-155.9 74.4 -147.2 64.4 -141.5 58.7 C-135.8 53 -131.9 49.7 -126.3 45.3 C-120.7 40.8 -114.3 36.1 -107.8 32 C-101.3 27.9 -94.6 24 -87.5 20.5 C-80.4 17.1 -72.2 13.9 -65 11.3 C-57.8 8.7 -50.9 6.8 -44.3 5.2 C-37.7 3.5 -32.8 2.5 -25.4 1.6 C-18.1 0.8 -8.5 0 0 0Z"/>
<clipPath id="clip"><use href="#body"/></clipPath>
<filter id="halo" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="rimBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="11"/></filter>
<filter id="edgeBlur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.5"/></filter>
<filter id="heat" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="24"/></filter>
<linearGradient id="base" x1="0" y1="0" x2="0" y2="507" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#fcd8ea"/><stop offset="0.1" stop-color="#f8b9da"/><stop offset="0.18" stop-color="#f496c6"/>
<stop offset="0.3" stop-color="#f17bb8"/><stop offset="0.5" stop-color="#f068ae"/><stop offset="0.7" stop-color="#f264ae"/>
<stop offset="0.8" stop-color="#f24aab"/><stop offset="0.9" stop-color="#f824aa"/><stop offset="1" stop-color="#fe0dae"/>
</linearGradient>
<linearGradient id="rim" x1="0" y1="0" x2="0" y2="507" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#fff6fb" stop-opacity="0.95"/><stop offset="0.35" stop-color="#ffe4f2" stop-opacity="0.6"/>
<stop offset="0.7" stop-color="#ffc6e6" stop-opacity="0.22"/><stop offset="1" stop-color="#ffb0dc" stop-opacity="0"/>
</linearGradient>
<linearGradient id="edge" x1="0" y1="0" x2="0" y2="507" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#fff0f8" stop-opacity="0.9"/><stop offset="0.55" stop-color="#ffd6ee" stop-opacity="0.4"/><stop offset="0.75" stop-color="#ffc0e4" stop-opacity="0"/>
</linearGradient>
<linearGradient id="haloFill" x1="0" y1="0" x2="0" y2="507" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#ffd2ee"/><stop offset="0.6" stop-color="#ff7fd0"/><stop offset="1" stop-color="#ff2bb5"/>
</linearGradient>
</defs>
<g id="body-layer">
<use href="#body" fill="url(#haloFill)" opacity="0.85" filter="url(#halo)"/>
<use href="#body" fill="url(#base)"/>
<g clip-path="url(#clip)">
<g filter="url(#heat)">
<ellipse cx="0" cy="268" rx="78" ry="58" fill="#ef4a7c" opacity="0.7"/>
<ellipse cx="-84" cy="510" rx="78" ry="44" fill="#ff08ae"/><ellipse cx="84" cy="510" rx="78" ry="44" fill="#ff08ae"/>
<ellipse cx="-205" cy="412" rx="72" ry="40" fill="#ff10b0"/><ellipse cx="205" cy="412" rx="72" ry="40" fill="#ff10b0"/>
</g>
<use href="#body" fill="none" stroke="url(#rim)" stroke-width="26" filter="url(#rimBlur)"/>
<use href="#body" fill="none" stroke="url(#edge)" stroke-width="5" filter="url(#edgeBlur)"/>
<ellipse id="gloss" cx="-80" cy="75" rx="105" ry="70" fill="#fff4fa" opacity="0.5" filter="url(#heat)"/>
</g>
</g>
</svg>
`,_u=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-120 -120 240 240" width="240" height="240">
<defs><radialGradient id="effectFlush" cx="0" cy="0" r="110" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff2a3c" stop-opacity="0.75"/><stop offset="0.5" stop-color="#ff3a55" stop-opacity="0.35"/><stop offset="1" stop-color="#ff3a55" stop-opacity="0"/></radialGradient></defs>
<circle cx="0" cy="0" r="110" fill="url(#effectFlush)"/>
</svg>
`,vu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -80 160 160" width="160" height="160">
<path d="M39.7 25 H-43.7" fill="none" stroke="#0a0a0a" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,xu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -80 160 160" width="160" height="160">
<path d="M-35 0 A35 30 0 0 0 35 0Z" fill="#0a0a0a"/>
</svg>
`,yu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -80 160 160" width="160" height="160">
<defs><filter id="eyeSoft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0.9"/></filter><clipPath id="eyeHalflidLowClip"><rect x="-80" y="12" width="160" height="70"/></clipPath></defs>
<circle cx="0" cy="0" r="59" fill="#ffffff" fill-opacity="0.92" filter="url(#eyeSoft)" clip-path="url(#eyeHalflidLowClip)"/>
</svg>
`,Mu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -80 160 160" width="160" height="160">
<path d="M-35 0 A35 45 0 0 0 35 0Z" fill="#0a0a0a"/>
</svg>
`,Su=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -80 160 160" width="160" height="160">
<defs><filter id="eyeSoft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0.9"/></filter><clipPath id="eyeHalflidClip"><rect x="-80" y="-7" width="160" height="90"/></clipPath></defs>
<circle cx="0" cy="0" r="59" fill="#ffffff" fill-opacity="0.92" filter="url(#eyeSoft)" clip-path="url(#eyeHalflidClip)"/>
</svg>
`,Eu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -80 160 160" width="160" height="160">
<path d="M-27.7 15.8 A35 35 0 0 1 41.7 15.8" fill="none" stroke="#0a0a0a" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,wu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -80 160 160" width="160" height="160">
<defs><filter id="eyeSoft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0.9"/></filter></defs>
<ellipse cx="0" cy="0" rx="62" ry="46" fill="#ffffff" fill-opacity="0.92" filter="url(#eyeSoft)"/><path d="M-36 0 A36 30 0 0 0 36 0Z" fill="#0a0a0a" transform="translate(8.5 -11.4)"/>
</svg>
`,bu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -80 160 160" width="160" height="160">
<circle cx="0" cy="0" r="30" fill="#0a0a0a"/>
</svg>
`,Tu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -80 160 160" width="160" height="160">
<defs><filter id="eyeSoft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0.9"/></filter></defs>
<circle cx="0" cy="0" r="59" fill="#ffffff" fill-opacity="0.92" filter="url(#eyeSoft)"/>
</svg>
`,Au=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -80 160 160" width="160" height="160">
<defs><filter id="eyeSoft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0.9"/></filter><clipPath id="eyeSadLid"><path d="M52 -27 L-53.5 -3 L-187 26 L-187 143 L73 143 L73 -31Z"/></clipPath></defs>
<g clip-path="url(#eyeSadLid)"><circle cx="0" cy="0" r="59" fill="#ffffff" fill-opacity="0.92" filter="url(#eyeSoft)"/><path d="M-30 0 A30 36 0 0 0 30 0Z" fill="#0a0a0a" transform="translate(11 2) rotate(-12.8)"/></g>
</svg>
`,Ru=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -80 160 160" width="160" height="160">
<circle cx="0" cy="0" r="38" fill="#0a0a0a"/><circle cx="-12.5" cy="-13.3" r="12.3" fill="#ffffff"/><circle cx="12" cy="15.2" r="7.4" fill="#ffffff"/>
</svg>
`,Cu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -80 160 160" width="160" height="160">
<path d="M-47 -23 L-3 0 L-47 23" fill="none" stroke="#0a0a0a" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,Pu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -80 160 160" width="160" height="160">
<defs><filter id="eyeSoft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0.9"/></filter><clipPath id="eyeWorriedClip"><path d="M-59 11.8 L56.3 -40.7 C59 -11.8 44.3 59 0 59 C-35.4 59 -62 35.4 -59 11.8Z"/></clipPath></defs>
<path d="M-59 11.8 L56.3 -40.7 C59 -11.8 44.3 59 0 59 C-35.4 59 -62 35.4 -59 11.8Z" fill="#ffffff" fill-opacity="0.92" filter="url(#eyeSoft)"/><g clip-path="url(#eyeWorriedClip)"><path d="M-36.9 0 A36.9 41.3 0 0 0 36.9 0Z" fill="#0a0a0a" transform="translate(10.6 2.1) rotate(-27)"/></g>
</svg>
`,Lu=`<?xml version="1.0" encoding="UTF-8"?>
<svg id="_레이어_1" data-name="레이어_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" viewBox="0 0 325.14 323.21">
  <!-- Generator: Adobe Illustrator 30.8.2, SVG Export Plug-In . SVG Version: 2.1.4 Build 7)  -->
  <defs>
    <style>
      .st0 {
        fill: none;
      }

      .st1 {
        fill: url(#_무제_그라디언트_1412);
      }

      .st2 {
        fill: url(#_무제_그라디언트_755);
      }

      .st3 {
        clip-path: url(#clippath);
      }
    </style>
    <radialGradient id="_무제_그라디언트_1412" data-name="무제 그라디언트 1412" cx="168.65" cy="399.91" fx="168.65" fy="399.91" r="331.64" gradientUnits="userSpaceOnUse">
      <stop offset=".44" stop-color="#3e251a"/>
      <stop offset="1" stop-color="#5f0087"/>
    </radialGradient>
    <clipPath id="clippath">
      <path class="st0" d="M172.57,66.32c66.83,0,121,63.6,121,142.04s-54.17,43.51-121,43.51-121,34.94-121-43.51,54.17-142.04,121-142.04Z"/>
    </clipPath>
    <linearGradient id="_무제_그라디언트_755" data-name="무제 그라디언트 755" x1="172.57" y1="344.53" x2="172.57" y2="198.36" gradientUnits="userSpaceOnUse">
      <stop offset=".63" stop-color="#b414c3"/>
      <stop offset="1" stop-color="#640023"/>
    </linearGradient>
  </defs>
  <path class="st1" d="M172.57,66.32c66.83,0,121,63.6,121,142.04s-54.17,43.51-121,43.51-121,34.94-121-43.51,54.17-142.04,121-142.04Z"/>
  <g class="st3">
    <circle class="st2" cx="172.57" cy="321.48" r="133.19"/>
  </g>
</svg>`,Iu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -50 160 100" width="160" height="100">
<defs><clipPath id="mouthOClip"><ellipse cx="0" cy="12" rx="23" ry="27"/></clipPath></defs>
<ellipse cx="0" cy="12" rx="23" ry="27" fill="#b02a5a"/><circle cx="0" cy="46" r="30" fill="#ff4f8b" clip-path="url(#mouthOClip)"/>
</svg>
`,Du=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -50 160 100" width="160" height="100">
<defs><clipPath id="mouthSmileClip"><path d="M-35 -16 L35 -16 C35 16 20 34 0 34 C-20 34 -35 16 -35 -16Z"/></clipPath></defs>
<path d="M-35 -16 L35 -16 C35 16 20 34 0 34 C-20 34 -35 16 -35 -16Z" fill="#b02a5a"/><ellipse cx="0" cy="40" rx="28" ry="24" fill="#ff4f8b" clip-path="url(#mouthSmileClip)"/>
</svg>
`,Uu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -50 160 100" width="160" height="100">
<defs><filter id="mouthWavyGlow" filterUnits="userSpaceOnUse" x="-120" y="-70" width="240" height="124"><feGaussianBlur stdDeviation="6"/></filter></defs>
<path d="M-42 -8 L-39 -5.4 L-36 -3.3 L-33 -2.2 L-30 -2.2 L-27 -3.3 L-24 -5.4 L-21 -8 L-18 -10.6 L-15 -12.7 L-12 -13.8 L-9 -13.8 L-6 -12.7 L-3 -10.6 L0 -8 L3 -5.4 L6 -3.3 L9 -2.2 L12 -2.2 L15 -3.3 L18 -5.4 L21 -8 L24 -10.6 L27 -12.7 L30 -13.8 L33 -13.8 L36 -12.7 L39 -10.6 L42 -8" fill="none" stroke="#ff2a4a" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" opacity="0.7" filter="url(#mouthWavyGlow)"/><path d="M-42 -8 L-39 -5.4 L-36 -3.3 L-33 -2.2 L-30 -2.2 L-27 -3.3 L-24 -5.4 L-21 -8 L-18 -10.6 L-15 -12.7 L-12 -13.8 L-9 -13.8 L-6 -12.7 L-3 -10.6 L0 -8 L3 -5.4 L6 -3.3 L9 -2.2 L12 -2.2 L15 -3.3 L18 -5.4 L21 -8 L24 -10.6 L27 -12.7 L30 -13.8 L33 -13.8 L36 -12.7 L39 -10.6 L42 -8" fill="none" stroke="#b0123a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,Nu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-180 -110 360 220" width="360" height="220">
<defs><radialGradient id="skyFlush" cx="0" cy="0" r="1" gradientUnits="objectBoundingBox" gradientTransform="translate(0.5 0.5) scale(0.5)"><stop offset="0" stop-color="#fd7a6a" stop-opacity="0.9"/><stop offset="0.55" stop-color="#fd8070" stop-opacity="0.7"/><stop offset="1" stop-color="#fd8a78" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="0" cy="0" rx="165" ry="90" fill="url(#skyFlush)"/>
</svg>
`,Fu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<path d="M42 44 H-42" fill="none" stroke="#5a2f18" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,Ou=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 40 40" width="40" height="40">
<circle cx="0" cy="0" r="12.2" fill="#070303"/>
</svg>
`,Bu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-45 -45 90 70" width="90" height="70">
<path d="M-23.9 -15.4 A28.4 28.4 0 0 1 23.9 -15.4" fill="none" stroke="#5a2f18" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,ku=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -10 100 55" width="100" height="55">
<defs><clipPath id="skyMouthSmileClip"><path d="M-38 0 L38 0 C38 22 22 34 0 34 C-22 34 -38 22 -38 0Z"/></clipPath></defs>
<path d="M-38 0 L38 0 C38 22 22 34 0 34 C-22 34 -38 22 -38 0Z" fill="#ec5e4b"/><ellipse cx="0" cy="36" rx="30" ry="17" fill="#fe8775" clip-path="url(#skyMouthSmileClip)"/>
</svg>
`,Gu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-55 -25 110 50" width="110" height="50">
<path d="M-41.5 0 L-38.5 3.1 L-35.5 5.5 L-32.5 6.8 L-29.5 6.8 L-26.5 5.4 L-23.5 2.8 L-20.5 -0.3 L-17.5 -3.3 L-14.5 -5.7 L-11.5 -6.9 L-8.5 -6.7 L-5.5 -5.2 L-2.5 -2.6 L0.5 0.5 L3.5 3.5 L6.5 5.8 L9.5 6.9 L12.5 6.6 L15.5 5 L18.5 2.3 L21.5 -0.8 L24.5 -3.8 L27.5 -6 L30.5 -7 L33.5 -6.6 L36.5 -4.8 L39.5 -2.1" fill="none" stroke="#0a0a0a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,zu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-320 -66 640 640" width="640" height="640">
<defs><radialGradient id="blush0" cx="-125" cy="318" r="62" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffaf9f" stop-opacity="0.85"/><stop offset="0.45" stop-color="#ffaf9f" stop-opacity="0.64"/><stop offset="1" stop-color="#ffaf9f" stop-opacity="0"/></radialGradient><radialGradient id="blush1" cx="130" cy="318" r="62" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffaf9f" stop-opacity="0.85"/><stop offset="0.45" stop-color="#ffaf9f" stop-opacity="0.64"/><stop offset="1" stop-color="#ffaf9f" stop-opacity="0"/></radialGradient></defs>
<circle cx="-125" cy="318" r="62" fill="url(#blush0)"/><circle cx="130" cy="318" r="62" fill="url(#blush1)"/>
</svg>
`,Hu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-320 -66 640 640" width="640" height="640">
<defs><path id="body" d="M70.7 0 C79.1 -0.4 84.3 0.6 89.7 1.2 C95.1 1.8 98.6 2.7 103.2 3.9 C107.9 5.1 112.8 6.7 117.5 8.6 C122.1 10.5 124.9 11.4 131.1 15.4 C137.2 19.4 148.7 27.7 154.6 32.7 C160.4 37.8 162.5 41.1 166 45.7 C169.6 50.3 172.6 53.9 176 60.3 C179.4 66.6 184 76.8 186.5 83.6 C189 90.4 190 95.1 191.1 100.9 C192.2 106.8 192.9 111.5 193 118.6 C193.1 125.8 188.9 137.3 191.7 143.9 C194.5 150.4 203.5 151.9 210 158.1 C216.4 164.3 225.2 174.1 230.6 181 C235.9 187.8 238.3 191.8 242.1 199.3 C246 206.8 250.8 217.9 253.6 226 C256.5 234.1 257.8 240.3 259 247.8 C260.3 255.2 261 263.6 261.1 270.9 C261.3 278.1 261.1 283.6 260 291.2 C258.9 298.9 257.8 306.8 254.5 316.7 C251.1 326.7 245.6 340.2 239.6 350.8 C233.6 361.3 224.4 372.5 218.4 379.8 C212.3 387.1 208 390.5 203.3 394.6 C198.6 398.8 197.9 400 190.1 404.7 C182.4 409.4 163.7 413.9 156.8 422.9 C149.9 431.8 151 450.2 148.7 458.4 C146.5 466.5 146.2 466.8 143.3 471.9 C140.4 476.9 135.8 483.9 131.4 488.5 C126.9 493.2 121.3 496.8 116.6 499.6 C111.9 502.3 107.6 503.9 103.2 505.1 C98.7 506.3 95.1 506.6 89.7 506.9 C84.3 507.2 76.8 507.6 70.7 506.7 C64.6 505.7 58.5 504 53 501.3 C47.5 498.6 42 494.6 37.8 490.7 C33.6 486.7 30.5 482.7 27.8 477.5 C25.1 472.4 23 466.2 21.4 459.6 C19.7 453.1 17.9 438.5 17.9 438.5 C17.9 438.5 6.4 437.5 2.7 437.5 C-1 437.5 -4.3 438.5 -4.3 438.5 C-4.3 438.5 -6.8 455.9 -8.7 462.6 C-10.6 469.3 -13.3 474.5 -15.7 478.8 C-18 483 -19.9 485 -22.8 488 C-25.7 491 -29.7 494.2 -33.3 496.6 C-36.8 498.9 -40 500.6 -44 502.1 C-48 503.6 -50.6 505 -57.1 505.6 C-63.6 506.2 -76.7 506.1 -82.9 505.7 C-89.2 505.3 -89.6 505.3 -94.5 503.3 C-99.4 501.3 -106.8 498 -112.1 493.8 C-117.4 489.6 -122.7 483.8 -126.5 478.2 C-130.2 472.7 -132.2 468.3 -134.5 460.4 C-136.8 452.5 -134.2 437.5 -140.3 430.8 C-146.4 424 -161.9 423.9 -171.3 419.8 C-180.7 415.7 -188.4 412 -196.9 406 C-205.4 400 -215.3 391.2 -222.3 383.8 C-229.4 376.3 -234 370.1 -239.2 361.2 C-244.4 352.4 -249.9 340.7 -253.4 330.6 C-256.9 320.5 -259.1 311 -260.3 300.8 C-261.4 290.6 -261.4 279.7 -260.3 269.5 C-259.1 259.3 -256.2 248.8 -253.2 239.8 C-250.2 230.8 -246.4 222.9 -242.2 215.5 C-238.1 208.1 -233.5 201.3 -228.5 195.2 C-223.6 189.1 -219.2 184.4 -212.4 178.7 C-205.6 173.1 -193.8 167.7 -187.8 161.3 C-181.8 154.8 -180.2 146.2 -176.5 140 C-172.7 133.8 -169.2 129 -165.2 124 C-161.2 118.9 -157.2 114.3 -152.4 109.6 C-147.6 104.9 -142.5 100.2 -136.4 95.7 C-130.2 91.2 -122.7 86.3 -115.6 82.5 C-108.5 78.8 -100.7 75.6 -93.7 73.3 C-86.7 70.9 -82.2 69.7 -73.7 68.4 C-65.1 67.2 -51.5 71.4 -42.4 66 C-33.3 60.6 -27.3 44.5 -19.1 36.3 C-11 28.1 -0.7 21.6 6.4 17 C13.6 12.3 18.4 10.8 23.9 8.6 C29.4 6.4 31.6 5.2 39.4 3.7 C47.3 2.3 62.3 0.4 70.7 0Z"/>
<clipPath id="clip"><use href="#body"/></clipPath>
<filter id="halo" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="rimBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="11"/></filter>
<filter id="edgeBlur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.5"/></filter>
<filter id="heat" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="24"/></filter>
<linearGradient id="base" x1="0" y1="0" x2="0" y2="507" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fffbea"/><stop offset="0.1" stop-color="#fef8de"/><stop offset="0.2" stop-color="#feefc2"/><stop offset="0.3" stop-color="#fde9b0"/><stop offset="0.5" stop-color="#fde8aa"/><stop offset="0.55" stop-color="#fde4a0"/><stop offset="0.61" stop-color="#fddc66"/><stop offset="0.66" stop-color="#fed456"/><stop offset="0.71" stop-color="#fed543"/><stop offset="0.76" stop-color="#fdcf33"/><stop offset="0.81" stop-color="#fdcb19"/><stop offset="0.86" stop-color="#fec306"/><stop offset="1" stop-color="#fec804"/></linearGradient>
<linearGradient id="rim" x1="0" y1="0" x2="0" y2="507" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fffef8" stop-opacity="0.95"/><stop offset="0.35" stop-color="#fffbe8" stop-opacity="0.7"/><stop offset="0.65" stop-color="#fff4c8" stop-opacity="0.35"/><stop offset="1" stop-color="#ffe98a" stop-opacity="0.1"/></linearGradient>
<linearGradient id="haloFill" x1="0" y1="0" x2="0" y2="507" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff8de"/><stop offset="0.6" stop-color="#ffe58a"/><stop offset="1" stop-color="#ffc928"/></linearGradient>
</defs>
<g id="body-layer">
<use href="#body" fill="url(#haloFill)" opacity="0.35" filter="url(#halo)"/>
<use href="#body" fill="url(#base)"/>
<g clip-path="url(#clip)">
<g filter="url(#heat)"><ellipse cx="-76" cy="505" rx="62" ry="36" fill="#ffbb00" opacity="0.55"/><ellipse cx="76" cy="505" rx="62" ry="36" fill="#ffbb00" opacity="0.55"/></g>
<use href="#body" fill="none" stroke="url(#rim)" stroke-width="30" filter="url(#rimBlur)"/>
<use href="#body" fill="none" stroke="url(#rim)" stroke-width="5" filter="url(#edgeBlur)"/>
<ellipse id="gloss" cx="-95" cy="110" rx="110" ry="70" fill="#ffffff" opacity="0.45" filter="url(#heat)"/>
</g>
</g>
</svg>
`,Vu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-120 -120 240 240" width="240" height="240">
<defs><radialGradient id="waterFlush" cx="0" cy="0" r="110" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#a785f7" stop-opacity="0.85"/><stop offset="0.5" stop-color="#a785f7" stop-opacity="0.45"/><stop offset="1" stop-color="#a785f7" stop-opacity="0"/></radialGradient></defs>
<circle cx="0" cy="0" r="110" fill="url(#waterFlush)"/>
</svg>
`,Wu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-75 -25 150 50" width="150" height="50">
<path d="M-60 0 L-57 3.6 L-54 6.5 L-51 7.9 L-48 7.6 L-45 5.7 L-42 2.5 L-39 -1.3 L-36 -4.7 L-33 -7.1 L-30 -8 L-27 -7.1 L-24 -4.7 L-21 -1.3 L-18 2.5 L-15 5.7 L-12 7.6 L-9 7.9 L-6 6.5 L-3 3.6 L0 0 L3 -3.6 L6 -6.5 L9 -7.9 L12 -7.6 L15 -5.7 L18 -2.5 L21 1.3 L24 4.7 L27 7.1 L30 8 L33 7.1 L36 4.7 L39 1.3 L42 -2.5 L45 -5.7 L48 -7.6 L51 -7.9 L54 -6.5 L57 -3.6 L60 -0" fill="none" stroke="#c94374" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,Xu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-320 -66 640 640" width="640" height="640">
<defs><radialGradient id="blush0" cx="-115" cy="272" r="58" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#c49bfc" stop-opacity="0.9"/><stop offset="0.45" stop-color="#c49bfc" stop-opacity="0.68"/><stop offset="1" stop-color="#c49bfc" stop-opacity="0"/></radialGradient><radialGradient id="blush1" cx="115" cy="272" r="58" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#c49bfc" stop-opacity="0.9"/><stop offset="0.45" stop-color="#c49bfc" stop-opacity="0.68"/><stop offset="1" stop-color="#c49bfc" stop-opacity="0"/></radialGradient></defs>
<circle cx="-115" cy="272" r="58" fill="url(#blush0)"/><circle cx="115" cy="272" r="58" fill="url(#blush1)"/>
</svg>
`,Yu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-320 -66 640 640" width="640" height="640">
<defs><path id="body" d="M0 0 C11.1 0 21.7 0.9 33.2 3 C44.7 5.1 58.2 8.9 69 12.8 C79.9 16.7 88.4 20.8 98.2 26.4 C108.1 32.1 119 39.6 127.9 46.7 C136.7 53.8 143.5 60.2 151.3 69 C159.1 77.8 167.9 88.8 174.8 99.5 C181.7 110.2 187.5 121.6 192.6 132.9 C197.7 144.2 201.3 153.3 205.3 167.3 C209.3 181.2 213.4 197.5 216.6 216.9 C219.9 236.2 223.5 263 225 283.3 C226.4 303.7 226.1 322.8 225.4 338.8 C224.7 354.7 223.4 364.7 220.8 378.9 C218.1 393.2 212.6 413.7 209.5 424.3 C206.3 435 204.9 436.8 201.9 443 C199 449.2 194.5 456.9 191.5 461.7 C188.5 466.6 187.1 468.4 183.9 472.1 C180.7 475.8 176 480.6 172.1 483.8 C168.2 487.1 164.5 489.4 160.4 491.5 C156.3 493.6 153.2 495.4 147.5 496.7 C141.8 497.9 133.3 499.3 126.1 499.1 C118.9 498.9 111.2 497.7 104.3 495.5 C97.4 493.3 91.1 490.2 84.8 486 C78.5 481.8 66.7 470.3 66.7 470.3 C66.7 470.3 56.5 482.6 51 487.5 C45.5 492.3 40.3 496.3 33.9 499.4 C27.5 502.5 20 504.9 12.5 506.1 C5 507.2 -4.7 506.9 -11.3 506.3 C-17.8 505.6 -22 504 -27 502.2 C-31.9 500.4 -36.5 498.2 -40.9 495.4 C-45.3 492.6 -48.9 489.6 -53.2 485.4 C-57.5 481.3 -66.7 470.3 -66.7 470.3 C-66.7 470.3 -78.5 481.8 -84.8 486 C-91.1 490.2 -97.9 493.4 -104.3 495.5 C-110.7 497.7 -116.7 498.7 -123.3 499 C-129.9 499.3 -138.7 498.4 -144.1 497.6 C-149.5 496.7 -151.9 495.3 -155.6 493.8 C-159.4 492.2 -161.8 491.6 -166.5 488 C-171.3 484.4 -178.2 479.3 -183.9 472.1 C-189.7 464.9 -196.3 454.3 -201 444.9 C-205.7 435.6 -208.9 426.8 -212.2 416 C-215.4 405.2 -218.4 391.9 -220.5 380.2 C-222.7 368.5 -224 356.5 -224.9 345.7 C-225.8 334.9 -226.1 326.1 -226.1 315.2 C-226 304.4 -225.8 294 -224.8 280.6 C-223.7 267.2 -221.8 249.9 -219.5 234.9 C-217.3 219.8 -214.5 204.1 -211.4 190.5 C-208.3 177 -205 165.3 -200.9 153.7 C-196.8 142 -191.9 130.7 -186.9 120.7 C-181.9 110.7 -176.7 102.3 -170.9 93.8 C-165.1 85.3 -158.8 77.2 -152 69.7 C-145.2 62.2 -136.8 54.4 -130.1 48.6 C-123.5 42.8 -119.4 39.7 -112 34.8 C-104.6 30 -94.1 23.9 -85.6 19.8 C-77 15.6 -69.5 12.8 -60.8 10 C-52.1 7.2 -43.3 4.7 -33.2 3 C-23.1 1.3 -11.1 0 0 0Z"/>
<clipPath id="clip"><use href="#body"/></clipPath>
<filter id="halo" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="rimBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="11"/></filter>
<filter id="edgeBlur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.5"/></filter>
<filter id="heat" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="24"/></filter>
<linearGradient id="base" x1="0" y1="0" x2="0" y2="507" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e6f4fd"/><stop offset="0.07" stop-color="#d5ebfc"/><stop offset="0.12" stop-color="#c2e1fc"/><stop offset="0.17" stop-color="#acd5fb"/><stop offset="0.22" stop-color="#9dcbfb"/><stop offset="0.3" stop-color="#8dc1fb"/><stop offset="0.45" stop-color="#75a8fb"/><stop offset="0.56" stop-color="#5f9cfb"/><stop offset="0.61" stop-color="#5b99fb"/><stop offset="0.71" stop-color="#4290fc"/><stop offset="0.81" stop-color="#2780fc"/><stop offset="0.9" stop-color="#1776fb"/><stop offset="1" stop-color="#1a78fc"/></linearGradient>
<linearGradient id="rim" x1="0" y1="0" x2="0" y2="507" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff" stop-opacity="0.95"/><stop offset="0.4" stop-color="#f0f8ff" stop-opacity="0.75"/><stop offset="0.75" stop-color="#d8ecff" stop-opacity="0.55"/><stop offset="1" stop-color="#c4e2ff" stop-opacity="0.45"/></linearGradient>
<linearGradient id="haloFill" x1="0" y1="0" x2="0" y2="507" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e6f4ff"/><stop offset="0.6" stop-color="#9cccff"/><stop offset="1" stop-color="#4f98ff"/></linearGradient>
</defs>
<g id="body-layer">
<use href="#body" fill="url(#haloFill)" opacity="0.35" filter="url(#halo)"/>
<use href="#body" fill="url(#base)"/>
<g clip-path="url(#clip)">
<g filter="url(#heat)"><ellipse cx="0" cy="480" rx="170" ry="70" fill="#0f6ffb" opacity="0.55"/></g>
<use href="#body" fill="none" stroke="url(#rim)" stroke-width="30" filter="url(#rimBlur)"/>
<use href="#body" fill="none" stroke="url(#rim)" stroke-width="5" filter="url(#edgeBlur)"/>
<ellipse id="gloss" cx="-90" cy="90" rx="100" ry="80" fill="#ffffff" opacity="0.5" filter="url(#heat)"/>
</g>
</g>
</svg>
`,qu="Same coordinates as babymarutchi_body.svg (640x640 canvas, origin = top-center of the head).",$u="babymarutchi/babymarutchi_body.svg",Ku="babymarutchi/babymarutchi_blush.svg",ju={left:[-53,177],right:[53,177],scale:1,pupilRestInward:7},Zu=[0,260],Ju={part:"shared/mouths/mouth_eat.svg",x:-207.08,y:104.4,scale:1.2,open:[0,300]},Qu="Part paths are relative to assets/characters/. Draw body, then blush, then the layers in list order. A layer puts the part's origin (0,0) at (x, y); scale is a number or [sx, sy]; mirror flips the part horizontally around its origin. Shared eye parts are drawn as the viewer-left eye. eatMouth is a layer shown only while eating: it opens from and shuts to `open`, where thrown food goes.",ed={neutral:[{part:"shared/eyes/eye_open_white.svg",x:-53,y:177,scale:1},{part:"shared/eyes/eye_open_white.svg",x:53,y:177,scale:1,mirror:!0},{part:"shared/eyes/eye_open_pupil.svg",x:-46,y:177,scale:1},{part:"shared/eyes/eye_open_pupil.svg",x:46,y:177,scale:1}],sick:[{part:"shared/effects/effect_flush.svg",x:0,y:140,scale:1},{part:"shared/eyes/eye_open_white.svg",x:-53,y:177,scale:1},{part:"shared/eyes/eye_open_white.svg",x:53,y:177,scale:1,mirror:!0},{part:"shared/eyes/eye_squeeze.svg",x:-53,y:177,scale:1},{part:"shared/eyes/eye_squeeze.svg",x:53,y:177,scale:1,mirror:!0},{part:"shared/mouths/mouth_wavy.svg",x:0,y:260,scale:1}],sleep:[{part:"shared/eyes/eye_closed.svg",x:-53,y:177,scale:1},{part:"shared/eyes/eye_closed.svg",x:53,y:177,scale:1,mirror:!0}],sleepy:[{part:"shared/eyes/eye_halflid_white.svg",x:-53,y:177,scale:1},{part:"shared/eyes/eye_halflid_white.svg",x:53,y:177,scale:1,mirror:!0},{part:"shared/eyes/eye_halflid_pupil.svg",x:-46,y:177,scale:1},{part:"shared/eyes/eye_halflid_pupil.svg",x:46,y:177,scale:1,mirror:!0}],sleepier:[{part:"shared/eyes/eye_halflid_low_white.svg",x:-53,y:177,scale:1},{part:"shared/eyes/eye_halflid_low_white.svg",x:53,y:177,scale:1,mirror:!0},{part:"shared/eyes/eye_halflid_low_pupil.svg",x:-46,y:177,scale:1},{part:"shared/eyes/eye_halflid_low_pupil.svg",x:46,y:177,scale:1,mirror:!0}]},Mf={units:qu,body:$u,blush:Ku,eyes:ju,mouth:Zu,eatMouth:Ju,rules:Qu,expressions:ed},td="Same coordinates as sky_body.svg (640x640 canvas, origin = top-center of the head).",nd="sky/sky_body.svg",id="sky/sky_blush.svg",sd={left:[-52.5,263],right:[57,263],scale:.92,pupilRestInward:9},rd=[5,318],ad={part:"shared/mouths/mouth_eat.svg",x:-167.57,y:187,scale:1,open:[5,350]},od="Part paths are relative to assets/characters/. Draw body, then blush, then the layers in list order. A layer puts the part's origin (0,0) at (x, y); scale is a number or [sx, sy]; mirror flips the part horizontally around its origin. Shared eye parts are drawn as the viewer-left eye. eatMouth is a layer shown only while eating: it opens from and shuts to `open`, where thrown food goes.",ld={neutral:[{part:"shared/eyes/eye_halflid_white.svg",x:-57,y:250.3,scale:.973},{part:"shared/eyes/eye_halflid_white.svg",x:59.5,y:250.3,scale:.973,mirror:!0},{part:"shared/eyes/eye_halflid_pupil.svg",x:-36.5,y:243.7,scale:.973},{part:"shared/eyes/eye_halflid_pupil.svg",x:80.5,y:243.7,scale:.973}],sick:[{part:"sky/parts/sky_effect_flush.svg",x:20,y:262,scale:1},{part:"shared/eyes/eye_halflid_low_white.svg",x:-54.5,y:253.6,scale:.945},{part:"shared/eyes/eye_halflid_low_white.svg",x:60,y:253.6,scale:.945,mirror:!0},{part:"shared/eyes/eye_halflid_low_pupil.svg",x:-42,y:265.4,scale:.945},{part:"shared/eyes/eye_halflid_low_pupil.svg",x:68,y:265.4,scale:.945},{part:"sky/parts/sky_mouth_wavy.svg",x:17,y:331,scale:1}],sleep:[{part:"sky/parts/sky_eye_closed.svg",x:-52.5,y:232.9,scale:1},{part:"sky/parts/sky_eye_closed.svg",x:68.5,y:232.9,scale:1,mirror:!0}],sleepy:[{part:"sky/parts/sky_eye_closed.svg",x:-52.5,y:232.9,scale:1},{part:"sky/parts/sky_eye_closed.svg",x:68.5,y:232.9,scale:1,mirror:!0}],sleepier:[{part:"sky/parts/sky_eye_closed.svg",x:-52.5,y:232.9,scale:1},{part:"sky/parts/sky_eye_closed.svg",x:68.5,y:232.9,scale:1,mirror:!0}]},Sf={units:td,body:nd,blush:id,eyes:sd,mouth:rd,eatMouth:ad,rules:od,expressions:ld},cd="Same coordinates as water_body.svg (640x640 canvas, origin = top-center of the head).",fd="water/water_body.svg",hd="water/water_blush.svg",ud={left:[-55,204.6],right:[52,204.6],scale:.966,pupilRestInward:11},dd=[0,280],pd={part:"shared/mouths/mouth_eat.svg",x:-207.08,y:119.4,scale:1.2,open:[0,315]},md="Part paths are relative to assets/characters/. Draw body, then blush, then the layers in list order. A layer puts the part's origin (0,0) at (x, y); scale is a number or [sx, sy]; mirror flips the part horizontally around its origin. Shared eye parts are drawn as the viewer-left eye. eatMouth is a layer shown only while eating: it opens from and shuts to `open`, where thrown food goes.",gd={neutral:[{part:"shared/eyes/eye_open_white.svg",x:-55,y:204.6,scale:.966},{part:"shared/eyes/eye_open_white.svg",x:52,y:204.6,scale:.966,mirror:!0},{part:"shared/eyes/eye_open_pupil.svg",x:-44.5,y:204.6,scale:1.02},{part:"shared/eyes/eye_open_pupil.svg",x:41.5,y:204.6,scale:1.02}],sick:[{part:"water/parts/water_effect_flush.svg",x:0,y:160,scale:1},{part:"shared/eyes/eye_lens.svg",x:-63,y:216,scale:1},{part:"shared/eyes/eye_lens.svg",x:60,y:216,scale:1,mirror:!0},{part:"water/parts/water_mouth_wavy.svg",x:-5,y:287,scale:1}],sleep:[{part:"shared/eyes/eye_closed.svg",x:-55,y:188,scale:1.107},{part:"shared/eyes/eye_closed.svg",x:59.3,y:187.9,scale:1.107,mirror:!0}],sleepy:[{part:"shared/eyes/eye_halflid_white.svg",x:-55,y:204.6,scale:.966},{part:"shared/eyes/eye_halflid_white.svg",x:52,y:204.6,scale:.966,mirror:!0},{part:"shared/eyes/eye_halflid_pupil.svg",x:-48.238,y:204.6,scale:.966},{part:"shared/eyes/eye_halflid_pupil.svg",x:45.238,y:204.6,scale:.966,mirror:!0}],sleepier:[{part:"shared/eyes/eye_halflid_low_white.svg",x:-55,y:204.6,scale:.966},{part:"shared/eyes/eye_halflid_low_white.svg",x:52,y:204.6,scale:.966,mirror:!0},{part:"shared/eyes/eye_halflid_low_pupil.svg",x:-48.238,y:204.6,scale:.966},{part:"shared/eyes/eye_halflid_low_pupil.svg",x:45.238,y:204.6,scale:.966,mirror:!0}]},Ef={units:cd,body:fd,blush:hd,eyes:ud,mouth:dd,eatMouth:pd,rules:md,expressions:gd},_d={yawnEveryMs:5200},vd={distance:61,fastSpeed:1.23},xd={distance:61,fastSpeed:.3},qe={screen:{width:263,height:569},grid:{cols:25,rows:54},bodyScale:.38,feetY:335,pupilMaxLook:12,lookHoldMs:1500,meshDetail:3,fingertip:12},jr={shapeStiffness:700,linearBlend:.6,damping:20,grabStiffness:1500,grabRadius:80,falloff:100,dentRadius:44,carry:.5,maxStretch:1.2,maxSquash:.15,pressure:400,homeStiffness:150,liftStiffness:300,floorSupport:300,upright:.3,floorFriction:10,viscosity:60,releaseViscosity:15,holdMode:"direction",holdFeel:"follow",balloon:!1,fullSquash:!1,wallBounce:!1,gravity:0,homeDelay:0,substep:1/240,emptyMass:.02,pressDepth:14,pressFade:24},wf=[{carry:.5,maxStretch:1.2,maxSquash:.15,shapeStiffness:700,grabStiffness:1500,dentRadius:44,falloff:100,grabRadius:80,damping:20},{carry:.4,maxStretch:2.15,maxSquash:.24,shapeStiffness:575,grabStiffness:1350,dentRadius:42,falloff:110,grabRadius:90,damping:17},{carry:.3,maxStretch:3.1,maxSquash:.32,shapeStiffness:450,grabStiffness:1200,dentRadius:40,falloff:120,grabRadius:100,damping:14},{carry:.2,maxStretch:4.05,maxSquash:.41,shapeStiffness:325,grabStiffness:1050,dentRadius:38,falloff:130,grabRadius:110,damping:11},{carry:.1,maxStretch:5,maxSquash:.5,shapeStiffness:200,grabStiffness:900,dentRadius:36,falloff:140,grabRadius:120,damping:8}],yd={holdMode:"firstMove",holdFeel:"swing",pressDepth:6},Md={holdMode:"grab",holdFeel:"follow",pressDepth:6},Sd={gravity:2e3,carry:.6,homeDelay:1},Or={spacing:8,shapeKeep:.02,areaKeep:.02,maxStretch:2.5,minSquash:.45,homeStiffness:150,damping:8,viscosity:60,fingerRadius:16,grabRadius:10,grabCompliance:4e-5,substeps:12},bf=[{shapeKeep:.03,areaKeep:.02,maxStretch:1.5,minSquash:.7,homeStiffness:300,damping:12},{shapeKeep:.025,areaKeep:.02,maxStretch:2,minSquash:.55,homeStiffness:220,damping:10},{shapeKeep:.02,areaKeep:.02,maxStretch:2.5,minSquash:.45,homeStiffness:150,damping:8},{shapeKeep:.017,areaKeep:.017,maxStretch:3.2,minSquash:.37,homeStiffness:110,damping:6},{shapeKeep:.017,areaKeep:.017,maxStretch:3.6,minSquash:.34,homeStiffness:90,damping:6}],Wn={mapSize:128,rise:28,swell:1,light:[-.45,-.6,.66],ambient:.62,diffuse:.48,specular:.5,shininess:40},Qt={meshCells:96,rise:60,swell:1,fov:28,cameraTilt:9,ambientLight:.9,keyLight:1.4,topLight:.4,roughness:.45,clearcoatRoughness:.12},ca={calm:{amount:.018,speed:2.4},low:{amount:.008,speed:1.4},sleep:{amount:.03,speed:2}},Ln={volume:.18,squish:{from:240,to:140,seconds:.16},pop:{base:520,perStretch:900,seconds:.1},pullPerStretch:120,vibrateMs:12},Xn={mapSize:128,rise:60,light:[-.45,-.6,.66],shininess:30,strength:.6},Ed={...Xn,shininess:5,strength:.22},wd={max:6,perSpeed:.02,waves:[{hz:2.2,around:2},{hz:3.1,around:-3}],release:.35},bd={fade:.08},Tf={radius:8,from:1.1,full:1.5},Ar={denseAt:2,thinAt:2.5,brighten:.3,lighten:.35,fade:.2},Af={maxMs:250,maxMove:8,flinchMs:90,giggleMs:700,giggleHz:9,flinch:.12,giggle:.05};function Zr(n){const[e,t]=Array.isArray(n.scale)?n.scale:[n.scale,n.scale];return[n.mirror?-e:e,0,0,t,n.x,n.y]}function Rf(n,e,t){const i=e.x-n.x,s=e.y-n.y,r=Math.hypot(i,s);if(r===0)return{x:0,y:0};const o=Math.min(r,t)/r;return{x:i*o,y:s*o}}function nl(n,e){return{x:(n.x-e.x)/e.scale,y:(n.y-e.y)/e.scale}}function ws(n){return n.part.endsWith("/eye_open_pupil.svg")}function Cf(n){return/(\/|_)eye_[^/]*\.svg$/.test(n.part)}function Td(n,e,t,i){const s=(r,o,a)=>3*r*a*(1-a)**2+3*o*a*a*(1-a)+a**3;return r=>{if(r<=0)return 0;if(r>=1)return 1;let o=0,a=1;for(let l=0;l<30;l++){const c=(o+a)/2;s(n,t,c)<r?o=c:a=c}return s(e,i,(o+a)/2)}}const no=[.35,.1,.65,.8],Ad=Td(...no);function Rd(){return(1-no[3])/(1-no[2])}const Pl=n=>n<.5?4*n**3:1-4*(1-n)**3,io={x:1.55,y:1.12,rise:72};function Cd(n){return{x:.5+(io.x-.5)*n,y:io.y*n}}function Pf(n){return io.rise*n}const Rn={gatherMs:300,tensionMs:60,strikeMs:110,wideMs:40,closeMs:120,reboundMs:180,jiggleMs:760},bs=Rn.gatherMs+Rn.tensionMs+Rn.strikeMs+Rn.wideMs,Pd=bs+Rn.closeMs+Rn.jiggleMs,Ti={x:1.11,y:.89},Ks={x:1.08,y:1.055},Ll=.02,Il={x:.02,y:.03},fa={eyeLift:115,eyeSquash:.55,pupilWidth:.88},hs={woundUp:-.7,wide:.8,shut:-.6},ha={size:.07,hz:3.6,fadeMs:190},Ld=n=>n**3,Id=n=>1-(1-n)**3,Dd=n=>n*n*(3-2*n),Kt=(n,e,t)=>n+(e-n)*t,ni=(n,e,t)=>Math.min(1,Math.max(0,(n-e)/t));function Ud(n){const{gatherMs:e,tensionMs:t,strikeMs:i,wideMs:s,closeMs:r,reboundMs:o}=Rn;if(n<0||n>=Pd)return{open:0,scale:{x:1,y:1},eyeLift:0,eyeSquash:1,pupilWidth:1,gaze:{y:0,weight:0}};const a=e+t,l=a+i,c=bs+r,f=Pl(ni(n,0,e)),h=Math.sin(Math.PI*ni(n,e,t)),p=Ld(ni(n,a,i)),m=Dd(ni(n,a,i)),_=Math.sin(Math.PI*ni(n,l,s)),y=Pl(ni(n,bs,r)),u=Id(ni(n,c,o)),d=p*(1-y);let S,x,E;if(n<a?(S=Kt(1,Ti.x,f)+Ll*h,x=Kt(1,Ti.y,f)-Ll*h,E=hs.woundUp):n<bs?(S=Kt(Ti.x,Ks.x,p)*(1+Il.x*_),x=Kt(Ti.y,Ks.y,p)*(1+Il.y*_),E=Kt(hs.woundUp,hs.wide,m)):(S=Kt(Kt(Ks.x,Ti.x,y),1,u),x=Kt(Kt(Ks.y,Ti.y,y),1,u),E=Kt(Kt(hs.wide,hs.shut,y),0,u)),n>c){const C=n-c,w=ha.size*Math.exp(-C/ha.fadeMs)*Math.sin(2*Math.PI*ha.hz*C/1e3);S-=w,x+=w}return{open:d,scale:{x:S,y:x},eyeLift:fa.eyeLift*d,eyeSquash:1-(1-fa.eyeSquash)*d,pupilWidth:1-(1-fa.pupilWidth)*d,gaze:{y:E,weight:f*(1-u)}}}const Lf=507,Nd=Object.assign({"../../../../assets/characters/babymarutchi/babymarutchi_face.json":Mf,"../../../../assets/characters/sky/sky_face.json":Sf,"../../../../assets/characters/water/water_face.json":Ef});function If(n){const e=Nd[`../../../../assets/characters/${n}/${n}_face.json`];if(!e)throw new Error(`Missing face file: ${n}`);return e}function Df([n,e]){const t=qe.bodyScale;return{x:qe.screen.width/2+n*t,y:qe.feetY-Lf*t+e*t}}const Fd=n=>Df(If(n).mouth),Dl=n=>{const[e,t]=If(n).eatMouth.open;return Df([e,t-Pf(1)])},Uf="../../../../assets/characters/",Od=Object.assign({"../../../../assets/characters/babymarutchi/babymarutchi_blush.svg":mu,"../../../../assets/characters/babymarutchi/babymarutchi_body.svg":gu,"../../../../assets/characters/shared/effects/effect_flush.svg":_u,"../../../../assets/characters/shared/eyes/eye_closed.svg":vu,"../../../../assets/characters/shared/eyes/eye_halflid_low_pupil.svg":xu,"../../../../assets/characters/shared/eyes/eye_halflid_low_white.svg":yu,"../../../../assets/characters/shared/eyes/eye_halflid_pupil.svg":Mu,"../../../../assets/characters/shared/eyes/eye_halflid_white.svg":Su,"../../../../assets/characters/shared/eyes/eye_happy.svg":Eu,"../../../../assets/characters/shared/eyes/eye_lens.svg":wu,"../../../../assets/characters/shared/eyes/eye_open_pupil.svg":bu,"../../../../assets/characters/shared/eyes/eye_open_white.svg":Tu,"../../../../assets/characters/shared/eyes/eye_sad.svg":Au,"../../../../assets/characters/shared/eyes/eye_sparkle_pupil.svg":Ru,"../../../../assets/characters/shared/eyes/eye_squeeze.svg":Cu,"../../../../assets/characters/shared/eyes/eye_worried.svg":Pu,"../../../../assets/characters/shared/mouths/mouth_eat.svg":Lu,"../../../../assets/characters/shared/mouths/mouth_o.svg":Iu,"../../../../assets/characters/shared/mouths/mouth_smile.svg":Du,"../../../../assets/characters/shared/mouths/mouth_wavy.svg":Uu,"../../../../assets/characters/sky/parts/sky_effect_flush.svg":Nu,"../../../../assets/characters/sky/parts/sky_eye_closed.svg":Fu,"../../../../assets/characters/sky/parts/sky_mouth_dot.svg":Ou,"../../../../assets/characters/sky/parts/sky_mouth_frown.svg":Bu,"../../../../assets/characters/sky/parts/sky_mouth_smile.svg":ku,"../../../../assets/characters/sky/parts/sky_mouth_wavy.svg":Gu,"../../../../assets/characters/sky/sky_blush.svg":zu,"../../../../assets/characters/sky/sky_body.svg":Hu,"../../../../assets/characters/water/parts/water_effect_flush.svg":Vu,"../../../../assets/characters/water/parts/water_mouth_wavy.svg":Wu,"../../../../assets/characters/water/water_blush.svg":Xu,"../../../../assets/characters/water/water_body.svg":Yu}),Bd=Object.assign({"../../../../assets/characters/babymarutchi/babymarutchi_face.json":Mf,"../../../../assets/characters/sky/sky_face.json":Sf,"../../../../assets/characters/water/water_face.json":Ef}),Et={x:-320,y:-66,size:640},Zi=new Map;let Br=window.devicePixelRatio;const ua=new Set,kd=document.createElement("canvas").getContext("2d");function Rr(n){const e=Od[Uf+n];if(!e)throw new Error(`Missing character part: ${n}`);return e}async function Ul(n,e=Rr(n)){const t=/viewBox="([^"]+)"/.exec(e);if(!t)throw new Error(`Part has no viewBox: ${n}`);const i=new Image;return i.src=URL.createObjectURL(new Blob([e],{type:"image/svg+xml"})),await i.decode(),{img:i,viewBox:t[1].split(/\s+/).map(Number)}}function Nf(){const n=qe.bodyScale*Br,e=document.createElement("canvas");e.width=e.height=Math.ceil(Et.size*n);const t=e.getContext("2d");return t.setTransform(n,0,0,n,320*n,66*n),[e,t]}function Ff(n,e,t,i={x:0,y:0}){const[s,r,o,a,l,c]=Zr(t);n.save(),n.transform(s,r,o,a,l+i.x,c+i.y),n.drawImage(e.img,...e.viewBox),n.restore()}async function Gd(n){const e=Bd[`${Uf}${n}/${n}_face.json`];if(!e)throw new Error(`Missing face.json for character: ${n}`);const t=new Set([e.body,e.blush,e.eatMouth.part,...Object.values(e.expressions).flat().map(f=>f.part)]),i=new Map;await Promise.all([...t].map(async f=>i.set(f,await Ul(f))));const s=f=>{const[h,p]=Nf();return p.drawImage(f.img,Et.x,Et.y,Et.size,Et.size),h},r=s(i.get(e.blush)),o=s(i.get(e.body)),a=Rr(e.body).replace(/<[a-z]+ id="gloss"[^>]*\/>/,"");if(a===Rr(e.body))throw new Error(`Body SVG has no gloss layer: ${e.body}`);const l=s(await Ul(e.body,a)),c=/<path id="body" d="([^"]+)"/.exec(Rr(e.body));if(!c)throw new Error(`Body SVG has no body path: ${e.body}`);return{face:e,parts:i,bodyPath:new Path2D(c[1]),bodyCache:o,bodyCacheNoGloss:l,blushCache:r,expressionCache:new Map,spriteCache:new Map,lastOrigin:null}}function zd(n){n!==Br&&Zi.clear(),Br=n}function Hd(n){const e=Zi.get(n);return e||(ua.has(n)||(ua.add(n),Gd(n).then(t=>Zi.set(n,t)).finally(()=>ua.delete(n))),null)}function Vd(n,e,t){const i=`${e}|${t}`;let s=n.expressionCache.get(i);if(!s){const[r,o]=Nf();for(const a of n.face.expressions[e])!ws(a)&&(t||!Cf(a))&&Ff(o,n.parts.get(a.part),a);n.expressionCache.set(i,r),s=r}return s}function Wd(n,e,t){const i=Hd(e);if(!i)return!1;const s=qe.bodyScale,r={x:qe.screen.width/2,y:qe.feetY-Lf*s-t.lift,scale:s};i.lastOrigin=r,n.save(),n.translate(r.x,r.y),n.scale(s,s),n.drawImage(t.bakedGloss?i.bodyCache:i.bodyCacheNoGloss,Et.x,Et.y,Et.size,Et.size),n.save(),n.globalAlpha=t.blush,n.drawImage(i.blushCache,Et.x,Et.y,Et.size,Et.size),n.restore(),t.tint&&(n.save(),n.globalAlpha=t.tint.opacity,n.fillStyle=t.tint.color,n.fill(i.bodyPath),n.restore()),n.drawImage(Vd(i,t.expression,t.livePupils!==!1),Et.x,Et.y,Et.size,Et.size);const o=t.look&&nl(t.look,r);for(const a of i.face.expressions[t.expression])ws(a)&&t.livePupils!==!1&&Ff(n,i.parts.get(a.part),a,o?Rf(a,o,qe.pupilMaxLook):void 0);if(t.tear){const[a,l]=i.face.eyes.left;n.fillStyle="#60a5fa",n.beginPath(),n.ellipse(a-30,l+70,12,20,0,0,Math.PI*2),n.fill()}return n.restore(),!0}function Of(n,e){const t=`${e.part}|${e.mirror?1:0}|${e.scale}`;let i=n.spriteCache.get(t);if(!i){const s=n.parts.get(e.part),[r,,,o]=Zr(e),a=qe.bodyScale*Br;i=document.createElement("canvas"),i.width=Math.ceil(Math.abs(r)*s.viewBox[2]*a),i.height=Math.ceil(Math.abs(o)*s.viewBox[3]*a);const l=i.getContext("2d");r<0&&(l.translate(i.width,0),l.scale(-1,1)),l.drawImage(s.img,0,0,i.width,i.height),n.spriteCache.set(t,i)}return i}function Xd(n,e,t,i,s=1,r={y:0,weight:0},o=1){const a=Zi.get(n);if(!a||!a.lastOrigin)return[];const l=a.lastOrigin,c=l.scale,f=t&&nl(t,l),h=[];for(const p of a.face.expressions[e]){if(!Cf(p))continue;const m=a.parts.get(p.part),[_,,,y,u,d]=Zr(p),S=f&&ws(p)?Rf(p,f,qe.pupilMaxLook):{x:0,y:0},x=ws(p)?r.y*qe.pupilMaxLook:0,E={x:S.x*(1-r.weight),y:S.y+(x-S.y)*r.weight},[C,w,A,D]=m.viewBox,z=Math.min(_*C,_*(C+A)),v=Math.min(y*w,y*(w+D)),M=ws(p)?o:1;h.push({image:Of(a,p),x:l.x+c*(u+E.x+z*M),y:l.y+c*(d+(E.y+v)*s-i),w:c*Math.abs(_)*A*M,h:c*Math.abs(y)*D*s})}return h}function Yd(n,e,t,i=0){const s=Zi.get(n);if(e<=0||!s||!s.lastOrigin)return null;const r=s.lastOrigin,o=r.scale,a=s.face.eatMouth,[l,c,f,h]=s.parts.get(a.part).viewBox,[p,,,m,_,y]=Zr(a),u=r.x+o*a.open[0],d=r.y+o*(a.open[1]-i),S=r.x+o*(_+p*l),x=r.y+o*(y+m*c-i);return{image:Of(s,a),x:u+(S-u)*t.x,y:d+(x-d)*t.y,w:o*p*f*t.x,h:o*m*h*t.y}}function qd(n,e){const t=Zi.get(n);if(!t||!t.lastOrigin)return!1;const i=nl(e,t.lastOrigin);return kd.isPointInPath(t.bodyPath,i.x,i.y)}function $d(n,e,t){return e?{color:"#8b5cf6",opacity:.55}:t===0?{color:n==="water"?"#d946ef":"#3b82f6",opacity:.45}:t<=2?{color:"#64748b",opacity:.35}:null}const Nl=["sleepy","sleepier","sleep"];function Kd(n){return n.isSick?"sick":n.isAsleep?"sleep":ks(n)?Nl[Math.min(n.strokes,Nl.length-1)]:"neutral"}const jd={Land:"babymarutchi",Sky:"sky",Water:"water"};function Zn(n){return n.characterId==="Babymarutchi"?jd[n.field]:null}function Bf(n){return n.expressionOverride??Kd({isSick:n.isSick,hunger:n.hunger,isAsleep:n.isAsleep,tiredness:n.tiredness,strokes:n.strokes})}function Zd(n,e,t,i,s=1){const r=Zn({characterId:n.characterId,field:n.field});return r?Xd(r,Bf(n),n.look,e,t,i,s):[]}function Jd(n,e){const t=Zn({characterId:n.characterId,field:n.field});return t?Yd(t,e,Cd(e),Pf(e)):null}function Qd(n,e){const{isSick:t,hunger:i}=e;n.clearRect(0,0,qe.screen.width,qe.screen.height);const s=Zn({characterId:e.characterId,field:e.field});if(s)return Wd(n,s,{expression:Bf(e),lift:0,look:e.look,tint:$d(s,t,i),blush:e.blush,tear:i===0,bakedGloss:e.bakedGloss??!0,livePupils:e.livePupils??!0});const r=e.look??{x:128,y:128};n.fillStyle="rgba(15, 23, 42, 0.14)",n.beginPath();const o=1+Math.sin(e.animTick*.08)*.05;n.ellipse(128,222,56*o,15*o,0,0,Math.PI*2),n.fill();const a=i===0||t?2:6,l=i===0||t?.04:.08,c=Math.sin(e.animTick*l)*a;return n.save(),e.characterId==="Kurimarutchi"?(n.fillStyle=t?"#a855f7":i<=2?"#94a3b8":"#f59e0b",n.beginPath(),n.arc(128,138+c,54,0,Math.PI*2),n.fill(),n.fillStyle="#22c55e",n.beginPath(),n.ellipse(128,80+c,14,22,Math.PI*.15,0,Math.PI*2),n.fill(),$s(n,{x:102,y:126+c,radius:18,pupilRadius:10},r.x,r.y),$s(n,{x:154,y:126+c,radius:18,pupilRadius:10},r.x,r.y)):(n.fillStyle=t?"#a855f7":i<=2?"#94a3b8":"#38bdf8",n.beginPath(),n.arc(128,140+c,52,0,Math.PI*2),n.fill(),$s(n,{x:104,y:128+c,radius:17,pupilRadius:9},r.x,r.y),$s(n,{x:152,y:128+c,radius:17,pupilRadius:9},r.x,r.y)),e.isCalling&&(n.fillStyle="#0284c7",n.beginPath(),n.arc(186,100+c,7,0,Math.PI*2),n.fill()),n.restore(),!1}function kf(n,e){if(n==="idle"&&e.type==="pointerdown"&&e.onBody)return e.mode==="grab"?"grabbed":e.mode==="pet"?"stroking":"idle";const t=e.type==="pointerup"||e.type==="lost"||e.type==="pointermove"&&e.buttonUp;return n!=="idle"&&t?"idle":n}const Fl=(n,e)=>({x:n.x,y:n.y,t:e,run:0});function ep(n,e,t,i){const s=Math.hypot(e.x-n.x,e.y-n.y),r=s/Math.max(1,t-n.t);return n.x=e.x,n.y=e.y,n.t=t,r>i.fastSpeed?(n.run=0,"fast"):(n.run+=s,n.run<i.distance?null:(n.run=0,"stroke"))}function tp(n,e,t){return e.t-n.t<=t.maxMs&&Math.hypot(e.x-n.x,e.y-n.y)<=t.maxMove}function np(n,e=Af){if(n<0||n>=e.flinchMs+e.giggleMs)return{x:1,y:1};let t;if(n<e.flinchMs)t=1-e.flinch*Math.sin(Math.PI/2*(n/e.flinchMs));else{const i=(n-e.flinchMs)/e.giggleMs,s=e.giggle*(1-i)*Math.sin(2*Math.PI*e.giggleHz*(n-e.flinchMs)/1e3);t=1-e.flinch*(1-i)**4+s}return{x:1/t,y:t}}const Ol=.35;function Bl(n){const e=Math.min(100,Math.max(0,n));return Ol+(1-Ol)*(e/100)}const ip=""+new URL("night_bg-DDAy1qhH.webp",import.meta.url).href,sp=""+new URL("night_stars-DCBLAu1_.png",import.meta.url).href,rp=830,ap=[[654,47,5],[124,85,4],[314,93,16],[51,158,13],[773,189,7],[653,194,15],[199,210,16],[515,276,5],[102,317,7],[719,402,26],[102,505,20],[613,504,4],[737,663,10],[139,701,3],[602,801,3],[779,901,5],[190,928,19],[247,1111,4]],Bt={fadeMs:1800,starStaggerMs:650,starMs:[3600,6200],starRestMs:[600,3600],starGlow:22,shootEveryMs:[6e3,12e3],shootMs:900,shootLength:90,zEveryMs:1100,zMs:2600},op=`
.sleep-sky { position:absolute; inset:0; z-index:0; opacity:0; pointer-events:none; overflow:hidden;
  background:#05060f url(${ip}) center top / cover no-repeat; transition:opacity ${Bt.fadeMs}ms ease }
.sleep-sky.on { opacity:1 }
.sleep-star { position:absolute; background-image:url(${sp}); background-repeat:no-repeat; mix-blend-mode:screen; opacity:0 }
.sleep-shoot { position:absolute; left:0; top:0; height:2px; border-radius:2px; opacity:0; transform-origin:100% 50%;
  background:linear-gradient(90deg, transparent, #e9dcff 70%, #fff); filter:drop-shadow(0 0 3px #d9c8ff) }
.sleep-z { position:absolute; z-index:3; pointer-events:none; opacity:0 }
.sleep-canvas { transform-origin:50% 59%; transition:filter ${Bt.fadeMs}ms }
.sleep-sleepy .sleep-canvas { animation:sleep-sway 3.6s ease-in-out infinite }
.sleep-asleep .sleep-canvas { filter:brightness(.78) saturate(.9) }
@keyframes sleep-sway { 0%,100% { rotate:-1.6deg } 50% { rotate:1.6deg } }
`,lp='<svg viewBox="0 0 22 22" width="100%" height="100%"><path d="M5 5 H17 L5 17 H17" fill="none" stroke="#cfd8ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',js=([n,e])=>n+Math.random()*(e-n);function cp(n,e,t){const i=document.createElement("style");i.textContent=op,document.head.append(i);for(const u of e)u.classList.add("sleep-canvas");const s=document.createElement("div");s.className="sleep-sky",n.prepend(s);const r=n.clientWidth,o=r/300,a=r/rp,l=ap.map(([u,d,S])=>{const x=document.createElement("div");x.className="sleep-star";const E=Math.max(10*o,(S+Bt.starGlow)*a);return Object.assign(x.style,{width:`${E}px`,height:`${E}px`,left:`${u*a-E/2}px`,top:`${d*a-E/2}px`,backgroundSize:`${r}px auto`,backgroundPosition:`${E/2-u*a}px ${E/2-d*a}px`}),s.append(x),{el:x,big:S>=12}});let c="awake",f=[];const h=(u,d)=>{f.push(window.setTimeout(d,u))};function p(u){if(c!=="asleep")return;const d=js(Bt.starMs);u.el.animate([{opacity:0,transform:"scale(.6)"},{opacity:1,transform:"scale(1)",offset:.25},{opacity:.55,transform:"scale(.9)",offset:.42},{opacity:1,transform:u.big?"scale(1.18)":"scale(1.05)",filter:"brightness(1.5)",offset:.58},{opacity:.7,transform:"scale(.95)",offset:.76},{opacity:0,transform:"scale(.6)"}],{duration:d,easing:"ease-in-out"}),h(d+js(Bt.starRestMs),()=>p(u))}function m(){if(c!=="asleep")return;const u=document.createElement("div");u.className="sleep-shoot",u.style.width=`${70*o}px`,s.append(u);const d=(140+Math.random()*140)*o,S=(30+Math.random()*150)*o,x=150+Math.random()*15,E=x*Math.PI/180,C=Bt.shootLength*o;u.animate([{transform:`translate(${d}px,${S}px) rotate(${x}deg) scaleX(.2)`,opacity:0},{opacity:1,offset:.3},{transform:`translate(${d+Math.cos(E)*C}px,${S+Math.sin(E)*C}px) rotate(${x}deg) scaleX(1)`,opacity:0}],{duration:Bt.shootMs,easing:"ease-out"}).onfinish=()=>u.remove(),h(js(Bt.shootEveryMs),m)}function _(){if(c!=="asleep")return;const u=document.createElement("div");u.className="sleep-z",u.innerHTML=lp;const d=t(),S=22*o;Object.assign(u.style,{width:`${S}px`,height:`${S}px`,left:`${d.x}px`,top:`${d.y}px`}),n.append(u);const x=.6+Math.random()*.6;u.animate([{transform:`translate(0,0) scale(${x*.5})`,opacity:0},{opacity:.9,offset:.25},{transform:`translate(${(18+Math.random()*14)*o}px,${-70*o}px) scale(${x}) rotate(12deg)`,opacity:0}],{duration:Bt.zMs,easing:"ease-out"}).onfinish=()=>u.remove(),h(Bt.zEveryMs,_)}const y=(u,d)=>{for(const S of e)S.animate(u,{duration:d,easing:"ease-in-out",composite:"add"})};return{set(u){if(u!==c){c=u,n.classList.toggle("sleep-sleepy",c==="sleepy"),n.classList.toggle("sleep-asleep",c==="asleep"),s.classList.toggle("on",c==="asleep");for(const d of f)clearTimeout(d);f=[],c==="asleep"&&(l.forEach((d,S)=>h(S*Bt.starStaggerMs,()=>p(d))),h(Bt.fadeMs,_),h(js(Bt.shootEveryMs)/2,m))}},yawn(){y([{scale:"1 1"},{scale:".97 1.07",offset:.4},{scale:"1 1"}],1100)},stir(){y([{rotate:"0deg"},{rotate:"-3deg"},{rotate:"3deg"},{rotate:"0deg"}],700)},wake(){y([{scale:"1 1"},{scale:".94 1.1",offset:.35},{scale:"1.04 .96",offset:.7},{scale:"1 1"}],1e3)}}}function Gf(n,e,t,i={left:n.left,top:n.top,right:n.left+n.width,bottom:n.top+n.height}){const s=(n.cols+1)*(n.rows+1),r=new Float32Array(2*s);for(let o=0;o<=n.rows;o++)for(let a=0;a<=n.cols;a++){const l=o*(n.cols+1)+a;r[2*l]=n.left+n.width*a/n.cols,r[2*l+1]=n.top+n.height*o/n.rows}return{cols:n.cols,rows:n.rows,floorY:t,walls:i,rest:r,pos:r.slice(),vel:new Float32Array(2*s),mass:e,recoil:null,second:null,material:null,idle:1/0,spot:null,inAir:!1,against:{left:!1,right:!1,top:!1},pin:null,sway:{x:0,y:0,vx:0,vy:0,fx:0,fy:0}}}function fp(n,e,t,i){for(let s=0;s<n.rest.length/2;s++){const r=Math.hypot(n.rest[2*s]-e.x,n.rest[2*s+1]-e.y);r<t&&(n.vel[2*s+1]+=i*(1-r/t))}}function kr(n,e){return{startPos:n.pos.slice(),start:{...e},mode:null}}function xi(n,e,t=.6*e){if(n<=t)return n;const i=e-t;return e-i*Math.exp(-(n-t)/i)}function hp(n,e){if(n>=1)return 1;const t=2*e;if(n<=1-t)return n;const i=(n-(1-t))/t;return 1-t+t*(i+i*i-i*i*i)}function us(n,e,t,i,s,r=null){const o=ii(n,e,t,i,s,1,r);if(i.balloon&&i.fullSquash)return di(n,e.startPos,s),i.gravity<=0&&dp(n,e,i,s),o;if(!i.balloon||!o.pushed&&i.gravity<=0)return di(n,e.startPos,s),o;if(!o.pushed&&i.gravity>0){if(di(n,e.startPos,s),En(n,e,i,s))return o;const{start:m}=e,_=x=>({x:m.x+x*(t.x-m.x),y:m.y+x*(t.y-m.y)}),y=x=>(ii(n,e,_(x),i,s,1,r),di(n,e.startPos,s),En(n,e,i,s));let u=0,d=1;for(let x=0;x<so;x++){const E=(u+d)/2;y(E)?u=E:d=E}const S=ii(n,e,_(u),i,s,1,r);return di(n,e.startPos,s),En(n,e,i,s),S}if(En(n,e,i,s))return o;const a=m=>{let _=0,y=1;for(let u=0;u<so;u++){const d=(_+y)/2;m(d)?_=d:y=d}return _},l=m=>(ii(n,e,t,i,s,m,r),En(n,e,i,s));if(l(0)){const m=a(l),_=ii(n,e,t,i,s,m,r);return En(n,e,i,s),_}const{start:c}=e,f=m=>({x:c.x+m*(t.x-c.x),y:c.y+m*(t.y-c.y)}),h=a(m=>(ii(n,e,f(m),i,s,0,r),En(n,e,i,s))),p=ii(n,e,f(h),i,s,0,r);return En(n,e,i,s),p}function ii(n,e,t,i,s,r=1,o=null){const{start:a,startPos:l}=e,c=n.mass.length,f=t.x-a.x,h=t.y-a.y;let p=0,m=0,_=0,y=1/0,u=-1/0,d=1/0;for(let K=0;K<c;K++){if(n.mass[K]<.5)continue;const F=n.rest[2*K],fe=n.rest[2*K+1];p++,m+=F,_+=fe,y=Math.min(y,F),u=Math.max(u,F),d=Math.min(d,fe)}m/=p,_/=p,s.fill(0);let S=0,x=0,E=0,C=0;const w=e.mode==="pull";let A=!1;if(!w&&f!==0&&Math.sign(f)===Math.sign(m-a.x)){const K=f>0?u-a.x:a.x-y;S+=da(n,e,i,Math.sign(f),0,Math.abs(f),K,!0,s,r),A=!0}else E=f;h>0?(da(n,e,i,0,1,h,n.floorY-a.y,!1,s,r),A=!0):!w&&h<0&&_<a.y&&i.holdMode!=="grab"?(x-=da(n,e,i,0,-1,-h,a.y-d,!0,s,r),A=!0):C=h;const D=Math.max(1,n.floorY-a.y);let z=(1-i.carry)*E,v=(1-i.carry)*C;const M=Math.hypot(z,v);if(M>1e-9){const K=xi(M,(i.maxStretch-1)*D)/M;z*=K,v*=K}let I=E-z,P=C-v;if(i.gravity>0){let K=1/0,F=-1/0,fe=1/0,ne=-1/0;for(let te=0;te<c;te++)n.mass[te]<.5||(K=Math.min(K,l[2*te]),F=Math.max(F,l[2*te]),fe=Math.min(fe,l[2*te+1]),ne=Math.max(ne,l[2*te+1]));const re=i.balloon&&!i.fullSquash?Math.min(i.maxSquash,Wf):i.maxSquash,Ee=(te,B,q)=>xi(te,Math.max(0,B)+re*q+1e-6,Math.max(0,B));I=I<0?-Ee(-I,K-n.walls.left,F-K):Ee(I,n.walls.right-F,F-K),P<0&&(P=-Ee(-P,fe-n.walls.top,ne-fe))}S+=I,x+=P;const H=M>1e-9?z/M:0,Q=M>1e-9?v/M:0,N=2*i.grabRadius*i.grabRadius;for(let K=0;K<c;K++){const F=l[2*K]-a.x,fe=l[2*K+1]-a.y;let ne=0;if(M>1e-9){const Ee=F*H+fe*Q,te=Math.hypot(F-Ee*H,fe-Ee*Q),B=Math.max(0,-Ee)/i.falloff;ne=Math.exp(-(te*te)/N)/(1+B**4)}s[2*K]+=I+z*ne,s[2*K+1]+=P+v*ne,o&&(s[2*K]+=o.share[K]*o.x,s[2*K+1]+=o.share[K]*o.y);const re=l[2*K+1]<=n.floorY?n.floorY:n.walls.bottom;s[2*K+1]>0&&(s[2*K+1]=il(s[2*K+1],re-l[2*K+1]))}return{x:S,y:x,pushed:A}}function En(n,e,t,i){const{start:s,startPos:r}=e,o=n.mass.length,{normal:a,inside:l,fill:c}=Hf(n),f=2*(Xf*t.dentRadius)**2,h=new Float32Array(2*o);let p=0,m=0;for(let w=0;w<o;w++)n.mass[w]>=.5&&(p++,m+=n.rest[2*w+1]);m/=p;for(let w=0;w<o;w++){const A=r[2*w],D=r[2*w+1],v=Math.min(Ep,(l[w]/.5)**Sp)*(1-Math.exp(-((A-s.x)**2+(D-s.y)**2)/f));h[2*w]=v*(a[2*w]+zl*c[2*w]);const M=a[2*w+1]+zl*c[2*w+1];h[2*w+1]=v*(n.rest[2*w+1]>m?Math.min(0,M):M)}zf(n,h,Mp);const _=wp*Ji(n,n.rest),y=i.slice(),u=new Float32Array(2*o),d=w=>{for(let A=0;A<2*o;A++)i[A]=y[A]+w*h[A];di(n,r,i);for(let A=0;A<2*o;A++)u[A]=r[A]+i[A];return Ji(n,u)};if(d(0)>=_)return!0;const S=kl(n,u),x=Math.max(1,(t.maxStretch-1)*bp);if(d(x)<_)return!1;let E=0,C=x;for(let w=0;w<so;w++){const A=(E+C)/2;d(A)<_?E=A:C=A}return d(C),kl(n,u)>Math.min(Tp,S-.01)}function up(n,e,t,i){let s=1/0,r=-1/0,o=1/0,a=-1/0;for(let h=0;h<n.mass.length;h++)n.mass[h]<.5||(s=Math.min(s,e[2*h]),r=Math.max(r,e[2*h]),o=Math.min(o,e[2*h+1]),a=Math.max(a,e[2*h+1]));const l=(h,p,m)=>h<0?-Math.min(-h,Math.max(0,p-Cr)):Math.min(h,Math.max(0,m-Cr)),c=l(t.x,s-n.walls.left,n.walls.right-r),f=l(t.y,o-n.walls.top,n.floorY-a+Cr);for(let h=0;h<n.mass.length;h++)i[2*h]=c,i[2*h+1]=f}function zf(n,e,t){const i=n.cols+1,s=n.rows+1,r=new Float32Array(e.length);for(let o=0;o<t;o++){for(let a=0;a<s;a++)for(let l=0;l<i;l++){const c=a*i+l,f=[a*i+Math.max(0,l-1),a*i+Math.min(i-1,l+1),Math.max(0,a-1)*i+l,Math.min(s-1,a+1)*i+l];for(let h=0;h<2;h++){let p=e[2*c+h];for(const m of f)p+=e[2*m+h];r[2*c+h]=p/5}}e.set(r)}}function dp(n,e,t,i){const{start:s,startPos:r}=e,o=n.mass.length,a=n.cols+1,l=n.rows+1,c=Ji(n,n.rest),f=2*(Xf*t.dentRadius)**2,h=new Float32Array(o);for(let w=0;w<o;w++)n.mass[w]>=.5&&(h[w]=1-Math.exp(-((r[2*w]-s.x)**2+(r[2*w+1]-s.y)**2)/f));const p=pp(n),m=p.map(w=>Zs(n.rest,w)),_=new Float32Array(2*o);for(let w=0;w<2*o;w++)_[w]=r[w]+i[w];const{left:y,right:u,top:d}=n.walls,S=w=>{_[2*w]=Math.min(u,Math.max(y,_[2*w]));const A=r[2*w+1]<=n.floorY?n.floorY:n.walls.bottom;_[2*w+1]=Math.min(A,Math.max(d,_[2*w+1]))};let x=1;const E=new Float32Array(2*o),C=new Float32Array(2*o);for(let w=0;w<Ap;w++){const A=Ji(n,_);if(Math.abs(c-A)<Rp*c)break;x=Math.min(Hl,Math.max(1/Hl,x*c/A)),E.fill(0),p.forEach((z,v)=>{const M=x*m[v]-Zs(_,z);let I=0;const P=[0,0,0,0],H=[0,0,0,0];for(let N=0;N<4;N++){const K=z[(N+1)%4],F=z[(N+3)%4];P[N]=(_[2*K+1]-_[2*F+1])/2,H[N]=(_[2*F]-_[2*K])/2,I+=P[N]*P[N]+H[N]*H[N]}if(I<1e-9)return;const Q=Cp*M/I;for(let N=0;N<4;N++)E[2*z[N]]+=Q*P[N],E[2*z[N]+1]+=Q*H[N]}),zf(n,E,Lp);const D=p.map((z,v)=>Zs(_,z)/m[v]);C.set(_);for(let z=0;z<o;z++)h[z]&&(_[2*z]+=h[z]*E[2*z],_[2*z+1]+=h[z]*E[2*z+1],S(z));for(let z=0,v=!0;v&&z<Dp;z++)v=!1,p.forEach((M,I)=>{if(!(Zs(_,M)/m[I]>=Math.min(Ip,D[I]-.001))){v=!0;for(const P of M)_[2*P]=C[2*P],_[2*P+1]=C[2*P+1]}})}for(let w=0;w<2*o;w++)E[w]=_[w]-r[w]-i[w];for(let w=0;w<Pp;w++)for(let A=0;A<l;A++)for(let D=0;D<a;D++){const z=A*a+D;if(n.mass[z]>=.5)continue;const v=[A*a+Math.max(0,D-1),A*a+Math.min(a-1,D+1),Math.max(0,A-1)*a+D,Math.min(l-1,A+1)*a+D];for(let M=0;M<2;M++)E[2*z+M]=(E[2*v[0]+M]+E[2*v[1]+M]+E[2*v[2]+M]+E[2*v[3]+M])/4}for(let w=0;w<2*o;w++)i[w]+=E[w];for(let w=0;w<o;w++)n.mass[w]>=.5||(i[2*w]=Math.min(u,Math.max(y,r[2*w]+i[2*w]))-r[2*w],i[2*w+1]=Math.min(n.walls.bottom,Math.max(d,r[2*w+1]+i[2*w+1]))-r[2*w+1])}function Zs(n,e){let t=0;for(let i=0;i<4;i++){const s=e[i],r=e[(i+1)%4];t+=(n[2*s]*n[2*r+1]-n[2*r]*n[2*s+1])/2}return t}function pp(n){const e=[],t=n.cols+1;for(let i=0;i<n.rows;i++)for(let s=0;s<n.cols;s++){const r=[i*t+s,i*t+s+1,(i+1)*t+s+1,(i+1)*t+s];r.every(o=>n.mass[o]>=.5)&&e.push(r)}return e}function kl(n,e){let t=1/0;const i=n.cols+1;for(let s=0;s<n.rows;s++)for(let r=0;r<n.cols;r++){const o=[s*i+r,s*i+r+1,(s+1)*i+r+1,(s+1)*i+r];if(o.some(c=>n.mass[c]<.5))continue;let a=0,l=0;for(let c=0;c<4;c++){const f=o[c],h=o[(c+1)%4];a+=e[2*f]*e[2*h+1]-e[2*h]*e[2*f+1],l+=n.rest[2*f]*n.rest[2*h+1]-n.rest[2*h]*n.rest[2*f+1]}t=Math.min(t,a/l)}return t}const Gl=new WeakMap;function Hf(n){const e=Gl.get(n.mass);if(e)return e;const t=n.cols+1,i=n.rows+1,s=(u,d)=>n.mass[Math.min(i-1,Math.max(0,d))*t+Math.min(t-1,Math.max(0,u))]>=.5?1:0,r=Math.ceil(2*Js),o=new Float32Array(t*i);for(let u=0;u<i;u++)for(let d=0;d<t;d++){let S=0,x=0;for(let E=-r;E<=r;E++)for(let C=-r;C<=r;C++){const w=Math.exp(-(E*E+C*C)/(2*Js*Js));S+=w*s(d+C,u+E),x+=w}o[u*t+d]=S/x}const a=(u,d)=>o[Math.min(i-1,Math.max(0,d))*t+Math.min(t-1,Math.max(0,u))],l=Js*Math.sqrt(2*Math.PI)/2,c=new Float32Array(2*t*i);for(let u=0;u<i;u++)for(let d=0;d<t;d++)c[2*(u*t+d)]=-(a(d+1,u)-a(d-1,u))*l,c[2*(u*t+d)+1]=-(a(d,u+1)-a(d,u-1))*l;const f=(u,d,S,x)=>{for(let E=-fn;E<=fn;E++)for(let C=-fn;C<=fn;C++)if(!(E*E+C*C>fn*fn)&&S(u+C,d+E)===x)return!0;return!1},h=new Uint8Array(t*i);for(let u=0;u<i;u++)for(let d=0;d<t;d++)h[u*t+d]=f(d,u,(S,x)=>s(S,x)===1,!0)?1:0;const p=(u,d)=>h[Math.min(i-1,Math.max(0,d))*t+Math.min(t-1,Math.max(0,u))]===1,m=new Uint8Array(t*i);for(let u=0;u<i;u++)for(let d=0;d<t;d++)m[u*t+d]=!s(d,u)&&!f(d,u,p,!1)?1:0;const _=new Float32Array(2*t*i);for(let u=0;u<i;u++)for(let d=0;d<t;d++){if(!s(d,u))continue;let S=0,x=0;for(let C=-fn;C<=fn;C++)for(let w=-fn;w<=fn;w++){const A=d+w,D=u+C;if(A<0||D<0||A>=t||D>=i||!m[D*t+A])continue;const z=w*w+C*C;S+=w/z,x+=C/z}const E=Math.hypot(S,x);E>1e-9&&(_[2*(u*t+d)]=S/E,_[2*(u*t+d)+1]=x/E)}const y={normal:c,inside:o,fill:_};return Gl.set(n.mass,y),y}function Ji(n,e){let t=0;const i=n.cols+1;for(let s=0;s<n.rows;s++)for(let r=0;r<n.cols;r++){const o=s*i+r,a=o+1,l=o+i+1,c=o+i;n.mass[o]<.5||n.mass[a]<.5||n.mass[l]<.5||n.mass[c]<.5||(t+=(e[2*o]*e[2*a+1]-e[2*a]*e[2*o+1])/2,t+=(e[2*a]*e[2*l+1]-e[2*l]*e[2*a+1])/2,t+=(e[2*l]*e[2*c+1]-e[2*c]*e[2*l+1])/2,t+=(e[2*c]*e[2*o+1]-e[2*o]*e[2*c+1])/2)}return t}function da(n,e,t,i,s,r,o,a,l,c=1){const f=mp(n,e.start,i,s,r),h=f>0&&gp(n,e.start,-s,i),p=Math.max(0,r-f);o=Math.max(1,o-f);const m=c*xi(a?(1-t.carry)*p:p,t.maxSquash*o),_=a?p-m:0,y=Math.min(.8,m/o),u=t.balloon?0:y/(1-y)*Math.min(1,o/150)**2,d=t.dentRadius,S=pa*d,x=2*t.grabRadius*t.grabRadius,E=-s,C=i,w=h?Math.min(r,f):0;for(let A=0;A<n.mass.length;A++){const D=e.startPos[2*A]-e.start.x,z=e.startPos[2*A+1]-e.start.y,v=D-i*f,M=z-s*f,I=v*i+M*s,P=v*E+M*C,H=Math.max(0,(o-I)/o);let Q=hp(H,Math.max(.15,25/o));h&&I<0&&(Q*=Math.exp(-((I/xp)**2)));const N=Math.exp(-(P*P)/(2*d*d)),K=Math.exp(-(P*P)/(2*S*S)),F=t.balloon?N:(N-K/pa)/(1-1/pa),fe=m*Q*((1-ma)*F+ma*Math.exp(-(P*P)/x))+_,ne=H<1?Math.sin(Math.PI*H)**2:0;let re=m*Q*vp*(P/d)*K+P*u*ma*ne*Math.exp(-(P*P)/(4*x));if(w>0){const Ee=D*i+z*s,te=Ee<0?-Ee:Ee>w?Ee-w:0,B=Math.exp(-((te/ga)**2)),q=P/ga;re+=Math.min(ga,w)*q*Math.exp((1-q*q)/2)*B}l[2*A]+=i*fe+E*re,l[2*A+1]+=s*fe+C*re}return _}function mp(n,e,t,i,s){if(!n.material)return 0;for(let r=0;r<=s;r+=2)if(Vf(n,e.x+t*r,e.y+i*r)>=.5)return r;return s}function gp(n,e,t,i){const s=r=>{for(let o=2;o<=yp;o+=2)if(Vf(n,e.x+r*t*o,e.y+r*i*o)>=.5)return!0;return!1};return s(1)&&s(-1)}function Vf(n,e,t){const i=n.material,s=Math.floor((e-n.walls.left)/i.cell),r=Math.floor((t-n.walls.top)/i.cell);return s<0||r<0||s>=i.size||r>=i.size?0:i.data[r*i.size+s]}function _p(n,e,t){n.material={data:e,size:t,cell:Math.max(n.walls.right-n.walls.left,n.walls.bottom-n.walls.top)/t}}function il(n,e){return e<=0?0:xi(n,e,Math.max(.6*e,e-30))}const pa=2.5,ma=.15,vp=.3,ga=16,xp=12,yp=40,Wf=.15,fn=2,zl=.5,Mp=1,Sp=2,Ep=2,Xf=1.5,wp=.98,bp=40,Js=1.5,so=10,Tp=.15,Ap=60,Rp=.01,Cp=.5,Hl=4,Pp=30,Lp=2,Ip=.3,Dp=6,Up=.06,Vl=30;function di(n,e,t){const i=n.mass.length,s=[[0,n.walls.right,1],[0,n.walls.left,-1],[1,n.walls.top,-1]];for(const[r,o,a]of s){let l=0;for(let h=0;h<i;h++)n.mass[h]>=.5&&(l=Math.max(l,a*(e[2*h+r]+t[2*h+r]-o)));if(l<=0)continue;const c=Math.max(Vl,l/.7),f=1+l/c;for(let h=0;h<i;h++){const p=t[2*h+r];if(a*p<=0)continue;const m=a*(o-e[2*h+r]);if(m<Vl){t[2*h+r]=a*il(a*p,m);continue}const _=(a*(e[2*h+r]+p-o)+c)/(c+l);if(_<=0)continue;const y=_>=1?1:f*_+(1-f)*_*_;t[2*h+r]=o-a*c*(1-y)-e[2*h+r]}}}function Np(n){return Hf(n).normal}const _a=100;function Fp(n,e,t){t[0]=n,t[1]=e,t[2]=n*n/_a,t[3]=e*e/_a,t[4]=n*e/_a}function Op(n){const e=Array.from({length:5},(i,s)=>[...n.slice(5*s,5*s+5),...[0,0,0,0,0].map((r,o)=>o===s?1:0)]);for(let i=0;i<5;i++){let s=i;for(let o=i+1;o<5;o++)Math.abs(e[o][i])>Math.abs(e[s][i])&&(s=o);[e[i],e[s]]=[e[s],e[i]];const r=e[i][i];if(Math.abs(r)<1e-12)throw new Error("Soft body rest shape is degenerate");for(let o=0;o<10;o++)e[i][o]/=r;for(let o=0;o<5;o++){if(o===i)continue;const a=e[o][i];for(let l=0;l<10;l++)e[o][l]-=a*e[i][l]}}const t=new Float64Array(25);for(let i=0;i<5;i++)for(let s=0;s<5;s++)t[5*i+s]=e[i][5+s];return t}const Bp=2.2,Wl=.25,va=18,Xl=70,ds=40,kp=.5,Gp=.3,zp=20,Cr=4,Hp=8,Vp=5,Wp=.6,Xp=.8,Yl=.3,Yp=2,qp=6;function $p(n,e,t,i){let s=0,r=0,o=0;for(let a=0;a<n.mass.length;a++)n.mass[a]<.5||(s++,r+=n.rest[2*a],o+=n.rest[2*a+1]);return r/=s,o/=s,Math.abs(t)>=Math.abs(i)?Math.sign(t)===Math.sign(r-e.x):i>0||o<e.y}function Kp(n,e,t,i){const{mass:s}=n,r=s.length;let o=0,a=0,l=-1/0;for(let c=0;c<r;c++)s[c]<.5||(o++,a+=e[2*c],l=Math.max(l,e[2*c+1]));a/=o;for(let c=0;c<r;c++)i[2*c]=a+(e[2*c]-a)*t.x,i[2*c+1]=l+(e[2*c+1]-l)*t.y;return i}const ql=new WeakMap,xa=new Float32Array(0);function jp(n){const e=n.mass.length;let t=ql.get(n);return(!t||t.target.length!==2*e)&&(t={qt:new Float64Array(5*e),restOffsets:new Float64Array(2*e),aqq:new Float64Array(25),tmp:new Float64Array(5),apq:new Float64Array(10),fit:new Float64Array(10),target:new Float32Array(2*e),secondOffsets:new Float32Array(2*e),smoothVel:new Float32Array(2*e),lagShare:new Float32Array(e),springs:new Float32Array(e),springs2:new Float32Array(e)},ql.set(n,t)),t}function Zp(n,e,t){const{rest:i,mass:s}=n,r=s.length;let o=1/0,a=-1/0;for(let p=0;p<r;p++)s[p]<.5||(o=Math.min(o,i[2*p+1]),a=Math.max(a,i[2*p+1]));const l=a-o;let c=0,f=0,h=0;for(let p=0;p<r;p++){const m=Math.min(1,Math.max(0,(a-i[2*p+1])/l));e[2*p]/=1+2*t*m,e[2*p+1]-=t*l*m*m,c+=s[p],f+=s[p]*e[2*p],h+=s[p]*e[2*p+1]}for(let p=0;p<r;p++)e[2*p]-=f/c,e[2*p+1]-=h/c;return h/c}function Jp(n,e,t,i,s={x:1,y:1},r=null,o=0){const a=Math.max(1,Math.round(e/i.substep)),l=e/a;if(t&&i.holdMode==="firstMove"&&!t.grab.mode){const{start:g}=t.grab,R=t.finger.x-g.x,W=t.finger.y-g.y,Y=i.gravity>0?W>2*Math.abs(R):$p(n,g,R,W);Math.hypot(R,W)>qp&&(t.grab.mode=Y?"push":"pull")}if(t&&!(i.holdFeel==="swing"&&t.grab.mode==="pull")){const g={x:t.finger.x-t.grab.start.x,y:t.finger.y-t.grab.start.y},R=n.recoil&&n.recoil.grab===t.grab?n.recoil.pull:g,W=n.recoil&&n.recoil.grab===t.grab?n.recoil.puff:void 0;n.recoil={grab:t.grab,pull:g,speed:{x:(g.x-R.x)/e,y:(g.y-R.y)/e},puff:W}}const c=!!t&&i.holdFeel==="swing"&&t.grab.mode==="pull";if(c&&(n.recoil=null),!t&&i.gravity>0&&n.recoil){const g=n.recoil,R=new Float32Array(n.pos.length),W=us(n,g.grab,{x:g.grab.start.x+g.pull.x,y:g.grab.start.y+g.pull.y},i,R);let Y=0;for(let G=0;G<n.mass.length;G++)n.mass[G]>=.5&&(Y=Math.max(Y,Math.hypot(R[2*G]-W.x,R[2*G+1]-W.y)));if(Y>zp){const G=new Float32Array(n.pos.length);up(n,g.grab.startPos,W,G);for(let ae=0;ae<R.length;ae++)R[ae]+=g.grab.startPos[ae],G[ae]+=g.grab.startPos[ae];n.pin={at:R,to:G,weight:1}}n.recoil=null}let f=n.recoil;if(i.gravity>0||i.holdFeel==="swing")n.second=null;else if(r){const g={x:r.finger.x-r.grab.start.x,y:r.finger.y-r.grab.start.y},R=n.second&&n.second.grab===r.grab?n.second.pull:g;n.second={grab:r.grab,pull:g,speed:{x:(g.x-R.x)/e,y:(g.y-R.y)/e}}}let h=n.second;const p=!!t||!!r,m=!!t&&i.holdMode==="grab"&&!!f,_=n.sway;if(m){const g=f.speed,R=2*Math.PI*Bp,W=(g.x-_.fx)/e,Y=(g.y-_.fy)/e;_.fx=g.x,_.fy=g.y,_.vx+=(-R*R*_.x-2*Wl*R*_.vx-W)*e,_.vy+=(-R*R*_.y-2*Wl*R*_.vy-Y)*e,_.x+=_.vx*e,_.y+=_.vy*e;const G=Math.hypot(_.x,_.y);G>va&&(_.x*=va/G,_.y*=va/G)}else Object.assign(_,{x:0,y:0,vx:0,vy:0,fx:0,fy:0});const y=f||h?Math.max(0,2*Math.sqrt(i.grabStiffness)-i.damping):0,u=Math.exp(-(i.damping+y)*l),d=Math.exp(-i.damping*l),S=n.mass.length,{rest:x,pos:E,vel:C,mass:w}=n,A=Math.exp(-i.floorFriction*l),D=Ji(n,x);let z=0,v=0,M=0;for(let g=0;g<S;g++)z+=w[g],v+=w[g]*x[2*g],M+=w[g]*x[2*g+1];v/=z,M/=z;const I=jp(n),{qt:P,aqq:H,tmp:Q,restOffsets:N}=I;for(let g=0;g<S;g++)N[2*g]=x[2*g]-v,N[2*g+1]=x[2*g+1]-M;if(o!==0&&(M+=Zp(n,N,o)),s.y!==1){let g=-1/0;for(let R=0;R<S;R++)w[R]>=.5&&(g=Math.max(g,N[2*R+1]));M+=g*(1-s.y)}H.fill(0);for(let g=0;g<S;g++){Fp(N[2*g]*s.x,N[2*g+1]*s.y,Q),P.set(Q,5*g);for(let R=0;R<5;R++)for(let W=0;W<5;W++)H[5*R+W]+=w[g]*Q[R]*Q[W]}const K=Op(H),F=I.target,fe=i.fullSquash?{...i,balloon:!1,fullSquash:!1}:i,ne=m?I.lagShare:xa;if(m){const{start:g,startPos:R}=t.grab;for(let W=0;W<S;W++){const Y=(R[2*W]-g.x)**2+(R[2*W+1]-g.y)**2;ne[W]=1-Math.exp(-Y/(2*Xl*Xl))}}const re=g=>{const R={x:g.grab.start.x+g.pull.x,y:g.grab.start.y+g.pull.y},W=ne.length?{share:ne,x:_.x,y:_.y}:null;if(i.balloon&&i.fullSquash&&i.gravity<=0){us(n,g.grab,R,fe,F,W);const Y=Math.hypot(g.pull.x,g.pull.y);if(t){const G=new Float32Array(2*S);us(n,g.grab,R,i,G,W);const ae=g.puff?1-Math.exp(-e/Up):1;for(let se=0;se<2*S;se++){const ce=g.puff?g.puff.offsets[se]:0;G[se]=ce+ae*(G[se]-F[se]-ce)}g.puff={offsets:G,pull:Y}}if(g.puff){const G=t?1:Math.min(1,Y/Math.max(1e-6,g.puff.pull));for(let ae=0;ae<2*S;ae++)F[ae]+=G*g.puff.offsets[ae]}}else us(n,g.grab,R,i,F,W);for(let Y=0;Y<2*S;Y++)F[Y]+=g.grab.startPos[Y]},Ee=I.secondOffsets,te=()=>{if(f?re(f):h&&F.set(h.grab.startPos),!!h){us(n,h.grab,{x:h.grab.start.x+h.pull.x,y:h.grab.start.y+h.pull.y},fe,Ee);for(let g=0;g<2*S;g++)F[g]+=Ee[g]}},B=c?I.springs:xa;let q=0,oe=0;const le=new Float32Array(c&&i.gravity>0?2*S:0);let U=0;const ee=!!r&&i.holdFeel==="swing"&&i.gravity<=0,ue=ee?I.springs2:xa;let ge=0,be=0;if(ee){const{start:g,startPos:R}=r.grab;for(let se=0;se<S;se++){const ce=Math.hypot(R[2*se]-g.x,R[2*se+1]-g.y);ue[se]=i.grabStiffness*Math.exp(-((ce/ds)**2)/2)}const W=r.finger.x-g.x,Y=r.finger.y-g.y,G=Math.hypot(W,Y),ae=G>1e-9?xi(G,1.5*ds)/G:0;ge=W*ae,be=Y*ae}if(c){const{start:g,startPos:R}=t.grab;for(let $=0;$<S;$++){const ie=Math.hypot(R[2*$]-g.x,R[2*$+1]-g.y);B[$]=i.grabStiffness*Math.exp(-((ie/ds)**2)/2)}const W=t.finger.x-g.x,Y=t.finger.y-g.y,G=Math.hypot(W,Y);let ae=1/0,se=-1/0,ce=1/0,Ne=-1/0,he=0,me=0,Ie=0;for(let $=0;$<S;$++)w[$]<.5||(ae=Math.min(ae,R[2*$]),se=Math.max(se,R[2*$]),ce=Math.min(ce,R[2*$+1]),Ne=Math.max(Ne,R[2*$+1]),he++,me+=R[2*$],Ie+=R[2*$+1]);let Ae=me/he-g.x,ve=Math.max(0,Ie/he-g.y);const Oe=Math.hypot(Ae,ve);Ae=Oe>1e-9?Ae/Oe:0,ve=Oe>1e-9?ve/Oe:0;const Be=Math.max(0,W*Ae+Y*ve);if(i.gravity>0){const $=W-Be*Ae,ie=Y-Be*ve,_e=(pe,He)=>{const X=He>0?0:Cr,Re=(Ve,xt,Ye)=>xi(Ve,Math.max(0,xt-X)+He*Ye+1e-6,Math.max(0,xt-X)),we=$<0?-Re(-$,ae-n.walls.left,se-ae):Re($,n.walls.right-se,se-ae),ze=ie<0?-Re(-ie,ce-n.walls.top,Ne-ce):Re(ie,n.floorY-Ne,0);for(let Ve=0;Ve<S;Ve++)pe[2*Ve]=we,pe[2*Ve+1]=ze;di(n,R,pe),i.balloon&&!i.fullSquash&&He>0&&En(n,t.grab,i,pe);let Je=0;for(let Ve=0;Ve<S;Ve++)w[Ve]>=.5&&(Je=Math.max(Je,Math.hypot(we-pe[2*Ve],ze-pe[2*Ve+1])));for(let Ve=0;Ve<2*S;Ve++)pe[Ve]+=R[Ve];return Je};if(U=Math.min(1,_e(le,i.balloon&&!i.fullSquash?Math.min(i.maxSquash,Wf):i.maxSquash)/Hp),U>0){const pe=n.pin?.to.length===2*S?n.pin.to:new Float32Array(2*S);_e(pe,0),n.pin={at:le,to:pe,weight:U}}else n.pin=null}const Qe=Math.abs(Ae)>Math.abs(ve)?se-ae:Math.max(1,n.floorY-g.y),O=Be>.5*G?Math.min(i.maxSquash*Qe,ds):Math.min(i.gravity>0?1/0:(i.maxStretch-1)*Math.max(1,n.floorY-g.y),1.5*ds),ye=G>1e-9?xi(G,O)/G:0;q=W*ye,oe=Y*ye}te();const L=I.smoothVel,Ke=n.cols+1,{apq:Le,fit:Me}=I,Te=i.gravity>0;let je=-1/0;for(let g=0;g<S;g++)w[g]>=.5&&x[2*g+1]<=n.floorY&&(je=Math.max(je,x[2*g+1]));const Fe=Math.exp(-6*l),T=Math.exp(-4*l);for(let g=0;g<a;g++){if(n.idle=p?0:n.idle+l,f&&!t){const X=-i.shapeStiffness*f.pull.x-i.damping*f.speed.x,Re=-i.shapeStiffness*f.pull.y-i.damping*f.speed.y;f.speed.x+=X*l,f.speed.y+=Re*l,f.pull.x+=f.speed.x*l,f.pull.y+=f.speed.y*l}if(h&&!r){const X=-i.shapeStiffness*h.pull.x-i.damping*h.speed.x,Re=-i.shapeStiffness*h.pull.y-i.damping*h.speed.y;h.speed.x+=X*l,h.speed.y+=Re*l,h.pull.x+=h.speed.x*l,h.pull.y+=h.speed.y*l}(f&&!t||h&&!r)&&te();const R=!!f||!!h,W=R?u:d;let Y=0,G=0,ae=0,se=0,ce=!1;for(let X=0;X<S;X++)Y+=w[X]*E[2*X],G+=w[X]*E[2*X+1],ae+=w[X]*C[2*X],se+=w[X]*C[2*X+1],w[X]>=.5&&x[2*X+1]<=n.floorY&&(E[2*X+1]>=n.floorY-.5||x[2*X+1]>=je&&E[2*X+1]>=x[2*X+1]-.5)&&(ce=!0);Y/=z,G/=z,ae/=z,se/=z,Le.fill(0);for(let X=0;X<S;X++){const Re=w[X]*(E[2*X]-Y),we=w[X]*(E[2*X+1]-G);for(let ze=0;ze<5;ze++)Le[ze]+=Re*P[5*X+ze],Le[5+ze]+=we*P[5*X+ze]}const Ne=Math.atan2(Le[5]-Le[1],Le[0]+Le[6]),he=Math.cos(Ne),me=Math.sin(Ne);Me.fill(0);for(let X=0;X<2;X++)for(let Re=0;Re<5;Re++)for(let we=0;we<5;we++)Me[5*X+Re]+=Le[5*X+we]*K[5*we+Re];const Ie=Me[0]*Me[6]-Me[1]*Me[5];if(Ie>1e-8){const X=1/Math.sqrt(Ie);Me[0]*=X,Me[1]*=X,Me[5]*=X,Me[6]*=X}else Me[0]=he,Me[1]=-me,Me[5]=me,Me[6]=he;const Ae=i.linearBlend;for(let X=0;X<10;X++)Me[X]*=Ae;Me[0]+=(1-Ae)*he,Me[1]+=(1-Ae)*-me,Me[5]+=(1-Ae)*me,Me[6]+=(1-Ae)*he;const ve=Math.cos(-i.upright*Ne),Oe=Math.sin(-i.upright*Ne);for(let X=0;X<5;X++){const Re=Me[X],we=Me[5+X];Me[X]=ve*Re-Oe*we,Me[5+X]=Oe*Re+ve*we}const Be=Te&&G<M&&!ce,Qe=Be&&!t&&G<M-Yp;if(Te&&(t||Qe||n.pin||Math.abs(ae)>Vp)&&(n.spot=Y),!t&&n.pin){const X=n.pin,Re=1-Math.exp(-15*l);for(let we=0;we<2*S;we++)X.at[we]+=(X.to[we]-X.at[we])*Re;X.weight*=Math.exp(-6*l),X.weight<.01&&(n.pin=null)}if(Te&&!t){const X=i.wallBounce?Wp:0;let Re=1/0,we=-1/0,ze=1/0,Je=-1/0;for(let Ye=0;Ye<S;Ye++)w[Ye]<.5||(Re=Math.min(Re,E[2*Ye]),we=Math.max(we,E[2*Ye]),ze=Math.min(ze,E[2*Ye+1]),Je=Math.max(Je,E[2*Ye+1]));const Ve=(Ye,ln,gn,Nn,_n)=>{if(ln&&!n.against[Ye]&&gn>0)for(let mt=0;mt<S;mt++)C[2*mt+Nn]-=(1-Yl*_n(mt))*(1+X)*(Nn===0?ae:se);n.against[Ye]=ln},xt=(Ye,ln,gn)=>Math.min(1,Math.max(0,(gn-Ye)/Math.max(1,ln-Ye)));Ve("left",Re<=n.walls.left+.5,-ae,0,Ye=>xt(Re,we,E[2*Ye])),Ve("right",we>=n.walls.right-.5,ae,0,Ye=>1-xt(Re,we,E[2*Ye])),Ve("top",ze<=n.walls.top+.5,-se,1,Ye=>xt(ze,Je,E[2*Ye+1]))}if(Qe&&(n.inAir=!0),Te&&n.inAir&&ce&&!t&&(n.inAir=!1,se>0)){let X=1/0;for(let Re=0;Re<S;Re++)w[Re]>=.5&&(X=Math.min(X,x[2*Re+1]));for(let Re=0;Re<S;Re++){const we=Math.min(1,Math.max(0,(je-x[2*Re+1])/Math.max(1,je-X)));C[2*Re+1]-=(1-Yl*we)*(1+Xp)*se}}const O=Te&&n.spot!==null&&n.idle<i.homeDelay?n.spot:v,ye=i.homeStiffness*(O-Y),$=G>M?i.floorSupport*(M-G):Be?i.gravity:i.liftStiffness*(M-G),ie=c&&(Te||i.holdMode!=="firstMove")?kp:0;let _e=0;if(ie>0){for(let X=0;X<S;X++)_e+=w[X]*B[X];_e*=ie/z}const pe=Te?0:Math.max(0,(D-Ji(n,E))/D);for(let X=0;X<S;X++){const Re=5*X;let we=Y,ze=G;for(let mt=0;mt<5;mt++)we+=Me[mt]*P[Re+mt],ze+=Me[5+mt]*P[Re+mt];const Je=E[2*X],Ve=E[2*X+1];let xt,Ye;if(R)xt=i.grabStiffness*(F[2*X]-Je),Ye=i.grabStiffness*(F[2*X+1]-Ve);else{if(xt=i.shapeStiffness*(we-Je)+ye+i.pressure*pe*(Je-Y),Ye=i.shapeStiffness*(ze-Ve)+$+i.pressure*pe*Math.min(0,Ve-G),c){const{startPos:bt}=t.grab,Xs=bt[2*X+1]<=n.floorY?n.floorY:n.walls.bottom,wi=oe,Ys=bt[2*X]+q,sa=bt[2*X+1]+(wi>0?il(wi,Xs-bt[2*X+1]):wi),qs=(1-ie)*B[X];xt+=qs*(Ys-Je),Ye+=qs*(sa-Ve);const b=Te?le[2*X]:Ys,k=Te?le[2*X+1]:bt[2*X+1]+oe;xt+=(Te&&ce?Gp:1)*_e*(b-Je),Ye+=_e*(k-Ve)}if(ee){const{startPos:bt}=r.grab;xt+=ue[X]*(bt[2*X]+ge-Je),Ye+=ue[X]*(bt[2*X+1]+be-Ve)}const mt=Te?n.pin:null;if(mt){const bt=Math.max(0,2*Math.sqrt(i.grabStiffness)-i.damping);xt+=mt.weight*(i.grabStiffness*(mt.at[2*X]-Je)-bt*C[2*X]-xt),Ye+=mt.weight*(i.grabStiffness*(mt.at[2*X+1]-Ve)-bt*C[2*X+1]-Ye)}}const ln=x[2*X+1]<=n.floorY&&Ve>=n.floorY-.5,gn=Te&&!t&&!R&&n.idle<i.homeDelay,Nn=gn?ae*(Qe?1:T):0,_n=gn?se:0;C[2*X]=Nn+(C[2*X]+xt*l-Nn)*W*(ln&&!R?A:1),C[2*X+1]=_n*(ce?Fe:1)+(C[2*X+1]+Ye*l-_n)*W}const He=Math.min(1,(p?i.viscosity:i.releaseViscosity)*l);for(let X=0;X<S;X++){const Re=X%Ke,we=(X-Re)/Ke;let ze=0,Je=0,Ve=0;Re>0&&(ze+=C[2*(X-1)],Je+=C[2*(X-1)+1],Ve++),Re<n.cols&&(ze+=C[2*(X+1)],Je+=C[2*(X+1)+1],Ve++),we>0&&(ze+=C[2*(X-Ke)],Je+=C[2*(X-Ke)+1],Ve++),we<n.rows&&(ze+=C[2*(X+Ke)],Je+=C[2*(X+Ke)+1],Ve++),L[2*X]=C[2*X]+He*(ze/Ve-C[2*X]),L[2*X+1]=C[2*X+1]+He*(Je/Ve-C[2*X+1])}C.set(L);for(let X=0;X<S;X++){E[2*X]+=C[2*X]*l,E[2*X+1]+=C[2*X+1]*l;const{left:Re,top:we,right:ze}=n.walls,Je=x[2*X+1]<=n.floorY?n.floorY:n.walls.bottom;E[2*X]<Re&&(E[2*X]=Re,C[2*X]=Math.max(0,C[2*X])),E[2*X]>ze&&(E[2*X]=ze,C[2*X]=Math.min(0,C[2*X])),E[2*X+1]<we&&(E[2*X+1]=we,C[2*X+1]=Math.max(0,C[2*X+1])),E[2*X+1]>Je&&(E[2*X+1]=Je,C[2*X+1]=Math.min(0,C[2*X+1]))}f&&!t&&Math.hypot(f.pull.x,f.pull.y)<.05&&Math.hypot(f.speed.x,f.speed.y)<.5&&(n.recoil=f=null),h&&!r&&Math.hypot(h.pull.x,h.pull.y)<.05&&Math.hypot(h.speed.x,h.speed.y)<.5&&(n.second=h=null)}}const Qp=""+new URL("plankton_cloud_sunset-DVYPODwu.webp",import.meta.url).href,em=""+new URL("plankton_crown_lemon-DY9lSvDj.webp",import.meta.url).href,tm=""+new URL("plankton_flower_lavender-BG2epuQG.webp",import.meta.url).href,nm=""+new URL("plankton_layer_rainbow-BG2fxOLu.webp",import.meta.url).href,im=""+new URL("plankton_shell_coral-q3K9tDGM.webp",import.meta.url).href,sm=""+new URL("plankton_star_mint-Ds3ax_IY.webp",import.meta.url).href,Ai=n=>({phase:"sheet",held:null,page:n});function rm(n,e){const t=n.phase==="sheet";switch(e.type){case"handleUp":return n.phase==="closed"?Ai(0):n;case"sheetDown":return t?{phase:"closed",held:null,page:0}:n;case"page":return t&&e.page!==n.page?Ai(e.page):n;case"pick":return t&&n.page===0&&e.count>0?{phase:"holding",held:e.id,page:0}:n;case"putBack":return n.phase==="holding"?Ai(0):n;case"throw":return n.phase==="holding"?{...n,phase:"flying"}:n;case"landed":return n.phase==="flying"?Ai(0):n;case"ask":return t&&n.page===1&&e.affordable?{phase:"asking",held:e.id,page:1}:n;case"confirm":case"cancel":return n.phase==="asking"?Ai(1):n;case"play":return t&&n.page===2?{phase:"playing",held:null,page:2}:n;case"gameOver":return n.phase==="playing"?Ai(2):n}}const am=n=>n.phase!=="closed",$l=n=>n.page===0?"hunger":"money",Wt={cols:6,rows:8,target:10,roundMs:6e4},Yf=n=>1+Math.floor(n()*9);function qf(n,e,t){return{cols:n,rows:e,cells:Array.from({length:n*e},()=>Yf(t))}}function om(n){return Zf(qf(Wt.cols,Wt.rows,n),n)}function $f(n,e,t){return n===e?!1:Math.abs(n%t-e%t)<=1&&Math.abs(Math.floor(n/t)-Math.floor(e/t))<=1}function lm(n,e,t){return t<0||t>=n.cells.length||e.includes(t)?!1:e.length===0||$f(e[e.length-1],t,n.cols)}const Kf=(n,e)=>e.reduce((t,i)=>t+n.cells[i],0),cm=(n,e)=>e.length>=2&&Kf(n,e)===Wt.target,fm=n=>n.length;function hm(n,e,t){const{cols:i,rows:s}=n,r=n.cells.slice(),o=[],a=[],l=new Set(e);for(let c=0;c<i;c++){let f=s-1;for(let h=s-1;h>=0;h--){const p=h*i+c;if(l.has(p))continue;const m=f*i+c;r[m]=n.cells[p],m!==p&&o.push({from:p,to:m}),f--}for(;f>=0;f--){const h=f*i+c;r[h]=Yf(t),a.push(h)}}return{board:{cols:i,rows:s,cells:r},moves:o,added:a}}function jf(n){const e=[],t=i=>{if(i===Wt.target)return e.length>=2;const s=e[e.length-1];for(let r=0;r<n.cells.length;r++){if(e.includes(r)||!$f(s,r,n.cols)||i+n.cells[r]>Wt.target)continue;e.push(r);const o=t(i+n.cells[r]);if(e.pop(),o)return!0}return!1};for(let i=0;i<n.cells.length;i++){e.push(i);const s=t(n.cells[i]);if(e.pop(),s)return!0}return!1}function Zf(n,e){let t=n;for(;!jf(t);)t=qf(n.cols,n.rows,e);return t}const Kl=[["#b48cff","#6c45c9"],["#ff9a6b","#d0503a"],["#ffd95a","#d79a1c"],["#6fe3b8","#1f9f7c"],["#ff8a8a","#cf4060"],["#8fc4ff","#3b6fd6"]],um=n=>Kl[(n-1)%Kl.length],ya='<svg viewBox="0 0 24 24"><defs><radialGradient id="m10-coin" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff6c8"/><stop offset=".55" stop-color="#ffd24d"/><stop offset="1" stop-color="#e8962a"/></radialGradient></defs><circle cx="12" cy="12" r="10.5" fill="url(#m10-coin)"/><circle cx="12" cy="12" r="7" fill="none" stroke="#fff3" stroke-width="1.6"/><ellipse cx="9" cy="8" rx="3" ry="1.8" fill="#fff" opacity=".7"/></svg>',Mt={cell:44,hitRadius:19,popMs:320,fallMs:320,coinMs:620,lowTime:.17,openMs:450},dm=`
.m10 { position:absolute; inset:0; z-index:25; display:flex; align-items:center; justify-content:center; background:#05040acc;
  -webkit-backdrop-filter:blur(8px); backdrop-filter:blur(8px); opacity:0; transition:opacity .35s; touch-action:none;
  user-select:none; -webkit-user-select:none; font-family:-apple-system, "Apple SD Gothic Neo", sans-serif }
.m10.on { opacity:1 }
.m10-card { position:relative; width:calc(284 * var(--u)); padding:calc(12 * var(--u)) calc(10 * var(--u)); border-radius:calc(26 * var(--u));
  background:rgba(28,24,40,.92); border:1px solid #ffffff1c; transform:translateY(calc(30 * var(--u))) scale(.96);
  transition:transform .5s cubic-bezier(.16,1,.3,1) }
.m10.on .m10-card { transform:none }
.m10-head { display:flex; align-items:center; gap:calc(8 * var(--u)); height:calc(30 * var(--u)); padding:0 calc(4 * var(--u)) 0 calc(2 * var(--u)) }
.m10-pill { display:flex; align-items:center; gap:calc(5 * var(--u)); padding:calc(2 * var(--u)) calc(10 * var(--u)) calc(2 * var(--u)) calc(3 * var(--u));
  border-radius:99px; background:#ffd76a14; border:1px solid #ffd76a40 }
.m10-pill svg { width:calc(20 * var(--u)); height:calc(20 * var(--u)); filter:drop-shadow(0 0 6px #ffcf4d88) }
.m10-pill span { font:800 calc(15 * var(--u))/1 -apple-system, sans-serif; color:#ffe7a3; min-width:calc(24 * var(--u)); font-variant-numeric:tabular-nums }
.m10-time { flex:1; height:calc(8 * var(--u)); border-radius:99px; background:#ffffff10; overflow:hidden }
.m10-time i { display:block; height:100%; border-radius:99px; background:linear-gradient(90deg,#7ee8c8,#c79bff); transform-origin:left }
.m10-time.low i { background:linear-gradient(90deg,#ff7a7a,#ffb36b) }
.m10-x { width:calc(28 * var(--u)); height:calc(28 * var(--u)); border-radius:99px; border:0; background:#ffffff12; display:flex; align-items:center; justify-content:center; cursor:pointer }
.m10-x svg { width:calc(12 * var(--u)); height:calc(12 * var(--u)) }
.m10-area { position:relative; margin:calc(8 * var(--u)) auto 0; width:calc(${Wt.cols*Mt.cell} * var(--u)); height:calc(${Wt.rows*Mt.cell} * var(--u)) }
.m10-board { position:absolute; inset:0; overflow:hidden; touch-action:none }
.m10-fx { position:absolute; inset:0; pointer-events:none; overflow:visible }
.m10-b { position:absolute; width:calc(40 * var(--u)); height:calc(40 * var(--u)); margin:calc(2 * var(--u)); border-radius:50%;
  display:flex; align-items:center; justify-content:center; font:800 calc(18 * var(--u))/1 -apple-system, sans-serif; color:#fff;
  text-shadow:0 1px 3px #0008; will-change:transform;
  transition:transform .25s cubic-bezier(.3,1.6,.5,1), top ${Mt.fallMs}ms cubic-bezier(.5,0,.6,1.3), opacity .25s, box-shadow .2s;
  background:radial-gradient(circle at 34% 30%, #ffffffcc 0 9%, transparent 10%), radial-gradient(circle at 66% 74%, #ffffff40 0 5%, transparent 6%),
    radial-gradient(circle at 50% 55%, var(--c) 0 55%, var(--d) 100%);
  box-shadow:0 0 calc(10 * var(--u)) var(--c), inset 0 -4px 8px #0003 }
.m10-b.sel { transform:scale(1.14); box-shadow:0 0 0 2px #fff, 0 0 calc(18 * var(--u)) var(--c) }
.m10-b.ten { transform:scale(1.14); box-shadow:0 0 0 2px #ffe08a, 0 0 calc(22 * var(--u)) #ffcf4d }
.m10-b.pop { transform:scale(1.7); opacity:0; transition:transform ${Mt.popMs}ms ease-out, opacity ${Mt.popMs}ms }
.m10-b.nope { animation:m10-nope .32s }
@keyframes m10-nope { 25% { translate:-4px 0 } 50% { translate:4px 0 } 75% { translate:-2px 0 } }
.m10-line { position:absolute; inset:0; width:100%; height:100%; overflow:visible }
.m10-line polyline { fill:none; stroke:#ffffffcc; stroke-width:calc(5 * var(--u)); stroke-linecap:round; stroke-linejoin:round }
.m10-sum { position:absolute; min-width:calc(38 * var(--u)); height:calc(30 * var(--u)); padding:0 calc(8 * var(--u)); border-radius:99px; background:#fff;
  color:#2a1f3d; font:900 calc(17 * var(--u))/1 -apple-system, sans-serif; display:none; align-items:center; justify-content:center;
  transform:translate(-50%,-140%); box-shadow:0 4px 14px #0007 }
.m10-sum.on { display:flex }
.m10-sum.ten { background:#ffe08a }
.m10-sum.over { background:#ff9a9a }
.m10-plus { position:absolute; font:900 calc(18 * var(--u))/1 -apple-system, sans-serif; color:#ffe08a; text-shadow:0 0 8px #ffcf4d; transform:translateX(-50%) }
.m10-spark { position:absolute; width:calc(6 * var(--u)); height:calc(6 * var(--u)); border-radius:99px }
.m10-flycoin { position:absolute; width:calc(18 * var(--u)); height:calc(18 * var(--u)); pointer-events:none; z-index:3 }
.m10-end { position:absolute; inset:0; border-radius:calc(26 * var(--u)); background:#140f22e6; display:flex; flex-direction:column;
  align-items:center; justify-content:center; gap:calc(14 * var(--u)); opacity:0; pointer-events:none; transition:opacity .3s }
.m10-end.on { opacity:1; pointer-events:auto }
.m10-total { display:flex; align-items:center; gap:calc(10 * var(--u)) }
.m10-total svg { width:calc(52 * var(--u)); height:calc(52 * var(--u)); filter:drop-shadow(0 0 14px #ffcf4d) }
.m10-total span { font:900 calc(44 * var(--u))/1 -apple-system, sans-serif; color:#ffe7a3 }
.m10-ok { width:calc(64 * var(--u)); height:calc(64 * var(--u)); border-radius:99px; border:0; background:#7ee8c8; color:#0b2a22;
  font:900 calc(30 * var(--u))/1 -apple-system, sans-serif; cursor:pointer }
`;function pm(n,e){if(!document.getElementById("m10-style")){const te=document.createElement("style");te.id="m10-style",te.textContent=dm,document.head.append(te)}const t=document.createElement("div");t.className="m10",t.innerHTML=`
    <div class="m10-card">
      <div class="m10-head">
        <div class="m10-pill">${ya}<span>0</span></div>
        <div class="m10-time"><i></i></div>
        <button class="m10-x"><svg viewBox="0 0 12 12"><path d="M2 2 L10 10 M10 2 L2 10" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg></button>
      </div>
      <div class="m10-area">
        <div class="m10-board"></div>
        <div class="m10-fx"><svg class="m10-line"><polyline/></svg><div class="m10-sum"></div></div>
      </div>
      <div class="m10-end"><div class="m10-total">${ya}<span>0</span></div><button class="m10-ok">O</button></div>
    </div>`;const i=n.clientWidth/300;t.style.setProperty("--u",`${i}px`),n.append(t);const s=te=>t.querySelector(te),r=s(".m10-card"),o=s(".m10-board"),a=s(".m10-fx"),l=s("polyline"),c=s(".m10-sum"),f=s(".m10-pill span"),h=s(".m10-time"),p=s(".m10-time i"),m=s(".m10-end");t.addEventListener("pointerdown",te=>te.stopPropagation());const _=()=>o.clientWidth/Wt.cols;let y=om(Math.random),u=[],d=0,S=!1,x=0,E=!1;function C(te,B){const q=document.createElement("div"),oe=y.cells[te],[le,U]=um(oe);return q.className="m10-b",q.style.setProperty("--c",le),q.style.setProperty("--d",U),q.textContent=String(oe),q.style.left=`${te%y.cols*Mt.cell*i}px`,q.style.top=`${B??Math.floor(te/y.cols)*Mt.cell*i}px`,o.append(q),q}const w=(te,B)=>{te.style.top=`${Math.floor(B/y.cols)*Mt.cell*i}px`};function A(){o.replaceChildren(),u=y.cells.map((te,B)=>C(B))}A();let D=[],z=null;const v=te=>{const B=o.getBoundingClientRect();return{x:te.clientX-B.left,y:te.clientY-B.top}},M=te=>({x:(te%y.cols+.5)*_(),y:(Math.floor(te/y.cols)+.5)*_()});function I(te){const B=Math.floor(te.x/_()),q=Math.floor(te.y/_());if(B<0||B>=y.cols||q<0||q>=y.rows)return null;const oe=q*y.cols+B,le=M(oe);return(te.x-le.x)**2+(te.y-le.y)**2<(Mt.hitRadius*i)**2?oe:null}function P(te){const B=Kf(y,D),q=B===Wt.target;u.forEach((le,U)=>{le.classList.toggle("sel",!q&&D.includes(U)),le.classList.toggle("ten",q&&D.includes(U))});const oe=D.map(le=>{const U=M(le);return`${U.x},${U.y}`});te&&D.length&&oe.push(`${te.x},${te.y}`),l.setAttribute("points",oe.join(" ")),c.classList.toggle("on",D.length>0&&!!te),c.classList.toggle("ten",q),c.classList.toggle("over",B>Wt.target),c.textContent=String(B),te&&(c.style.left=`${te.x}px`,c.style.top=`${te.y}px`)}function H(te){const B=I(te);B!==null&&(D.length>=2&&D[D.length-2]===B?D.pop():lm(y,D,B)&&D.push(B)),P(te)}o.addEventListener("pointerdown",te=>{!S||z!==null||(z=te.pointerId,o.setPointerCapture(te.pointerId),D=[],H(v(te)))}),o.addEventListener("pointermove",te=>{te.pointerId===z&&H(v(te))});const Q=te=>{if(te.pointerId!==z)return;z=null;const B=D;D=[],P(),S&&te.type==="pointerup"&&cm(y,B)?N(B):B.length>=2&&B.forEach(q=>{const oe=u[q];oe.classList.remove("nope"),oe.offsetWidth,oe.classList.add("nope")})};o.addEventListener("pointerup",Q),o.addEventListener("pointercancel",Q);function N(te){const B=fm(te),q=te.map(M).reduce((U,ee)=>({x:U.x+ee.x/te.length,y:U.y+ee.y/te.length}),{x:0,y:0});for(const U of te){const ee=u[U];ee.classList.add("pop"),K(M(U),ee.style.getPropertyValue("--c")),setTimeout(()=>ee.remove(),Mt.popMs)}F(q,B),fe(q,B);const oe=hm(y,te,Math.random),le=u;y=oe.board,u=[];for(const U of oe.moves)u[U.to]=le[U.from];le.forEach((U,ee)=>{!te.includes(ee)&&!oe.moves.some(ue=>ue.from===ee)&&(u[ee]=U)});for(const U of new Set(oe.added.map(ee=>ee%y.cols))){const ee=oe.added.filter(ue=>ue%y.cols===U).sort((ue,ge)=>ue-ge);ee.forEach((ue,ge)=>{u[ue]=C(ue,(ge-ee.length)*Mt.cell*i)})}o.offsetWidth,setTimeout(()=>{oe.moves.forEach(U=>w(u[U.to],U.to)),oe.added.forEach(U=>w(u[U],U))},Mt.popMs*.6),jf(y)||setTimeout(()=>{y=Zf(y,Math.random),A()},Mt.popMs+Mt.fallMs)}function K(te,B){for(let q=0;q<7;q++){const oe=document.createElement("div");oe.className="m10-spark",oe.style.cssText=`left:${te.x-3*i}px;top:${te.y-3*i}px;background:${B};box-shadow:0 0 8px ${B}`,a.append(oe);const le=Math.random()*Math.PI*2,U=(18+Math.random()*22)*i;oe.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:`translate(${Math.cos(le)*U}px,${Math.sin(le)*U}px) scale(.3)`,opacity:0}],{duration:480,easing:"cubic-bezier(.2,.8,.4,1)"}).onfinish=()=>oe.remove()}}function F(te,B){const q=document.createElement("div");q.className="m10-plus",q.textContent=`+${B}`,q.style.left=`${te.x}px`,q.style.top=`${te.y-10*i}px`,a.append(q),q.animate([{translate:"0 0",opacity:1},{translate:`0 ${-46*i}px`,opacity:0}],{duration:900,easing:"ease-out"}).onfinish=()=>q.remove()}function fe(te,B){const q=r.getBoundingClientRect(),oe=o.getBoundingClientRect(),le=f.getBoundingClientRect(),U=oe.left-q.left+te.x,ee=oe.top-q.top+te.y,ue=le.left-q.left-10*i,ge=le.top-q.top;for(let be=0;be<Math.min(B,5);be++){const L=document.createElement("div");L.className="m10-flycoin",L.innerHTML=ya,L.style.left=`${U-9*i}px`,L.style.top=`${ee-9*i}px`,r.append(L);const Ke=(U+ue)/2+(Math.random()-.5)*60*i,Le=Math.min(ee,ge)-40*i;L.animate([{transform:"translate(0,0)"},{transform:`translate(${Ke-U}px,${Le-ee}px)`,offset:.45},{transform:`translate(${ue-U}px,${ge-ee}px) scale(.8)`}],{duration:Mt.coinMs,delay:be*70,easing:"cubic-bezier(.4,0,.6,1)",fill:"both"}).onfinish=()=>L.remove()}d+=B,setTimeout(()=>{f.textContent=String(d),f.parentElement.animate([{transform:"scale(1.18)"},{transform:"scale(1)"}],260)},Mt.coinMs)}function ne(te){if(!S)return;const B=Math.max(0,x-te)/Wt.roundMs;if(p.style.transform=`scaleX(${B})`,h.classList.toggle("low",B<Mt.lowTime),B<=0){re();return}requestAnimationFrame(ne)}function re(){S=!1,z=null,D=[],P(),s(".m10-total span").textContent=String(d),setTimeout(()=>m.classList.add("on"),500)}function Ee(){E||(E=!0,S=!1,t.classList.remove("on"),setTimeout(()=>{t.remove(),e(d)},350))}s(".m10-x").addEventListener("click",Ee),s(".m10-ok").addEventListener("click",Ee),requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add("on"))),setTimeout(()=>{E||(S=!0,x=performance.now()+Wt.roundMs,requestAnimationFrame(ne))},Mt.openMs)}const mm=Object.assign({"../../../assets/food/plankton/clear/plankton_cloud_sunset.webp":Qp,"../../../assets/food/plankton/clear/plankton_crown_lemon.webp":em,"../../../assets/food/plankton/clear/plankton_flower_lavender.webp":tm,"../../../assets/food/plankton/clear/plankton_layer_rainbow.webp":nm,"../../../assets/food/plankton/clear/plankton_shell_coral.webp":im,"../../../assets/food/plankton/clear/plankton_star_mint.webp":sm});function Qs(n){const e=Object.entries(mm).find(([t])=>t.split("/").pop().startsWith(`${n}_`))?.[1];if(!e)throw new Error(`Missing food picture: ${n}`);return e}const Ma=6,er='<svg viewBox="0 0 24 24"><defs><radialGradient id="feed-coin" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff6c8"/><stop offset=".55" stop-color="#ffd24d"/><stop offset="1" stop-color="#e8962a"/></radialGradient></defs><circle cx="12" cy="12" r="10.5" fill="url(#feed-coin)"/><circle cx="12" cy="12" r="7" fill="none" stroke="#fff3" stroke-width="1.6"/><ellipse cx="9" cy="8" rx="3" ry="1.8" fill="#fff" opacity=".7"/></svg>',rt={flyMs:560,flyRise:.32,flySpin:220,flyEndScale:.55,swallowCarry:.5,bounceMs:750,flickSpeed:.45,putBackPx:50,holdScale:1.06,swipePx:25,tapPx:6,tapMs:250,gameOpenMs:300,countMs:700},gm=`
/* no z-index on the layer itself: each piece sits above the canvases on its own */
.feed { position:absolute; inset:0; pointer-events:none; user-select:none; -webkit-user-select:none }
.feed > * { pointer-events:auto; touch-action:none; z-index:5 }
.feed-handle { position:absolute; left:0; right:0; bottom:0; height:calc(84 * var(--u)); display:flex; flex-direction:column;
  align-items:center; justify-content:flex-end; padding-bottom:calc(18 * var(--u) + env(safe-area-inset-bottom)); gap:calc(4 * var(--u));
  cursor:grab; transition:opacity .3s ease }
.feed-handle svg { width:calc(26 * var(--u)); height:calc(14 * var(--u)); animation:feed-nudge 1.6s ease-in-out infinite }
.feed-handle i { width:calc(44 * var(--u)); height:calc(5 * var(--u)); border-radius:99px; background:#ffffff66 }
@keyframes feed-nudge { 0%,100% { transform:translateY(0); opacity:.5 } 50% { transform:translateY(calc(-5 * var(--u))); opacity:1 } }
.feed .off { opacity:0; pointer-events:none }
/* leaving: starts slow and speeds away; coming in: arrives fast and settles slowly */
.feed-sheet { position:absolute; left:calc(8 * var(--u)); right:calc(8 * var(--u)); bottom:calc(8 * var(--u) + env(safe-area-inset-bottom));
  border-radius:calc(24 * var(--u)); background:rgba(28,24,40,.86); border:1px solid #ffffff1c;
  -webkit-backdrop-filter:blur(14px); backdrop-filter:blur(14px); padding:calc(10 * var(--u)) 0 calc(14 * var(--u)); overflow:hidden;
  transform:translateY(calc(100% + 40px)); transition:transform .42s cubic-bezier(.45,0,.75,.35) }
.feed-sheet.open { transform:none; transition:transform .55s cubic-bezier(.16,1,.3,1) }
.feed-grab { height:calc(16 * var(--u)); display:flex; justify-content:center; align-items:center; cursor:grab }
.feed-grab i { width:calc(40 * var(--u)); height:calc(5 * var(--u)); border-radius:99px; background:#ffffff55 }
.feed-dots { display:flex; justify-content:center; align-items:center; gap:calc(6 * var(--u)); height:calc(14 * var(--u)) }
.feed-dots b { width:calc(6 * var(--u)); height:calc(6 * var(--u)); border-radius:99px; background:#ffffff40; transition:width .3s, background .3s }
.feed-dots b.on { width:calc(16 * var(--u)); background:#fff }
.feed-track { display:flex; width:300%; transition:transform .45s cubic-bezier(.22,1,.36,1); touch-action:none }
.feed-track.dragging { transition:none }
.feed-foods { width:calc(100% / 3); padding:calc(4 * var(--u)) calc(14 * var(--u)) 0; display:grid; grid-template-columns:repeat(3,1fr); gap:calc(8 * var(--u)) }
.feed-shop .feed-food { height:calc(86 * var(--u)); flex-direction:column; justify-content:flex-start; padding-top:calc(4 * var(--u));
  background:#ffd76a0f; border-color:#ffd76a26 }
.feed-shop .feed-food img { width:calc(52 * var(--u)); height:calc(52 * var(--u)) }
.feed-price { display:flex; align-items:center; gap:calc(3 * var(--u)); font:700 calc(12 * var(--u))/1 -apple-system, sans-serif; color:#ffe08a }
.feed-price svg { width:calc(13 * var(--u)); height:calc(13 * var(--u)) }
.feed-shop .feed-food.poor { opacity:.45 }
.feed-shake { animation:feed-shake .35s }
@keyframes feed-shake { 20% { translate:-5px 0 } 40% { translate:5px 0 } 60% { translate:-3px 0 } 80% { translate:3px 0 } }
.feed-coin-fly { position:absolute; width:calc(18 * var(--u)); height:calc(18 * var(--u)); pointer-events:none; z-index:9 }
.feed-plus { position:absolute; font:800 calc(13 * var(--u))/1 -apple-system, sans-serif; color:#fff; pointer-events:none; text-shadow:0 1px 3px #000; z-index:9 }
.feed-ask { position:absolute; inset:0; z-index:20; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,.45);
  opacity:0; pointer-events:none; transition:opacity .25s }
.feed-ask.on { opacity:1; pointer-events:auto }
.feed-ask-box { width:calc(220 * var(--u)); padding:calc(18 * var(--u)) calc(16 * var(--u)) calc(16 * var(--u)); border-radius:calc(22 * var(--u));
  background:rgba(36,30,52,.96); border:1px solid #ffffff22; box-shadow:0 12px 40px #000a; display:flex; flex-direction:column;
  align-items:center; gap:calc(8 * var(--u)); transform:scale(.85); transition:transform .35s cubic-bezier(.34,1.5,.64,1) }
.feed-ask.on .feed-ask-box { transform:scale(1) }
.feed-ask img { width:calc(76 * var(--u)); height:calc(76 * var(--u)) }
.feed-ask-q { font:700 calc(15 * var(--u))/1.3 -apple-system, "Apple SD Gothic Neo", sans-serif; color:#fff; display:flex; align-items:center; gap:calc(4 * var(--u)) }
.feed-ask-q svg { width:calc(16 * var(--u)); height:calc(16 * var(--u)) }
.feed-ask-q b { color:#ffe08a }
.feed-ask-btns { display:flex; gap:calc(12 * var(--u)); margin-top:calc(6 * var(--u)) }
.feed-ask button { width:calc(64 * var(--u)); height:calc(48 * var(--u)); border-radius:calc(16 * var(--u)); border:0; color:#fff;
  font:800 calc(24 * var(--u))/1 -apple-system, sans-serif; cursor:pointer }
.feed-ask .yes { background:linear-gradient(180deg,#7ee0a8,#38b878); box-shadow:0 3px 0 #23824f }
.feed-ask .no { background:linear-gradient(180deg,#ff9aa8,#ef5a72); box-shadow:0 3px 0 #b33a4f }
.feed-ask button:active { transform:translateY(2px); box-shadow:none }
/* the game page: one wide card with a looping 3 + 7 = 10 picture and a play button */
.feed-gamecard { grid-column:1 / -1; position:relative; height:calc(160 * var(--u)); border-radius:calc(18 * var(--u)); overflow:hidden; cursor:pointer;
  background:radial-gradient(circle at 50% 120%, #7ee8c826, transparent 70%), #b48cff12; border:1px solid #c79bff30 }
.feed-gamecard:active { transform:scale(.98) }
.feed-gamecard * { pointer-events:none }
.feed-gdemo { position:absolute; left:50%; top:calc(32 * var(--u)); width:0; height:0 }
.feed-jb { position:absolute; top:calc(-20 * var(--u)); width:calc(40 * var(--u)); height:calc(40 * var(--u)); border-radius:50%; display:flex;
  align-items:center; justify-content:center; font:800 calc(18 * var(--u))/1 -apple-system, sans-serif; color:#fff; text-shadow:0 1px 3px #0008;
  background:radial-gradient(circle at 34% 30%, #ffffffcc 0 9%, transparent 10%), radial-gradient(circle at 50% 55%, var(--c) 0 55%, var(--d) 100%);
  box-shadow:0 0 calc(10 * var(--u)) var(--c) }
.feed-jb.a { left:calc(-56 * var(--u)); --c:#b48cff; --d:#6c45c9; animation:feed-g-ab 3.1s infinite }
.feed-jb.b { left:calc(16 * var(--u)); --c:#6fe3b8; --d:#1f9f7c; animation:feed-g-ab 3.1s infinite }
.feed-jb.t { left:calc(-20 * var(--u)); --c:#ffe08a; --d:#e8962a; animation:feed-g-ten 3.1s infinite }
.feed-gline { position:absolute; left:calc(-36 * var(--u)); top:calc(-2.5 * var(--u)); width:calc(72 * var(--u)); height:calc(5 * var(--u));
  border-radius:99px; background:#fff; transform-origin:left; animation:feed-g-line 3.1s infinite }
@keyframes feed-g-ab { 0% { opacity:0; transform:scale(.6) } 10%, 45% { opacity:1; transform:scale(1) } 54%, 100% { opacity:0; transform:scale(1.5) } }
@keyframes feed-g-line { 0%, 19% { opacity:1; transform:scaleX(0) } 35%, 45% { opacity:1; transform:scaleX(1) } 50%, 100% { opacity:0; transform:scaleX(1) } }
@keyframes feed-g-ten { 0%, 48% { opacity:0; transform:scale(.4) } 56% { opacity:1; transform:scale(1.15) } 62%, 84% { opacity:1; transform:scale(1) } 94%, 100% { opacity:0; transform:scale(1) } }
.feed-gplay { position:absolute; left:50%; bottom:calc(16 * var(--u)); width:calc(58 * var(--u)); height:calc(58 * var(--u)); margin-left:calc(-29 * var(--u));
  border-radius:99px; display:flex; align-items:center; justify-content:center; box-shadow:0 0 calc(24 * var(--u)) #c79bff88;
  background:radial-gradient(circle at 35% 30%, #fff 0 8%, transparent 9%), radial-gradient(circle,#c79bff,#7a4fd1); animation:feed-breathe 1.8s ease-in-out infinite }
.feed-gplay svg { width:calc(22 * var(--u)); height:calc(22 * var(--u)); margin-left:calc(4 * var(--u)) }
@keyframes feed-breathe { 50% { transform:scale(1.07) } }
.feed-sheet:not(.open) .feed-gamecard * { animation-play-state:paused }
.feed-food { position:relative; height:calc(76 * var(--u)); border-radius:calc(16 * var(--u)); background:#ffffff0d; border:1px solid #ffffff12;
  display:flex; align-items:center; justify-content:center; cursor:pointer }
.feed-food:active { transform:scale(.95) }
.feed-food img { width:calc(62 * var(--u)); height:calc(62 * var(--u)); pointer-events:none }
.feed-food b { position:absolute; right:calc(7 * var(--u)); bottom:calc(4 * var(--u)); font:600 calc(12 * var(--u))/1 -apple-system, sans-serif; color:#fff; text-shadow:0 1px 2px #000 }
.feed-food.empty img { opacity:.25; filter:grayscale(1) }
.feed-food.empty b { opacity:.4 }
.feed-held { position:absolute; left:50%; bottom:calc(46 * var(--u) + env(safe-area-inset-bottom)); width:calc(156 * var(--u)); height:calc(156 * var(--u));
  margin-left:calc(-78 * var(--u)); transform:scale(0); transition:transform .45s cubic-bezier(.34,1.4,.64,1); cursor:grab; will-change:transform }
.feed-held.show { transform:scale(1) }
.feed-held.grabbed { transition:none }
.feed-held.idle { animation:feed-float 2.4s ease-in-out infinite }
@keyframes feed-float { 0%,100% { translate:0 0 } 50% { translate:0 calc(-6 * var(--u)) } }
.feed-top { position:absolute; left:calc(40 * var(--u)); right:calc(40 * var(--u)); top:calc(19 * var(--u) + env(safe-area-inset-top));
  height:calc(28 * var(--u)); pointer-events:none;
  transform:translateY(calc(-60 * var(--u))); opacity:0;
  transition:transform .42s cubic-bezier(.45,0,.75,.35), opacity .42s cubic-bezier(.45,0,.75,.35) }
.feed-top.on { transform:none; opacity:1; transition:transform .6s cubic-bezier(.16,1,.3,1), opacity .4s ease-out }
.feed-bar, .feed-money { position:absolute; inset:0; transition:transform .45s cubic-bezier(.22,1,.36,1), opacity .3s }
.feed-bar { top:calc(3 * var(--u)); bottom:calc(3 * var(--u)); border-radius:99px; background:#ffffff0e; border:1px solid #ffffff1e; overflow:hidden }
.feed-money { display:flex; justify-content:center; align-items:center }
.feed-money > div { display:flex; align-items:center; gap:calc(6 * var(--u)); padding:calc(3 * var(--u)) calc(14 * var(--u)) calc(3 * var(--u)) calc(5 * var(--u));
  border-radius:99px; background:#ffd76a14; border:1px solid #ffd76a40 }
.feed-money svg { width:calc(22 * var(--u)); height:calc(22 * var(--u)); filter:drop-shadow(0 0 6px #ffcf4d88) }
.feed-money span { font:800 calc(16 * var(--u))/1 -apple-system, sans-serif; color:#ffe7a3; min-width:calc(34 * var(--u)); font-variant-numeric:tabular-nums }
.feed-money.poor span { color:#ff8a8a }
.feed-top.money .feed-bar { transform:translateX(calc(-30 * var(--u))); opacity:0 }
.feed-top.hunger .feed-money { transform:translateX(calc(30 * var(--u))); opacity:0 }
.feed-fill { position:absolute; left:0; top:0; bottom:0; border-radius:99px; background:linear-gradient(90deg,#c46bff,#ff5fb8 60%,#ff9bd2);
  box-shadow:0 0 14px #ff5fb8aa; transition:width .8s cubic-bezier(.22,1.2,.36,1) }
.feed-fill::after { content:''; position:absolute; inset:0; border-radius:99px;
  background-image:radial-gradient(circle,#fff 0 1px,transparent 1.5px),radial-gradient(circle,#ffe6f6 0 .8px,transparent 1.3px);
  background-size:14px 9px, 9px 13px; animation:feed-drift 3s linear infinite; opacity:.8 }
.feed-fill::before { content:''; position:absolute; left:6px; right:6px; top:18%; height:22%; border-radius:99px; background:#ffffff70; z-index:1 }
@keyframes feed-drift { from { background-position:0 0, 0 0 } to { background-position:28px -9px, -18px 13px } }
.feed-ticks { position:absolute; inset:0; display:flex; justify-content:space-evenly }
.feed-ticks i { width:1px; background:#00000030 }
`;function jl(n,e){let t=null;n.addEventListener("pointerdown",i=>{i.stopPropagation(),i.preventDefault(),t=i.clientY,n.setPointerCapture(i.pointerId)}),n.addEventListener("pointerup",i=>{if(i.stopPropagation(),t===null)return;const s=i.clientY-t;t=null,s<-25?e.up?.():s>rt.swipePx?e.down?.():Math.abs(s)<=rt.tapPx&&e.tap?.()}),n.addEventListener("pointercancel",()=>{t=null})}function _m(n,e,t,i,s,r,o,a){const l=[],f=r/o-1;for(let h=0;h<=24;h++){const p=h/24,m=Ad(p),_=n+(t-n)*m,y=e+(i-e)*m-4*s*m*(1-m),u=r/(1+f*m);l.push({transform:`translate(${_}px, ${y}px) scale(${u}) rotate(${a*m}deg)`,offset:p})}return l}function vm(n,e){if(!document.getElementById("feed-style")){const U=document.createElement("style");U.id="feed-style",U.textContent=gm,document.head.append(U)}const t=document.createElement("div");t.className="feed",t.innerHTML=`
    <div class="feed-top hunger">
      <div class="feed-bar"><div class="feed-fill"></div><div class="feed-ticks">${"<i></i>".repeat(Ma-1)}</div></div>
      <div class="feed-money"><div>${er}<span></span></div></div>
    </div>
    <img class="feed-held" alt="" draggable="false">
    <div class="feed-handle"><svg viewBox="0 0 26 14"><path d="M3 11 L13 3 L23 11" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><i></i></div>
    <div class="feed-sheet"><div class="feed-grab"><i></i></div><div class="feed-dots"><b class="on"></b><b></b><b></b></div>
      <div class="feed-track">
        <div class="feed-foods feed-eat">${Es.map(U=>`<div class="feed-food" data-id="${U.id}"><img src="${Qs(U.id)}" alt="${U.name}" draggable="false"><b></b></div>`).join("")}</div>
        <div class="feed-foods feed-shop">${Es.map(U=>`<div class="feed-food" data-id="${U.id}"><img src="${Qs(U.id)}" alt="${U.name}" draggable="false"><div class="feed-price">${er}${Wi}</div></div>`).join("")}</div>
        <div class="feed-foods feed-game"><div class="feed-gamecard">
          <div class="feed-gdemo"><div class="feed-gline"></div><div class="feed-jb a">3</div><div class="feed-jb b">7</div><div class="feed-jb t">10</div></div>
          <div class="feed-gplay"><svg viewBox="0 0 30 30"><path d="M6 3 L27 15 L6 27 Z" fill="#fff"/></svg></div>
        </div></div>
      </div>
    </div>
    <div class="feed-ask"><div class="feed-ask-box"><img alt="" draggable="false"><div class="feed-ask-q">${er}<b>${Wi}</b>에 구매하시겠습니까?</div>
      <div class="feed-ask-btns"><button class="yes">O</button><button class="no">X</button></div></div></div>`,n.append(t);const i=()=>t.style.setProperty("--u",`${n.clientWidth/300}px`);i(),new ResizeObserver(i).observe(n);const s=U=>t.querySelector(U),r=s(".feed-top"),o=s(".feed-bar"),a=s(".feed-fill"),l=s(".feed-held"),c=s(".feed-money"),f=s(".feed-money span"),h=s(".feed-handle"),p=s(".feed-sheet"),m=s(".feed-track"),_=s(".feed-ask"),y=[...t.querySelectorAll(".feed-dots b")],u=[...t.querySelectorAll(".feed-eat .feed-food")],d=[...t.querySelectorAll(".feed-shop .feed-food")],S=s(".feed-gamecard");let x={phase:"closed",held:null,page:0},E=-1,C=!1;const w=new Map;function A(){const U=e.getState();U.hunger!==E&&(E>=0&&U.hunger>E&&o.animate([{transform:"scaleY(1)"},{transform:"scaleY(1.35)"},{transform:"scaleY(.92)"},{transform:"scaleY(1)"}],{duration:600,easing:"ease-out"}),a.style.width=`${100*U.hunger/Ma}%`,E=U.hunger);for(const ee of u){const ue=U.inventory[ee.dataset.id]??0;w.get(ee.dataset.id)!==ue&&(w.set(ee.dataset.id,ue),ee.querySelector("b").textContent=String(ue),ee.classList.toggle("empty",ue===0))}C||(f.textContent=String(U.gotchiPoints)),h.classList.toggle("off",x.phase!=="closed"||U.isAsleep);for(const ee of d)ee.classList.toggle("poor",U.gotchiPoints<Wi)}function D(){p.classList.toggle("open",x.phase==="sheet"||x.phase==="asking"),h.classList.toggle("off",x.phase!=="closed"||e.getState().isAsleep),r.classList.toggle("on",am(x)),r.classList.toggle("money",$l(x)==="money"),r.classList.toggle("hunger",$l(x)==="hunger"),m.style.transform=`translateX(${-100/3*x.page}%)`,y.forEach((U,ee)=>U.classList.toggle("on",ee===x.page)),_.classList.toggle("on",x.phase==="asking")}function z(U){const ee=rm(x,U);return ee===x?!1:(x=ee,D(),!0)}const v=()=>!e.getState().isAsleep&&z({type:"handleUp"});jl(h,{up:v,tap:v}),jl(s(".feed-grab"),{down:()=>z({type:"sheetDown"}),tap:()=>z({type:"sheetDown"})});function M(U){z({type:"pick",id:U,count:e.getState().inventory[U]??0})&&(l.src=Qs(U),l.style.transform="",l.style.visibility="",l.classList.add("show"),setTimeout(()=>{x.phase==="holding"&&l.classList.add("idle")},450))}function I(U){const ee=U.dataset.id;if(z({type:"ask",id:ee,affordable:e.getState().gotchiPoints>=Wi})){_.querySelector("img").src=Qs(ee);return}x.phase!=="sheet"||x.page!==1||(U.classList.remove("feed-shake"),U.offsetWidth,U.classList.add("feed-shake"),c.classList.add("poor"),setTimeout(()=>c.classList.remove("poor"),500))}let P=null;m.addEventListener("pointerdown",U=>{U.stopPropagation(),U.preventDefault(),!(x.phase!=="sheet"||P)&&(P={id:U.pointerId,x0:U.clientX,y0:U.clientY,dx:0,sideways:!1},m.setPointerCapture(U.pointerId))}),m.addEventListener("pointermove",U=>{if(!P||U.pointerId!==P.id||(P.dx=U.clientX-P.x0,!P.sideways&&Math.abs(P.dx)>8&&Math.abs(P.dx)>Math.abs(U.clientY-P.y0)&&(P.sideways=!0),!P.sideways))return;const ee=p.clientWidth;let ue=-x.page*ee+P.dx;ue>0&&(ue*=.3),ue<-2*ee&&(ue=-2*ee+(ue+2*ee)*.3),m.classList.add("dragging"),m.style.transform=`translateX(${ue}px)`});const H=U=>{if(!P||U.pointerId!==P.id)return;U.stopPropagation();const ee=P;P=null,m.classList.remove("dragging");const ue=U.clientX-ee.x0,ge=U.clientY-ee.y0;if(ee.sideways||Math.abs(ue)>rt.swipePx&&Math.abs(ue)>Math.abs(ge)){const Ke=Math.max(0,Math.min(2,x.page+(ue<-40?1:ue>40?-1:0)));z({type:"page",page:Ke})||D();return}if(D(),ge>rt.swipePx){z({type:"sheetDown"});return}if(Math.abs(ue)>rt.tapPx||Math.abs(ge)>rt.tapPx||U.type==="pointercancel")return;const be=document.elementFromPoint(U.clientX,U.clientY);if(x.page===2&&be?.closest(".feed-gamecard")===S){Q();return}const L=be?.closest(".feed-food");L&&(x.page===0&&u.includes(L)?M(L.dataset.id):x.page===1&&d.includes(L)&&I(L))};m.addEventListener("pointerup",H),m.addEventListener("pointercancel",H);function Q(){z({type:"play"})&&setTimeout(()=>pm(n,U=>{const ee=e.getState().gotchiPoints;C=U>0,U>0&&e.earn(U),e.played(),z({type:"gameOver"}),U>0&&setTimeout(()=>N(ee,e.getState().gotchiPoints),rt.gameOpenMs*2)}),rt.gameOpenMs)}function N(U,ee){const ue=performance.now();c.animate([{transform:"scale(1)"},{transform:"scale(1.18)",offset:.4},{transform:"scale(1)"}],{duration:350});const ge=be=>{const L=Math.min(1,(be-ue)/rt.countMs);f.textContent=String(Math.round(U+(ee-U)*L)),L<1?requestAnimationFrame(ge):(C=!1,A())};requestAnimationFrame(ge)}function K(U){const ee=t.getBoundingClientRect(),ue=c.querySelector("svg").getBoundingClientRect(),ge=U.getBoundingClientRect(),be=document.createElement("div");be.className="feed-coin-fly",be.innerHTML=er,be.style.left=`${ue.left-ee.left}px`,be.style.top=`${ue.top-ee.top}px`,t.append(be);const L=ge.left+ge.width/2-ue.left-ue.width/2,Ke=ge.top+ge.height/2-ue.top-ue.height/2;be.animate([{transform:"translate(0, 0) scale(1)"},{transform:`translate(${L*.5}px, ${Ke*.5-60}px) scale(1.2)`,offset:.5},{transform:`translate(${L}px, ${Ke}px) scale(.6)`,opacity:.6}],{duration:520,easing:"cubic-bezier(.3,.6,.4,1)"}).onfinish=()=>{be.remove(),U.animate([{transform:"scale(1)"},{transform:"scale(1.08)"},{transform:"scale(1)"}],{duration:260});const Le=document.createElement("div");Le.className="feed-plus",Le.textContent="+1",Le.style.left=`${ge.right-ee.left-26}px`,Le.style.top=`${ge.top-ee.top+4}px`,t.append(Le),Le.animate([{transform:"translateY(0)",opacity:1},{transform:"translateY(-22px)",opacity:0}],{duration:700,easing:"ease-out"}).onfinish=()=>Le.remove()},c.animate([{transform:"scale(1)"},{transform:"scale(1.18)",offset:.4},{transform:"scale(1)"}],{duration:350})}const F=(U,ee)=>{const ue=_.querySelector(U);ue.addEventListener("pointerdown",ge=>ge.stopPropagation()),ue.addEventListener("click",ge=>{ge.stopPropagation(),ee()})};F(".yes",()=>{const U=x.held;!U||!z({type:"confirm"})||e.buy(U)&&(A(),K(d.find(ee=>ee.dataset.id===U)))}),F(".no",()=>z({type:"cancel"})),_.addEventListener("pointerdown",U=>U.stopPropagation()),_.addEventListener("click",U=>{U.target===_&&z({type:"cancel"})});function fe(){l.style.visibility="hidden",l.getAnimations().forEach(U=>U.cancel()),l.classList.remove("show","idle"),l.style.transform="",l.style.opacity=""}let ne=null,re={x:0,y:0};const Ee=(U,ee,ue)=>{l.style.transform=`translate(${U}px, ${ee}px) scale(${ue})`};l.addEventListener("pointerdown",U=>{U.stopPropagation(),U.preventDefault(),!(x.phase!=="holding"||ne)&&(l.getAnimations().forEach(ee=>ee.cancel()),l.classList.remove("idle"),l.classList.add("grabbed"),l.setPointerCapture(U.pointerId),ne={id:U.pointerId,x0:U.clientX,y0:U.clientY,t0:performance.now(),trail:[]},re={x:0,y:0},Ee(0,0,rt.holdScale))}),l.addEventListener("pointermove",U=>{if(!ne||U.pointerId!==ne.id)return;U.stopPropagation(),re={x:U.clientX-ne.x0,y:U.clientY-ne.y0},Ee(re.x,re.y,rt.holdScale);const ee=performance.now();for(ne.trail.push({t:ee,x:U.clientX,y:U.clientY});ne.trail.length>2&&ee-ne.trail[0].t>100;)ne.trail.shift()});const te=U=>{if(!ne||U.pointerId!==ne.id)return;U.stopPropagation();const ee=ne;ne=null,l.classList.remove("grabbed");const ue=performance.now(),ge=ee.trail[0],be=ge&&ue>ge.t?(ge.y-U.clientY)/(ue-ge.t):0,L=Math.hypot(re.x,re.y);be>rt.flickSpeed||L<=rt.tapPx&&ue-ee.t0<rt.tapMs?le():re.y>rt.putBackPx?q():B()};l.addEventListener("pointerup",te),l.addEventListener("pointercancel",te);function B(){l.animate([{transform:`translate(${re.x}px, ${re.y}px) scale(${rt.holdScale})`},{transform:"translate(0, 0) scale(1)"}],{duration:420,easing:"cubic-bezier(.34,1.5,.64,1)"}).onfinish=()=>{l.style.transform="",x.phase==="holding"&&l.classList.add("idle")},Ee(0,0,1)}function q(){z({type:"putBack"})&&(l.animate([{transform:`translate(${re.x}px, ${re.y}px) scale(${rt.holdScale})`,opacity:1},{transform:`translate(${re.x}px, ${re.y+80}px) scale(.4)`,opacity:0}],{duration:300,easing:"cubic-bezier(.45,0,.75,.35)"}).onfinish=fe,l.style.opacity="0")}function oe(){e.watch(null),fe(),z({type:"landed"})}function le(){const U=x.held;if(!U||!z({type:"throw"}))return;l.classList.remove("idle");const ee=l.offsetLeft+l.offsetWidth/2,ue=l.offsetTop+l.offsetHeight/2,ge=e.mouthCss(),be=ge.x-ee,L=ge.y-ue,Ke=rt.flyRise*n.clientHeight+Math.max(0,re.y-L)*.15,Le=rt.holdScale,Me=rt.flyEndScale;e.getState().hunger>=Ma||setTimeout(()=>{x.phase==="flying"&&e.chomp()},rt.flyMs-bs),e.watch(l);const je=l.animate(_m(re.x,re.y,be,L,Ke,Le,Me,rt.flySpin),{duration:rt.flyMs,easing:"linear",fill:"forwards"}),Fe=`translate(${be}px, ${L}px)`;je.onfinish=()=>{if(e.feed(U)){const T=Rd()/rt.flyMs*rt.swallowCarry*Rn.closeMs/1.7,g=be-re.x,R=L-re.y+4*Ke;l.animate([{transform:`${Fe} rotate(${rt.flySpin}deg) scale(${Me})`,opacity:1},{transform:`translate(${be+g*T}px, ${L+R*T}px) rotate(${rt.flySpin*(1+T)}deg) scale(${Me*.15})`,opacity:0}],{duration:Rn.closeMs,easing:"cubic-bezier(0,0,.58,1)",fill:"forwards"}).onfinish=()=>{e.bite(),A(),oe()}}else{e.shake();const T=[];for(let g=0;g<=16;g++){const R=g/16;T.push({transform:`translate(${be+110*R}px, ${L-220*R+620*R*R}px) scale(${Me}) rotate(${rt.flySpin+300*R}deg)`,opacity:R<.6?1:1-(R-.6)/.4,offset:R})}l.animate(T,{duration:rt.bounceMs,easing:"linear",fill:"forwards"}).onfinish=oe}}}return A(),D(),{refresh:A}}function Zl(n){const e=n*n,t=e*n;return[(-t+2*e-n)/2,(3*t-5*e+2)/2,(-3*t+4*e+n)/2,(t-e)/2]}function tr(n,e,t,i,s){const r=e+1,o=e*i+1,a=(l,c,f)=>l<0?2*a(0,c,f)-a(1,c,f):l>e?2*a(e,c,f)-a(e-1,c,f):c<0?2*a(l,0,f)-a(l,1,f):c>t?2*a(l,t,f)-a(l,t-1,f):n[2*(c*r+l)+f];for(let l=0;l<=t*i;l++){const c=Math.min(t-1,Math.floor(l/i)),f=Zl(l/i-c);for(let h=0;h<=e*i;h++){const p=Math.min(e-1,Math.floor(h/i)),m=Zl(h/i-p);for(let _=0;_<2;_++){let y=0;for(let u=0;u<4;u++){let d=0;for(let S=0;S<4;S++)d+=m[S]*a(p-1+S,c-1+u,_);y+=f[u]*d}s[2*(l*o+h)+_]=y}}}}const xm=`
attribute vec2 aPos;
attribute vec2 aUv;
attribute vec2 aTilt;
attribute vec2 aThick;
attribute vec2 aGoo;
uniform vec2 uScreen;  // the screen's size (canvas units)
uniform float uSpan;   // the side of the square the relief and highlight maps cover (canvas units)
varying vec2 vUv;
varying vec2 vMap;
varying vec2 vTilt;
varying float vThick;
varying vec2 vScreen;
varying float vGoo;
void main() {
  vUv = aUv;
  vGoo = aGoo.x;
  vMap = aUv * uScreen / uSpan;
  vScreen = aPos / uSpan;
  vTilt = aTilt;
  vThick = aThick.x;
  gl_Position = vec4(aPos.x / uScreen.x * 2.0 - 1.0, 1.0 - aPos.y / uScreen.y * 2.0, 0.0, 1.0);
}`,ym=`
precision mediump float;
uniform sampler2D uTex;
uniform sampler2D uNormal;
uniform float uShade;
uniform vec3 uLight;
uniform vec3 uMix;      // ambient, diffuse, specular
uniform float uShine;
uniform float uThick;
uniform vec3 uThickMix;  // brighten, lighten, fade
uniform float uGloss;
uniform sampler2D uGlossMap;
uniform float uGoo;
uniform sampler2D uFill;
varying float vGoo;
varying vec2 vUv;
varying vec2 vMap;
varying vec2 vTilt;
varying float vThick;
varying vec2 vScreen;
void main() {
  vec4 c = texture2D(uTex, vUv);
  if (uGoo > 0.5) c += texture2D(uFill, vUv) * clamp(vGoo, 0.0, 1.0) * (1.0 - c.a);
  if (uThick > 0.5) {
    float v = clamp(vThick, -1.0, 1.0);
    // (premultiplied: color stays within alpha)
    if (v > 0.0) c.rgb = min(c.rgb * (1.0 + uThickMix.x * v), vec3(c.a));
    else c = vec4(mix(c.rgb, vec3(c.a), -uThickMix.y * v), c.a) * (1.0 + uThickMix.z * v);
  }
  if (uGloss > 0.5) c.rgb = min(c.rgb + vec3(texture2D(uGlossMap, vScreen).r * c.a), vec3(c.a));
  if (uShade < 0.5 || c.a < 0.004) { gl_FragColor = c; return; }
  vec3 n = normalize(texture2D(uNormal, vMap).rgb * 2.0 - 1.0 + vec3(vTilt, 0.0));
  vec3 l = normalize(uLight);
  float diffuse = max(dot(n, l), 0.0);
  float spec = pow(max(dot(n, normalize(l + vec3(0.0, 0.0, 1.0))), 0.0), uShine);
  gl_FragColor = vec4(c.rgb * (uMix.x + uMix.y * diffuse) + vec3(spec * uMix.z * c.a), c.a);
}`,Mm=`
attribute vec2 aSpritePos;
attribute vec2 aSpriteUv;
uniform vec2 uScreen;
varying vec2 vUv;
void main() {
  vUv = aSpriteUv;
  gl_Position = vec4(aSpritePos.x / uScreen.x * 2.0 - 1.0, 1.0 - aSpritePos.y / uScreen.y * 2.0, 0.0, 1.0);
}`,Sm=`
precision mediump float;
uniform sampler2D uTex;
varying vec2 vUv;
void main() { gl_FragColor = texture2D(uTex, vUv); }`,Sa=4,Em=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];function nr(n,e,t){const i=n.createShader(e);if(n.shaderSource(i,t),n.compileShader(i),!n.getShaderParameter(i,n.COMPILE_STATUS))throw new Error(`Shader: ${n.getShaderInfoLog(i)}`);return i}function wm(n,e){const t=n.getContext("webgl",{alpha:!0,antialias:!0});if(!t)throw new Error("WebGL is not available");const i=t.createProgram();if(t.attachShader(i,nr(t,t.VERTEX_SHADER,xm)),t.attachShader(i,nr(t,t.FRAGMENT_SHADER,ym)),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))throw new Error(`Program: ${t.getProgramInfoLog(i)}`);t.useProgram(i);const s=qe.meshDetail,r=e.cols*s,o=e.rows*s,a=r+1,l=e.rest[0],c=e.rest[1],f=(e.rest[2]-l)/s,h=(e.rest[2*(e.cols+1)+1]-c)/s,p=new Float32Array(2*a*(o+1));for(let T=0;T<=o;T++)for(let g=0;g<=r;g++)p[2*(T*a+g)]=l+g*f,p[2*(T*a+g)+1]=c+T*h;const m=e.rest[2*e.cols]-l,_=e.rest[e.rest.length-1]-c,y=Math.max(m,_),u=p.map((T,g)=>g%2===0?(T-l)/m:(T-c)/_),d=[];for(let T=0;T<o;T++)for(let g=0;g<r;g++){const R=T*a+g,W=R+1,Y=R+a,G=Y+1;d.push(R,W,G,R,G,Y)}const S=new Float32Array(e.rest.length),x=new Float32Array(p.length),E=new Float32Array(p.length),C=new Float32Array(p.length),w=new Float32Array(p.length),A=t.createBuffer(),D=t.getAttribLocation(i,"aPos");t.bindBuffer(t.ARRAY_BUFFER,A),t.bufferData(t.ARRAY_BUFFER,p,t.DYNAMIC_DRAW),t.enableVertexAttribArray(D),t.vertexAttribPointer(D,2,t.FLOAT,!1,0,0);const z=t.createBuffer(),v=t.getAttribLocation(i,"aUv");t.bindBuffer(t.ARRAY_BUFFER,z),t.bufferData(t.ARRAY_BUFFER,u,t.STATIC_DRAW),t.enableVertexAttribArray(v),t.vertexAttribPointer(v,2,t.FLOAT,!1,0,0);const M=t.createBuffer(),I=t.getAttribLocation(i,"aTilt");t.bindBuffer(t.ARRAY_BUFFER,M),t.bufferData(t.ARRAY_BUFFER,new Float32Array(p.length),t.DYNAMIC_DRAW),t.enableVertexAttribArray(I),t.vertexAttribPointer(I,2,t.FLOAT,!1,0,0);const P=t.createBuffer(),H=t.getAttribLocation(i,"aThick");t.bindBuffer(t.ARRAY_BUFFER,P),t.bufferData(t.ARRAY_BUFFER,new Float32Array(p.length),t.DYNAMIC_DRAW),t.enableVertexAttribArray(H),t.vertexAttribPointer(H,2,t.FLOAT,!1,0,0);const Q=t.createBuffer(),N=t.getAttribLocation(i,"aGoo");t.bindBuffer(t.ARRAY_BUFFER,Q),t.bufferData(t.ARRAY_BUFFER,new Float32Array(p.length),t.DYNAMIC_DRAW),t.enableVertexAttribArray(N),t.vertexAttribPointer(N,2,t.FLOAT,!1,0,0);const K=t.createBuffer();t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,K),t.bufferData(t.ELEMENT_ARRAY_BUFFER,new Uint16Array(d),t.STATIC_DRAW);const F=T=>t.getUniformLocation(i,T);t.uniform2f(F("uScreen"),m,_),t.uniform1f(F("uSpan"),y),t.uniform1i(F("uTex"),0),t.uniform1i(F("uNormal"),1),t.uniform3fv(F("uLight"),Wn.light),t.uniform3f(F("uMix"),Wn.ambient,Wn.diffuse,Wn.specular),t.uniform1f(F("uShine"),Wn.shininess);const fe=F("uShade"),ne=F("uThick"),re=F("uGloss"),Ee=F("uGoo");t.uniform1i(F("uFill"),3),t.uniform1i(F("uGlossMap"),2),t.uniform3f(F("uThickMix"),Ar.brighten,Ar.lighten,Ar.fade);const te=t.createTexture();t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,te),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.activeTexture(t.TEXTURE0);const B=t.createTexture();t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,B),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.activeTexture(t.TEXTURE0);let q=new Uint8Array(0);const oe=t.createTexture();t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,oe),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.activeTexture(t.TEXTURE0);const le=t.createTexture();t.bindTexture(t.TEXTURE_2D,le),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0);const U={upload:0,smooth:0};function ee(T){const g=performance.now();t.viewport(0,0,n.width,n.height),t.clear(t.COLOR_BUFFER_BIT),t.bindTexture(t.TEXTURE_2D,le),T&&t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,T),U.upload=performance.now()-g}const ue=t.createProgram();t.attachShader(ue,nr(t,t.VERTEX_SHADER,Mm)),t.attachShader(ue,nr(t,t.FRAGMENT_SHADER,Sm));const ge=new Set([D,v,I,H,N]),be=[];for(let T=0;be.length<2;T++)ge.has(T)||be.push(T);const[L,Ke]=be;if(t.bindAttribLocation(ue,L,"aSpritePos"),t.bindAttribLocation(ue,Ke,"aSpriteUv"),t.linkProgram(ue),!t.getProgramParameter(ue,t.LINK_STATUS))throw new Error(`Program: ${t.getProgramInfoLog(ue)}`);t.useProgram(ue),t.uniform2f(t.getUniformLocation(ue,"uScreen"),m,_),t.uniform1i(t.getUniformLocation(ue,"uTex"),0),t.useProgram(i);const Le=t.createBuffer(),Me=new Float32Array(Sa*Sa*6*4),Te=new Map;function je(T,g,R,W,Y){const G=Math.min(r-1e-6,Math.max(0,(g-l)/f)),ae=Math.min(o-1e-6,Math.max(0,(R-c)/h)),se=Math.floor(G),ce=Math.floor(ae),Ne=G-se,he=ae-ce,me=ce*a+se,Ie=me+1,Ae=me+a,ve=Ae+1;for(let Oe=0;Oe<2;Oe++)W[Y+Oe]=(1-he)*((1-Ne)*T[2*me+Oe]+Ne*T[2*Ie+Oe])+he*((1-Ne)*T[2*Ae+Oe]+Ne*T[2*ve+Oe])}function Fe(T,g){t.useProgram(ue),t.bindBuffer(t.ARRAY_BUFFER,Le),t.enableVertexAttribArray(L),t.enableVertexAttribArray(Ke);const R=Sa,W=[0,0];for(const Y of g){let G=Te.get(Y.image);G||(G=t.createTexture(),t.bindTexture(t.TEXTURE_2D,G),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,Y.image),Te.set(Y.image,G)),t.bindTexture(t.TEXTURE_2D,G);let ae=0;for(let se=0;se<R;se++)for(let ce=0;ce<R;ce++)for(const[Ne,he]of Em){const me=(ce+Ne)/R,Ie=(se+he)/R;je(T,Y.x+me*Y.w,Y.y+Ie*Y.h,W,0),Me[ae++]=W[0],Me[ae++]=W[1],Me[ae++]=me,Me[ae++]=Ie}t.bufferData(t.ARRAY_BUFFER,Me,t.DYNAMIC_DRAW),t.vertexAttribPointer(L,2,t.FLOAT,!1,16,0),t.vertexAttribPointer(Ke,2,t.FLOAT,!1,16,8),t.drawArrays(t.TRIANGLES,0,R*R*6)}t.disableVertexAttribArray(L),t.disableVertexAttribArray(Ke),t.bindTexture(t.TEXTURE_2D,le),t.useProgram(i)}return{setRelief(T,g){const R=y/g,W=(G,ae)=>T[Math.min(g-1,Math.max(0,ae))*g+Math.min(g-1,Math.max(0,G))],Y=new Uint8Array(4*g*g);for(let G=0;G<g;G++)for(let ae=0;ae<g;ae++){const se=-(W(ae+1,G)-W(ae-1,G))/(2*R),ce=-(W(ae,G+1)-W(ae,G-1))/(2*R),Ne=Math.hypot(se,ce,1),he=4*(G*g+ae);Y[he]=Math.round((se/Ne*.5+.5)*255),Y[he+1]=Math.round((ce/Ne*.5+.5)*255),Y[he+2]=Math.round((1/Ne*.5+.5)*255),Y[he+3]=255}t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,te),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,g,g,0,t.RGBA,t.UNSIGNED_BYTE,Y),t.activeTexture(t.TEXTURE0)},setFill(T,g,R){t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,oe),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,g,R,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(T.buffer,T.byteOffset,T.length)),t.activeTexture(t.TEXTURE0)},restFine:p,timing:U,drawPlaced(T,g,R=null){ee(T),t.bindBuffer(t.ARRAY_BUFFER,A),t.bufferSubData(t.ARRAY_BUFFER,0,g),t.uniform1f(fe,0),t.uniform1f(ne,0),t.uniform1f(re,0),t.uniform1f(Ee,0),t.drawElements(t.TRIANGLES,d.length,t.UNSIGNED_SHORT,0),R&&R.length&&Fe(g,R)},draw(T,g,R,W=null,Y=null,G=null,ae=null){ee(T);const se=performance.now();for(let ce=0;ce<S.length;ce++)S[ce]=g.pos[ce]-g.rest[ce];tr(S,g.cols,g.rows,s,x);for(let ce=0;ce<x.length;ce++)x[ce]+=p[ce];if(t.bindBuffer(t.ARRAY_BUFFER,A),t.bufferSubData(t.ARRAY_BUFFER,0,x),t.uniform1f(fe,R?1:0),R&&(tr(R,g.cols,g.rows,s,E),t.bindBuffer(t.ARRAY_BUFFER,M),t.bufferSubData(t.ARRAY_BUFFER,0,E)),t.uniform1f(ne,W?1:0),W&&(tr(W,g.cols,g.rows,s,C),t.bindBuffer(t.ARRAY_BUFFER,P),t.bufferSubData(t.ARRAY_BUFFER,0,C)),t.uniform1f(Ee,G?1:0),G&&(tr(G,g.cols,g.rows,s,w),t.bindBuffer(t.ARRAY_BUFFER,Q),t.bufferSubData(t.ARRAY_BUFFER,0,w)),U.smooth=performance.now()-se,t.uniform1f(re,Y?1:0),Y){q.length!==Y.map.length&&(q=new Uint8Array(Y.map.length));for(let ce=0;ce<Y.map.length;ce++)q[ce]=Math.round(Math.min(1,Math.max(0,Y.map[ce]))*255);t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,B),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texImage2D(t.TEXTURE_2D,0,t.LUMINANCE,Y.size,Y.size,0,t.LUMINANCE,t.UNSIGNED_BYTE,q),t.activeTexture(t.TEXTURE0)}t.drawElements(t.TRIANGLES,d.length,t.UNSIGNED_SHORT,0),ae&&ae.length&&Fe(x,ae)}}}function bm(n,e,t,i,s){const r=t*Math.sqrt(3)/2,o=Math.floor((e.bottom-e.top)/r)+1,a=Math.floor((e.right-e.left)/t)+2,l=(v,M)=>({x:e.left+M*t+(v%2?t/2:0),y:e.top+v*r}),c=new Int32Array(o*a).fill(-1),f=[];for(let v=0;v<o;v++)for(let M=0;M<a;M++){const I=l(v,M);I.y<=i&&n(I.x,I.y)&&(c[v*a+M]=f.length/2,f.push(I.x,I.y))}const h=(v,M)=>v<0||v>=o||M<0||M>=a?-1:c[v*a+M],p=[];for(let v=0;v+1<o;v++)for(let M=0;M<a;M++){const I=v%2?[h(v+1,M),h(v+1,M+1)]:[h(v+1,M-1),h(v+1,M)],[P,H,Q,N]=[h(v,M),h(v,M+1),I[0],I[1]];P>=0&&H>=0&&N>=0&&p.push(P,H,N),P>=0&&N>=0&&Q>=0&&p.push(P,N,Q)}const m=new Int32Array(f.length/2).fill(-1),_=[];for(const v of p)m[v]<0&&(m[v]=_.length/2,_.push(f[2*v],f[2*v+1]));const y=Uint32Array.from(p.map(v=>m[v])),u=Float32Array.from(_),d=new Float32Array(y.length/3*4),S=new Map;for(let v=0;v<y.length;v+=3){let[M,I,P]=[y[v],y[v+1],y[v+2]],H=Tm(u,M,I,P);H<0&&(y[v+1]=P,y[v+2]=I,[I,P]=[P,I],H=-H);const Q=u[2*I]-u[2*M],N=u[2*I+1]-u[2*M+1],K=u[2*P]-u[2*M],F=u[2*P+1]-u[2*M+1],fe=Q*F-K*N;d.set([F/fe,-K/fe,-N/fe,Q/fe],v/3*4);for(const[ne,re]of[[M,I],[I,P],[P,M]])S.set(ne<re?`${ne},${re}`:`${re},${ne}`,[Math.min(ne,re),Math.max(ne,re)])}const x=Uint32Array.from([...S.values()].flat()),E=new Float32Array(x.length/2);for(let v=0;v<x.length;v+=2)E[v/2]=Math.hypot(u[2*x[v]]-u[2*x[v+1]],u[2*x[v]+1]-u[2*x[v+1]+1]);const C=u.length/2,w=new Int32Array(C);for(const v of x)w[v]++;const A=new Int32Array(C+1);for(let v=0;v<C;v++)A[v+1]=A[v]+w[v];const D=new Int32Array(A[C]),z=A.slice(0,C);for(let v=0;v<x.length;v+=2)D[z[x[v]]++]=x[v+1],D[z[x[v+1]]++]=x[v];return{rest:u,pos:u.slice(),vel:new Float32Array(u.length),tris:y,triInv:d,edges:x,edgeRest:E,nbStart:A,nbList:D,floorY:i,walls:s,grab:null}}function Tm(n,e,t,i){return((n[2*t]-n[2*e])*(n[2*i+1]-n[2*e+1])-(n[2*i]-n[2*e])*(n[2*t+1]-n[2*e+1]))/2}function Am(n,e,t){const i=[],s=[];for(let r=0;r<n.pos.length/2&&Rm(n,e,t.spacing);r++){const o=n.pos[2*r]-e.x,a=n.pos[2*r+1]-e.y;Math.hypot(o,a)<t.grabRadius&&(i.push(r),s.push(o,a))}n.grab={touch:{...e},ids:Int32Array.from(i),offsets:Float32Array.from(s)}}function Rm(n,e,t){for(let i=0;i<n.pos.length/2;i++)if(Math.hypot(n.pos[2*i]-e.x,n.pos[2*i+1]-e.y)<t)return!0;return!1}function Cm(n){n.grab=null}const Pm=8;function Lm(n,e,t,i){const s=n.pos.length/2,r=e/i.substeps,o=Math.exp(-i.damping*r),{pos:a,vel:l,rest:c}=n,f=new Float32Array(a.length),h=l.slice(),p=new Uint8Array(s);if(t&&n.grab)for(const _ of n.grab.ids)p[_]=1;const m=i.grabCompliance/(r*r);for(let _=0;_<i.substeps;_++){f.set(a);for(let S=0;S<s;S++)l[2*S]=(l[2*S]+i.homeStiffness*(c[2*S]-a[2*S])*r)*o,l[2*S+1]=(l[2*S+1]+i.homeStiffness*(c[2*S+1]-a[2*S+1])*r)*o,a[2*S]+=l[2*S]*r,a[2*S+1]+=l[2*S+1]*r;t&&Dm(n,t,p,m,i);for(let S=0;S<Pm;S++)Im(n,i),Um(n);for(let S=0;S<a.length;S++)l[S]=(a[S]-f[S])/r;const y=Math.min(1,i.viscosity*r),{nbStart:u,nbList:d}=n;for(let S=0;S<s;S++){let x=0,E=0;const C=u[S],w=u[S+1];for(let D=C;D<w;D++)x+=l[2*d[D]],E+=l[2*d[D]+1];const A=w-C;A!==0&&(h[2*S]=l[2*S]+y*(x/A-l[2*S]),h[2*S+1]=l[2*S+1]+y*(E/A-l[2*S+1]))}l.set(h)}}function Im(n,e){const{pos:t,rest:i,tris:s,triInv:r}=n;for(let o=0;o<s.length;o+=3){const a=s[o],l=s[o+1],c=s[o+2],f=o/3*4,h=t[2*l]-t[2*a],p=t[2*l+1]-t[2*a+1],m=t[2*c]-t[2*a],_=t[2*c+1]-t[2*a+1],y=h*r[f]+m*r[f+2],u=h*r[f+1]+m*r[f+3],d=p*r[f]+_*r[f+2],S=p*r[f+1]+_*r[f+3];let x=y+S,E=d-u;const C=Math.hypot(x,E);C<1e-12?(x=1,E=0):(x/=C,E/=C);const w=x*y+E*d,A=-E*u+x*S,D=(x*u+E*S+(-E*y+x*d))/2,z=(w+A)/2,v=Math.hypot((w-A)/2,D);let M=z+v,I=z-v,P,H;if(Math.abs(D)>1e-12){P=M-A,H=D;const ee=Math.hypot(P,H);P/=ee,H/=ee}else w>=A?(P=1,H=0):(P=0,H=1);M=Math.abs(M),I=Math.abs(I),M=1+(M-1)*(1-e.shapeKeep),I=1+(I-1)*(1-e.shapeKeep);const Q=Math.pow(M*I,-e.areaKeep/2);M=Math.min(e.maxStretch,Math.max(e.minSquash,M*Q)),I=Math.min(e.maxStretch,Math.max(e.minSquash,I*Q));const N=M*P*P+I*H*H,K=M*H*H+I*P*P,F=(M-I)*P*H,fe=x*N-E*F,ne=x*F-E*K,re=E*N+x*F,Ee=E*F+x*K,te=(t[2*a]+t[2*l]+t[2*c])/3,B=(t[2*a+1]+t[2*l+1]+t[2*c+1])/3,q=(i[2*a]+i[2*l]+i[2*c])/3,oe=(i[2*a+1]+i[2*l+1]+i[2*c+1])/3;let le=i[2*a]-q,U=i[2*a+1]-oe;t[2*a]=te+fe*le+ne*U,t[2*a+1]=B+re*le+Ee*U,le=i[2*l]-q,U=i[2*l+1]-oe,t[2*l]=te+fe*le+ne*U,t[2*l+1]=B+re*le+Ee*U,le=i[2*c]-q,U=i[2*c+1]-oe,t[2*c]=te+fe*le+ne*U,t[2*c+1]=B+re*le+Ee*U}}function Dm(n,e,t,i,s){const{pos:r}=n;if(n.grab){const{ids:o,offsets:a}=n.grab,l=1/(1+i);for(let c=0;c<o.length;c++){const f=o[c];r[2*f]+=(e.x+a[2*c]-r[2*f])*l,r[2*f+1]+=(e.y+a[2*c+1]-r[2*f+1])*l}}for(let o=0;o<r.length/2;o++){if(t[o])continue;const a=r[2*o]-e.x,l=r[2*o+1]-e.y,c=Math.hypot(a,l);c>=s.fingerRadius||c<1e-9||(r[2*o]=e.x+a/c*s.fingerRadius,r[2*o+1]=e.y+l/c*s.fingerRadius)}}function Um(n){const{pos:e,walls:t,floorY:i}=n;for(let s=0;s<e.length/2;s++)e[2*s]=Math.min(t.right,Math.max(t.left,e[2*s])),e[2*s+1]=Math.min(i,Math.max(t.top,e[2*s+1]))}const en=24,Nm=2.5;function Fm(n,e,t){const i=e.length/2,s=n.rest.length/2,r=new Int32Array(i*en).fill(-1),o=new Float32Array(i*en),{rest:a}=n,l=Nm*t;for(let c=0;c<i;c++){const f=e[2*c],h=e[2*c+1],p=[];let m=0,_=1/0;for(let d=0;d<s;d++){const S=Math.hypot(a[2*d]-f,a[2*d+1]-h);S<_&&(_=S,m=d),S<l&&p.push([d,S])}p.sort((d,S)=>d[1]-S[1]);const y=p.slice(0,en);if(y.length===0){r[c*en]=m,o[c*en]=1;continue}let u=0;y.forEach(([d,S],x)=>{const E=(1-S/l)**4;r[c*en+x]=d,o[c*en+x]=E,u+=E});for(let d=0;d<y.length;d++)o[c*en+d]/=u}return{ids:r,weights:o}}function Om(n,e,t,i){const{pos:s,rest:r}=n;for(let o=0;o<t.length/2;o++){let a=0,l=0;for(let c=0;c<en;c++){const f=e.ids[o*en+c];if(f<0)continue;const h=e.weights[o*en+c];a+=h*(s[2*f]-r[2*f]),l+=h*(s[2*f+1]-r[2*f+1])}i[2*o]=t[2*o]+a,i[2*o+1]=t[2*o+1]+l}}function ro(n,e,t,i){const s=e*e,r=new Float32Array(s);for(let f=0;f<s;f++)r[f]=n[f]>=.5?1/0:0;const o=t*Math.SQRT2,a=(f,h)=>f<0||h<0||f>=e||h>=e?0:r[h*e+f];for(let f=0;f<e;f++)for(let h=0;h<e;h++){const p=f*e+h;r[p]!==0&&(r[p]=Math.min(r[p],a(h-1,f)+t,a(h,f-1)+t,a(h-1,f-1)+o,a(h+1,f-1)+o))}for(let f=e-1;f>=0;f--)for(let h=e-1;h>=0;h--){const p=f*e+h;r[p]!==0&&(r[p]=Math.min(r[p],a(h+1,f)+t,a(h,f+1)+t,a(h+1,f+1)+o,a(h-1,f+1)+o))}const l=Jf(r,e,2),c=new Float32Array(s);for(let f=0;f<s;f++){if(r[f]===0)continue;const h=Math.max(0,Math.min(i,l[f]-t/2));c[f]=Math.sqrt(Math.max(0,i*i-(i-h)*(i-h)))}return c}function Jf(n,e,t){let i=n;for(let s=0;s<2;s++)for(const r of[!0,!1]){const o=new Float32Array(n.length);for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=0;for(let f=-t;f<=t;f++){const h=r?Math.min(e-1,Math.max(0,l+f)):l,p=r?a:Math.min(e-1,Math.max(0,a+f));c+=i[p*e+h]}o[a*e+l]=c/(2*t+1)}i=o}return i}function Qf(n,e){const t=n.cols+1,i=e%t,s=Math.floor(e/t);return[s*t+Math.max(0,i-1),s*t+Math.min(n.cols,i+1),Math.max(0,s-1)*t+i,Math.min(n.rows,s+1)*t+i]}function Jl(n,[e,t,i,s]){const r=n[2*t]-n[2*e],o=n[2*t+1]-n[2*e+1],a=n[2*s]-n[2*i],l=n[2*s+1]-n[2*i+1];return r*l-o*a}function sl(n,e){for(let t=0;t<e.length;t++){const i=Qf(n,t),s=Jl(n.pos,i);e[t]=s>1e-6?Jl(n.rest,i)/s:1}}function Bm(n,e){const t=Math.log(n);return t>=0?Math.min(1,t/Math.log(e.denseAt)):Math.max(-1,t/Math.log(e.thinAt))}function Ql(n,e,t){const[i,s,r,o]=t,a=n[2*s]-n[2*i],l=n[2*s+1]-n[2*i+1],c=e(s)-e(i),f=n[2*o]-n[2*r],h=n[2*o+1]-n[2*r+1],p=e(o)-e(r),m=l*p-c*h,_=c*f-a*p,y=a*h-l*f,u=Math.hypot(m,_,y)*Math.sign(y||1);return[m/u,_/u]}function km(n,e,t,i){const s=e.length,r=new Float32Array(s);sl(n,r);const o=l=>e[l]*r[l]**t,a=l=>e[l];for(let l=0;l<s;l++){const c=Qf(n,l),[f,h]=Ql(n.pos,o,c),[p,m]=Ql(n.rest,a,c);i[2*l]=f-p,i[2*l+1]=h-m}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rl="169",Gm=0,ec=1,zm=2,eh=1,Hm=2,wn=3,Jn=0,Dt=1,dn=2,qn=0,qi=1,tc=2,nc=3,ic=4,Vm=5,pi=100,Wm=101,Xm=102,Ym=103,qm=104,$m=200,Km=201,jm=202,Zm=203,ao=204,oo=205,Jm=206,Qm=207,e0=208,t0=209,n0=210,i0=211,s0=212,r0=213,a0=214,lo=0,co=1,fo=2,Qi=3,ho=4,uo=5,po=6,mo=7,th=0,o0=1,l0=2,$n=0,c0=1,f0=2,h0=3,u0=4,d0=5,p0=6,m0=7,nh=300,es=301,ts=302,go=303,_o=304,Jr=306,vo=1e3,gi=1001,xo=1002,Yt=1003,g0=1004,ir=1005,nn=1006,Ea=1007,_i=1008,Dn=1009,ih=1010,sh=1011,Is=1012,al=1013,Si=1014,Cn=1015,Gs=1016,ol=1017,ll=1018,ns=1020,rh=35902,ah=1021,oh=1022,rn=1023,lh=1024,ch=1025,$i=1026,is=1027,fh=1028,cl=1029,hh=1030,fl=1031,hl=1033,Pr=33776,Lr=33777,Ir=33778,Dr=33779,yo=35840,Mo=35841,So=35842,Eo=35843,wo=36196,bo=37492,To=37496,Ao=37808,Ro=37809,Co=37810,Po=37811,Lo=37812,Io=37813,Do=37814,Uo=37815,No=37816,Fo=37817,Oo=37818,Bo=37819,ko=37820,Go=37821,Ur=36492,zo=36494,Ho=36495,uh=36283,Vo=36284,Wo=36285,Xo=36286,_0=3200,v0=3201,dh=0,x0=1,Yn="",tn="srgb",ei="srgb-linear",ul="display-p3",Qr="display-p3-linear",Gr="linear",lt="srgb",zr="rec709",Hr="p3",Ri=7680,sc=519,y0=512,M0=513,S0=514,ph=515,E0=516,w0=517,b0=518,T0=519,rc=35044,ac="300 es",Pn=2e3,Vr=2001;class ls{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let oc=1234567;const Ts=Math.PI/180,Ds=180/Math.PI;function cs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]).toLowerCase()}function Rt(n,e,t){return Math.max(e,Math.min(t,n))}function dl(n,e){return(n%e+e)%e}function A0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function R0(n,e,t){return n!==e?(t-n)/(e-n):0}function As(n,e,t){return(1-t)*n+t*e}function C0(n,e,t,i){return As(n,e,1-Math.exp(-t*i))}function P0(n,e=1){return e-Math.abs(dl(n,e*2)-e)}function L0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function I0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function D0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function U0(n,e){return n+Math.random()*(e-n)}function N0(n){return n*(.5-Math.random())}function F0(n){n!==void 0&&(oc=n);let e=oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function O0(n){return n*Ts}function B0(n){return n*Ds}function k0(n){return(n&n-1)===0&&n!==0}function G0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function z0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function H0(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),f=o((e+i)/2),h=r((e-i)/2),p=o((e-i)/2),m=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":n.set(a*f,l*h,l*p,a*c);break;case"YZY":n.set(l*p,a*f,l*h,a*c);break;case"ZXZ":n.set(l*h,l*p,a*f,a*c);break;case"XZX":n.set(a*f,l*_,l*m,a*c);break;case"YXY":n.set(l*m,a*f,l*_,a*c);break;case"ZYZ":n.set(l*_,l*m,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Pt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const lc={DEG2RAD:Ts,RAD2DEG:Ds,generateUUID:cs,clamp:Rt,euclideanModulo:dl,mapLinear:A0,inverseLerp:R0,lerp:As,damp:C0,pingpong:P0,smoothstep:L0,smootherstep:I0,randInt:D0,randFloat:U0,randFloatSpread:N0,seededRandom:F0,degToRad:O0,radToDeg:B0,isPowerOfTwo:k0,ceilPowerOfTwo:G0,floorPowerOfTwo:z0,setQuaternionFromProperEuler:H0,normalize:Pt,denormalize:Vi};class et{constructor(e=0,t=0){et.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(e,t,i,s,r,o,a,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],p=i[2],m=i[5],_=i[8],y=s[0],u=s[3],d=s[6],S=s[1],x=s[4],E=s[7],C=s[2],w=s[5],A=s[8];return r[0]=o*y+a*S+l*C,r[3]=o*u+a*x+l*w,r[6]=o*d+a*E+l*A,r[1]=c*y+f*S+h*C,r[4]=c*u+f*x+h*w,r[7]=c*d+f*E+h*A,r[2]=p*y+m*S+_*C,r[5]=p*u+m*x+_*w,r[8]=p*d+m*E+_*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,p=a*l-f*r,m=c*r-o*l,_=t*h+i*p+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=h*y,e[1]=(s*c-f*i)*y,e[2]=(a*i-s*o)*y,e[3]=p*y,e[4]=(f*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=m*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wa.makeScale(e,t)),this}rotate(e){return this.premultiply(wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wa=new Xe;function mh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function V0(){const n=Wr("canvas");return n.style.display="block",n}const cc={};function Nr(n){n in cc||(cc[n]=!0,console.warn(n))}function W0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function X0(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Y0(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const fc=new Xe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),hc=new Xe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ps={[ei]:{transfer:Gr,primaries:zr,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[tn]:{transfer:lt,primaries:zr,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Qr]:{transfer:Gr,primaries:Hr,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(hc),fromReference:n=>n.applyMatrix3(fc)},[ul]:{transfer:lt,primaries:Hr,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(hc),fromReference:n=>n.applyMatrix3(fc).convertLinearToSRGB()}},q0=new Set([ei,Qr]),it={enabled:!0,_workingColorSpace:ei,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!q0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=ps[e].toReference,s=ps[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return ps[n].primaries},getTransfer:function(n){return n===Yn?Gr:ps[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(ps[e].luminanceCoefficients)}};function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ba(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ci;class $0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ci===void 0&&(Ci=Wr("canvas")),Ci.width=e.width,Ci.height=e.height;const i=Ci.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ci}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ki(t[i]/255)*255):t[i]=Ki(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let K0=0;class gh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ta(s[o].image)):r.push(Ta(s[o]))}else r=Ta(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ta(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let j0=0;class It extends ls{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,i=gi,s=gi,r=nn,o=_i,a=rn,l=Dn,c=It.DEFAULT_ANISOTROPY,f=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=cs(),this.name="",this.source=new gh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vo:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vo:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=nh;It.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,t=0,i=0,s=1){ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],f=l[4],h=l[8],p=l[1],m=l[5],_=l[9],y=l[2],u=l[6],d=l[10];if(Math.abs(f-p)<.01&&Math.abs(h-y)<.01&&Math.abs(_-u)<.01){if(Math.abs(f+p)<.1&&Math.abs(h+y)<.1&&Math.abs(_+u)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,E=(m+1)/2,C=(d+1)/2,w=(f+p)/4,A=(h+y)/4,D=(_+u)/4;return x>E&&x>C?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=w/i,r=A/i):E>C?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=w/s,r=D/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=A/r,s=D/r),this.set(i,s,r,t),this}let S=Math.sqrt((u-_)*(u-_)+(h-y)*(h-y)+(p-f)*(p-f));return Math.abs(S)<.001&&(S=1),this.x=(u-_)/S,this.y=(h-y)/S,this.z=(p-f)/S,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Z0 extends ls{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new It(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new gh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends Z0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class _h extends It{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class J0 extends It{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3];const p=r[o+0],m=r[o+1],_=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=_,e[t+3]=y;return}if(h!==y||l!==p||c!==m||f!==_){let u=1-a;const d=l*p+c*m+f*_+h*y,S=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const C=Math.sqrt(x),w=Math.atan2(C,d*S);u=Math.sin(u*w)/C,a=Math.sin(a*w)/C}const E=a*S;if(l=l*u+p*E,c=c*u+m*E,f=f*u+_*E,h=h*u+y*E,u===1-a){const C=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=C,c*=C,f*=C,h*=C}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[o],p=r[o+1],m=r[o+2],_=r[o+3];return e[t]=a*_+f*h+l*m-c*p,e[t+1]=l*_+f*p+c*h-a*m,e[t+2]=c*_+f*m+a*p-l*h,e[t+3]=f*_-a*h-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),h=a(r/2),p=l(i/2),m=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=p*f*h+c*m*_,this._y=c*m*h-p*f*_,this._z=c*f*_+p*m*h,this._w=c*f*h-p*m*_;break;case"YXZ":this._x=p*f*h+c*m*_,this._y=c*m*h-p*f*_,this._z=c*f*_-p*m*h,this._w=c*f*h+p*m*_;break;case"ZXY":this._x=p*f*h-c*m*_,this._y=c*m*h+p*f*_,this._z=c*f*_+p*m*h,this._w=c*f*h-p*m*_;break;case"ZYX":this._x=p*f*h-c*m*_,this._y=c*m*h+p*f*_,this._z=c*f*_-p*m*h,this._w=c*f*h+p*m*_;break;case"YZX":this._x=p*f*h+c*m*_,this._y=c*m*h+p*f*_,this._z=c*f*_-p*m*h,this._w=c*f*h-p*m*_;break;case"XZY":this._x=p*f*h-c*m*_,this._y=c*m*h-p*f*_,this._z=c*f*_+p*m*h,this._w=c*f*h+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],h=t[10],p=i+a+h;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(f-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>h){const m=2*Math.sqrt(1+i-a-h);this._w=(f-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){const m=2*Math.sqrt(1+a-i-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+f)/m}else{const m=2*Math.sqrt(1+h-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-t)*f)/c,p=Math.sin(t*f)/c;return this._w=o*h+this._w*p,this._x=i*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,t=0,i=0){J.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),f=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*f,this.y=i+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Aa.copy(this).projectOnVector(e),this.sub(Aa)}reflect(e){return this.sub(Aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Aa=new J,uc=new zs;class Hs{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jt):jt.fromBufferAttribute(r,o),jt.applyMatrix4(e.matrixWorld),this.expandByPoint(jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sr.copy(i.boundingBox)),sr.applyMatrix4(e.matrixWorld),this.union(sr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jt),jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ms),rr.subVectors(this.max,ms),Pi.subVectors(e.a,ms),Li.subVectors(e.b,ms),Ii.subVectors(e.c,ms),On.subVectors(Li,Pi),Bn.subVectors(Ii,Li),si.subVectors(Pi,Ii);let t=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-si.z,si.y,On.z,0,-On.x,Bn.z,0,-Bn.x,si.z,0,-si.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-si.y,si.x,0];return!Ra(t,Pi,Li,Ii,rr)||(t=[1,0,0,0,1,0,0,0,1],!Ra(t,Pi,Li,Ii,rr))?!1:(ar.crossVectors(On,Bn),t=[ar.x,ar.y,ar.z],Ra(t,Pi,Li,Ii,rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const vn=[new J,new J,new J,new J,new J,new J,new J,new J],jt=new J,sr=new Hs,Pi=new J,Li=new J,Ii=new J,On=new J,Bn=new J,si=new J,ms=new J,rr=new J,ar=new J,ri=new J;function Ra(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ri.fromArray(n,r);const a=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),l=e.dot(ri),c=t.dot(ri),f=i.dot(ri);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Q0=new Hs,gs=new J,Ca=new J;class pl{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Q0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);const t=gs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(gs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(Ca)),this.expandByPoint(gs.copy(e.center).sub(Ca))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xn=new J,Pa=new J,or=new J,kn=new J,La=new J,lr=new J,Ia=new J;class eg{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Pa.copy(e).add(t).multiplyScalar(.5),or.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(Pa);const r=e.distanceTo(t)*.5,o=-this.direction.dot(or),a=kn.dot(this.direction),l=-kn.dot(or),c=kn.lengthSq(),f=Math.abs(1-o*o);let h,p,m,_;if(f>0)if(h=o*l-a,p=o*a-l,_=r*f,h>=0)if(p>=-_)if(p<=_){const y=1/f;h*=y,p*=y,m=h*(h+o*p+2*a)+p*(o*h+p+2*l)+c}else p=r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*l)+c;else p=-r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*l)+c;else p<=-_?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+p*(p+2*l)+c):p<=_?(h=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+p*(p+2*l)+c);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Pa).addScaledVector(or,p),m}intersectSphere(e,t){xn.subVectors(e.center,this.origin);const i=xn.dot(this.direction),s=xn.dot(xn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),f>=0?(r=(e.min.y-p.y)*f,o=(e.max.y-p.y)*f):(r=(e.max.y-p.y)*f,o=(e.min.y-p.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,i,s,r){La.subVectors(t,e),lr.subVectors(i,e),Ia.crossVectors(La,lr);let o=this.direction.dot(Ia),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,e);const l=a*this.direction.dot(lr.crossVectors(kn,lr));if(l<0)return null;const c=a*this.direction.dot(La.cross(kn));if(c<0||l+c>o)return null;const f=-a*kn.dot(Ia);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(e,t,i,s,r,o,a,l,c,f,h,p,m,_,y,u){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,f,h,p,m,_,y,u)}set(e,t,i,s,r,o,a,l,c,f,h,p,m,_,y,u){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=f,d[10]=h,d[14]=p,d[3]=m,d[7]=_,d[11]=y,d[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Di.setFromMatrixColumn(e,0).length(),r=1/Di.setFromMatrixColumn(e,1).length(),o=1/Di.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const p=o*f,m=o*h,_=a*f,y=a*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=m+_*c,t[5]=p-y*c,t[9]=-a*l,t[2]=y-p*c,t[6]=_+m*c,t[10]=o*l}else if(e.order==="YXZ"){const p=l*f,m=l*h,_=c*f,y=c*h;t[0]=p+y*a,t[4]=_*a-m,t[8]=o*c,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=m*a-_,t[6]=y+p*a,t[10]=o*l}else if(e.order==="ZXY"){const p=l*f,m=l*h,_=c*f,y=c*h;t[0]=p-y*a,t[4]=-o*h,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*f,t[9]=y-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const p=o*f,m=o*h,_=a*f,y=a*h;t[0]=l*f,t[4]=_*c-m,t[8]=p*c+y,t[1]=l*h,t[5]=y*c+p,t[9]=m*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const p=o*l,m=o*c,_=a*l,y=a*c;t[0]=l*f,t[4]=y-p*h,t[8]=_*h+m,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=m*h+_,t[10]=p-y*h}else if(e.order==="XZY"){const p=o*l,m=o*c,_=a*l,y=a*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=p*h+y,t[5]=o*f,t[9]=m*h-_,t[2]=_*h-m,t[6]=a*f,t[10]=y*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tg,e,ng)}lookAt(e,t,i){const s=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Gn.crossVectors(i,Ft),Gn.lengthSq()===0&&(Math.abs(i.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Gn.crossVectors(i,Ft)),Gn.normalize(),cr.crossVectors(Ft,Gn),s[0]=Gn.x,s[4]=cr.x,s[8]=Ft.x,s[1]=Gn.y,s[5]=cr.y,s[9]=Ft.y,s[2]=Gn.z,s[6]=cr.z,s[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],p=i[9],m=i[13],_=i[2],y=i[6],u=i[10],d=i[14],S=i[3],x=i[7],E=i[11],C=i[15],w=s[0],A=s[4],D=s[8],z=s[12],v=s[1],M=s[5],I=s[9],P=s[13],H=s[2],Q=s[6],N=s[10],K=s[14],F=s[3],fe=s[7],ne=s[11],re=s[15];return r[0]=o*w+a*v+l*H+c*F,r[4]=o*A+a*M+l*Q+c*fe,r[8]=o*D+a*I+l*N+c*ne,r[12]=o*z+a*P+l*K+c*re,r[1]=f*w+h*v+p*H+m*F,r[5]=f*A+h*M+p*Q+m*fe,r[9]=f*D+h*I+p*N+m*ne,r[13]=f*z+h*P+p*K+m*re,r[2]=_*w+y*v+u*H+d*F,r[6]=_*A+y*M+u*Q+d*fe,r[10]=_*D+y*I+u*N+d*ne,r[14]=_*z+y*P+u*K+d*re,r[3]=S*w+x*v+E*H+C*F,r[7]=S*A+x*M+E*Q+C*fe,r[11]=S*D+x*I+E*N+C*ne,r[15]=S*z+x*P+E*K+C*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],p=e[10],m=e[14],_=e[3],y=e[7],u=e[11],d=e[15];return _*(+r*l*h-s*c*h-r*a*p+i*c*p+s*a*m-i*l*m)+y*(+t*l*m-t*c*p+r*o*p-s*o*m+s*c*f-r*l*f)+u*(+t*c*h-t*a*m-r*o*h+i*o*m+r*a*f-i*c*f)+d*(-s*a*f-t*l*h+t*a*p+s*o*h-i*o*p+i*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],p=e[10],m=e[11],_=e[12],y=e[13],u=e[14],d=e[15],S=h*u*c-y*p*c+y*l*m-a*u*m-h*l*d+a*p*d,x=_*p*c-f*u*c-_*l*m+o*u*m+f*l*d-o*p*d,E=f*y*c-_*h*c+_*a*m-o*y*m-f*a*d+o*h*d,C=_*h*l-f*y*l-_*a*p+o*y*p+f*a*u-o*h*u,w=t*S+i*x+s*E+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=S*A,e[1]=(y*p*r-h*u*r-y*s*m+i*u*m+h*s*d-i*p*d)*A,e[2]=(a*u*r-y*l*r+y*s*c-i*u*c-a*s*d+i*l*d)*A,e[3]=(h*l*r-a*p*r-h*s*c+i*p*c+a*s*m-i*l*m)*A,e[4]=x*A,e[5]=(f*u*r-_*p*r+_*s*m-t*u*m-f*s*d+t*p*d)*A,e[6]=(_*l*r-o*u*r-_*s*c+t*u*c+o*s*d-t*l*d)*A,e[7]=(o*p*r-f*l*r+f*s*c-t*p*c-o*s*m+t*l*m)*A,e[8]=E*A,e[9]=(_*h*r-f*y*r-_*i*m+t*y*m+f*i*d-t*h*d)*A,e[10]=(o*y*r-_*a*r+_*i*c-t*y*c-o*i*d+t*a*d)*A,e[11]=(f*a*r-o*h*r-f*i*c+t*h*c+o*i*m-t*a*m)*A,e[12]=C*A,e[13]=(f*y*s-_*h*s+_*i*p-t*y*p-f*i*u+t*h*u)*A,e[14]=(_*a*s-o*y*s-_*i*l+t*y*l+o*i*u-t*a*u)*A,e[15]=(o*h*s-f*a*s+f*i*l-t*h*l-o*i*p+t*a*p)*A,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,h=a+a,p=r*c,m=r*f,_=r*h,y=o*f,u=o*h,d=a*h,S=l*c,x=l*f,E=l*h,C=i.x,w=i.y,A=i.z;return s[0]=(1-(y+d))*C,s[1]=(m+E)*C,s[2]=(_-x)*C,s[3]=0,s[4]=(m-E)*w,s[5]=(1-(p+d))*w,s[6]=(u+S)*w,s[7]=0,s[8]=(_+x)*A,s[9]=(u-S)*A,s[10]=(1-(p+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Di.set(s[0],s[1],s[2]).length();const o=Di.set(s[4],s[5],s[6]).length(),a=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zt.copy(this);const c=1/r,f=1/o,h=1/a;return Zt.elements[0]*=c,Zt.elements[1]*=c,Zt.elements[2]*=c,Zt.elements[4]*=f,Zt.elements[5]*=f,Zt.elements[6]*=f,Zt.elements[8]*=h,Zt.elements[9]*=h,Zt.elements[10]*=h,t.setFromRotationMatrix(Zt),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Pn){const l=this.elements,c=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s);let m,_;if(a===Pn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Vr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Pn){const l=this.elements,c=1/(t-e),f=1/(i-s),h=1/(o-r),p=(t+e)*c,m=(i+s)*f;let _,y;if(a===Pn)_=(o+r)*h,y=-2*h;else if(a===Vr)_=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=y,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Di=new J,Zt=new dt,tg=new J(0,0,0),ng=new J(1,1,1),Gn=new J,cr=new J,Ft=new J,dc=new dt,pc=new zs;class pn{constructor(e=0,t=0,i=0,s=pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pc.setFromEuler(this),this.setFromQuaternion(pc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pn.DEFAULT_ORDER="XYZ";class vh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ig=0;const mc=new J,Ui=new zs,yn=new dt,fr=new J,_s=new J,sg=new J,rg=new zs,gc=new J(1,0,0),_c=new J(0,1,0),vc=new J(0,0,1),xc={type:"added"},ag={type:"removed"},Ni={type:"childadded",child:null},Da={type:"childremoved",child:null};class Ct extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new J,t=new pn,i=new zs,s=new J(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Xe}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(gc,e)}rotateY(e){return this.rotateOnAxis(_c,e)}rotateZ(e){return this.rotateOnAxis(vc,e)}translateOnAxis(e,t){return mc.copy(e).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gc,e)}translateY(e){return this.translateOnAxis(_c,e)}translateZ(e){return this.translateOnAxis(vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fr.copy(e):fr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(_s,fr,this.up):yn.lookAt(fr,_s,this.up),this.quaternion.setFromRotationMatrix(yn),s&&(yn.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(yn),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ag),Da.child=e,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,sg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,rg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),p=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Ct.DEFAULT_UP=new J(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jt=new J,Mn=new J,Ua=new J,Sn=new J,Fi=new J,Oi=new J,yc=new J,Na=new J,Fa=new J,Oa=new J,Ba=new ut,ka=new ut,Ga=new ut;class sn{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Jt.subVectors(e,t),s.cross(Jt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Jt.subVectors(s,t),Mn.subVectors(i,t),Ua.subVectors(e,t);const o=Jt.dot(Jt),a=Jt.dot(Mn),l=Jt.dot(Ua),c=Mn.dot(Mn),f=Mn.dot(Ua),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const p=1/h,m=(c*l-a*f)*p,_=(o*f-a*l)*p;return r.set(1-m-_,_,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(o,Sn.y),l.addScaledVector(a,Sn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ba.setScalar(0),ka.setScalar(0),Ga.setScalar(0),Ba.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,i),Ga.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ba,r.x),o.addScaledVector(ka,r.y),o.addScaledVector(Ga,r.z),o}static isFrontFacing(e,t,i,s){return Jt.subVectors(i,t),Mn.subVectors(e,t),Jt.cross(Mn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),Jt.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return sn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Fi.subVectors(s,i),Oi.subVectors(r,i),Na.subVectors(e,i);const l=Fi.dot(Na),c=Oi.dot(Na);if(l<=0&&c<=0)return t.copy(i);Fa.subVectors(e,s);const f=Fi.dot(Fa),h=Oi.dot(Fa);if(f>=0&&h<=f)return t.copy(s);const p=l*h-f*c;if(p<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(Fi,o);Oa.subVectors(e,r);const m=Fi.dot(Oa),_=Oi.dot(Oa);if(_>=0&&m<=_)return t.copy(r);const y=m*c-l*_;if(y<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(Oi,a);const u=f*_-m*h;if(u<=0&&h-f>=0&&m-_>=0)return yc.subVectors(r,s),a=(h-f)/(h-f+(m-_)),t.copy(s).addScaledVector(yc,a);const d=1/(u+y+p);return o=y*d,a=p*d,t.copy(i).addScaledVector(Fi,o).addScaledVector(Oi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},hr={h:0,s:0,l:0};function za(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=dl(e,1),t=Rt(t,0,1),i=Rt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=za(o,r,e+1/3),this.g=za(o,r,e),this.b=za(o,r,e-1/3)}return it.toWorkingColorSpace(this,s),this}setStyle(e,t=tn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){const i=xh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return it.fromWorkingColorSpace(At.copy(this),e),Math.round(Rt(At.r*255,0,255))*65536+Math.round(Rt(At.g*255,0,255))*256+Math.round(Rt(At.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(At.copy(this),t);const i=At.r,s=At.g,r=At.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=tn){it.fromWorkingColorSpace(At.copy(this),e);const t=At.r,i=At.g,s=At.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(hr);const i=As(zn.h,hr.h,t),s=As(zn.s,hr.s,t),r=As(zn.l,hr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new Ze;Ze.NAMES=xh;let og=0;class Vs extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=qi,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ao,this.blendDst=oo,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(i.blending=this.blending),this.side!==Jn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ao&&(i.blendSrc=this.blendSrc),this.blendDst!==oo&&(i.blendDst=this.blendDst),this.blendEquation!==pi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class yh extends Vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gt=new J,ur=new et;class qt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rc,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXY(t,ur.x,ur.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),s=Pt(s,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}}class Mh extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Sh extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class yi extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let lg=0;const Ht=new dt,Ha=new Ct,Bi=new J,Ot=new Hs,vs=new Hs,yt=new J;class ti extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mh(e)?Sh:Mh)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ht.makeRotationFromQuaternion(e),this.applyMatrix4(Ht),this}rotateX(e){return Ht.makeRotationX(e),this.applyMatrix4(Ht),this}rotateY(e){return Ht.makeRotationY(e),this.applyMatrix4(Ht),this}rotateZ(e){return Ht.makeRotationZ(e),this.applyMatrix4(Ht),this}translate(e,t,i){return Ht.makeTranslation(e,t,i),this.applyMatrix4(Ht),this}scale(e,t,i){return Ht.makeScale(e,t,i),this.applyMatrix4(Ht),this}lookAt(e){return Ha.lookAt(e),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){const t=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new yi(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Ot.setFromBufferAttribute(r),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];vs.setFromBufferAttribute(a),this.morphTargetsRelative?(yt.addVectors(Ot.min,vs.min),Ot.expandByPoint(yt),yt.addVectors(Ot.max,vs.max),Ot.expandByPoint(yt)):(Ot.expandByPoint(vs.min),Ot.expandByPoint(vs.max))}Ot.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)yt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(yt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)yt.fromBufferAttribute(a,c),l&&(Bi.fromBufferAttribute(e,c),yt.add(Bi)),s=Math.max(s,i.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new J,l[D]=new J;const c=new J,f=new J,h=new J,p=new et,m=new et,_=new et,y=new J,u=new J;function d(D,z,v){c.fromBufferAttribute(i,D),f.fromBufferAttribute(i,z),h.fromBufferAttribute(i,v),p.fromBufferAttribute(r,D),m.fromBufferAttribute(r,z),_.fromBufferAttribute(r,v),f.sub(c),h.sub(c),m.sub(p),_.sub(p);const M=1/(m.x*_.y-_.x*m.y);isFinite(M)&&(y.copy(f).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(M),u.copy(h).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(M),a[D].add(y),a[z].add(y),a[v].add(y),l[D].add(u),l[z].add(u),l[v].add(u))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,z=S.length;D<z;++D){const v=S[D],M=v.start,I=v.count;for(let P=M,H=M+I;P<H;P+=3)d(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const x=new J,E=new J,C=new J,w=new J;function A(D){C.fromBufferAttribute(s,D),w.copy(C);const z=a[D];x.copy(z),x.sub(C.multiplyScalar(C.dot(z))).normalize(),E.crossVectors(w,z);const M=E.dot(l[D])<0?-1:1;o.setXYZW(D,x.x,x.y,x.z,M)}for(let D=0,z=S.length;D<z;++D){const v=S[D],M=v.start,I=v.count;for(let P=M,H=M+I;P<H;P+=3)A(e.getX(P+0)),A(e.getX(P+1)),A(e.getX(P+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);const s=new J,r=new J,o=new J,a=new J,l=new J,c=new J,f=new J,h=new J;if(e)for(let p=0,m=e.count;p<m;p+=3){const _=e.getX(p+0),y=e.getX(p+1),u=e.getX(p+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,u),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,u),a.add(f),l.add(f),c.add(f),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(p+0,f.x,f.y,f.z),i.setXYZ(p+1,f.x,f.y,f.z),i.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,h=a.normalized,p=new c.constructor(l.length*f);let m=0,_=0;for(let y=0,u=l.length;y<u;y++){a.isInterleavedBufferAttribute?m=l[y]*a.data.stride+a.offset:m=l[y]*f;for(let d=0;d<f;d++)p[_++]=c[m++]}return new qt(p,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ti,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){const p=c[f],m=e(p,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,p=c.length;h<p;h++){const m=c[h];f.push(m.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const r=e.morphAttributes;for(const c in r){const f=[],h=r[c];for(let p=0,m=h.length;p<m;p++)f.push(h[p].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mc=new dt,ai=new eg,dr=new pl,Sc=new J,pr=new J,mr=new J,gr=new J,Va=new J,_r=new J,Ec=new J,vr=new J;class an extends Ct{constructor(e=new ti,t=new yh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){_r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=a[l],h=r[l];f!==0&&(Va.fromBufferAttribute(h,e),o?_r.addScaledVector(Va,f):_r.addScaledVector(Va.sub(t),f))}t.add(_r)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dr.copy(i.boundingSphere),dr.applyMatrix4(r),ai.copy(e.ray).recast(e.near),!(dr.containsPoint(ai.origin)===!1&&(ai.intersectSphere(dr,Sc)===null||ai.origin.distanceToSquared(Sc)>(e.far-e.near)**2))&&(Mc.copy(r).invert(),ai.copy(e.ray).applyMatrix4(Mc),!(i.boundingBox!==null&&ai.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ai)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=p.length;_<y;_++){const u=p[_],d=o[u.materialIndex],S=Math.max(u.start,m.start),x=Math.min(a.count,Math.min(u.start+u.count,m.start+m.count));for(let E=S,C=x;E<C;E+=3){const w=a.getX(E),A=a.getX(E+1),D=a.getX(E+2);s=xr(this,d,e,i,c,f,h,w,A,D),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let u=_,d=y;u<d;u+=3){const S=a.getX(u),x=a.getX(u+1),E=a.getX(u+2);s=xr(this,o,e,i,c,f,h,S,x,E),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=p.length;_<y;_++){const u=p[_],d=o[u.materialIndex],S=Math.max(u.start,m.start),x=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));for(let E=S,C=x;E<C;E+=3){const w=E,A=E+1,D=E+2;s=xr(this,d,e,i,c,f,h,w,A,D),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let u=_,d=y;u<d;u+=3){const S=u,x=u+1,E=u+2;s=xr(this,o,e,i,c,f,h,S,x,E),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}}function cg(n,e,t,i,s,r,o,a){let l;if(e.side===Dt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Jn,a),l===null)return null;vr.copy(a),vr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(vr);return c<t.near||c>t.far?null:{distance:c,point:vr.clone(),object:n}}function xr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,pr),n.getVertexPosition(l,mr),n.getVertexPosition(c,gr);const f=cg(n,e,t,i,pr,mr,gr,Ec);if(f){const h=new J;sn.getBarycoord(Ec,pr,mr,gr,h),s&&(f.uv=sn.getInterpolatedAttribute(s,a,l,c,h,new et)),r&&(f.uv1=sn.getInterpolatedAttribute(r,a,l,c,h,new et)),o&&(f.normal=sn.getInterpolatedAttribute(o,a,l,c,h,new J),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new J,materialIndex:0};sn.getNormal(pr,mr,gr,p.normal),f.face=p,f.barycoord=h}return f}class Ws extends ti{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],h=[];let p=0,m=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new yi(c,3)),this.setAttribute("normal",new yi(f,3)),this.setAttribute("uv",new yi(h,2));function _(y,u,d,S,x,E,C,w,A,D,z){const v=E/A,M=C/D,I=E/2,P=C/2,H=w/2,Q=A+1,N=D+1;let K=0,F=0;const fe=new J;for(let ne=0;ne<N;ne++){const re=ne*M-P;for(let Ee=0;Ee<Q;Ee++){const te=Ee*v-I;fe[y]=te*S,fe[u]=re*x,fe[d]=H,c.push(fe.x,fe.y,fe.z),fe[y]=0,fe[u]=0,fe[d]=w>0?1:-1,f.push(fe.x,fe.y,fe.z),h.push(Ee/A),h.push(1-ne/D),K+=1}}for(let ne=0;ne<D;ne++)for(let re=0;re<A;re++){const Ee=p+re+Q*ne,te=p+re+Q*(ne+1),B=p+(re+1)+Q*(ne+1),q=p+(re+1)+Q*ne;l.push(Ee,te,q),l.push(te,B,q),F+=6}a.addGroup(m,F,z),m+=F,p+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ss(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Lt(n){const e={};for(let t=0;t<n.length;t++){const i=ss(n[t]);for(const s in i)e[s]=i[s]}return e}function fg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Eh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const hg={clone:ss,merge:Lt};var ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends Vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ug,this.fragmentShader=dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=fg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class wh extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Pn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new J,wc=new et,bc=new et;class Vt extends wh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z)}getViewSize(e,t){return this.getViewBounds(e,wc,bc),t.subVectors(bc,wc)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ts*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ki=-90,Gi=1;class pg extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Vt(ki,Gi,e,t);s.layers=this.layers,this.add(s);const r=new Vt(ki,Gi,e,t);r.layers=this.layers,this.add(r);const o=new Vt(ki,Gi,e,t);o.layers=this.layers,this.add(o);const a=new Vt(ki,Gi,e,t);a.layers=this.layers,this.add(a);const l=new Vt(ki,Gi,e,t);l.layers=this.layers,this.add(l);const c=new Vt(ki,Gi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Pn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,f]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,f),e.setRenderTarget(h,p,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class bh extends It{constructor(e,t,i,s,r,o,a,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:es,super(e,t,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mg extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new bh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ws(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:qn});r.uniforms.tEquirect.value=t;const o=new an(s,r),a=t.minFilter;return t.minFilter===_i&&(t.minFilter=nn),new pg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const Wa=new J,gg=new J,_g=new Xe;class hi{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Wa.subVectors(i,t).cross(gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Wa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||_g.getNormalMatrix(e),s=this.coplanarPoint(Wa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const oi=new pl,yr=new J;class ml{constructor(e=new hi,t=new hi,i=new hi,s=new hi,r=new hi,o=new hi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pn){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],h=s[6],p=s[7],m=s[8],_=s[9],y=s[10],u=s[11],d=s[12],S=s[13],x=s[14],E=s[15];if(i[0].setComponents(l-r,p-c,u-m,E-d).normalize(),i[1].setComponents(l+r,p+c,u+m,E+d).normalize(),i[2].setComponents(l+o,p+f,u+_,E+S).normalize(),i[3].setComponents(l-o,p-f,u-_,E-S).normalize(),i[4].setComponents(l-a,p-h,u-y,E-x).normalize(),t===Pn)i[5].setComponents(l+a,p+h,u+y,E+x).normalize();else if(t===Vr)i[5].setComponents(a,h,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(e){return oi.center.set(0,0,0),oi.radius=.7071067811865476,oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(yr.x=s.normal.x>0?e.max.x:e.min.x,yr.y=s.normal.y>0?e.max.y:e.min.y,yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Th(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function vg(n){const e=new WeakMap;function t(a,l){const c=a.array,f=a.usage,h=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,f),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const f=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,f);else{h.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<h.length;m++){const _=h[p],y=h[m];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++p,h[p]=y)}h.length=p+1;for(let m=0,_=h.length;m<_;m++){const y=h[m];n.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class ea extends ti{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,h=e/a,p=t/l,m=[],_=[],y=[],u=[];for(let d=0;d<f;d++){const S=d*p-o;for(let x=0;x<c;x++){const E=x*h-r;_.push(E,-S,0),y.push(0,0,1),u.push(x/a),u.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<a;S++){const x=S+c*d,E=S+c*(d+1),C=S+1+c*(d+1),w=S+1+c*d;m.push(x,E,w),m.push(E,C,w)}this.setIndex(m),this.setAttribute("position",new yi(_,3)),this.setAttribute("normal",new yi(y,3)),this.setAttribute("uv",new yi(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ea(e.width,e.height,e.widthSegments,e.heightSegments)}}var xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ag=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ig=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Dg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Vg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Wg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",jg=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,n_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,o_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,h_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,u_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,__=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,v_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,x_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,y_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,R_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,N_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,O_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,H_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,nv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,iv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ov=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,uv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,bv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Tv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Av=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Iv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Dv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ov=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,kv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Vv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,qv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$v=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,We={alphahash_fragment:xg,alphahash_pars_fragment:yg,alphamap_fragment:Mg,alphamap_pars_fragment:Sg,alphatest_fragment:Eg,alphatest_pars_fragment:wg,aomap_fragment:bg,aomap_pars_fragment:Tg,batching_pars_vertex:Ag,batching_vertex:Rg,begin_vertex:Cg,beginnormal_vertex:Pg,bsdfs:Lg,iridescence_fragment:Ig,bumpmap_pars_fragment:Dg,clipping_planes_fragment:Ug,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Fg,clipping_planes_vertex:Og,color_fragment:Bg,color_pars_fragment:kg,color_pars_vertex:Gg,color_vertex:zg,common:Hg,cube_uv_reflection_fragment:Vg,defaultnormal_vertex:Wg,displacementmap_pars_vertex:Xg,displacementmap_vertex:Yg,emissivemap_fragment:qg,emissivemap_pars_fragment:$g,colorspace_fragment:Kg,colorspace_pars_fragment:jg,envmap_fragment:Zg,envmap_common_pars_fragment:Jg,envmap_pars_fragment:Qg,envmap_pars_vertex:e_,envmap_physical_pars_fragment:h_,envmap_vertex:t_,fog_vertex:n_,fog_pars_vertex:i_,fog_fragment:s_,fog_pars_fragment:r_,gradientmap_pars_fragment:a_,lightmap_pars_fragment:o_,lights_lambert_fragment:l_,lights_lambert_pars_fragment:c_,lights_pars_begin:f_,lights_toon_fragment:u_,lights_toon_pars_fragment:d_,lights_phong_fragment:p_,lights_phong_pars_fragment:m_,lights_physical_fragment:g_,lights_physical_pars_fragment:__,lights_fragment_begin:v_,lights_fragment_maps:x_,lights_fragment_end:y_,logdepthbuf_fragment:M_,logdepthbuf_pars_fragment:S_,logdepthbuf_pars_vertex:E_,logdepthbuf_vertex:w_,map_fragment:b_,map_pars_fragment:T_,map_particle_fragment:A_,map_particle_pars_fragment:R_,metalnessmap_fragment:C_,metalnessmap_pars_fragment:P_,morphinstance_vertex:L_,morphcolor_vertex:I_,morphnormal_vertex:D_,morphtarget_pars_vertex:U_,morphtarget_vertex:N_,normal_fragment_begin:F_,normal_fragment_maps:O_,normal_pars_fragment:B_,normal_pars_vertex:k_,normal_vertex:G_,normalmap_pars_fragment:z_,clearcoat_normal_fragment_begin:H_,clearcoat_normal_fragment_maps:V_,clearcoat_pars_fragment:W_,iridescence_pars_fragment:X_,opaque_fragment:Y_,packing:q_,premultiplied_alpha_fragment:$_,project_vertex:K_,dithering_fragment:j_,dithering_pars_fragment:Z_,roughnessmap_fragment:J_,roughnessmap_pars_fragment:Q_,shadowmap_pars_fragment:ev,shadowmap_pars_vertex:tv,shadowmap_vertex:nv,shadowmask_pars_fragment:iv,skinbase_vertex:sv,skinning_pars_vertex:rv,skinning_vertex:av,skinnormal_vertex:ov,specularmap_fragment:lv,specularmap_pars_fragment:cv,tonemapping_fragment:fv,tonemapping_pars_fragment:hv,transmission_fragment:uv,transmission_pars_fragment:dv,uv_pars_fragment:pv,uv_pars_vertex:mv,uv_vertex:gv,worldpos_vertex:_v,background_vert:vv,background_frag:xv,backgroundCube_vert:yv,backgroundCube_frag:Mv,cube_vert:Sv,cube_frag:Ev,depth_vert:wv,depth_frag:bv,distanceRGBA_vert:Tv,distanceRGBA_frag:Av,equirect_vert:Rv,equirect_frag:Cv,linedashed_vert:Pv,linedashed_frag:Lv,meshbasic_vert:Iv,meshbasic_frag:Dv,meshlambert_vert:Uv,meshlambert_frag:Nv,meshmatcap_vert:Fv,meshmatcap_frag:Ov,meshnormal_vert:Bv,meshnormal_frag:kv,meshphong_vert:Gv,meshphong_frag:zv,meshphysical_vert:Hv,meshphysical_frag:Vv,meshtoon_vert:Wv,meshtoon_frag:Xv,points_vert:Yv,points_frag:qv,shadow_vert:$v,shadow_frag:Kv,sprite_vert:jv,sprite_frag:Zv},xe={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},hn={basic:{uniforms:Lt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Lt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Lt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Lt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Lt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Lt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Lt([xe.points,xe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Lt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Lt([xe.common,xe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Lt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Lt([xe.sprite,xe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Lt([xe.common,xe.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Lt([xe.lights,xe.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};hn.physical={uniforms:Lt([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Mr={r:0,b:0,g:0},li=new pn,Jv=new dt;function Qv(n,e,t,i,s,r,o){const a=new Ze(0);let l=r===!0?0:1,c,f,h=null,p=0,m=null;function _(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?t:e).get(x)),x}function y(S){let x=!1;const E=_(S);E===null?d(a,l):E&&E.isColor&&(d(E,1),x=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function u(S,x){const E=_(x);E&&(E.isCubeTexture||E.mapping===Jr)?(f===void 0&&(f=new an(new Ws(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:ss(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),li.copy(x.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(li)),f.material.toneMapped=it.getTransfer(E.colorSpace)!==lt,(h!==E||p!==E.version||m!==n.toneMapping)&&(f.material.needsUpdate=!0,h=E,p=E.version,m=n.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new an(new ea(2,2),new Qn({name:"BackgroundMaterial",uniforms:ss(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=it.getTransfer(E.colorSpace)!==lt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||p!==E.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,p=E.version,m=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,x){S.getRGB(Mr,Eh(n)),i.buffers.color.setClear(Mr.r,Mr.g,Mr.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),l=x,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(a,l)},render:y,addToRenderList:u}}function ex(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let r=s,o=!1;function a(v,M,I,P,H){let Q=!1;const N=h(P,I,M);r!==N&&(r=N,c(r.object)),Q=m(v,P,I,H),Q&&_(v,P,I,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,E(v,M,I,P),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function f(v){return n.deleteVertexArray(v)}function h(v,M,I){const P=I.wireframe===!0;let H=i[v.id];H===void 0&&(H={},i[v.id]=H);let Q=H[M.id];Q===void 0&&(Q={},H[M.id]=Q);let N=Q[P];return N===void 0&&(N=p(l()),Q[P]=N),N}function p(v){const M=[],I=[],P=[];for(let H=0;H<t;H++)M[H]=0,I[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:I,attributeDivisors:P,object:v,attributes:{},index:null}}function m(v,M,I,P){const H=r.attributes,Q=M.attributes;let N=0;const K=I.getAttributes();for(const F in K)if(K[F].location>=0){const ne=H[F];let re=Q[F];if(re===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(re=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(re=v.instanceColor)),ne===void 0||ne.attribute!==re||re&&ne.data!==re.data)return!0;N++}return r.attributesNum!==N||r.index!==P}function _(v,M,I,P){const H={},Q=M.attributes;let N=0;const K=I.getAttributes();for(const F in K)if(K[F].location>=0){let ne=Q[F];ne===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor));const re={};re.attribute=ne,ne&&ne.data&&(re.data=ne.data),H[F]=re,N++}r.attributes=H,r.attributesNum=N,r.index=P}function y(){const v=r.newAttributes;for(let M=0,I=v.length;M<I;M++)v[M]=0}function u(v){d(v,0)}function d(v,M){const I=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;I[v]=1,P[v]===0&&(n.enableVertexAttribArray(v),P[v]=1),H[v]!==M&&(n.vertexAttribDivisor(v,M),H[v]=M)}function S(){const v=r.newAttributes,M=r.enabledAttributes;for(let I=0,P=M.length;I<P;I++)M[I]!==v[I]&&(n.disableVertexAttribArray(I),M[I]=0)}function x(v,M,I,P,H,Q,N){N===!0?n.vertexAttribIPointer(v,M,I,H,Q):n.vertexAttribPointer(v,M,I,P,H,Q)}function E(v,M,I,P){y();const H=P.attributes,Q=I.getAttributes(),N=M.defaultAttributeValues;for(const K in Q){const F=Q[K];if(F.location>=0){let fe=H[K];if(fe===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(fe=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(fe=v.instanceColor)),fe!==void 0){const ne=fe.normalized,re=fe.itemSize,Ee=e.get(fe);if(Ee===void 0)continue;const te=Ee.buffer,B=Ee.type,q=Ee.bytesPerElement,oe=B===n.INT||B===n.UNSIGNED_INT||fe.gpuType===al;if(fe.isInterleavedBufferAttribute){const le=fe.data,U=le.stride,ee=fe.offset;if(le.isInstancedInterleavedBuffer){for(let ue=0;ue<F.locationSize;ue++)d(F.location+ue,le.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ue=0;ue<F.locationSize;ue++)u(F.location+ue);n.bindBuffer(n.ARRAY_BUFFER,te);for(let ue=0;ue<F.locationSize;ue++)x(F.location+ue,re/F.locationSize,B,ne,U*q,(ee+re/F.locationSize*ue)*q,oe)}else{if(fe.isInstancedBufferAttribute){for(let le=0;le<F.locationSize;le++)d(F.location+le,fe.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let le=0;le<F.locationSize;le++)u(F.location+le);n.bindBuffer(n.ARRAY_BUFFER,te);for(let le=0;le<F.locationSize;le++)x(F.location+le,re/F.locationSize,B,ne,re*q,re/F.locationSize*le*q,oe)}}else if(N!==void 0){const ne=N[K];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(F.location,ne);break;case 3:n.vertexAttrib3fv(F.location,ne);break;case 4:n.vertexAttrib4fv(F.location,ne);break;default:n.vertexAttrib1fv(F.location,ne)}}}}S()}function C(){D();for(const v in i){const M=i[v];for(const I in M){const P=M[I];for(const H in P)f(P[H].object),delete P[H];delete M[I]}delete i[v]}}function w(v){if(i[v.id]===void 0)return;const M=i[v.id];for(const I in M){const P=M[I];for(const H in P)f(P[H].object),delete P[H];delete M[I]}delete i[v.id]}function A(v){for(const M in i){const I=i[M];if(I[v.id]===void 0)continue;const P=I[v.id];for(const H in P)f(P[H].object),delete P[H];delete I[v.id]}}function D(){z(),o=!0,r!==s&&(r=s,c(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:z,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:u,disableUnusedAttributes:S}}function tx(n,e,t){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function o(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),t.update(f,i,h))}function a(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let m=0;for(let _=0;_<h;_++)m+=f[_];t.update(m,i,1)}function l(c,f,h,p){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],f[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,f,0,p,0,h);let _=0;for(let y=0;y<h;y++)_+=f[y];for(let y=0;y<p.length;y++)t.update(_,i,p[y])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function nx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==rn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const D=A===Gs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Dn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Cn&&!D)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(p===!0){const A=e.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=_>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:u,maxAttributes:d,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:E,vertexTextures:C,maxSamples:w}}function ix(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new hi,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const m=h.length!==0||p||i!==0||s;return s=p,i=h.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=f(h,p,0)},this.setState=function(h,p,m){const _=h.clippingPlanes,y=h.clipIntersection,u=h.clipShadows,d=n.get(h);if(!s||_===null||_.length===0||r&&!u)r?f(null):c();else{const S=r?0:i,x=S*4;let E=d.clippingState||null;l.value=E,E=f(_,p,x,m);for(let C=0;C!==x;++C)E[C]=t[C];d.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,p,m,_){const y=h!==null?h.length:0;let u=null;if(y!==0){if(u=l.value,_!==!0||u===null){const d=m+y*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(u===null||u.length<d)&&(u=new Float32Array(d));for(let x=0,E=m;x!==y;++x,E+=4)o.copy(h[x]).applyMatrix4(S,a),o.normal.toArray(u,E),u[E+3]=o.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,u}}function sx(n){let e=new WeakMap;function t(o,a){return a===go?o.mapping=es:a===_o&&(o.mapping=ts),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===go||a===_o)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new mg(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Ah extends wh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Xi=4,Tc=[.125,.215,.35,.446,.526,.582],mi=20,Xa=new Ah,Ac=new Ze;let Ya=null,qa=0,$a=0,Ka=!1;const ui=(1+Math.sqrt(5))/2,zi=1/ui,Rc=[new J(-ui,zi,0),new J(ui,zi,0),new J(-zi,0,ui),new J(zi,0,ui),new J(0,ui,-zi),new J(0,ui,zi),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class Cc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ya=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ya,qa,$a),this._renderer.xr.enabled=Ka,e.scissorTest=!1,Sr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ya=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Gs,format:rn,colorSpace:ei,depthBuffer:!1},s=Pc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pc(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rx(r)),this._blurMaterial=ax(r,e,t)}return s}_compileMaterial(e){const t=new an(this._lodPlanes[0],e);this._renderer.compile(t,Xa)}_sceneToCubeUV(e,t,i,s){const a=new Vt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Ac),f.toneMapping=$n,f.autoClear=!1;const m=new yh({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),_=new an(new Ws,m);let y=!1;const u=e.background;u?u.isColor&&(m.color.copy(u),e.background=null,y=!0):(m.color.copy(Ac),y=!0);for(let d=0;d<6;d++){const S=d%3;S===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):S===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const x=this._cubeSize;Sr(s,S*x,d>2?x:0,x,x),f.setRenderTarget(s),y&&f.render(_,a),f.render(e,a)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=p,f.autoClear=h,e.background=u}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===es||e.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new an(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Sr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Xa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rc[(s-r-1)%Rc.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new an(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*mi-1),y=r/_,u=isFinite(r)?1+Math.floor(f*y):mi;u>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${mi}`);const d=[];let S=0;for(let A=0;A<mi;++A){const D=A/y,z=Math.exp(-D*D/2);d.push(z),A===0?S+=z:A<u&&(S+=2*z)}for(let A=0;A<d.length;A++)d[A]=d[A]/S;p.envMap.value=e.texture,p.samples.value=u,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:x}=this;p.dTheta.value=_,p.mipInt.value=x-i;const E=this._sizeLods[s],C=3*E*(s>x-Xi?s-x+Xi:0),w=4*(this._cubeSize-E);Sr(t,C,w,3*E,2*E),l.setRenderTarget(t),l.render(h,Xa)}}function rx(n){const e=[],t=[],i=[];let s=n;const r=n-Xi+1+Tc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Xi?l=Tc[o-n+Xi-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),f=-c,h=1+c,p=[f,f,h,f,h,h,f,f,h,h,f,h],m=6,_=6,y=3,u=2,d=1,S=new Float32Array(y*_*m),x=new Float32Array(u*_*m),E=new Float32Array(d*_*m);for(let w=0;w<m;w++){const A=w%3*2/3-1,D=w>2?0:-1,z=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];S.set(z,y*_*w),x.set(p,u*_*w);const v=[w,w,w,w,w,w];E.set(v,d*_*w)}const C=new ti;C.setAttribute("position",new qt(S,y)),C.setAttribute("uv",new qt(x,u)),C.setAttribute("faceIndex",new qt(E,d)),e.push(C),s>Xi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Pc(n,e,t){const i=new Ei(n,e,t);return i.texture.mapping=Jr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ax(n,e,t){const i=new Float32Array(mi),s=new J(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Lc(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Ic(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function gl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ox(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===go||l===_o,f=l===es||l===ts;if(c||f){let h=e.get(a);const p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Cc(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return c&&m&&m.height>0||f&&m&&s(m)?(t===null&&(t=new Cc(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function lx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Nr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function cx(n,e,t,i){const s={},r=new WeakMap;function o(h){const p=h.target;p.index!==null&&e.remove(p.index);for(const _ in p.attributes)e.remove(p.attributes[_]);for(const _ in p.morphAttributes){const y=p.morphAttributes[_];for(let u=0,d=y.length;u<d;u++)e.remove(y[u])}p.removeEventListener("dispose",o),delete s[p.id];const m=r.get(p);m&&(e.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(h){const p=h.attributes;for(const _ in p)e.update(p[_],n.ARRAY_BUFFER);const m=h.morphAttributes;for(const _ in m){const y=m[_];for(let u=0,d=y.length;u<d;u++)e.update(y[u],n.ARRAY_BUFFER)}}function c(h){const p=[],m=h.index,_=h.attributes.position;let y=0;if(m!==null){const S=m.array;y=m.version;for(let x=0,E=S.length;x<E;x+=3){const C=S[x+0],w=S[x+1],A=S[x+2];p.push(C,w,w,A,A,C)}}else if(_!==void 0){const S=_.array;y=_.version;for(let x=0,E=S.length/3-1;x<E;x+=3){const C=x+0,w=x+1,A=x+2;p.push(C,w,w,A,A,C)}}else return;const u=new(mh(p)?Sh:Mh)(p,1);u.version=y;const d=r.get(h);d&&e.remove(d),r.set(h,u)}function f(h){const p=r.get(h);if(p){const m=h.index;m!==null&&p.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function fx(n,e,t){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){n.drawElements(i,m,r,p*o),t.update(m,i,1)}function c(p,m,_){_!==0&&(n.drawElementsInstanced(i,m,r,p*o,_),t.update(m,i,_))}function f(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,_);let u=0;for(let d=0;d<_;d++)u+=m[d];t.update(u,i,1)}function h(p,m,_,y){if(_===0)return;const u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<p.length;d++)c(p[d]/o,m[d],y[d]);else{u.multiDrawElementsInstancedWEBGL(i,m,0,r,p,0,y,0,_);let d=0;for(let S=0;S<_;S++)d+=m[S];for(let S=0;S<y.length;S++)t.update(d,i,y[S])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function hx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ux(n,e,t){const i=new WeakMap,s=new ut;function r(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let p=i.get(a);if(p===void 0||p.count!==h){let z=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",z)};p!==void 0&&p.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),y===!0&&(x=3);let E=a.attributes.position.count*x,C=1;E>e.maxTextureSize&&(C=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const w=new Float32Array(E*C*4*h),A=new _h(w,E,C,h);A.type=Cn,A.needsUpdate=!0;const D=x*4;for(let v=0;v<h;v++){const M=u[v],I=d[v],P=S[v],H=E*C*4*v;for(let Q=0;Q<M.count;Q++){const N=Q*D;m===!0&&(s.fromBufferAttribute(M,Q),w[H+N+0]=s.x,w[H+N+1]=s.y,w[H+N+2]=s.z,w[H+N+3]=0),_===!0&&(s.fromBufferAttribute(I,Q),w[H+N+4]=s.x,w[H+N+5]=s.y,w[H+N+6]=s.z,w[H+N+7]=0),y===!0&&(s.fromBufferAttribute(P,Q),w[H+N+8]=s.x,w[H+N+9]=s.y,w[H+N+10]=s.z,w[H+N+11]=P.itemSize===4?s.w:1)}}p={count:h,texture:A,size:new et(E,C)},i.set(a,p),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function dx(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class Rh extends It{constructor(e,t,i,s,r,o,a,l,c,f=$i){if(f!==$i&&f!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===$i&&(i=Si),i===void 0&&f===is&&(i=ns),super(null,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Yt,this.minFilter=l!==void 0?l:Yt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Ch=new It,Dc=new Rh(1,1),Ph=new _h,Lh=new J0,Ih=new bh,Uc=[],Nc=[],Fc=new Float32Array(16),Oc=new Float32Array(9),Bc=new Float32Array(4);function fs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Uc[s];if(r===void 0&&(r=new Float32Array(s),Uc[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function _t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ta(n,e){let t=Nc[e];t===void 0&&(t=new Int32Array(e),Nc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function px(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function mx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;n.uniform2fv(this.addr,e),vt(t,e)}}function gx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;n.uniform3fv(this.addr,e),vt(t,e)}}function _x(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;n.uniform4fv(this.addr,e),vt(t,e)}}function vx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,i))return;Bc.set(i),n.uniformMatrix2fv(this.addr,!1,Bc),vt(t,i)}}function xx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,i))return;Oc.set(i),n.uniformMatrix3fv(this.addr,!1,Oc),vt(t,i)}}function yx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,i))return;Fc.set(i),n.uniformMatrix4fv(this.addr,!1,Fc),vt(t,i)}}function Mx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Sx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;n.uniform2iv(this.addr,e),vt(t,e)}}function Ex(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;n.uniform3iv(this.addr,e),vt(t,e)}}function wx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;n.uniform4iv(this.addr,e),vt(t,e)}}function bx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Tx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;n.uniform2uiv(this.addr,e),vt(t,e)}}function Ax(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;n.uniform3uiv(this.addr,e),vt(t,e)}}function Rx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;n.uniform4uiv(this.addr,e),vt(t,e)}}function Cx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Dc.compareFunction=ph,r=Dc):r=Ch,t.setTexture2D(e||r,s)}function Px(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Lh,s)}function Lx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ih,s)}function Ix(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ph,s)}function Dx(n){switch(n){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return _x;case 35674:return vx;case 35675:return xx;case 35676:return yx;case 5124:case 35670:return Mx;case 35667:case 35671:return Sx;case 35668:case 35672:return Ex;case 35669:case 35673:return wx;case 5125:return bx;case 36294:return Tx;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Ix}}function Ux(n,e){n.uniform1fv(this.addr,e)}function Nx(n,e){const t=fs(e,this.size,2);n.uniform2fv(this.addr,t)}function Fx(n,e){const t=fs(e,this.size,3);n.uniform3fv(this.addr,t)}function Ox(n,e){const t=fs(e,this.size,4);n.uniform4fv(this.addr,t)}function Bx(n,e){const t=fs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kx(n,e){const t=fs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Gx(n,e){const t=fs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function zx(n,e){n.uniform1iv(this.addr,e)}function Hx(n,e){n.uniform2iv(this.addr,e)}function Vx(n,e){n.uniform3iv(this.addr,e)}function Wx(n,e){n.uniform4iv(this.addr,e)}function Xx(n,e){n.uniform1uiv(this.addr,e)}function Yx(n,e){n.uniform2uiv(this.addr,e)}function qx(n,e){n.uniform3uiv(this.addr,e)}function $x(n,e){n.uniform4uiv(this.addr,e)}function Kx(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);_t(i,r)||(n.uniform1iv(this.addr,r),vt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ch,r[o])}function jx(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);_t(i,r)||(n.uniform1iv(this.addr,r),vt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Lh,r[o])}function Zx(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);_t(i,r)||(n.uniform1iv(this.addr,r),vt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ih,r[o])}function Jx(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);_t(i,r)||(n.uniform1iv(this.addr,r),vt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ph,r[o])}function Qx(n){switch(n){case 5126:return Ux;case 35664:return Nx;case 35665:return Fx;case 35666:return Ox;case 35674:return Bx;case 35675:return kx;case 35676:return Gx;case 5124:case 35670:return zx;case 35667:case 35671:return Hx;case 35668:case 35672:return Vx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return Yx;case 36295:return qx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}class e1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Dx(t.type)}}class t1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qx(t.type)}}class n1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const ja=/(\w+)(\])?(\[|\.)?/g;function kc(n,e){n.seq.push(e),n.map[e.id]=e}function i1(n,e,t){const i=n.name,s=i.length;for(ja.lastIndex=0;;){const r=ja.exec(i),o=ja.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){kc(t,c===void 0?new e1(a,n,e):new t1(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new n1(a),kc(t,h)),t=h}}}class Fr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);i1(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Gc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const s1=37297;let r1=0;function a1(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function o1(n){const e=it.getPrimaries(it.workingColorSpace),t=it.getPrimaries(n);let i;switch(e===t?i="":e===Hr&&t===zr?i="LinearDisplayP3ToLinearSRGB":e===zr&&t===Hr&&(i="LinearSRGBToLinearDisplayP3"),n){case ei:case Qr:return[i,"LinearTransferOETF"];case tn:case ul:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function zc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+a1(n.getShaderSource(e),o)}else return s}function l1(n,e){const t=o1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function c1(n,e){let t;switch(e){case c0:t="Linear";break;case f0:t="Reinhard";break;case h0:t="Cineon";break;case u0:t="ACESFilmic";break;case p0:t="AgX";break;case m0:t="Neutral";break;case d0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Er=new J;function f1(){it.getLuminanceCoefficients(Er);const n=Er.x.toFixed(4),e=Er.y.toFixed(4),t=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function u1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function d1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ss(n){return n!==""}function Hc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(n){return n.replace(p1,g1)}const m1=new Map;function g1(n,e){let t=We[e];if(t===void 0){const i=m1.get(e);if(i!==void 0)t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Yo(t)}const _1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(n){return n.replace(_1,v1)}function v1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function x1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===eh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Hm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function y1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case es:case ts:e="ENVMAP_TYPE_CUBE";break;case Jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function M1(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ts:e="ENVMAP_MODE_REFRACTION";break}return e}function S1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case th:e="ENVMAP_BLENDING_MULTIPLY";break;case o0:e="ENVMAP_BLENDING_MIX";break;case l0:e="ENVMAP_BLENDING_ADD";break}return e}function E1(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function w1(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=x1(t),c=y1(t),f=M1(t),h=S1(t),p=E1(t),m=h1(t),_=u1(r),y=s.createProgram();let u,d,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ss).join(`
`),u.length>0&&(u+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ss).join(`
`),d.length>0&&(d+=`
`)):(u=[Xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),d=[Xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?We.tonemapping_pars_fragment:"",t.toneMapping!==$n?c1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,l1("linearToOutputTexel",t.outputColorSpace),f1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ss).join(`
`)),o=Yo(o),o=Hc(o,t),o=Vc(o,t),a=Yo(a),a=Hc(a,t),a=Vc(a,t),o=Wc(o),a=Wc(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,u=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,d=["#define varying in",t.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=S+u+o,E=S+d+a,C=Gc(s,s.VERTEX_SHADER,x),w=Gc(s,s.FRAGMENT_SHADER,E);s.attachShader(y,C),s.attachShader(y,w),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(M){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(y).trim(),P=s.getShaderInfoLog(C).trim(),H=s.getShaderInfoLog(w).trim();let Q=!0,N=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,C,w);else{const K=zc(s,C,"vertex"),F=zc(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+I+`
`+K+`
`+F)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(P===""||H==="")&&(N=!1);N&&(M.diagnostics={runnable:Q,programLog:I,vertexShader:{log:P,prefix:u},fragmentShader:{log:H,prefix:d}})}s.deleteShader(C),s.deleteShader(w),D=new Fr(s,y),z=d1(s,y)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let z;this.getAttributes=function(){return z===void 0&&A(this),z};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,s1)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=w,this}let b1=0;class T1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new A1(e),t.set(e,i)),i}}class A1{constructor(e){this.id=b1++,this.code=e,this.usedTimes=0}}function R1(n,e,t,i,s,r,o){const a=new vh,l=new T1,c=new Set,f=[],h=s.logarithmicDepthBuffer,p=s.reverseDepthBuffer,m=s.vertexTextures;let _=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return c.add(v),v===0?"uv":`uv${v}`}function d(v,M,I,P,H){const Q=P.fog,N=H.geometry,K=v.isMeshStandardMaterial?P.environment:null,F=(v.isMeshStandardMaterial?t:e).get(v.envMap||K),fe=F&&F.mapping===Jr?F.image.height:null,ne=y[v.type];v.precision!==null&&(_=s.getMaxPrecision(v.precision),_!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",_,"instead."));const re=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Ee=re!==void 0?re.length:0;let te=0;N.morphAttributes.position!==void 0&&(te=1),N.morphAttributes.normal!==void 0&&(te=2),N.morphAttributes.color!==void 0&&(te=3);let B,q,oe,le;if(ne){const ze=hn[ne];B=ze.vertexShader,q=ze.fragmentShader}else B=v.vertexShader,q=v.fragmentShader,l.update(v),oe=l.getVertexShaderID(v),le=l.getFragmentShaderID(v);const U=n.getRenderTarget(),ee=H.isInstancedMesh===!0,ue=H.isBatchedMesh===!0,ge=!!v.map,be=!!v.matcap,L=!!F,Ke=!!v.aoMap,Le=!!v.lightMap,Me=!!v.bumpMap,Te=!!v.normalMap,je=!!v.displacementMap,Fe=!!v.emissiveMap,T=!!v.metalnessMap,g=!!v.roughnessMap,R=v.anisotropy>0,W=v.clearcoat>0,Y=v.dispersion>0,G=v.iridescence>0,ae=v.sheen>0,se=v.transmission>0,ce=R&&!!v.anisotropyMap,Ne=W&&!!v.clearcoatMap,he=W&&!!v.clearcoatNormalMap,me=W&&!!v.clearcoatRoughnessMap,Ie=G&&!!v.iridescenceMap,Ae=G&&!!v.iridescenceThicknessMap,ve=ae&&!!v.sheenColorMap,Oe=ae&&!!v.sheenRoughnessMap,Be=!!v.specularMap,Qe=!!v.specularColorMap,O=!!v.specularIntensityMap,ye=se&&!!v.transmissionMap,$=se&&!!v.thicknessMap,ie=!!v.gradientMap,_e=!!v.alphaMap,pe=v.alphaTest>0,He=!!v.alphaHash,X=!!v.extensions;let Re=$n;v.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Re=n.toneMapping);const we={shaderID:ne,shaderType:v.type,shaderName:v.name,vertexShader:B,fragmentShader:q,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:le,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:_,batching:ue,batchingColor:ue&&H._colorsTexture!==null,instancing:ee,instancingColor:ee&&H.instanceColor!==null,instancingMorph:ee&&H.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:U===null?n.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ei,alphaToCoverage:!!v.alphaToCoverage,map:ge,matcap:be,envMap:L,envMapMode:L&&F.mapping,envMapCubeUVHeight:fe,aoMap:Ke,lightMap:Le,bumpMap:Me,normalMap:Te,displacementMap:m&&je,emissiveMap:Fe,normalMapObjectSpace:Te&&v.normalMapType===x0,normalMapTangentSpace:Te&&v.normalMapType===dh,metalnessMap:T,roughnessMap:g,anisotropy:R,anisotropyMap:ce,clearcoat:W,clearcoatMap:Ne,clearcoatNormalMap:he,clearcoatRoughnessMap:me,dispersion:Y,iridescence:G,iridescenceMap:Ie,iridescenceThicknessMap:Ae,sheen:ae,sheenColorMap:ve,sheenRoughnessMap:Oe,specularMap:Be,specularColorMap:Qe,specularIntensityMap:O,transmission:se,transmissionMap:ye,thicknessMap:$,gradientMap:ie,opaque:v.transparent===!1&&v.blending===qi&&v.alphaToCoverage===!1,alphaMap:_e,alphaTest:pe,alphaHash:He,combine:v.combine,mapUv:ge&&u(v.map.channel),aoMapUv:Ke&&u(v.aoMap.channel),lightMapUv:Le&&u(v.lightMap.channel),bumpMapUv:Me&&u(v.bumpMap.channel),normalMapUv:Te&&u(v.normalMap.channel),displacementMapUv:je&&u(v.displacementMap.channel),emissiveMapUv:Fe&&u(v.emissiveMap.channel),metalnessMapUv:T&&u(v.metalnessMap.channel),roughnessMapUv:g&&u(v.roughnessMap.channel),anisotropyMapUv:ce&&u(v.anisotropyMap.channel),clearcoatMapUv:Ne&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:he&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&u(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&u(v.sheenRoughnessMap.channel),specularMapUv:Be&&u(v.specularMap.channel),specularColorMapUv:Qe&&u(v.specularColorMap.channel),specularIntensityMapUv:O&&u(v.specularIntensityMap.channel),transmissionMapUv:ye&&u(v.transmissionMap.channel),thicknessMapUv:$&&u(v.thicknessMap.channel),alphaMapUv:_e&&u(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Te||R),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!N.attributes.uv&&(ge||_e),fog:!!Q,useFog:v.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:p,skinning:H.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:te,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Re,decodeVideoTexture:ge&&v.map.isVideoTexture===!0&&it.getTransfer(v.map.colorSpace)===lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===dn,flipSided:v.side===Dt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:X&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(X&&v.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function S(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const I in v.defines)M.push(I),M.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(x(M,v),E(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function x(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function E(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),v.push(a.mask)}function C(v){const M=y[v.type];let I;if(M){const P=hn[M];I=hg.clone(P.uniforms)}else I=v.uniforms;return I}function w(v,M){let I;for(let P=0,H=f.length;P<H;P++){const Q=f[P];if(Q.cacheKey===M){I=Q,++I.usedTimes;break}}return I===void 0&&(I=new w1(n,M,v,r),f.push(I)),I}function A(v){if(--v.usedTimes===0){const M=f.indexOf(v);f[M]=f[f.length-1],f.pop(),v.destroy()}}function D(v){l.remove(v)}function z(){l.dispose()}return{getParameters:d,getProgramCacheKey:S,getUniforms:C,acquireProgram:w,releaseProgram:A,releaseShaderCache:D,programs:f,dispose:z}}function C1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function P1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Yc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,p,m,_,y,u){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:p,material:m,groupOrder:_,renderOrder:h.renderOrder,z:y,group:u},n[e]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=m,d.groupOrder=_,d.renderOrder=h.renderOrder,d.z=y,d.group=u),e++,d}function a(h,p,m,_,y,u){const d=o(h,p,m,_,y,u);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):t.push(d)}function l(h,p,m,_,y,u){const d=o(h,p,m,_,y,u);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,p){t.length>1&&t.sort(h||P1),i.length>1&&i.sort(p||Yc),s.length>1&&s.sort(p||Yc)}function f(){for(let h=e,p=n.length;h<p;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function L1(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new qc,n.set(i,[o])):s>=r.length?(o=new qc,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function I1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new Ze};break;case"SpotLight":t={position:new J,direction:new J,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function D1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let U1=0;function N1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function F1(n){const e=new I1,t=D1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new J);const s=new J,r=new dt,o=new dt;function a(c){let f=0,h=0,p=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let m=0,_=0,y=0,u=0,d=0,S=0,x=0,E=0,C=0,w=0,A=0;c.sort(N1);for(let z=0,v=c.length;z<v;z++){const M=c[z],I=M.color,P=M.intensity,H=M.distance,Q=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)f+=I.r*P,h+=I.g*P,p+=I.b*P;else if(M.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(M.sh.coefficients[N],P);A++}else if(M.isDirectionalLight){const N=e.get(M);if(N.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const K=M.shadow,F=t.get(M);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,i.directionalShadow[m]=F,i.directionalShadowMap[m]=Q,i.directionalShadowMatrix[m]=M.shadow.matrix,S++}i.directional[m]=N,m++}else if(M.isSpotLight){const N=e.get(M);N.position.setFromMatrixPosition(M.matrixWorld),N.color.copy(I).multiplyScalar(P),N.distance=H,N.coneCos=Math.cos(M.angle),N.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),N.decay=M.decay,i.spot[y]=N;const K=M.shadow;if(M.map&&(i.spotLightMap[C]=M.map,C++,K.updateMatrices(M),M.castShadow&&w++),i.spotLightMatrix[y]=K.matrix,M.castShadow){const F=t.get(M);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,i.spotShadow[y]=F,i.spotShadowMap[y]=Q,E++}y++}else if(M.isRectAreaLight){const N=e.get(M);N.color.copy(I).multiplyScalar(P),N.halfWidth.set(M.width*.5,0,0),N.halfHeight.set(0,M.height*.5,0),i.rectArea[u]=N,u++}else if(M.isPointLight){const N=e.get(M);if(N.color.copy(M.color).multiplyScalar(M.intensity),N.distance=M.distance,N.decay=M.decay,M.castShadow){const K=M.shadow,F=t.get(M);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,F.shadowCameraNear=K.camera.near,F.shadowCameraFar=K.camera.far,i.pointShadow[_]=F,i.pointShadowMap[_]=Q,i.pointShadowMatrix[_]=M.shadow.matrix,x++}i.point[_]=N,_++}else if(M.isHemisphereLight){const N=e.get(M);N.skyColor.copy(M.color).multiplyScalar(P),N.groundColor.copy(M.groundColor).multiplyScalar(P),i.hemi[d]=N,d++}}u>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=p;const D=i.hash;(D.directionalLength!==m||D.pointLength!==_||D.spotLength!==y||D.rectAreaLength!==u||D.hemiLength!==d||D.numDirectionalShadows!==S||D.numPointShadows!==x||D.numSpotShadows!==E||D.numSpotMaps!==C||D.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=y,i.rectArea.length=u,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=E+C-w,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,D.directionalLength=m,D.pointLength=_,D.spotLength=y,D.rectAreaLength=u,D.hemiLength=d,D.numDirectionalShadows=S,D.numPointShadows=x,D.numSpotShadows=E,D.numSpotMaps=C,D.numLightProbes=A,i.version=U1++)}function l(c,f){let h=0,p=0,m=0,_=0,y=0;const u=f.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){const x=c[d];if(x.isDirectionalLight){const E=i.directional[h];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),h++}else if(x.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(u),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),m++}else if(x.isRectAreaLight){const E=i.rectArea[_];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(u),o.identity(),r.copy(x.matrixWorld),r.premultiply(u),o.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(u),p++}else if(x.isHemisphereLight){const E=i.hemi[y];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(u),y++}}}return{setup:a,setupView:l,state:i}}function $c(n){const e=new F1(n),t=[],i=[];function s(f){c.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function l(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function O1(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new $c(n),e.set(s,[a])):r>=o.length?(a=new $c(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class B1 extends Vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class k1 extends Vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const G1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function H1(n,e,t){let i=new ml;const s=new et,r=new et,o=new ut,a=new B1({depthPacking:v0}),l=new k1,c={},f=t.maxTextureSize,h={[Jn]:Dt,[Dt]:Jn,[dn]:dn},p=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:G1,fragmentShader:z1}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const _=new ti;_.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new an(_,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eh;let d=this.type;this.render=function(w,A,D){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||w.length===0)return;const z=n.getRenderTarget(),v=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),I=n.state;I.setBlending(qn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const P=d!==wn&&this.type===wn,H=d===wn&&this.type!==wn;for(let Q=0,N=w.length;Q<N;Q++){const K=w[Q],F=K.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const fe=F.getFrameExtents();if(s.multiply(fe),r.copy(F.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/fe.x),s.x=r.x*fe.x,F.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/fe.y),s.y=r.y*fe.y,F.mapSize.y=r.y)),F.map===null||P===!0||H===!0){const re=this.type!==wn?{minFilter:Yt,magFilter:Yt}:{};F.map!==null&&F.map.dispose(),F.map=new Ei(s.x,s.y,re),F.map.texture.name=K.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const ne=F.getViewportCount();for(let re=0;re<ne;re++){const Ee=F.getViewport(re);o.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),I.viewport(o),F.updateMatrices(K,re),i=F.getFrustum(),E(A,D,F.camera,K,this.type)}F.isPointLightShadow!==!0&&this.type===wn&&S(F,D),F.needsUpdate=!1}d=this.type,u.needsUpdate=!1,n.setRenderTarget(z,v,M)};function S(w,A){const D=e.update(y);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ei(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,D,p,y,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,D,m,y,null)}function x(w,A,D,z){let v=null;const M=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(M!==void 0)v=M;else if(v=D.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const I=v.uuid,P=A.uuid;let H=c[I];H===void 0&&(H={},c[I]=H);let Q=H[P];Q===void 0&&(Q=v.clone(),H[P]=Q,A.addEventListener("dispose",C)),v=Q}if(v.visible=A.visible,v.wireframe=A.wireframe,z===wn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:h[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const I=n.properties.get(v);I.light=D}return v}function E(w,A,D,z,v){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===wn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);const P=e.update(w),H=w.material;if(Array.isArray(H)){const Q=P.groups;for(let N=0,K=Q.length;N<K;N++){const F=Q[N],fe=H[F.materialIndex];if(fe&&fe.visible){const ne=x(w,fe,z,v);w.onBeforeShadow(n,w,A,D,P,ne,F),n.renderBufferDirect(D,null,P,ne,w,F),w.onAfterShadow(n,w,A,D,P,ne,F)}}}else if(H.visible){const Q=x(w,H,z,v);w.onBeforeShadow(n,w,A,D,P,Q,null),n.renderBufferDirect(D,null,P,Q,w,null),w.onAfterShadow(n,w,A,D,P,Q,null)}}const I=w.children;for(let P=0,H=I.length;P<H;P++)E(I[P],A,D,z,v)}function C(w){w.target.removeEventListener("dispose",C);for(const D in c){const z=c[D],v=w.target.uuid;v in z&&(z[v].dispose(),delete z[v])}}}const V1={[lo]:co,[fo]:po,[ho]:mo,[Qi]:uo,[co]:lo,[po]:fo,[mo]:ho,[uo]:Qi};function W1(n){function e(){let O=!1;const ye=new ut;let $=null;const ie=new ut(0,0,0,0);return{setMask:function(_e){$!==_e&&!O&&(n.colorMask(_e,_e,_e,_e),$=_e)},setLocked:function(_e){O=_e},setClear:function(_e,pe,He,X,Re){Re===!0&&(_e*=X,pe*=X,He*=X),ye.set(_e,pe,He,X),ie.equals(ye)===!1&&(n.clearColor(_e,pe,He,X),ie.copy(ye))},reset:function(){O=!1,$=null,ie.set(-1,0,0,0)}}}function t(){let O=!1,ye=!1,$=null,ie=null,_e=null;return{setReversed:function(pe){ye=pe},setTest:function(pe){pe?oe(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(pe){$!==pe&&!O&&(n.depthMask(pe),$=pe)},setFunc:function(pe){if(ye&&(pe=V1[pe]),ie!==pe){switch(pe){case lo:n.depthFunc(n.NEVER);break;case co:n.depthFunc(n.ALWAYS);break;case fo:n.depthFunc(n.LESS);break;case Qi:n.depthFunc(n.LEQUAL);break;case ho:n.depthFunc(n.EQUAL);break;case uo:n.depthFunc(n.GEQUAL);break;case po:n.depthFunc(n.GREATER);break;case mo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=pe}},setLocked:function(pe){O=pe},setClear:function(pe){_e!==pe&&(n.clearDepth(pe),_e=pe)},reset:function(){O=!1,$=null,ie=null,_e=null}}}function i(){let O=!1,ye=null,$=null,ie=null,_e=null,pe=null,He=null,X=null,Re=null;return{setTest:function(we){O||(we?oe(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(we){ye!==we&&!O&&(n.stencilMask(we),ye=we)},setFunc:function(we,ze,Je){($!==we||ie!==ze||_e!==Je)&&(n.stencilFunc(we,ze,Je),$=we,ie=ze,_e=Je)},setOp:function(we,ze,Je){(pe!==we||He!==ze||X!==Je)&&(n.stencilOp(we,ze,Je),pe=we,He=ze,X=Je)},setLocked:function(we){O=we},setClear:function(we){Re!==we&&(n.clearStencil(we),Re=we)},reset:function(){O=!1,ye=null,$=null,ie=null,_e=null,pe=null,He=null,X=null,Re=null}}}const s=new e,r=new t,o=new i,a=new WeakMap,l=new WeakMap;let c={},f={},h=new WeakMap,p=[],m=null,_=!1,y=null,u=null,d=null,S=null,x=null,E=null,C=null,w=new Ze(0,0,0),A=0,D=!1,z=null,v=null,M=null,I=null,P=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,N=0;const K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(K)[1]),Q=N>=1):K.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Q=N>=2);let F=null,fe={};const ne=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),Ee=new ut().fromArray(ne),te=new ut().fromArray(re);function B(O,ye,$,ie){const _e=new Uint8Array(4),pe=n.createTexture();n.bindTexture(O,pe),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<$;He++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(ye+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return pe}const q={};q[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),oe(n.DEPTH_TEST),r.setFunc(Qi),Le(!1),Me(ec),oe(n.CULL_FACE),L(qn);function oe(O){c[O]!==!0&&(n.enable(O),c[O]=!0)}function le(O){c[O]!==!1&&(n.disable(O),c[O]=!1)}function U(O,ye){return f[O]!==ye?(n.bindFramebuffer(O,ye),f[O]=ye,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ye),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ye),!0):!1}function ee(O,ye){let $=p,ie=!1;if(O){$=h.get(ye),$===void 0&&($=[],h.set(ye,$));const _e=O.textures;if($.length!==_e.length||$[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,He=_e.length;pe<He;pe++)$[pe]=n.COLOR_ATTACHMENT0+pe;$.length=_e.length,ie=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,ie=!0);ie&&n.drawBuffers($)}function ue(O){return m!==O?(n.useProgram(O),m=O,!0):!1}const ge={[pi]:n.FUNC_ADD,[Wm]:n.FUNC_SUBTRACT,[Xm]:n.FUNC_REVERSE_SUBTRACT};ge[Ym]=n.MIN,ge[qm]=n.MAX;const be={[$m]:n.ZERO,[Km]:n.ONE,[jm]:n.SRC_COLOR,[ao]:n.SRC_ALPHA,[n0]:n.SRC_ALPHA_SATURATE,[e0]:n.DST_COLOR,[Jm]:n.DST_ALPHA,[Zm]:n.ONE_MINUS_SRC_COLOR,[oo]:n.ONE_MINUS_SRC_ALPHA,[t0]:n.ONE_MINUS_DST_COLOR,[Qm]:n.ONE_MINUS_DST_ALPHA,[i0]:n.CONSTANT_COLOR,[s0]:n.ONE_MINUS_CONSTANT_COLOR,[r0]:n.CONSTANT_ALPHA,[a0]:n.ONE_MINUS_CONSTANT_ALPHA};function L(O,ye,$,ie,_e,pe,He,X,Re,we){if(O===qn){_===!0&&(le(n.BLEND),_=!1);return}if(_===!1&&(oe(n.BLEND),_=!0),O!==Vm){if(O!==y||we!==D){if((u!==pi||x!==pi)&&(n.blendEquation(n.FUNC_ADD),u=pi,x=pi),we)switch(O){case qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tc:n.blendFunc(n.ONE,n.ONE);break;case nc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ic:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case nc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ic:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}d=null,S=null,E=null,C=null,w.set(0,0,0),A=0,y=O,D=we}return}_e=_e||ye,pe=pe||$,He=He||ie,(ye!==u||_e!==x)&&(n.blendEquationSeparate(ge[ye],ge[_e]),u=ye,x=_e),($!==d||ie!==S||pe!==E||He!==C)&&(n.blendFuncSeparate(be[$],be[ie],be[pe],be[He]),d=$,S=ie,E=pe,C=He),(X.equals(w)===!1||Re!==A)&&(n.blendColor(X.r,X.g,X.b,Re),w.copy(X),A=Re),y=O,D=!1}function Ke(O,ye){O.side===dn?le(n.CULL_FACE):oe(n.CULL_FACE);let $=O.side===Dt;ye&&($=!$),Le($),O.blending===qi&&O.transparent===!1?L(qn):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),s.setMask(O.colorWrite);const ie=O.stencilWrite;o.setTest(ie),ie&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),je(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(O){z!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),z=O)}function Me(O){O!==Gm?(oe(n.CULL_FACE),O!==v&&(O===ec?n.cullFace(n.BACK):O===zm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),v=O}function Te(O){O!==M&&(Q&&n.lineWidth(O),M=O)}function je(O,ye,$){O?(oe(n.POLYGON_OFFSET_FILL),(I!==ye||P!==$)&&(n.polygonOffset(ye,$),I=ye,P=$)):le(n.POLYGON_OFFSET_FILL)}function Fe(O){O?oe(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function T(O){O===void 0&&(O=n.TEXTURE0+H-1),F!==O&&(n.activeTexture(O),F=O)}function g(O,ye,$){$===void 0&&(F===null?$=n.TEXTURE0+H-1:$=F);let ie=fe[$];ie===void 0&&(ie={type:void 0,texture:void 0},fe[$]=ie),(ie.type!==O||ie.texture!==ye)&&(F!==$&&(n.activeTexture($),F=$),n.bindTexture(O,ye||q[O]),ie.type=O,ie.texture=ye)}function R(){const O=fe[F];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function W(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ne(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(O){Ee.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Ee.copy(O))}function ve(O){te.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),te.copy(O))}function Oe(O,ye){let $=l.get(ye);$===void 0&&($=new WeakMap,l.set(ye,$));let ie=$.get(O);ie===void 0&&(ie=n.getUniformBlockIndex(ye,O.name),$.set(O,ie))}function Be(O,ye){const ie=l.get(ye).get(O);a.get(ye)!==ie&&(n.uniformBlockBinding(ye,ie,O.__bindingPointIndex),a.set(ye,ie))}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},F=null,fe={},f={},h=new WeakMap,p=[],m=null,_=!1,y=null,u=null,d=null,S=null,x=null,E=null,C=null,w=new Ze(0,0,0),A=0,D=!1,z=null,v=null,M=null,I=null,P=null,Ee.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:oe,disable:le,bindFramebuffer:U,drawBuffers:ee,useProgram:ue,setBlending:L,setMaterial:Ke,setFlipSided:Le,setCullFace:Me,setLineWidth:Te,setPolygonOffset:je,setScissorTest:Fe,activeTexture:T,bindTexture:g,unbindTexture:R,compressedTexImage2D:W,compressedTexImage3D:Y,texImage2D:me,texImage3D:Ie,updateUBOMapping:Oe,uniformBlockBinding:Be,texStorage2D:Ne,texStorage3D:he,texSubImage2D:G,texSubImage3D:ae,compressedTexSubImage2D:se,compressedTexSubImage3D:ce,scissor:Ae,viewport:ve,reset:Qe}}function Kc(n,e,t,i){const s=X1(i);switch(t){case ah:return n*e;case lh:return n*e;case ch:return n*e*2;case fh:return n*e/s.components*s.byteLength;case cl:return n*e/s.components*s.byteLength;case hh:return n*e*2/s.components*s.byteLength;case fl:return n*e*2/s.components*s.byteLength;case oh:return n*e*3/s.components*s.byteLength;case rn:return n*e*4/s.components*s.byteLength;case hl:return n*e*4/s.components*s.byteLength;case Pr:case Lr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ir:case Dr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mo:case Eo:return Math.max(n,16)*Math.max(e,8)/4;case yo:case So:return Math.max(n,8)*Math.max(e,8)/2;case wo:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Co:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Po:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Io:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Do:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case No:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ko:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Go:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ur:case zo:case Ho:return Math.ceil(n/4)*Math.ceil(e/4)*16;case uh:case Vo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wo:case Xo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X1(n){switch(n){case Dn:case ih:return{byteLength:1,components:1};case Is:case sh:case Gs:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case Si:case al:case Cn:return{byteLength:4,components:1};case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Y1(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,f=new WeakMap;let h;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,g){return m?new OffscreenCanvas(T,g):Wr("canvas")}function y(T,g,R){let W=1;const Y=Fe(T);if((Y.width>R||Y.height>R)&&(W=R/Math.max(Y.width,Y.height)),W<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const G=Math.floor(W*Y.width),ae=Math.floor(W*Y.height);h===void 0&&(h=_(G,ae));const se=g?_(G,ae):h;return se.width=G,se.height=ae,se.getContext("2d").drawImage(T,0,0,G,ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+G+"x"+ae+")."),se}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),T;return T}function u(T){return T.generateMipmaps&&T.minFilter!==Yt&&T.minFilter!==nn}function d(T){n.generateMipmap(T)}function S(T,g,R,W,Y=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let G=g;if(g===n.RED&&(R===n.FLOAT&&(G=n.R32F),R===n.HALF_FLOAT&&(G=n.R16F),R===n.UNSIGNED_BYTE&&(G=n.R8)),g===n.RED_INTEGER&&(R===n.UNSIGNED_BYTE&&(G=n.R8UI),R===n.UNSIGNED_SHORT&&(G=n.R16UI),R===n.UNSIGNED_INT&&(G=n.R32UI),R===n.BYTE&&(G=n.R8I),R===n.SHORT&&(G=n.R16I),R===n.INT&&(G=n.R32I)),g===n.RG&&(R===n.FLOAT&&(G=n.RG32F),R===n.HALF_FLOAT&&(G=n.RG16F),R===n.UNSIGNED_BYTE&&(G=n.RG8)),g===n.RG_INTEGER&&(R===n.UNSIGNED_BYTE&&(G=n.RG8UI),R===n.UNSIGNED_SHORT&&(G=n.RG16UI),R===n.UNSIGNED_INT&&(G=n.RG32UI),R===n.BYTE&&(G=n.RG8I),R===n.SHORT&&(G=n.RG16I),R===n.INT&&(G=n.RG32I)),g===n.RGB_INTEGER&&(R===n.UNSIGNED_BYTE&&(G=n.RGB8UI),R===n.UNSIGNED_SHORT&&(G=n.RGB16UI),R===n.UNSIGNED_INT&&(G=n.RGB32UI),R===n.BYTE&&(G=n.RGB8I),R===n.SHORT&&(G=n.RGB16I),R===n.INT&&(G=n.RGB32I)),g===n.RGBA_INTEGER&&(R===n.UNSIGNED_BYTE&&(G=n.RGBA8UI),R===n.UNSIGNED_SHORT&&(G=n.RGBA16UI),R===n.UNSIGNED_INT&&(G=n.RGBA32UI),R===n.BYTE&&(G=n.RGBA8I),R===n.SHORT&&(G=n.RGBA16I),R===n.INT&&(G=n.RGBA32I)),g===n.RGB&&R===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),g===n.RGBA){const ae=Y?Gr:it.getTransfer(W);R===n.FLOAT&&(G=n.RGBA32F),R===n.HALF_FLOAT&&(G=n.RGBA16F),R===n.UNSIGNED_BYTE&&(G=ae===lt?n.SRGB8_ALPHA8:n.RGBA8),R===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),R===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function x(T,g){let R;return T?g===null||g===Si||g===ns?R=n.DEPTH24_STENCIL8:g===Cn?R=n.DEPTH32F_STENCIL8:g===Is&&(R=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Si||g===ns?R=n.DEPTH_COMPONENT24:g===Cn?R=n.DEPTH_COMPONENT32F:g===Is&&(R=n.DEPTH_COMPONENT16),R}function E(T,g){return u(T)===!0||T.isFramebufferTexture&&T.minFilter!==Yt&&T.minFilter!==nn?Math.log2(Math.max(g.width,g.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?g.mipmaps.length:1}function C(T){const g=T.target;g.removeEventListener("dispose",C),A(g),g.isVideoTexture&&f.delete(g)}function w(T){const g=T.target;g.removeEventListener("dispose",w),z(g)}function A(T){const g=i.get(T);if(g.__webglInit===void 0)return;const R=T.source,W=p.get(R);if(W){const Y=W[g.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&D(T),Object.keys(W).length===0&&p.delete(R)}i.remove(T)}function D(T){const g=i.get(T);n.deleteTexture(g.__webglTexture);const R=T.source,W=p.get(R);delete W[g.__cacheKey],o.memory.textures--}function z(T){const g=i.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(g.__webglFramebuffer[W]))for(let Y=0;Y<g.__webglFramebuffer[W].length;Y++)n.deleteFramebuffer(g.__webglFramebuffer[W][Y]);else n.deleteFramebuffer(g.__webglFramebuffer[W]);g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer[W])}else{if(Array.isArray(g.__webglFramebuffer))for(let W=0;W<g.__webglFramebuffer.length;W++)n.deleteFramebuffer(g.__webglFramebuffer[W]);else n.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&n.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let W=0;W<g.__webglColorRenderbuffer.length;W++)g.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(g.__webglColorRenderbuffer[W]);g.__webglDepthRenderbuffer&&n.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const R=T.textures;for(let W=0,Y=R.length;W<Y;W++){const G=i.get(R[W]);G.__webglTexture&&(n.deleteTexture(G.__webglTexture),o.memory.textures--),i.remove(R[W])}i.remove(T)}let v=0;function M(){v=0}function I(){const T=v;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),v+=1,T}function P(T){const g=[];return g.push(T.wrapS),g.push(T.wrapT),g.push(T.wrapR||0),g.push(T.magFilter),g.push(T.minFilter),g.push(T.anisotropy),g.push(T.internalFormat),g.push(T.format),g.push(T.type),g.push(T.generateMipmaps),g.push(T.premultiplyAlpha),g.push(T.flipY),g.push(T.unpackAlignment),g.push(T.colorSpace),g.join()}function H(T,g){const R=i.get(T);if(T.isVideoTexture&&Te(T),T.isRenderTargetTexture===!1&&T.version>0&&R.__version!==T.version){const W=T.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(R,T,g);return}}t.bindTexture(n.TEXTURE_2D,R.__webglTexture,n.TEXTURE0+g)}function Q(T,g){const R=i.get(T);if(T.version>0&&R.__version!==T.version){te(R,T,g);return}t.bindTexture(n.TEXTURE_2D_ARRAY,R.__webglTexture,n.TEXTURE0+g)}function N(T,g){const R=i.get(T);if(T.version>0&&R.__version!==T.version){te(R,T,g);return}t.bindTexture(n.TEXTURE_3D,R.__webglTexture,n.TEXTURE0+g)}function K(T,g){const R=i.get(T);if(T.version>0&&R.__version!==T.version){B(R,T,g);return}t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+g)}const F={[vo]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[xo]:n.MIRRORED_REPEAT},fe={[Yt]:n.NEAREST,[g0]:n.NEAREST_MIPMAP_NEAREST,[ir]:n.NEAREST_MIPMAP_LINEAR,[nn]:n.LINEAR,[Ea]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},ne={[y0]:n.NEVER,[T0]:n.ALWAYS,[M0]:n.LESS,[ph]:n.LEQUAL,[S0]:n.EQUAL,[b0]:n.GEQUAL,[E0]:n.GREATER,[w0]:n.NOTEQUAL};function re(T,g){if(g.type===Cn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===nn||g.magFilter===Ea||g.magFilter===ir||g.magFilter===_i||g.minFilter===nn||g.minFilter===Ea||g.minFilter===ir||g.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,F[g.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,F[g.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,F[g.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,fe[g.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,fe[g.minFilter]),g.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ne[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Yt||g.minFilter!==ir&&g.minFilter!==_i||g.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){const R=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function Ee(T,g){let R=!1;T.__webglInit===void 0&&(T.__webglInit=!0,g.addEventListener("dispose",C));const W=g.source;let Y=p.get(W);Y===void 0&&(Y={},p.set(W,Y));const G=P(g);if(G!==T.__cacheKey){Y[G]===void 0&&(Y[G]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,R=!0),Y[G].usedTimes++;const ae=Y[T.__cacheKey];ae!==void 0&&(Y[T.__cacheKey].usedTimes--,ae.usedTimes===0&&D(g)),T.__cacheKey=G,T.__webglTexture=Y[G].texture}return R}function te(T,g,R){let W=n.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),g.isData3DTexture&&(W=n.TEXTURE_3D);const Y=Ee(T,g),G=g.source;t.bindTexture(W,T.__webglTexture,n.TEXTURE0+R);const ae=i.get(G);if(G.version!==ae.__version||Y===!0){t.activeTexture(n.TEXTURE0+R);const se=it.getPrimaries(it.workingColorSpace),ce=g.colorSpace===Yn?null:it.getPrimaries(g.colorSpace),Ne=g.colorSpace===Yn||se===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let he=y(g.image,!1,s.maxTextureSize);he=je(g,he);const me=r.convert(g.format,g.colorSpace),Ie=r.convert(g.type);let Ae=S(g.internalFormat,me,Ie,g.colorSpace,g.isVideoTexture);re(W,g);let ve;const Oe=g.mipmaps,Be=g.isVideoTexture!==!0,Qe=ae.__version===void 0||Y===!0,O=G.dataReady,ye=E(g,he);if(g.isDepthTexture)Ae=x(g.format===is,g.type),Qe&&(Be?t.texStorage2D(n.TEXTURE_2D,1,Ae,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,Ae,he.width,he.height,0,me,Ie,null));else if(g.isDataTexture)if(Oe.length>0){Be&&Qe&&t.texStorage2D(n.TEXTURE_2D,ye,Ae,Oe[0].width,Oe[0].height);for(let $=0,ie=Oe.length;$<ie;$++)ve=Oe[$],Be?O&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,ve.width,ve.height,me,Ie,ve.data):t.texImage2D(n.TEXTURE_2D,$,Ae,ve.width,ve.height,0,me,Ie,ve.data);g.generateMipmaps=!1}else Be?(Qe&&t.texStorage2D(n.TEXTURE_2D,ye,Ae,he.width,he.height),O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he.width,he.height,me,Ie,he.data)):t.texImage2D(n.TEXTURE_2D,0,Ae,he.width,he.height,0,me,Ie,he.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Be&&Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,Ae,Oe[0].width,Oe[0].height,he.depth);for(let $=0,ie=Oe.length;$<ie;$++)if(ve=Oe[$],g.format!==rn)if(me!==null)if(Be){if(O)if(g.layerUpdates.size>0){const _e=Kc(ve.width,ve.height,g.format,g.type);for(const pe of g.layerUpdates){const He=ve.data.subarray(pe*_e/ve.data.BYTES_PER_ELEMENT,(pe+1)*_e/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,pe,ve.width,ve.height,1,me,He,0,0)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,ve.width,ve.height,he.depth,me,ve.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Ae,ve.width,ve.height,he.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,ve.width,ve.height,he.depth,me,Ie,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,Ae,ve.width,ve.height,he.depth,0,me,Ie,ve.data)}else{Be&&Qe&&t.texStorage2D(n.TEXTURE_2D,ye,Ae,Oe[0].width,Oe[0].height);for(let $=0,ie=Oe.length;$<ie;$++)ve=Oe[$],g.format!==rn?me!==null?Be?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,ve.width,ve.height,me,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,$,Ae,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?O&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,ve.width,ve.height,me,Ie,ve.data):t.texImage2D(n.TEXTURE_2D,$,Ae,ve.width,ve.height,0,me,Ie,ve.data)}else if(g.isDataArrayTexture)if(Be){if(Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,Ae,he.width,he.height,he.depth),O)if(g.layerUpdates.size>0){const $=Kc(he.width,he.height,g.format,g.type);for(const ie of g.layerUpdates){const _e=he.data.subarray(ie*$/he.data.BYTES_PER_ELEMENT,(ie+1)*$/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,he.width,he.height,1,me,Ie,_e)}g.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,me,Ie,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,he.width,he.height,he.depth,0,me,Ie,he.data);else if(g.isData3DTexture)Be?(Qe&&t.texStorage3D(n.TEXTURE_3D,ye,Ae,he.width,he.height,he.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,me,Ie,he.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,he.width,he.height,he.depth,0,me,Ie,he.data);else if(g.isFramebufferTexture){if(Qe)if(Be)t.texStorage2D(n.TEXTURE_2D,ye,Ae,he.width,he.height);else{let $=he.width,ie=he.height;for(let _e=0;_e<ye;_e++)t.texImage2D(n.TEXTURE_2D,_e,Ae,$,ie,0,me,Ie,null),$>>=1,ie>>=1}}else if(Oe.length>0){if(Be&&Qe){const $=Fe(Oe[0]);t.texStorage2D(n.TEXTURE_2D,ye,Ae,$.width,$.height)}for(let $=0,ie=Oe.length;$<ie;$++)ve=Oe[$],Be?O&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,me,Ie,ve):t.texImage2D(n.TEXTURE_2D,$,Ae,me,Ie,ve);g.generateMipmaps=!1}else if(Be){if(Qe){const $=Fe(he);t.texStorage2D(n.TEXTURE_2D,ye,Ae,$.width,$.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Ie,he)}else t.texImage2D(n.TEXTURE_2D,0,Ae,me,Ie,he);u(g)&&d(W),ae.__version=G.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function B(T,g,R){if(g.image.length!==6)return;const W=Ee(T,g),Y=g.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+R);const G=i.get(Y);if(Y.version!==G.__version||W===!0){t.activeTexture(n.TEXTURE0+R);const ae=it.getPrimaries(it.workingColorSpace),se=g.colorSpace===Yn?null:it.getPrimaries(g.colorSpace),ce=g.colorSpace===Yn||ae===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const Ne=g.isCompressedTexture||g.image[0].isCompressedTexture,he=g.image[0]&&g.image[0].isDataTexture,me=[];for(let ie=0;ie<6;ie++)!Ne&&!he?me[ie]=y(g.image[ie],!0,s.maxCubemapSize):me[ie]=he?g.image[ie].image:g.image[ie],me[ie]=je(g,me[ie]);const Ie=me[0],Ae=r.convert(g.format,g.colorSpace),ve=r.convert(g.type),Oe=S(g.internalFormat,Ae,ve,g.colorSpace),Be=g.isVideoTexture!==!0,Qe=G.__version===void 0||W===!0,O=Y.dataReady;let ye=E(g,Ie);re(n.TEXTURE_CUBE_MAP,g);let $;if(Ne){Be&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Oe,Ie.width,Ie.height);for(let ie=0;ie<6;ie++){$=me[ie].mipmaps;for(let _e=0;_e<$.length;_e++){const pe=$[_e];g.format!==rn?Ae!==null?Be?O&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e,0,0,pe.width,pe.height,Ae,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e,Oe,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e,0,0,pe.width,pe.height,Ae,ve,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e,Oe,pe.width,pe.height,0,Ae,ve,pe.data)}}}else{if($=g.mipmaps,Be&&Qe){$.length>0&&ye++;const ie=Fe(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Oe,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(he){Be?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,me[ie].width,me[ie].height,Ae,ve,me[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Oe,me[ie].width,me[ie].height,0,Ae,ve,me[ie].data);for(let _e=0;_e<$.length;_e++){const He=$[_e].image[ie].image;Be?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e+1,0,0,He.width,He.height,Ae,ve,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e+1,Oe,He.width,He.height,0,Ae,ve,He.data)}}else{Be?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ae,ve,me[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Oe,Ae,ve,me[ie]);for(let _e=0;_e<$.length;_e++){const pe=$[_e];Be?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e+1,0,0,Ae,ve,pe.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e+1,Oe,Ae,ve,pe.image[ie])}}}u(g)&&d(n.TEXTURE_CUBE_MAP),G.__version=Y.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function q(T,g,R,W,Y,G){const ae=r.convert(R.format,R.colorSpace),se=r.convert(R.type),ce=S(R.internalFormat,ae,se,R.colorSpace);if(!i.get(g).__hasExternalTextures){const he=Math.max(1,g.width>>G),me=Math.max(1,g.height>>G);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?t.texImage3D(Y,G,ce,he,me,g.depth,0,ae,se,null):t.texImage2D(Y,G,ce,he,me,0,ae,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Me(g)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,Y,i.get(R).__webglTexture,0,Le(g)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,Y,i.get(R).__webglTexture,G),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(T,g,R){if(n.bindRenderbuffer(n.RENDERBUFFER,T),g.depthBuffer){const W=g.depthTexture,Y=W&&W.isDepthTexture?W.type:null,G=x(g.stencilBuffer,Y),ae=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=Le(g);Me(g)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,G,g.width,g.height):R?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,G,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,G,g.width,g.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,T)}else{const W=g.textures;for(let Y=0;Y<W.length;Y++){const G=W[Y],ae=r.convert(G.format,G.colorSpace),se=r.convert(G.type),ce=S(G.internalFormat,ae,se,G.colorSpace),Ne=Le(g);R&&Me(g)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,ce,g.width,g.height):Me(g)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne,ce,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,ce,g.width,g.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function le(T,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(g.depthTexture).__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),H(g.depthTexture,0);const W=i.get(g.depthTexture).__webglTexture,Y=Le(g);if(g.depthTexture.format===$i)Me(g)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0);else if(g.depthTexture.format===is)Me(g)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function U(T){const g=i.get(T),R=T.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==T.depthTexture){const W=T.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),W){const Y=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,W.removeEventListener("dispose",Y)};W.addEventListener("dispose",Y),g.__depthDisposeCallback=Y}g.__boundDepthTexture=W}if(T.depthTexture&&!g.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");le(g.__webglFramebuffer,T)}else if(R){g.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[W]),g.__webglDepthbuffer[W]===void 0)g.__webglDepthbuffer[W]=n.createRenderbuffer(),oe(g.__webglDepthbuffer[W],T,!1);else{const Y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=g.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,G)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=n.createRenderbuffer(),oe(g.__webglDepthbuffer,T,!1);else{const W=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=g.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,Y)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(T,g,R){const W=i.get(T);g!==void 0&&q(W.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),R!==void 0&&U(T)}function ue(T){const g=T.texture,R=i.get(T),W=i.get(g);T.addEventListener("dispose",w);const Y=T.textures,G=T.isWebGLCubeRenderTarget===!0,ae=Y.length>1;if(ae||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=g.version,o.memory.textures++),G){R.__webglFramebuffer=[];for(let se=0;se<6;se++)if(g.mipmaps&&g.mipmaps.length>0){R.__webglFramebuffer[se]=[];for(let ce=0;ce<g.mipmaps.length;ce++)R.__webglFramebuffer[se][ce]=n.createFramebuffer()}else R.__webglFramebuffer[se]=n.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){R.__webglFramebuffer=[];for(let se=0;se<g.mipmaps.length;se++)R.__webglFramebuffer[se]=n.createFramebuffer()}else R.__webglFramebuffer=n.createFramebuffer();if(ae)for(let se=0,ce=Y.length;se<ce;se++){const Ne=i.get(Y[se]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&Me(T)===!1){R.__webglMultisampledFramebuffer=n.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let se=0;se<Y.length;se++){const ce=Y[se];R.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,R.__webglColorRenderbuffer[se]);const Ne=r.convert(ce.format,ce.colorSpace),he=r.convert(ce.type),me=S(ce.internalFormat,Ne,he,ce.colorSpace,T.isXRRenderTarget===!0),Ie=Le(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,me,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,R.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(R.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(R.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(G){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),re(n.TEXTURE_CUBE_MAP,g);for(let se=0;se<6;se++)if(g.mipmaps&&g.mipmaps.length>0)for(let ce=0;ce<g.mipmaps.length;ce++)q(R.__webglFramebuffer[se][ce],T,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ce);else q(R.__webglFramebuffer[se],T,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);u(g)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){for(let se=0,ce=Y.length;se<ce;se++){const Ne=Y[se],he=i.get(Ne);t.bindTexture(n.TEXTURE_2D,he.__webglTexture),re(n.TEXTURE_2D,Ne),q(R.__webglFramebuffer,T,Ne,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,0),u(Ne)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,W.__webglTexture),re(se,g),g.mipmaps&&g.mipmaps.length>0)for(let ce=0;ce<g.mipmaps.length;ce++)q(R.__webglFramebuffer[ce],T,g,n.COLOR_ATTACHMENT0,se,ce);else q(R.__webglFramebuffer,T,g,n.COLOR_ATTACHMENT0,se,0);u(g)&&d(se),t.unbindTexture()}T.depthBuffer&&U(T)}function ge(T){const g=T.textures;for(let R=0,W=g.length;R<W;R++){const Y=g[R];if(u(Y)){const G=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ae=i.get(Y).__webglTexture;t.bindTexture(G,ae),d(G),t.unbindTexture()}}}const be=[],L=[];function Ke(T){if(T.samples>0){if(Me(T)===!1){const g=T.textures,R=T.width,W=T.height;let Y=n.COLOR_BUFFER_BIT;const G=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=i.get(T),se=g.length>1;if(se)for(let ce=0;ce<g.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let ce=0;ce<g.length;ce++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ae.__webglColorRenderbuffer[ce]);const Ne=i.get(g[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,R,W,0,0,R,W,Y,n.NEAREST),l===!0&&(be.length=0,L.length=0,be.push(n.COLOR_ATTACHMENT0+ce),T.depthBuffer&&T.resolveDepthBuffer===!1&&(be.push(G),L.push(G),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let ce=0;ce<g.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,ae.__webglColorRenderbuffer[ce]);const Ne=i.get(g[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const g=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[g])}}}function Le(T){return Math.min(s.maxSamples,T.samples)}function Me(T){const g=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Te(T){const g=o.render.frame;f.get(T)!==g&&(f.set(T,g),T.update())}function je(T,g){const R=T.colorSpace,W=T.format,Y=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||R!==ei&&R!==Yn&&(it.getTransfer(R)===lt?(W!==rn||Y!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),g}function Fe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=M,this.setTexture2D=H,this.setTexture2DArray=Q,this.setTexture3D=N,this.setTextureCube=K,this.rebindTextures=ee,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Me}function q1(n,e){function t(i,s=Yn){let r;const o=it.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ih)return n.BYTE;if(i===sh)return n.SHORT;if(i===Is)return n.UNSIGNED_SHORT;if(i===al)return n.INT;if(i===Si)return n.UNSIGNED_INT;if(i===Cn)return n.FLOAT;if(i===Gs)return n.HALF_FLOAT;if(i===ah)return n.ALPHA;if(i===oh)return n.RGB;if(i===rn)return n.RGBA;if(i===lh)return n.LUMINANCE;if(i===ch)return n.LUMINANCE_ALPHA;if(i===$i)return n.DEPTH_COMPONENT;if(i===is)return n.DEPTH_STENCIL;if(i===fh)return n.RED;if(i===cl)return n.RED_INTEGER;if(i===hh)return n.RG;if(i===fl)return n.RG_INTEGER;if(i===hl)return n.RGBA_INTEGER;if(i===Pr||i===Lr||i===Ir||i===Dr)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yo||i===Mo||i===So||i===Eo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wo||i===bo||i===To)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wo||i===bo)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===To)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ao||i===Ro||i===Co||i===Po||i===Lo||i===Io||i===Do||i===Uo||i===No||i===Fo||i===Oo||i===Bo||i===ko||i===Go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ao)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ro)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Co)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Po)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lo)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Io)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Do)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uo)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===No)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fo)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oo)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bo)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ko)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Go)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ur||i===zo||i===Ho)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ur)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uh||i===Vo||i===Wo||i===Xo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ur)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class $1 extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class wr extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}const K1={type:"move"};class Za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const u=t.getJointPose(y,i),d=this._getHandJoint(c,y);u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=u.radius),d.visible=u!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=f.position.distanceTo(h.position),m=.02,_=.005;c.inputState.pinching&&p>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new wr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const j1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class J1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new It,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Qn({vertexShader:j1,fragmentShader:Z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new an(new ea(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Q1 extends ls{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,p=null,m=null,_=null;const y=new J1,u=t.getContextAttributes();let d=null,S=null;const x=[],E=[],C=new et;let w=null;const A=new Vt;A.layers.enable(1),A.viewport=new ut;const D=new Vt;D.layers.enable(2),D.viewport=new ut;const z=[A,D],v=new $1;v.layers.enable(1),v.layers.enable(2);let M=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let q=x[B];return q===void 0&&(q=new Za,x[B]=q),q.getTargetRaySpace()},this.getControllerGrip=function(B){let q=x[B];return q===void 0&&(q=new Za,x[B]=q),q.getGripSpace()},this.getHand=function(B){let q=x[B];return q===void 0&&(q=new Za,x[B]=q),q.getHandSpace()};function P(B){const q=E.indexOf(B.inputSource);if(q===-1)return;const oe=x[q];oe!==void 0&&(oe.update(B.inputSource,B.frame,c||o),oe.dispatchEvent({type:B.type,data:B.inputSource}))}function H(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let B=0;B<x.length;B++){const q=E[B];q!==null&&(E[B]=null,x[B].disconnect(q))}M=null,I=null,y.reset(),e.setRenderTarget(d),m=null,p=null,h=null,s=null,S=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),u.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){const q={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Ei(m.framebufferWidth,m.framebufferHeight,{format:rn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil})}else{let q=null,oe=null,le=null;u.depth&&(le=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=u.stencil?is:$i,oe=u.stencil?ns:Si);const U={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};h=new XRWebGLBinding(s,t),p=h.createProjectionLayer(U),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new Ei(p.textureWidth,p.textureHeight,{format:rn,type:Dn,depthTexture:new Rh(p.textureWidth,p.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Q(B){for(let q=0;q<B.removed.length;q++){const oe=B.removed[q],le=E.indexOf(oe);le>=0&&(E[le]=null,x[le].disconnect(oe))}for(let q=0;q<B.added.length;q++){const oe=B.added[q];let le=E.indexOf(oe);if(le===-1){for(let ee=0;ee<x.length;ee++)if(ee>=E.length){E.push(oe),le=ee;break}else if(E[ee]===null){E[ee]=oe,le=ee;break}if(le===-1)break}const U=x[le];U&&U.connect(oe)}}const N=new J,K=new J;function F(B,q,oe){N.setFromMatrixPosition(q.matrixWorld),K.setFromMatrixPosition(oe.matrixWorld);const le=N.distanceTo(K),U=q.projectionMatrix.elements,ee=oe.projectionMatrix.elements,ue=U[14]/(U[10]-1),ge=U[14]/(U[10]+1),be=(U[9]+1)/U[5],L=(U[9]-1)/U[5],Ke=(U[8]-1)/U[0],Le=(ee[8]+1)/ee[0],Me=ue*Ke,Te=ue*Le,je=le/(-Ke+Le),Fe=je*-Ke;if(q.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Fe),B.translateZ(je),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),U[10]===-1)B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const T=ue+je,g=ge+je,R=Me-Fe,W=Te+(le-Fe),Y=be*ge/g*T,G=L*ge/g*T;B.projectionMatrix.makePerspective(R,W,Y,G,T,g),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function fe(B,q){q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let q=B.near,oe=B.far;y.texture!==null&&(y.depthNear>0&&(q=y.depthNear),y.depthFar>0&&(oe=y.depthFar)),v.near=D.near=A.near=q,v.far=D.far=A.far=oe,(M!==v.near||I!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),M=v.near,I=v.far);const le=B.parent,U=v.cameras;fe(v,le);for(let ee=0;ee<U.length;ee++)fe(U[ee],le);U.length===2?F(v,A,D):v.projectionMatrix.copy(A.projectionMatrix),ne(B,v,le)};function ne(B,q,oe){oe===null?B.matrix.copy(q.matrixWorld):(B.matrix.copy(oe.matrixWorld),B.matrix.invert(),B.matrix.multiply(q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Ds*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(B){l=B,p!==null&&(p.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let re=null;function Ee(B,q){if(f=q.getViewerPose(c||o),_=q,f!==null){const oe=f.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let le=!1;oe.length!==v.cameras.length&&(v.cameras.length=0,le=!0);for(let ee=0;ee<oe.length;ee++){const ue=oe[ee];let ge=null;if(m!==null)ge=m.getViewport(ue);else{const L=h.getViewSubImage(p,ue);ge=L.viewport,ee===0&&(e.setRenderTargetTextures(S,L.colorTexture,p.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(S))}let be=z[ee];be===void 0&&(be=new Vt,be.layers.enable(ee),be.viewport=new ut,z[ee]=be),be.matrix.fromArray(ue.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(ue.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(ge.x,ge.y,ge.width,ge.height),ee===0&&(v.matrix.copy(be.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),le===!0&&v.cameras.push(be)}const U=s.enabledFeatures;if(U&&U.includes("depth-sensing")){const ee=h.getDepthInformation(oe[0]);ee&&ee.isValid&&ee.texture&&y.init(e,ee,s.renderState)}}for(let oe=0;oe<x.length;oe++){const le=E[oe],U=x[oe];le!==null&&U!==void 0&&U.update(le,q,c||o)}re&&re(B,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),_=null}const te=new Th;te.setAnimationLoop(Ee),this.setAnimationLoop=function(B){re=B},this.dispose=function(){}}}const ci=new pn,ey=new dt;function ty(n,e){function t(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function i(u,d){d.color.getRGB(u.fogColor.value,Eh(n)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function s(u,d,S,x,E){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(u,d):d.isMeshToonMaterial?(r(u,d),h(u,d)):d.isMeshPhongMaterial?(r(u,d),f(u,d)):d.isMeshStandardMaterial?(r(u,d),p(u,d),d.isMeshPhysicalMaterial&&m(u,d,E)):d.isMeshMatcapMaterial?(r(u,d),_(u,d)):d.isMeshDepthMaterial?r(u,d):d.isMeshDistanceMaterial?(r(u,d),y(u,d)):d.isMeshNormalMaterial?r(u,d):d.isLineBasicMaterial?(o(u,d),d.isLineDashedMaterial&&a(u,d)):d.isPointsMaterial?l(u,d,S,x):d.isSpriteMaterial?c(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,t(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===Dt&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,t(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===Dt&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,t(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,t(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);const S=e.get(d),x=S.envMap,E=S.envMapRotation;x&&(u.envMap.value=x,ci.copy(E),ci.x*=-1,ci.y*=-1,ci.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),u.envMapRotation.value.setFromMatrix4(ey.makeRotationFromEuler(ci)),u.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap&&(u.lightMap.value=d.lightMap,u.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,u.lightMapTransform)),d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,u.aoMapTransform))}function o(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform))}function a(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function l(u,d,S,x){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*S,u.scale.value=x*.5,d.map&&(u.map.value=d.map,t(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function c(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function f(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function h(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function p(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,u.roughnessMapTransform)),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function m(u,d,S){u.ior.value=d.ior,d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Dt&&u.clearcoatNormalScale.value.negate())),d.dispersion>0&&(u.dispersion.value=d.dispersion),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=S.texture,u.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,u.specularIntensityMapTransform))}function _(u,d){d.matcap&&(u.matcap.value=d.matcap)}function y(u,d){const S=e.get(d).light;u.referencePosition.value.setFromMatrixPosition(S.matrixWorld),u.nearDistance.value=S.shadow.camera.near,u.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ny(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){const E=x.program;i.uniformBlockBinding(S,E)}function c(S,x){let E=s[S.id];E===void 0&&(_(S),E=f(S),s[S.id]=E,S.addEventListener("dispose",u));const C=x.program;i.updateUBOMapping(S,C);const w=e.render.frame;r[S.id]!==w&&(p(S),r[S.id]=w)}function f(S){const x=h();S.__bindingPointIndex=x;const E=n.createBuffer(),C=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,E),E}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){const x=s[S.id],E=S.uniforms,C=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,A=E.length;w<A;w++){const D=Array.isArray(E[w])?E[w]:[E[w]];for(let z=0,v=D.length;z<v;z++){const M=D[z];if(m(M,w,z,C)===!0){const I=M.__offset,P=Array.isArray(M.value)?M.value:[M.value];let H=0;for(let Q=0;Q<P.length;Q++){const N=P[Q],K=y(N);typeof N=="number"||typeof N=="boolean"?(M.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,I+H,M.__data)):N.isMatrix3?(M.__data[0]=N.elements[0],M.__data[1]=N.elements[1],M.__data[2]=N.elements[2],M.__data[3]=0,M.__data[4]=N.elements[3],M.__data[5]=N.elements[4],M.__data[6]=N.elements[5],M.__data[7]=0,M.__data[8]=N.elements[6],M.__data[9]=N.elements[7],M.__data[10]=N.elements[8],M.__data[11]=0):(N.toArray(M.__data,H),H+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(S,x,E,C){const w=S.value,A=x+"_"+E;if(C[A]===void 0)return typeof w=="number"||typeof w=="boolean"?C[A]=w:C[A]=w.clone(),!0;{const D=C[A];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return C[A]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function _(S){const x=S.uniforms;let E=0;const C=16;for(let A=0,D=x.length;A<D;A++){const z=Array.isArray(x[A])?x[A]:[x[A]];for(let v=0,M=z.length;v<M;v++){const I=z[v],P=Array.isArray(I.value)?I.value:[I.value];for(let H=0,Q=P.length;H<Q;H++){const N=P[H],K=y(N),F=E%C,fe=F%K.boundary,ne=F+fe;E+=fe,ne!==0&&C-ne<K.storage&&(E+=C-ne),I.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=E,E+=K.storage}}}const w=E%C;return w>0&&(E+=C-w),S.__size=E,S.__cache={},this}function y(S){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function u(S){const x=S.target;x.removeEventListener("dispose",u);const E=o.indexOf(x.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(const S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class iy{constructor(e={}){const{canvas:t=V0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const m=new Uint32Array(4),_=new Int32Array(4);let y=null,u=null;const d=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=$n,this.toneMappingExposure=1;const x=this;let E=!1,C=0,w=0,A=null,D=-1,z=null;const v=new ut,M=new ut;let I=null;const P=new Ze(0);let H=0,Q=t.width,N=t.height,K=1,F=null,fe=null;const ne=new ut(0,0,Q,N),re=new ut(0,0,Q,N);let Ee=!1;const te=new ml;let B=!1,q=!1;const oe=new dt,le=new dt,U=new J,ee=new ut,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ge=!1;function be(){return A===null?K:1}let L=i;function Ke(b,k){return t.getContext(b,k)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rl}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",pe,!1),L===null){const k="webgl2";if(L=Ke(k,b),L===null)throw Ke(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Le,Me,Te,je,Fe,T,g,R,W,Y,G,ae,se,ce,Ne,he,me,Ie,Ae,ve,Oe,Be,Qe,O;function ye(){Le=new lx(L),Le.init(),Be=new q1(L,Le),Me=new nx(L,Le,e,Be),Te=new W1(L),Me.reverseDepthBuffer&&Te.buffers.depth.setReversed(!0),je=new hx(L),Fe=new C1,T=new Y1(L,Le,Te,Fe,Me,Be,je),g=new sx(x),R=new ox(x),W=new vg(L),Qe=new ex(L,W),Y=new cx(L,W,je,Qe),G=new dx(L,Y,W,je),Ae=new ux(L,Me,T),he=new ix(Fe),ae=new R1(x,g,R,Le,Me,Qe,he),se=new ty(x,Fe),ce=new L1,Ne=new O1(Le),Ie=new Qv(x,g,R,Te,G,p,l),me=new H1(x,G,Me),O=new ny(L,je,Me,Te),ve=new tx(L,Le,je),Oe=new fx(L,Le,je),je.programs=ae.programs,x.capabilities=Me,x.extensions=Le,x.properties=Fe,x.renderLists=ce,x.shadowMap=me,x.state=Te,x.info=je}ye();const $=new Q1(x,L);this.xr=$,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const b=Le.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Le.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(b){b!==void 0&&(K=b,this.setSize(Q,N,!1))},this.getSize=function(b){return b.set(Q,N)},this.setSize=function(b,k,j=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=b,N=k,t.width=Math.floor(b*K),t.height=Math.floor(k*K),j===!0&&(t.style.width=b+"px",t.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(Q*K,N*K).floor()},this.setDrawingBufferSize=function(b,k,j){Q=b,N=k,K=j,t.width=Math.floor(b*j),t.height=Math.floor(k*j),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(v)},this.getViewport=function(b){return b.copy(ne)},this.setViewport=function(b,k,j,Z){b.isVector4?ne.set(b.x,b.y,b.z,b.w):ne.set(b,k,j,Z),Te.viewport(v.copy(ne).multiplyScalar(K).round())},this.getScissor=function(b){return b.copy(re)},this.setScissor=function(b,k,j,Z){b.isVector4?re.set(b.x,b.y,b.z,b.w):re.set(b,k,j,Z),Te.scissor(M.copy(re).multiplyScalar(K).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(b){Te.setScissorTest(Ee=b)},this.setOpaqueSort=function(b){F=b},this.setTransparentSort=function(b){fe=b},this.getClearColor=function(b){return b.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(b=!0,k=!0,j=!0){let Z=0;if(b){let V=!1;if(A!==null){const de=A.texture.format;V=de===hl||de===fl||de===cl}if(V){const de=A.texture.type,Se=de===Dn||de===Si||de===Is||de===ns||de===ol||de===ll,Ce=Ie.getClearColor(),Pe=Ie.getClearAlpha(),ke=Ce.r,Ge=Ce.g,De=Ce.b;Se?(m[0]=ke,m[1]=Ge,m[2]=De,m[3]=Pe,L.clearBufferuiv(L.COLOR,0,m)):(_[0]=ke,_[1]=Ge,_[2]=De,_[3]=Pe,L.clearBufferiv(L.COLOR,0,_))}else Z|=L.COLOR_BUFFER_BIT}k&&(Z|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),j&&(Z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ce.dispose(),Ne.dispose(),Fe.dispose(),g.dispose(),R.dispose(),G.dispose(),Qe.dispose(),O.dispose(),ae.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ve),$.removeEventListener("sessionend",xt),Ye.stop()};function ie(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const b=je.autoReset,k=me.enabled,j=me.autoUpdate,Z=me.needsUpdate,V=me.type;ye(),je.autoReset=b,me.enabled=k,me.autoUpdate=j,me.needsUpdate=Z,me.type=V}function pe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function He(b){const k=b.target;k.removeEventListener("dispose",He),X(k)}function X(b){Re(b),Fe.remove(b)}function Re(b){const k=Fe.get(b).programs;k!==void 0&&(k.forEach(function(j){ae.releaseProgram(j)}),b.isShaderMaterial&&ae.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,j,Z,V,de){k===null&&(k=ue);const Se=V.isMesh&&V.matrixWorld.determinant()<0,Ce=Ys(b,k,j,Z,V);Te.setMaterial(Z,Se);let Pe=j.index,ke=1;if(Z.wireframe===!0){if(Pe=Y.getWireframeAttribute(j),Pe===void 0)return;ke=2}const Ge=j.drawRange,De=j.attributes.position;let st=Ge.start*ke,ot=(Ge.start+Ge.count)*ke;de!==null&&(st=Math.max(st,de.start*ke),ot=Math.min(ot,(de.start+de.count)*ke)),Pe!==null?(st=Math.max(st,0),ot=Math.min(ot,Pe.count)):De!=null&&(st=Math.max(st,0),ot=Math.min(ot,De.count));const ft=ot-st;if(ft<0||ft===1/0)return;Qe.setup(V,Z,Ce,j,Pe);let Ut,tt=ve;if(Pe!==null&&(Ut=W.get(Pe),tt=Oe,tt.setIndex(Ut)),V.isMesh)Z.wireframe===!0?(Te.setLineWidth(Z.wireframeLinewidth*be()),tt.setMode(L.LINES)):tt.setMode(L.TRIANGLES);else if(V.isLine){let Ue=Z.linewidth;Ue===void 0&&(Ue=1),Te.setLineWidth(Ue*be()),V.isLineSegments?tt.setMode(L.LINES):V.isLineLoop?tt.setMode(L.LINE_LOOP):tt.setMode(L.LINE_STRIP)}else V.isPoints?tt.setMode(L.POINTS):V.isSprite&&tt.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)tt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))tt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ue=V._multiDrawStarts,St=V._multiDrawCounts,nt=V._multiDrawCount,$t=Pe?W.get(Pe).bytesPerElement:1,bi=Fe.get(Z).currentProgram.getUniforms();for(let Nt=0;Nt<nt;Nt++)bi.setValue(L,"_gl_DrawID",Nt),tt.render(Ue[Nt]/$t,St[Nt])}else if(V.isInstancedMesh)tt.renderInstances(st,ft,V.count);else if(j.isInstancedBufferGeometry){const Ue=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,St=Math.min(j.instanceCount,Ue);tt.renderInstances(st,ft,St)}else tt.render(st,ft)};function we(b,k,j){b.transparent===!0&&b.side===dn&&b.forceSinglePass===!1?(b.side=Dt,b.needsUpdate=!0,bt(b,k,j),b.side=Jn,b.needsUpdate=!0,bt(b,k,j),b.side=dn):bt(b,k,j)}this.compile=function(b,k,j=null){j===null&&(j=b),u=Ne.get(j),u.init(k),S.push(u),j.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),b!==j&&b.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();const Z=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const de=V.material;if(de)if(Array.isArray(de))for(let Se=0;Se<de.length;Se++){const Ce=de[Se];we(Ce,j,V),Z.add(Ce)}else we(de,j,V),Z.add(de)}),S.pop(),u=null,Z},this.compileAsync=function(b,k,j=null){const Z=this.compile(b,k,j);return new Promise(V=>{function de(){if(Z.forEach(function(Se){Fe.get(Se).currentProgram.isReady()&&Z.delete(Se)}),Z.size===0){V(b);return}setTimeout(de,10)}Le.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let ze=null;function Je(b){ze&&ze(b)}function Ve(){Ye.stop()}function xt(){Ye.start()}const Ye=new Th;Ye.setAnimationLoop(Je),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(b){ze=b,$.setAnimationLoop(b),b===null?Ye.stop():Ye.start()},$.addEventListener("sessionstart",Ve),$.addEventListener("sessionend",xt),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(k),k=$.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,k,A),u=Ne.get(b,S.length),u.init(k),S.push(u),le.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),te.setFromProjectionMatrix(le),q=this.localClippingEnabled,B=he.init(this.clippingPlanes,q),y=ce.get(b,d.length),y.init(),d.push(y),$.enabled===!0&&$.isPresenting===!0){const de=x.xr.getDepthSensingMesh();de!==null&&ln(de,k,-1/0,x.sortObjects)}ln(b,k,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(F,fe),ge=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ge&&Ie.addToRenderList(y,b),this.info.render.frame++,B===!0&&he.beginShadows();const j=u.state.shadowsArray;me.render(j,b,k),B===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=y.opaque,V=y.transmissive;if(u.setupLights(),k.isArrayCamera){const de=k.cameras;if(V.length>0)for(let Se=0,Ce=de.length;Se<Ce;Se++){const Pe=de[Se];Nn(Z,V,b,Pe)}ge&&Ie.render(b);for(let Se=0,Ce=de.length;Se<Ce;Se++){const Pe=de[Se];gn(y,b,Pe,Pe.viewport)}}else V.length>0&&Nn(Z,V,b,k),ge&&Ie.render(b),gn(y,b,k);A!==null&&(T.updateMultisampleRenderTarget(A),T.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(x,b,k),Qe.resetDefaultState(),D=-1,z=null,S.pop(),S.length>0?(u=S[S.length-1],B===!0&&he.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,d.pop(),d.length>0?y=d[d.length-1]:y=null};function ln(b,k,j,Z){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)u.pushLight(b),b.castShadow&&u.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||te.intersectsSprite(b)){Z&&ee.setFromMatrixPosition(b.matrixWorld).applyMatrix4(le);const Se=G.update(b),Ce=b.material;Ce.visible&&y.push(b,Se,Ce,j,ee.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||te.intersectsObject(b))){const Se=G.update(b),Ce=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ee.copy(b.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),ee.copy(Se.boundingSphere.center)),ee.applyMatrix4(b.matrixWorld).applyMatrix4(le)),Array.isArray(Ce)){const Pe=Se.groups;for(let ke=0,Ge=Pe.length;ke<Ge;ke++){const De=Pe[ke],st=Ce[De.materialIndex];st&&st.visible&&y.push(b,Se,st,j,ee.z,De)}}else Ce.visible&&y.push(b,Se,Ce,j,ee.z,null)}}const de=b.children;for(let Se=0,Ce=de.length;Se<Ce;Se++)ln(de[Se],k,j,Z)}function gn(b,k,j,Z){const V=b.opaque,de=b.transmissive,Se=b.transparent;u.setupLightsView(j),B===!0&&he.setGlobalState(x.clippingPlanes,j),Z&&Te.viewport(v.copy(Z)),V.length>0&&_n(V,k,j),de.length>0&&_n(de,k,j),Se.length>0&&_n(Se,k,j),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Nn(b,k,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[Z.id]===void 0&&(u.state.transmissionRenderTarget[Z.id]=new Ei(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?Gs:Dn,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const de=u.state.transmissionRenderTarget[Z.id],Se=Z.viewport||v;de.setSize(Se.z,Se.w);const Ce=x.getRenderTarget();x.setRenderTarget(de),x.getClearColor(P),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),ge&&Ie.render(j);const Pe=x.toneMapping;x.toneMapping=$n;const ke=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),u.setupLightsView(Z),B===!0&&he.setGlobalState(x.clippingPlanes,Z),_n(b,j,Z),T.updateMultisampleRenderTarget(de),T.updateRenderTargetMipmap(de),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let De=0,st=k.length;De<st;De++){const ot=k[De],ft=ot.object,Ut=ot.geometry,tt=ot.material,Ue=ot.group;if(tt.side===dn&&ft.layers.test(Z.layers)){const St=tt.side;tt.side=Dt,tt.needsUpdate=!0,mt(ft,j,Z,Ut,tt,Ue),tt.side=St,tt.needsUpdate=!0,Ge=!0}}Ge===!0&&(T.updateMultisampleRenderTarget(de),T.updateRenderTargetMipmap(de))}x.setRenderTarget(Ce),x.setClearColor(P,H),ke!==void 0&&(Z.viewport=ke),x.toneMapping=Pe}function _n(b,k,j){const Z=k.isScene===!0?k.overrideMaterial:null;for(let V=0,de=b.length;V<de;V++){const Se=b[V],Ce=Se.object,Pe=Se.geometry,ke=Z===null?Se.material:Z,Ge=Se.group;Ce.layers.test(j.layers)&&mt(Ce,k,j,Pe,ke,Ge)}}function mt(b,k,j,Z,V,de){b.onBeforeRender(x,k,j,Z,V,de),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(x,k,j,Z,b,de),V.transparent===!0&&V.side===dn&&V.forceSinglePass===!1?(V.side=Dt,V.needsUpdate=!0,x.renderBufferDirect(j,k,Z,V,b,de),V.side=Jn,V.needsUpdate=!0,x.renderBufferDirect(j,k,Z,V,b,de),V.side=dn):x.renderBufferDirect(j,k,Z,V,b,de),b.onAfterRender(x,k,j,Z,V,de)}function bt(b,k,j){k.isScene!==!0&&(k=ue);const Z=Fe.get(b),V=u.state.lights,de=u.state.shadowsArray,Se=V.state.version,Ce=ae.getParameters(b,V.state,de,k,j),Pe=ae.getProgramCacheKey(Ce);let ke=Z.programs;Z.environment=b.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(b.isMeshStandardMaterial?R:g).get(b.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,ke===void 0&&(b.addEventListener("dispose",He),ke=new Map,Z.programs=ke);let Ge=ke.get(Pe);if(Ge!==void 0){if(Z.currentProgram===Ge&&Z.lightsStateVersion===Se)return wi(b,Ce),Ge}else Ce.uniforms=ae.getUniforms(b),b.onBeforeCompile(Ce,x),Ge=ae.acquireProgram(Ce,Pe),ke.set(Pe,Ge),Z.uniforms=Ce.uniforms;const De=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(De.clippingPlanes=he.uniform),wi(b,Ce),Z.needsLights=qs(b),Z.lightsStateVersion=Se,Z.needsLights&&(De.ambientLightColor.value=V.state.ambient,De.lightProbe.value=V.state.probe,De.directionalLights.value=V.state.directional,De.directionalLightShadows.value=V.state.directionalShadow,De.spotLights.value=V.state.spot,De.spotLightShadows.value=V.state.spotShadow,De.rectAreaLights.value=V.state.rectArea,De.ltc_1.value=V.state.rectAreaLTC1,De.ltc_2.value=V.state.rectAreaLTC2,De.pointLights.value=V.state.point,De.pointLightShadows.value=V.state.pointShadow,De.hemisphereLights.value=V.state.hemi,De.directionalShadowMap.value=V.state.directionalShadowMap,De.directionalShadowMatrix.value=V.state.directionalShadowMatrix,De.spotShadowMap.value=V.state.spotShadowMap,De.spotLightMatrix.value=V.state.spotLightMatrix,De.spotLightMap.value=V.state.spotLightMap,De.pointShadowMap.value=V.state.pointShadowMap,De.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=Ge,Z.uniformsList=null,Ge}function Xs(b){if(b.uniformsList===null){const k=b.currentProgram.getUniforms();b.uniformsList=Fr.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function wi(b,k){const j=Fe.get(b);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function Ys(b,k,j,Z,V){k.isScene!==!0&&(k=ue),T.resetTextureUnits();const de=k.fog,Se=Z.isMeshStandardMaterial?k.environment:null,Ce=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ei,Pe=(Z.isMeshStandardMaterial?R:g).get(Z.envMap||Se),ke=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ge=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),De=!!j.morphAttributes.position,st=!!j.morphAttributes.normal,ot=!!j.morphAttributes.color;let ft=$n;Z.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=x.toneMapping);const Ut=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,tt=Ut!==void 0?Ut.length:0,Ue=Fe.get(Z),St=u.state.lights;if(B===!0&&(q===!0||b!==z)){const zt=b===z&&Z.id===D;he.setState(Z,b,zt)}let nt=!1;Z.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==St.state.version||Ue.outputColorSpace!==Ce||V.isBatchedMesh&&Ue.batching===!1||!V.isBatchedMesh&&Ue.batching===!0||V.isBatchedMesh&&Ue.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ue.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ue.instancing===!1||!V.isInstancedMesh&&Ue.instancing===!0||V.isSkinnedMesh&&Ue.skinning===!1||!V.isSkinnedMesh&&Ue.skinning===!0||V.isInstancedMesh&&Ue.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ue.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ue.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ue.instancingMorph===!1&&V.morphTexture!==null||Ue.envMap!==Pe||Z.fog===!0&&Ue.fog!==de||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==he.numPlanes||Ue.numIntersection!==he.numIntersection)||Ue.vertexAlphas!==ke||Ue.vertexTangents!==Ge||Ue.morphTargets!==De||Ue.morphNormals!==st||Ue.morphColors!==ot||Ue.toneMapping!==ft||Ue.morphTargetsCount!==tt)&&(nt=!0):(nt=!0,Ue.__version=Z.version);let $t=Ue.currentProgram;nt===!0&&($t=bt(Z,k,V));let bi=!1,Nt=!1,ra=!1;const pt=$t.getUniforms(),Fn=Ue.uniforms;if(Te.useProgram($t.program)&&(bi=!0,Nt=!0,ra=!0),Z.id!==D&&(D=Z.id,Nt=!0),bi||z!==b){Me.reverseDepthBuffer?(oe.copy(b.projectionMatrix),X0(oe),Y0(oe),pt.setValue(L,"projectionMatrix",oe)):pt.setValue(L,"projectionMatrix",b.projectionMatrix),pt.setValue(L,"viewMatrix",b.matrixWorldInverse);const zt=pt.map.cameraPosition;zt!==void 0&&zt.setValue(L,U.setFromMatrixPosition(b.matrixWorld)),Me.logarithmicDepthBuffer&&pt.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&pt.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),z!==b&&(z=b,Nt=!0,ra=!0)}if(V.isSkinnedMesh){pt.setOptional(L,V,"bindMatrix"),pt.setOptional(L,V,"bindMatrixInverse");const zt=V.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),pt.setValue(L,"boneTexture",zt.boneTexture,T))}V.isBatchedMesh&&(pt.setOptional(L,V,"batchingTexture"),pt.setValue(L,"batchingTexture",V._matricesTexture,T),pt.setOptional(L,V,"batchingIdTexture"),pt.setValue(L,"batchingIdTexture",V._indirectTexture,T),pt.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&pt.setValue(L,"batchingColorTexture",V._colorsTexture,T));const aa=j.morphAttributes;if((aa.position!==void 0||aa.normal!==void 0||aa.color!==void 0)&&Ae.update(V,j,$t),(Nt||Ue.receiveShadow!==V.receiveShadow)&&(Ue.receiveShadow=V.receiveShadow,pt.setValue(L,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Fn.envMap.value=Pe,Fn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&k.environment!==null&&(Fn.envMapIntensity.value=k.environmentIntensity),Nt&&(pt.setValue(L,"toneMappingExposure",x.toneMappingExposure),Ue.needsLights&&sa(Fn,ra),de&&Z.fog===!0&&se.refreshFogUniforms(Fn,de),se.refreshMaterialUniforms(Fn,Z,K,N,u.state.transmissionRenderTarget[b.id]),Fr.upload(L,Xs(Ue),Fn,T)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Fr.upload(L,Xs(Ue),Fn,T),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&pt.setValue(L,"center",V.center),pt.setValue(L,"modelViewMatrix",V.modelViewMatrix),pt.setValue(L,"normalMatrix",V.normalMatrix),pt.setValue(L,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const zt=Z.uniformsGroups;for(let oa=0,eu=zt.length;oa<eu;oa++){const wl=zt[oa];O.update(wl,$t),O.bind(wl,$t)}}return $t}function sa(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function qs(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,k,j){Fe.get(b.texture).__webglTexture=k,Fe.get(b.depthTexture).__webglTexture=j;const Z=Fe.get(b);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=j===void 0,Z.__autoAllocateDepthBuffer||Le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,k){const j=Fe.get(b);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,j=0){A=b,C=k,w=j;let Z=!0,V=null,de=!1,Se=!1;if(b){const Pe=Fe.get(b);if(Pe.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(L.FRAMEBUFFER,null),Z=!1;else if(Pe.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(Pe.__hasExternalTextures)T.rebindTextures(b,Fe.get(b.texture).__webglTexture,Fe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const De=b.depthTexture;if(Pe.__boundDepthTexture!==De){if(De!==null&&Fe.has(De)&&(b.width!==De.image.width||b.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}const ke=b.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Se=!0);const Ge=Fe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ge[k])?V=Ge[k][j]:V=Ge[k],de=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?V=Fe.get(b).__webglMultisampledFramebuffer:Array.isArray(Ge)?V=Ge[j]:V=Ge,v.copy(b.viewport),M.copy(b.scissor),I=b.scissorTest}else v.copy(ne).multiplyScalar(K).floor(),M.copy(re).multiplyScalar(K).floor(),I=Ee;if(Te.bindFramebuffer(L.FRAMEBUFFER,V)&&Z&&Te.drawBuffers(b,V),Te.viewport(v),Te.scissor(M),Te.setScissorTest(I),de){const Pe=Fe.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Pe.__webglTexture,j)}else if(Se){const Pe=Fe.get(b.texture),ke=k||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.__webglTexture,j||0,ke)}D=-1},this.readRenderTargetPixels=function(b,k,j,Z,V,de,Se){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(Ce=Ce[Se]),Ce){Te.bindFramebuffer(L.FRAMEBUFFER,Ce);try{const Pe=b.texture,ke=Pe.format,Ge=Pe.type;if(!Me.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-Z&&j>=0&&j<=b.height-V&&L.readPixels(k,j,Z,V,Be.convert(ke),Be.convert(Ge),de)}finally{const Pe=A!==null?Fe.get(A).__webglFramebuffer:null;Te.bindFramebuffer(L.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,k,j,Z,V,de,Se){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(Ce=Ce[Se]),Ce){const Pe=b.texture,ke=Pe.format,Ge=Pe.type;if(!Me.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=b.width-Z&&j>=0&&j<=b.height-V){Te.bindFramebuffer(L.FRAMEBUFFER,Ce);const De=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,De),L.bufferData(L.PIXEL_PACK_BUFFER,de.byteLength,L.STREAM_READ),L.readPixels(k,j,Z,V,Be.convert(ke),Be.convert(Ge),0);const st=A!==null?Fe.get(A).__webglFramebuffer:null;Te.bindFramebuffer(L.FRAMEBUFFER,st);const ot=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await W0(L,ot,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,De),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,de),L.deleteBuffer(De),L.deleteSync(ot),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,k=null,j=0){b.isTexture!==!0&&(Nr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,b=arguments[1]);const Z=Math.pow(2,-j),V=Math.floor(b.image.width*Z),de=Math.floor(b.image.height*Z),Se=k!==null?k.x:0,Ce=k!==null?k.y:0;T.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,j,0,0,Se,Ce,V,de),Te.unbindTexture()},this.copyTextureToTexture=function(b,k,j=null,Z=null,V=0){b.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,b=arguments[1],k=arguments[2],V=arguments[3]||0,j=null);let de,Se,Ce,Pe,ke,Ge;j!==null?(de=j.max.x-j.min.x,Se=j.max.y-j.min.y,Ce=j.min.x,Pe=j.min.y):(de=b.image.width,Se=b.image.height,Ce=0,Pe=0),Z!==null?(ke=Z.x,Ge=Z.y):(ke=0,Ge=0);const De=Be.convert(k.format),st=Be.convert(k.type);T.setTexture2D(k,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);const ot=L.getParameter(L.UNPACK_ROW_LENGTH),ft=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ut=L.getParameter(L.UNPACK_SKIP_PIXELS),tt=L.getParameter(L.UNPACK_SKIP_ROWS),Ue=L.getParameter(L.UNPACK_SKIP_IMAGES),St=b.isCompressedTexture?b.mipmaps[V]:b.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,St.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ce),L.pixelStorei(L.UNPACK_SKIP_ROWS,Pe),b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,V,ke,Ge,de,Se,De,st,St.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,V,ke,Ge,St.width,St.height,De,St.data):L.texSubImage2D(L.TEXTURE_2D,V,ke,Ge,de,Se,De,st,St),L.pixelStorei(L.UNPACK_ROW_LENGTH,ot),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ut),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ue),V===0&&k.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Te.unbindTexture()},this.copyTextureToTexture3D=function(b,k,j=null,Z=null,V=0){b.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Z=arguments[1]||null,b=arguments[2],k=arguments[3],V=arguments[4]||0);let de,Se,Ce,Pe,ke,Ge,De,st,ot;const ft=b.isCompressedTexture?b.mipmaps[V]:b.image;j!==null?(de=j.max.x-j.min.x,Se=j.max.y-j.min.y,Ce=j.max.z-j.min.z,Pe=j.min.x,ke=j.min.y,Ge=j.min.z):(de=ft.width,Se=ft.height,Ce=ft.depth,Pe=0,ke=0,Ge=0),Z!==null?(De=Z.x,st=Z.y,ot=Z.z):(De=0,st=0,ot=0);const Ut=Be.convert(k.format),tt=Be.convert(k.type);let Ue;if(k.isData3DTexture)T.setTexture3D(k,0),Ue=L.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)T.setTexture2DArray(k,0),Ue=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);const St=L.getParameter(L.UNPACK_ROW_LENGTH),nt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),$t=L.getParameter(L.UNPACK_SKIP_PIXELS),bi=L.getParameter(L.UNPACK_SKIP_ROWS),Nt=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ft.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pe),L.pixelStorei(L.UNPACK_SKIP_ROWS,ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ge),b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Ue,V,De,st,ot,de,Se,Ce,Ut,tt,ft.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(Ue,V,De,st,ot,de,Se,Ce,Ut,ft.data):L.texSubImage3D(Ue,V,De,st,ot,de,Se,Ce,Ut,tt,ft),L.pixelStorei(L.UNPACK_ROW_LENGTH,St),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,nt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,$t),L.pixelStorei(L.UNPACK_SKIP_ROWS,bi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Nt),V===0&&k.generateMipmaps&&L.generateMipmap(Ue),Te.unbindTexture()},this.initRenderTarget=function(b){Fe.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),Te.unbindTexture()},this.resetState=function(){C=0,w=0,A=null,Te.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===ul?"display-p3":"srgb",t.unpackColorSpace=it.workingColorSpace===Qr?"display-p3":"srgb"}}class sy extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ry extends It{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ay extends Vs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class oy extends ay{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Dh extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Ja=new dt,jc=new J,Zc=new J;class ly{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ml,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;jc.setFromMatrixPosition(e.matrixWorld),t.position.copy(jc),Zc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zc),t.updateMatrixWorld(),Ja.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class cy extends ly{constructor(){super(new Ah(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jc extends Dh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new cy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class fy extends Dh{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rl);function hy(n,e){const t=qe.screen.width,i=qe.screen.height,s=Math.max(t,i),r=t/2,o=new iy({canvas:n,antialias:!0});o.setPixelRatio(window.devicePixelRatio||1),o.setSize(n.clientWidth,n.clientHeight,!1);const a=new sy;a.background=new Ze(0);const l=new Vt(Qt.fov,t/i,.1,50),c=i/t/Math.tan(lc.degToRad(Qt.fov/2)),f=lc.degToRad(Qt.cameraTilt);l.position.set(0,c*Math.sin(f),c*Math.cos(f)),l.lookAt(0,0,0);const h=new Jc(16777215,Qt.keyLight);h.position.set(-1.2,2,2.5);const p=new Jc(16777215,Qt.topLight);p.position.set(.2,4,.8),a.add(h,p,new fy(16777215,Qt.ambientLight));const m=Qt.meshCells,_=Math.round(m*i/t),y=m+1,u=new Float32Array(y*(_+1)*3),d=new Float32Array(y*(_+1)*2);for(let I=0;I<=_;I++)for(let P=0;P<=m;P++)d[2*(I*y+P)]=P/m,d[2*(I*y+P)+1]=I/_;const S=[];for(let I=0;I<_;I++)for(let P=0;P<m;P++){const H=I*y+P;S.push(H,H+y,H+1,H+1,H+y,H+y+1)}const x=new ti;x.setAttribute("position",new qt(u,3)),x.setAttribute("uv",new qt(d,2)),x.setIndex(S);const E=new ry(e);E.colorSpace=tn,E.flipY=!1;const C=new oy({map:E,transparent:!0,alphaTest:.02,side:dn,roughness:Qt.roughness,clearcoat:1,clearcoatRoughness:Qt.clearcoatRoughness}),w=new an(x,C),A=new an(x,C);A.scale.z=-1;for(const I of[w,A])I.frustumCulled=!1,a.add(I);let D=new Float32Array(1),z=1;const v=(I,P)=>{const H=Math.min(z-1,Math.max(0,I/s*z-.5)),Q=Math.min(z-1,Math.max(0,P/s*z-.5)),N=Math.min(z-2,Math.floor(H)),K=Math.min(z-2,Math.floor(Q)),F=H-N,fe=Q-K,ne=(re,Ee)=>D[Ee*z+re];return(ne(N,K)*(1-F)+ne(N+1,K)*F)*(1-fe)+(ne(N,K+1)*(1-F)+ne(N+1,K+1)*F)*fe};let M=new Float32Array(0);return{setRelief(I,P){D=I,z=P},draw(I){M.length!==I.mass.length&&(M=new Float32Array(I.mass.length)),sl(I,M);const P=I.cols+1;for(let H=0;H<=_;H++)for(let Q=0;Q<=m;Q++){const N=t*Q/m,K=i*H/_,F=Math.min(I.cols-1e-6,N/t*I.cols),fe=Math.min(I.rows-1e-6,K/i*I.rows),ne=Math.floor(F),re=Math.floor(fe),Ee=F-ne,te=fe-re,B=[re*P+ne,re*P+ne+1,(re+1)*P+ne,(re+1)*P+ne+1],q=[(1-Ee)*(1-te),Ee*(1-te),(1-Ee)*te,Ee*te];let oe=0,le=0,U=0;for(let ge=0;ge<4;ge++)oe+=q[ge]*(I.pos[2*B[ge]]-I.rest[2*B[ge]]),le+=q[ge]*(I.pos[2*B[ge]+1]-I.rest[2*B[ge]+1]),U+=q[ge]*M[B[ge]];const ee=v(N,K)*U**Qt.swell,ue=3*(H*y+Q);u[ue]=(N+oe-t/2)/r,u[ue+1]=(i/2-(K+le))/r,u[ue+2]=ee/r}x.attributes.position.needsUpdate=!0,x.computeVertexNormals(),E.needsUpdate=!0,o.render(a,l)}}}function uy(n,e,t,i){t.fill(0);const s=i/e,r=n.cols+1,o=(a,l,c)=>{const f=n.pos[2*a],h=n.pos[2*a+1],p=n.pos[2*l],m=n.pos[2*l+1],_=n.pos[2*c],y=n.pos[2*c+1],u=(p-f)*(y-h)-(_-f)*(m-h);if(u===0)return;const d=Math.max(0,Math.floor(Math.min(f,p,_)/s)),S=Math.min(e-1,Math.ceil(Math.max(f,p,_)/s)),x=Math.max(0,Math.floor(Math.min(h,m,y)/s)),E=Math.min(e-1,Math.ceil(Math.max(h,m,y)/s));for(let C=x;C<=E;C++)for(let w=d;w<=S;w++){const A=(w+.5)*s,D=(C+.5)*s,z=((p-A)*(y-D)-(_-A)*(m-D))/u,v=((_-A)*(h-D)-(f-A)*(y-D))/u;z>=0&&v>=0&&z+v<=1&&(t[C*e+w]=1)}};for(let a=0;a<n.rows;a++)for(let l=0;l<n.cols;l++){const c=[a*r+l,a*r+l+1,(a+1)*r+l+1,(a+1)*r+l];(n.mass[c[0]]+n.mass[c[1]]+n.mass[c[2]]+n.mass[c[3]])/4<.5||(o(c[0],c[1],c[2]),o(c[0],c[2],c[3]))}}function dy(n,e,t,i,s){const r=ro(n,e,t,i.rise),o=(u,d)=>r[Math.min(e-1,Math.max(0,d))*e+Math.min(e-1,Math.max(0,u))],[a,l,c]=i.light,f=Math.hypot(a,l,c);let h=a/f,p=l/f,m=c/f+1;const _=Math.hypot(h,p,m);h/=_,p/=_,m/=_;for(let u=0;u<e;u++)for(let d=0;d<e;d++){const S=u*e+d;if(!n[S]){s[S]=0;continue}const x=-(o(d+1,u)-o(d-1,u))/(2*t),E=-(o(d,u+1)-o(d,u-1))/(2*t),C=Math.max(0,(x*h+E*p+m)/Math.hypot(x,E,1));s[S]=i.strength*C**i.shininess}const y=Jf(s,e,1);for(let u=0;u<s.length;u++)s[u]=n[u]?y[u]:0}function py(){let n=new Float32Array(0),e=null,t=0,i=0;return{update(s,r,o){n.length!==s.pos.length&&(n=new Float32Array(s.pos.length));const a=s.mass.length;let l=0,c=0,f=0,h=0,p=0;for(let d=0;d<a;d++)s.mass[d]<.5||(l++,c+=s.pos[2*d],f+=s.pos[2*d+1],h+=s.rest[2*d],p+=s.rest[2*d+1]);c/=l,f/=l,h/=l,p/=l;const m=e?Math.hypot(c-e.x,f-e.y)/r:0;e={x:c,y:f};const _=Math.min(o.max,m*o.perSpeed);if(t=_>t?_:_+(t-_)*Math.exp(-3*r/o.release),i+=r,n.set(s.pos),t<1e-4)return n;const y=Np(s),u=o.waves.length;for(let d=0;d<a;d++){const S=y[2*d],x=y[2*d+1];if(S===0&&x===0)continue;const E=Math.atan2(s.rest[2*d+1]-p,s.rest[2*d]-h);let C=0;for(const D of o.waves)C+=Math.sin(2*Math.PI*D.hz*i+D.around*E);const w=Math.hypot(S,x),A=Math.min(1,w)*t*C/u/w;n[2*d]+=S*A,n[2*d+1]+=x*A}return n}}}function my(n,e){return 1-Math.exp(-3*n/e.fade)}function gy(n){const e=n.getContext("2d");return{add(t,i,s){e.globalCompositeOperation="destination-out",e.fillStyle=`rgba(0, 0, 0, ${my(i,s)})`,e.fillRect(0,0,n.width,n.height),e.globalCompositeOperation="source-over",e.drawImage(t,0,0,n.width,n.height)},clear(){e.clearRect(0,0,n.width,n.height)}}}function _y(n,e,t,i,s){const r=new Float32Array(Math.max(e,t)*i),o=(a,l,c)=>{for(let f=0;f<l;f++){for(let h=0;h<a;h++)for(let p=0;p<i;p++)r[h*i+p]=n[c(f,h)*i+p];for(let h=0;h<i;h++){let p=0;for(let m=-s;m<=s;m++)p+=m>=0&&m<a?r[m*i+h]:0;for(let m=0;m<a;m++){n[c(f,m)*i+h]=p/(2*s+1);const _=m+s+1,y=m-s;_<a&&(p+=r[_*i+h]),y>=0&&(p-=r[y*i+h])}}}};o(e,t,(a,l)=>a*e+l),o(t,e,(a,l)=>l*e+a)}function vy(n,e,t,i){const s=new Float32Array(4*e*t);for(let a=0;a<e*t;a++){const l=n[4*a+3]/255;s[4*a]=n[4*a]*l,s[4*a+1]=n[4*a+1]*l,s[4*a+2]=n[4*a+2]*l,s[4*a+3]=l}const r=Math.max(1,Math.round(i/2));for(let a=0;a<3;a++)_y(s,e,t,4,r);const o=new Uint8ClampedArray(4*e*t);for(let a=0;a<e*t;a++){const l=s[4*a+3],c=Math.min(1,Math.max(0,(l-.3)/.2)),f=c*c*(3-2*c);f<=0||(o[4*a]=s[4*a]/l,o[4*a+1]=s[4*a+1]/l,o[4*a+2]=s[4*a+2]/l,o[4*a+3]=255*f)}return o}function xy(n,e){const t=Math.min(1,Math.max(0,(n-e.from)/(e.full-e.from)));return t*t*(3-2*t)}function yy(n,e){const t=n.cols+1;for(let i=0;i<e.length;i++){const s=i%t,r=Math.floor(i/t),o=r*t+Math.max(0,s-1),a=r*t+Math.min(n.cols,s+1),l=Math.max(0,r-1)*t+s,c=Math.min(n.rows,r+1)*t+s,f=n.rest[2*a]-n.rest[2*o],h=n.rest[2*c+1]-n.rest[2*l+1],p=(n.pos[2*a]-n.pos[2*o])/f,m=(n.pos[2*a+1]-n.pos[2*o+1])/f,_=(n.pos[2*c]-n.pos[2*l])/h,y=(n.pos[2*c+1]-n.pos[2*l+1])/h,u=(p*p+_*_+m*m+y*y)/2,d=p*y-_*m,S=Math.sqrt(Math.max(0,u*u-d*d)),x=Math.sqrt(Math.max(0,u-S)),E=Math.sqrt(u+S);e[i]=Math.max(E,x>1e-6?1/x:1e6)}}const br={height:qe.screen.height,feetY:qe.feetY,rows:qe.grid.rows},My=1.6;function Sy(n){const e=Math.round(qe.screen.width*Math.max(My,n));return{height:e,feetY:Math.round(br.feetY*e/br.height),rows:Math.round(br.rows*e/br.height)}}function Ey(n){qe.screen.height=n.height,qe.feetY=n.feetY,qe.grid.rows=n.rows}function wy(n,e){return e.base+Math.abs(n-1)*e.perStretch}let xs=null;function by(){return xs||(xs=new AudioContext),xs.state==="suspended"&&xs.resume(),xs}function Uh(n,e,t){const i=by(),s=i.currentTime,r=i.createOscillator(),o=i.createGain();r.type="sine",r.frequency.setValueAtTime(n,s),r.frequency.exponentialRampToValueAtTime(e,s+t),o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(Ln.volume,s+.015),o.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o).connect(i.destination),r.start(s),r.stop(s+t+.02)}function _l(){Uh(Ln.squish.from,Ln.squish.to,Ln.squish.seconds)}function Nh(n){const e=wy(n,Ln.pop);Uh(e*.6,e,Ln.pop.seconds)}function Ty(){navigator.vibrate?.(Ln.vibrateMs)}document.body.classList.add("release");su({immediate:!0});if(matchMedia("(pointer: coarse)").matches){document.body.classList.add("phone");const n=Sy(innerHeight/innerWidth);Ey(n);const e=Math.min(innerWidth,innerHeight*qe.screen.width/n.height),t=document.getElementById("viewport-container");t.style.width=`${e}px`,t.style.height=`${e*n.height/qe.screen.width}px`}const mn=qe.screen.width,Un=qe.screen.height,qo=Math.max(mn,Un),at=document.getElementById("tama-canvas"),Tn=Math.round(at.clientWidth*(window.devicePixelRatio||1)),Mi=Tn/mn,vi=Math.round(Un*Mi),ji=document.createElement("canvas");at.width=ji.width=Tn;at.height=ji.height=vi;const vl=ji.getContext("2d");vl.setTransform(Mi,0,0,Mi,0,0);zd(Mi);const xl=du(),Qc=await xl.load().catch(n=>(console.error("Loading the saved game failed",n),null)),$e=Qc?hu(Qc,Date.now()):xf(Date.now()),Fh=()=>xl.save($e.getState()).catch(n=>console.error("Saving the game failed",n));setInterval(()=>{document.visibilityState==="visible"&&Fh()},1e4);document.addEventListener("visibilitychange",async()=>{if(document.visibilityState==="hidden"){Fh();return}const n=await xl.load().catch(e=>(console.error("Loading the saved game failed",e),null));n&&$e.replaceState(n,Date.now())});const Oh=document.getElementById("shop-overlay"),Bh=document.getElementById("cell-view-overlay"),Ay=document.getElementById("cell-stats"),Ry=document.getElementById("shop-gp-display"),ef=document.getElementById("shop-item-list"),Xr={left:0,top:0,width:mn,height:Un,cols:qe.grid.cols,rows:qe.grid.rows},Gt=(Xr.cols+1)*(Xr.rows+1),kh=()=>Gf(Xr,new Float32Array(Gt).fill(1),qe.feetY);let ct=kh();const An=wm(at,ct);let $o=null,Rs=Number(document.getElementById("dev-elasticity").value)-1,na={...jr,...wf[Rs]},yl={...Or,...bf[Rs]};const Gh=()=>({...na,...Md}),Cy=()=>({...Gh(),...Sd}),Py=()=>({...na,...yd});document.getElementById("dev-elasticity").onchange=n=>{Rs=Number(n.target.value)-1,na={...jr,...wf[Rs]},yl={...Or,...bf[Rs]}};const Us=document.getElementById("dev-physics"),Yr=document.getElementById("dev-balloon"),Ns=document.getElementById("dev-balloon2");Yr.addEventListener("change",()=>{Yr.checked&&(Ns.checked=!1)});Ns.addEventListener("change",()=>{Ns.checked&&(Yr.checked=!1)});const Ly=document.getElementById("dev-wallbounce"),Iy=document.getElementById("dev-wobble"),Dy=py(),Uy=document.getElementById("dev-trail"),ia=document.getElementById("tama-trail");ia.width=Tn;ia.height=vi;const tf=gy(ia),nf=document.getElementById("dev-goo"),sf=new Float32Array(2*Gt),rf={left:0,top:0,right:mn,bottom:Un};let un=null,zh=null;const af=new Float32Array(An.restFine.length);let qr=0;const of=document.getElementById("tama-3d"),Qa=document.getElementById("dev-render");let Yi=null,Ko=null,Hh=new Float32Array(Gt);const lf=new Float32Array(2*Gt),Tr=new Float32Array(Gt),cf=new Float32Array(2*Gt),ff=new Float32Array(Xn.mapSize**2),hf=new Float32Array(Xn.mapSize**2),uf=new Set(["gloss","matte"]);function Ny(){const n=vl.getImageData(0,0,Tn,vi).data,e=(a,l)=>{const c=Math.round(a*Mi),f=Math.round(l*Mi);return c<0||f<0||c>=Tn||f>=vi?0:n[(f*Tn+c)*4+3]/255},t=new Float32Array(Gt);for(let a=0;a<Gt;a++)t[a]=Math.max(jr.emptyMass,e(ct.rest[2*a],ct.rest[2*a+1]));ct=Gf(Xr,t,qe.feetY);const i=Wn.mapSize,s=qo/i,r=new Float32Array(i*i);for(let a=0;a<i*i;a++)r[a]=e((a%i+.5)*s,(Math.floor(a/i)+.5)*s);_p(ct,r,i);const o=ro(r,i,s,Wn.rise);for(let a=0;a<Gt;a++){const l=Math.min(i-1,Math.floor(ct.rest[2*a]/s)),c=Math.min(i-1,Math.floor(ct.rest[2*a+1]/s));Hh[a]=o[c*i+l]}An.setRelief(o,i),An.setFill(vy(n,Tn,vi,Tf.radius*Mi),Tn,vi),un=bm((a,l)=>e(a,l)>=.5,rf,Or.spacing,qe.feetY,rf),zh=Fm(un,An.restFine,Or.spacing),Ko=[ro(r,i,s,Qt.rise),i],Yi&&Yi.setRelief(...Ko)}let df=0,bn=null,Fs=1/0,Vh=-1/0,Wh=-1/0,Cs=null,eo=new Float32Array(0),jo=null,Zo=null,ht="idle",kt=null,Xt={x:0,y:0},Kn=null,In=null,Os={x:0,y:0},rs=null,jn=0,as=null;function on(n){const e=at.getBoundingClientRect();return{x:(n.clientX-e.left)/e.width*mn,y:(n.clientY-e.top)/e.height*Un}}function pf(n){return{x:Math.min(mn,Math.max(0,n.x)),y:Math.min(Un,Math.max(0,n.y))}}function Jo(n){const e=Zn($e.getState());if(e===null)return!1;const t=on(n);for(let i=0;i<=8;i++){const s=i*Math.PI/4,r=i===8?0:qe.fingertip;if(qd(e,{x:t.x+r*Math.cos(s),y:t.y+r*Math.sin(s)}))return!0}return!1}function Ml(n){at.style.cursor=ht==="grabbed"?"grabbing":Jo(n)?"grab":""}function Fy(n){const e=Math.hypot(Xt.x-kt.start.x,Xt.y-kt.start.y);return n*Math.max(0,1-e/jr.pressFade)}at.addEventListener("pointerdown",n=>{if(ht==="stroking")return;if(ht==="grabbed"&&n.pointerId!==Kn){In===null&&Us.value!=="mesh"&&Jo(n)&&(Os=on(n),In=kr(ct,Os),rs=n.pointerId,at.setPointerCapture(n.pointerId));return}bn=on(n),Fs=1/0;const e=$e.getState(),t=Jo(n),i=e.isAsleep?"asleep":ks(e)?"pet":"grab";ht=kf(ht,{type:"pointerdown",onBody:t,mode:i}),i==="asleep"&&t&&Bs.stir(),ht==="stroking"&&(as=Fl(on(n),performance.now()),Kn=n.pointerId,at.setPointerCapture(n.pointerId)),ht==="grabbed"&&(Xt=on(n),kt=kr(ct,Xt),Kn=n.pointerId,un&&Am(un,Xt,yl),jn=0,_l(),Cs={...Xt,t:performance.now()},as=Fl(Xt,Cs.t)),Ml(n),ht==="grabbed"&&at.setPointerCapture(n.pointerId)});at.addEventListener("pointermove",n=>{if(n.pointerId===rs){Os=pf(on(n));return}ht!=="idle"&&n.pointerId!==Kn||((ht==="stroking"||ht==="grabbed")&&as&&ep(as,on(n),performance.now(),ht==="grabbed"?xd:vd)==="stroke"&&$e.dispatch({type:"STROKE",at:Date.now()}),n.pointerType==="mouse"&&n.buttons===0&&Sl({type:"pointermove",buttonUp:!0},n),bn=on(n),n.pointerType==="mouse"&&(Fs=1/0),ht==="grabbed"&&(Xt=pf(on(n))),Ml(n))});at.addEventListener("pointerleave",n=>{n.pointerType==="mouse"&&ht!=="grabbed"&&(bn=null)});function Sl(n,e){n.type==="pointerup"&&e.pointerType!=="mouse"&&(Fs=performance.now()+qe.lookHoldMs);const t=ht==="grabbed";if(ht==="stroking"&&(as=null,Kn=null),ht=kf(ht,n),t&&ht==="idle"){kt=null,Kn=null,as=null;const i=e.clientX!==void 0?{...on(e),t:performance.now()}:null;Cs&&i&&tp(Cs,i,Af)?Wh=performance.now():(Nh(1+jn/Ln.pullPerStretch),Ty()),Cs=null}e.clientX!==void 0&&Ml(e)}function El(n,e){if(e.pointerId===rs){In=null,rs=null;return}ht!=="idle"&&e.pointerId!==Kn||Sl(n,e)}at.addEventListener("pointerup",n=>El({type:"pointerup"},n));window.addEventListener("pointerup",n=>El({type:"pointerup"},n));for(const n of["pointercancel","lostpointercapture"])at.addEventListener(n,e=>El({type:"lost"},e));window.addEventListener("blur",n=>{In=null,rs=null,Sl({type:"lost"},n)});const Ps={perWheel:1,perScale:80,least:-30,most:120,endAfter:150};let wt=null;function Oy(){let n=0,e=0;for(let r=0;r<Gt;r++)ct.mass[r]>=.5&&(n+=ct.pos[2*r+1],e++);n/=e;const t=Un/qe.grid.rows;let i=null,s=null;for(let r=0;r<Gt;r++){if(ct.mass[r]<.5||Math.abs(ct.pos[2*r+1]-n)>t)continue;const o={x:ct.pos[2*r],y:ct.pos[2*r+1]};(!i||o.x<i.x)&&(i=o),(!s||o.x>s.x)&&(s=o)}return i&&s?{left:i,right:s}:null}function Xh(n){if(!wt){if(ht==="grabbed"||Us.value==="mesh"||$o===null)return;const e=Oy();if(!e)return;wt={...e,spread:0,endTimer:0},kt=kr(ct,e.left),In=kr(ct,e.right),jn=0,_l()}wt.spread=Math.min(Ps.most,Math.max(Ps.least,n)),Xt={x:wt.left.x-wt.spread,y:wt.left.y},Os={x:wt.right.x+wt.spread,y:wt.right.y},jn=Math.max(jn,Math.abs(wt.spread)),clearTimeout(wt.endTimer),wt.endTimer=setTimeout(Yh,Ps.endAfter)}function Yh(){wt&&(clearTimeout(wt.endTimer),wt=null,kt=null,In=null,Nh(1+jn/Ln.pullPerStretch))}at.addEventListener("wheel",n=>{n.ctrlKey&&(n.preventDefault(),Xh((wt?wt.spread:0)-n.deltaY*Ps.perWheel))},{passive:!1});at.addEventListener("gesturestart",n=>{n.preventDefault()});at.addEventListener("gesturechange",n=>{n.preventDefault(),Kn===null&&rs===null&&Xh((n.scale-1)*Ps.perScale)});at.addEventListener("gestureend",n=>{n.preventDefault(),Yh()});const mf=document.getElementById("dev-readout"),By=document.getElementById("dev-message"),qh=document.querySelectorAll("#dev-panel [data-field]");for(const n of qh)n.onclick=()=>$e.dispatch({type:"CHANGE_FIELD",payload:n.dataset.field});document.getElementById("dev-expression").onchange=n=>{Zo=n.target.value||null};function os(n){By.textContent=n}function ky(n){const e={Land:"분홍 젤리",Sky:"노란 구름",Water:"파란 유령"}[n.field],t=`${n.characterId} · ${e}
배고픔 ${n.hunger}/6 · 애정 ${n.affection}/100 · 피로 ${n.tiredness}/100
${n.isSick?"아픔":"건강"} · 똥 ${n.poopCount}${n.isCalling?" · 호출 중":""} · ${n.gotchiPoints} GP`+(qr>0?`
물리 계산 ${qr.toFixed(1)}ms / 프레임`:"")+Kh;mf.innerText!==t&&(mf.innerText=t);for(const i of qh)i.classList.toggle("active",i.dataset.field===n.field)}function Gy(n,e){const t=n.isSick||n.hunger===0,i=n.isAsleep?ca.sleep:t?ca.low:ca.calm,s=1+i.amount*Math.sin(e/1e3*i.speed);return{x:1/s,y:s}}let ys=performance.now(),to=!1,gf="",Ms=!0;const $h=25,zy=document.getElementById("dev-speed"),Vn={frame:1e3/60,picture:0,physics:0,upload:0,smooth:0,work:0},Hi=(n,e)=>{Vn[n]=Vn[n]*.9+e*.1};let Kh="",_f=0,$r=0,Qo=0,Kr=0;const Hy=(()=>{const n=()=>{const e=new Float32Array(65536),t=performance.now();for(let i=0;i<60;i++)for(let s=0;s<e.length;s++)e[s]=e[s]*.999+s*1e-6;return performance.now()-t};return Math.min(n(),n(),n())})();function Vy(n){if(n-_f<500)return;_f=n;const e=i=>i.toFixed(1),t=`초당 ${Math.round(1e3/Vn.frame)}프레임 · 화면 ${Tn}×${vi}
최장 프레임 ${Math.round($r)}ms · ${$h}ms 넘은 프레임 ${Qo}개
그림 ${e(Vn.picture)} 물리 ${e(Vn.physics)} 올리기 ${e(Vn.upload)} 곡선 ${e(Vn.smooth)}
계산 전체 ${e(Vn.work)}ms (최장 ${e(Kr)}ms)
JS 시험 계산 ${Math.round(Hy)}ms (맥 약 3ms)`;Kh=`

${t}`,zy.textContent=t,$r=0,Qo=0,Kr=0}function jh(n){const e=performance.now();Hi("frame",n-ys),$r=Math.max($r,n-ys),n-ys>$h&&Qo++,df++;const t=Math.min((n-ys)/1e3,1/15);if(ys=n,jo){const I=jo.getBoundingClientRect();bn=on({clientX:I.left+I.width/2,clientY:I.top+I.height/2}),Fs=performance.now()+qe.lookHoldMs}n>Fs&&(bn=null);const i=Ud(performance.now()-Vh),s=$e.getState(),r=performance.now(),o=Qa.value!=="3d",a={characterId:s.characterId,field:s.field,animTick:df,look:bn,isSick:s.isSick,isCalling:s.isCalling,hunger:s.hunger,blush:Bl(s.affection),isAsleep:s.isAsleep,tiredness:s.tiredness,strokes:s.strokes,expressionOverride:Zo,bakedGloss:!uf.has(Qa.value),livePupils:!o},l=!o&&bn?`${Math.round(bn.x*2)},${Math.round(bn.y*2)}`:"",c=[s.characterId,s.field,l,s.isSick,s.isCalling,s.hunger,Math.round(Bl(s.affection)*20),s.isAsleep,ks(s),s.strokes,Zo,a.bakedGloss,o].join("|");(!to||c!==gf)&&(to=Qd(vl,a),gf=c,Ms=!0);const f=to,h=o&&f?Zd(a,i.eyeLift,i.eyeSquash,i.gaze,i.pupilWidth):null,p=f?Jd(a,i.open):null,m=p?[...h??[],p]:h;Hi("picture",performance.now()-r);const _=f?Zn(s):null;_!==$o&&(_?Ny():(ct=kh(),un=null),$o=_,kt=null,In=null);const y={grab:Gh,gravity:Cy,swing:Py}[Us.value],u={...y?y():na,balloon:Yr.checked||Ns.checked,fullSquash:Ns.checked,wallBounce:Ly.checked},d=kt&&{grab:kt,finger:{x:Xt.x,y:Xt.y+Fy(u.pressDepth)}};d&&(jn=Math.max(jn,Math.hypot(d.finger.x-kt.start.x,d.finger.y-kt.start.y)));const S=performance.now(),x=In&&{grab:In,finger:Os},E=_?Gy(s,n):{x:1,y:1};Jp(ct,t,d,u,E,x),Hi("physics",performance.now()-S);const C=Us.value==="mesh"&&un;if(C){!kt&&un.grab&&Cm(un);const I=performance.now();Lm(un,t,kt?Xt:null,yl),qr=qr*.9+(performance.now()-I)*.1}const w=_&&!C?Qa.value:"flat",A=Iy.checked?{...ct,pos:Dy.update(ct,t,wd)}:ct;eo.length!==A.pos.length&&(eo=new Float32Array(A.pos.length));const D=np(performance.now()-Wh),z={x:i.scale.x*D.x,y:i.scale.y*D.y},M=z.x!==1||z.y!==1?{...A,pos:Kp(ct,A.pos,z,eo)}:A;if(of.style.display=w==="3d"?"block":"none",C)Om(un,zh,An.restFine,af),An.drawPlaced(Ms?ji:null,af,m),Ms=!1;else if(w==="3d")Yi||(Yi=hy(of,ji),Yi.setRelief(...Ko)),Yi.draw(M);else{w==="shade"&&km(M,Hh,Wn.swell,lf);let I=null;if(uf.has(w)&&(uy(M,Xn.mapSize,ff,qo),dy(ff,Xn.mapSize,qo/Xn.mapSize,w==="matte"?Ed:Xn,hf),I={map:hf,size:Xn.mapSize}),w==="thick"){sl(M,Tr);for(let P=0;P<Gt;P++)cf[2*P]=Bm(Tr[P],Ar)}if(nf.checked){yy(M,Tr);for(let P=0;P<Gt;P++)sf[2*P]=xy(Tr[P],Tf)}An.draw(Ms?ji:null,M,w==="shade"?lf:null,w==="thick"?cf:null,I,nf.checked?sf:null,m),Ms=!1,Hi("upload",An.timing.upload),Hi("smooth",An.timing.smooth)}Uy.checked&&w!=="3d"?tf.add(at,t,bd):tf.clear(),Hi("work",performance.now()-e),Kr=Math.max(Kr,performance.now()-e),Vy(n),ky(s),requestAnimationFrame(jh)}requestAnimationFrame(jh);setInterval(()=>$e.tick(Date.now()),1e3);const Zh=[at,ia,document.getElementById("tama-3d")],Wy=vm(document.getElementById("viewport-container"),{getState:()=>$e.getState(),feed:n=>{const e=$e.getState().inventory[n];return $e.dispatch({type:"FEED_PLANKTON",payload:n}),$e.getState().inventory[n]<e},buy:n=>{const e=$e.getState().inventory[n];return $e.dispatch({type:"BUY_PLANKTON",payload:n}),$e.getState().inventory[n]>e},earn:n=>$e.dispatch({type:"ADD_POINTS",payload:n}),played:()=>$e.dispatch({type:"PLAYED_GAME"}),mouthCss:()=>{const n=Zn($e.getState()),e=n?Dl(n):{x:mn/2,y:qe.feetY/2};return{x:at.offsetLeft+e.x/mn*at.clientWidth,y:at.offsetTop+e.y/Un*at.clientHeight}},watch:n=>{jo=n},chomp:()=>{Vh=performance.now()},bite:()=>{const n=Zn($e.getState());n&&Us.value!=="mesh"&&fp(ct,Dl(n),50,420),_l()},shake:()=>{for(const n of Zh)n.animate([{translate:"0"},{translate:"-8px"},{translate:"8px"},{translate:"-5px"},{translate:"0"}],{duration:420})}});$e.subscribe(()=>Wy.refresh());const Bs=cp(document.getElementById("viewport-container"),Zh,()=>{const n=Zn($e.getState()),e=n?Fd(n):{x:mn/2,y:qe.feetY/2};return{x:at.offsetLeft+(e.x+35)/mn*at.clientWidth,y:at.offsetTop+(e.y-85)/Un*at.clientHeight}}),Jh=n=>n.isAsleep?"asleep":ks(n)?"sleepy":"awake";let Ls=Jh($e.getState());Bs.set(Ls);$e.subscribe(n=>{const e=Jh(n);e!==Ls&&(Ls==="asleep"&&e==="awake"&&Bs.wake(),Ls=e,Bs.set(e))});setInterval(()=>{Ls!=="sleepy"||ht==="stroking"||Bs.yawn()},_d.yawnEveryMs);document.getElementById("btn-tire").onclick=()=>$e.dispatch({type:"SET_TIREDNESS",payload:82});document.getElementById("btn-rested").onclick=()=>{$e.dispatch({type:"SET_TIREDNESS",payload:0}),$e.tick(Date.now())};document.getElementById("btn-feed").onclick=()=>{const n=$e.getState().hunger;$e.dispatch({type:"FEED_BASIC"}),os($e.getState().hunger>n?"냠냠! 배가 찼어요! ❤️":"배가 가득 찼어요! ✨")};document.getElementById("btn-clean").onclick=()=>{$e.dispatch({type:"CLEAN_POOP"}),os("반짝반짝 깨끗해요! ✨")};document.getElementById("btn-cure").onclick=()=>{$e.dispatch({type:"CURE_SICKNESS"}),os("치료 완료! 건강해요! 💊")};document.getElementById("btn-egghunt").onclick=()=>{const n=ou($e.getState().field);$e.dispatch({type:"DISPATCH_EGG_HUNT",payload:n}),os(`🧺 알 탐색: ${n[0].name} 발견!`)};document.getElementById("btn-cell").onclick=()=>{const n=$e.getState();Ay.innerHTML=`
        <div>🧬 <b>돌봄 실패(CM)</b>: <span style="color:#f87171">${n.careMistakes}회</span></div>
        <div>🌿 <b>필드 체류 셀</b>: Land ${n.fieldCells.Land}/4 | Water ${n.fieldCells.Water}/4 | Sky ${n.fieldCells.Sky}/4</div>
        <div>🍲 <b>성장 영양 포인트</b>: ${Object.keys(n.dietPoints).length?JSON.stringify(n.dietPoints):"없음"}</div>
        <div>🎒 <b>인벤토리</b>: ${Object.keys(n.inventory).length?JSON.stringify(n.inventory):"비어있음"}</div>
      `,Bh.style.display="flex"};document.getElementById("btn-close-cell").onclick=()=>Bh.style.display="none";function Qh(){const n=$e.getState();Ry.textContent=`내 보유금: ${n.gotchiPoints} GP`,ef.innerHTML="",pu.forEach(e=>{const t=document.createElement("div");t.className="shop-card",t.innerHTML=`
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:20px;">${e.icon}</span>
            <div style="text-align:left;">
              <div style="font-weight:bold; font-size:12px; color:#fff;">${e.name}</div>
              <div style="font-size:10px; color:#cbd5e1;">${e.description}</div>
            </div>
          </div>
          <button class="btn-action primary buy-btn" style="padding:5px 8px; font-size:11px;" ${n.gotchiPoints<e.price?"disabled":""}>
            ${e.price} GP
          </button>
        `,t.querySelector(".buy-btn").onclick=()=>{$e.getState().gotchiPoints>=e.price?($e.dispatch({type:"BUY_SHOP_ITEM",payload:e}),Qh(),os(`${e.name} 구매 & 사용 완료! ✨`)):os("GP가 부족해요! 미니게임을 플레이하세요!")},ef.appendChild(t)})}document.getElementById("btn-open-shop").onclick=()=>{Qh(),Oh.style.display="flex"};document.getElementById("btn-close-shop").onclick=()=>Oh.style.display="none";
