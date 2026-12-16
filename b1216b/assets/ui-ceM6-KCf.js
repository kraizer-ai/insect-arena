import{A as e,C as t,E as n,T as r,_ as i,b as a,v as o,w as s,y as c}from"./soundtrack-B4qUDaoe.js";import{c as l,l as u}from"./fighter-DY5kZlNi.js";var d={logo:[10,3,1004,283],round1:[35,290,956,234],round2:[18,532,991,230],round3:[23,775,982,233],fight:[16,1015,996,263],ko:[36,1280,955,256],hp:[0,0,1774,257],timer:[91,261,351,341],versus:[550,260,598,339],hits:[1180,305,594,266],start:[112,621,1549,266]};function f(t,[n,r,i,a],o,s,c){return`<i class="art" role="img" aria-label="${c}" style="aspect-ratio:${i}/${a};background-image:url('${e(t+`.png`)}');background-size:${o*100/i}% ${s*100/a}%;background-position:${n*100/(o-i)||0}% ${r*100/(s-a)||0}%"></i>`}var p=(e,t=e)=>[`timer`,`hits`,`start`,`hp`,`versus`].includes(e)?f(`frames`,d[e],1774,887,t):f(`titles`,d[e],1024,1536,t);function m(e){let t=Math.floor(e/2),n=[65,322,554,795,1025][t];return f(`names`,[e%2?629:17,n,614,[215,205,207,195,201][t]],1254,1254,r[e].name)}var h={next:`m9 5 7 7-7 7`,prev:`m15 5-7 7 7 7`,close:`M5 5l14 14M19 5 5 19`,pause:`M8 5v14m8-14v14`,sound:`M11 4 5.8 9H2v6h3.8l5.2 5zM15 8q4 4 0 8m3-11q7 7 0 14`,mute:`M11 4 5.8 9H2v6h3.8l5.2 5zM16 9l6 6m0-6-6 6`,full:`M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6`,exit:`M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3`,book:`M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14`,model:`M12 2 2.8 7v10l9.2 5 9.2-5V7zM3 7l9 5 9-5m-9 5v10`,reset:`M4 11a8 8 0 1 1 1 6M4 4v7h7`,start:`m4 5 7 7-7 7m9-14 7 7-7 7`,cpu:`M8 6V3m8 3V3M8 21v-3m8 3v-3M3 8h3m-3 8h3M21 8h-3m3 8h-3M6 6h12v12H6zm4 4h4v4h-4z`,keyboard:`M2 5h20v14H2zM6 9h.1m4 0h.1m4 0h.1m4 0h.1M6 12h.1m4 0h.1m4 0h.1m4 0h.1M8 15h8`,target:`M12 2v6m0 8v6M2 12h6m8 0h6M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0`,users:`M2 20a6 6 0 0 1 12 0M11.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 5q6 3 0 6m0 3q5 1 6 6`,inspect:`M4 7q8-5 16 0M3 10c-6 12 24 12 18 0M9 15l4 4-4 4`};function g(e){return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${h[e]}"/></svg>`}var _=[`쉬움`,`보통`,`어려움`],v=[`CPU 대전`,`2인 대전`,`연습`],y=(e,t)=>e?[`CPU`,`2P`,`DUMMY`][t]:`1P`,b=(e,t)=>e.map(t).join(``),x=e=>e?`blue`:`red`,S=(e,t,n)=>`<button class="icon" data-act="${e}" title="${n}" aria-label="${n}">${g(t)}</button>`,C=e=>`<kbd>${e}</kbd>`,w=(e,t)=>S(`${e}:${t}`,t<0?`prev`:`next`,`${t<0?`이전`:`다음`} ${e===`stage`?`스테이지`:`난이도`}`),T=e=>`${S(`sound`,e?`sound`:`mute`,e?`소리 끄기`:`소리 켜기`)}${S(`full`,document.fullscreenElement?`exit`:`full`,document.fullscreenElement?`전체 화면 종료`:`전체 화면`)}`;function E(t,i){let{mode:a,players:o,cursor:s,level:c}=t,l=n[t.stage];return`
  <header>
    <div class="logo">${p(`logo`,`INSECT ARENA`)}</div>

    <nav>${b(v,(e,t)=>`<button data-act="mode:${t}" aria-pressed="${a===t}">${g([`cpu`,`users`,`target`][t])}${e}</button>`)}</nav>
    <div class="prefs"><button class="look" data-act="look" aria-pressed="${t.drawn}" title="렌더링 전환">${C(`V`)} ${t.drawn?`셀 애니`:`입체 조명`}</button><div id="tools">${T(t.sound)}</div></div>
  </header>
  <div class="vs" aria-label="대">${p(`versus`,`VS`)}</div>
  ${b(o,(e,t)=>`
    <div class="fightername ${x(t)} ${t===s?`active`:``}">
      <button data-act="cursor:${t}" aria-pressed="${t===s}"><em>${y(t,a)}</em>${m(e)}</button>
      <button data-act="inspect:${t}" title="모델 확대" aria-label="${r[e].name} 모델 확대">${g(`model`)}</button>
      <small>${r[e].en} <span></span> ${r[e].style}</small>
    </div>`)}
  <div class="roster">
    <div class="selecthead">
      <span class="${x(s)}">${y(s,a)} 캐릭터 선택</span>
      <div>${C(`4`)}${C(`6`)} 1P <i></i> ${C(`←`)}${C(`→`)} ${a===1?`2P`:`선택 이동`} <i></i> ${C(`Tab`)} 선택 전환</div>
    </div>
    <div class="grid">
      ${b(r,({id:e,name:t})=>{let n=e===o[0],r=e===o[1];return`<button class="portrait ${n?`p1`:``} ${r?`p2`:``}" data-act="pick:${e}" title="${t}" aria-label="${t}">
        <span class="pic"><img src="${i[e]||``}" alt=""><span>${t}</span></span>
        ${n?`<em class="red">1P</em>`:``}${r?`<em class="blue">${y(1,a)}</em>`:``}
        </button>`})}
    </div>
  </div>
  <div class="settings">
    <div class="setting stage">
      ${w(`stage`,-1)}
      <button data-act="stages"><img src="${e(l.pic+`.png`)}" alt=""><span><small>STAGE ${String(t.stage+1).padStart(2,`0`)}</small>${l.name}</span></button>
      ${w(`stage`,1)}
    </div>
    <div class="setting difficulty">
      ${a===0?`${w(`level`,-1)}<button data-act="level:1"><span><small>CPU 난이도</small>${_[c]} <b>${[0,1,2].map(e=>`<i class="${e<=c?`on`:``}"></i>`).join(``)}</b></span></button>${w(`level`,1)}`:`<button data-act="guide">${g(a===1?`keyboard`:`target`)}<span><small>${a===1?`LOCAL 1 VS 1`:`TRAINING`}</small>${a===1?`키보드 2인`:`자유 연습`}</span></button>`}
    </div>
    <button data-act="guide" class="commands">${g(`book`)} 기술표 ${C(`F1`)}</button>
    <button data-act="start" class="primary fightButton" aria-label="${a===2?`연습`:`대전`} 시작" title="Enter">${p(`start`,`FIGHT!`)}</button>

  </div>`}var D=(e,t,n=`INSECT ARENA`)=>`
  <div class="dimmer"></div><section role="dialog" aria-modal="true" aria-label="${e}">
  <div class="caption"><div><small>${n}</small><h2>${e}</h2></div>${S(`close`,`close`,`닫기`)}</div>${t}</section>`;function O(t){return D(`스테이지 선택`,`<div class="stages">${b(n,(n,r)=>`
    <button data-act="selectStage:${r}" aria-pressed="${r===t.stage}">
    <img src="${e(n.pic+`.png`)}" alt=""><small>${n.en}</small>${n.name}</button>`)}</div>`,`STAGE SELECT`)}function k(e,n){let r={d:2,b:e,f:1-e};return`<div class="comboKeys">`+n.map(n=>{let a=r[n]??n,o=t[e][a];return a<4?`<kbd class="motion">${[`←`,`→`,`↓`,`↑`][a]}<small>${o}</small></kbd>`:`<kbd class="attack k${a}" title="${i[a]}">${o}</kbd>`}).join(`<i>›</i>`)+`</div>`}function A(e,n){let s=r[e.players[n]],l=[`특수`,`등`,`다리`],d=[`기술 위력 감소`,`받는 피해 증가`,`이동 속도 감소`];return D(`기술표`,`
    <div class="tabs">${b(e.players,(t,i)=>`<button data-act="guideSide:${i}" class="${x(i)}" aria-pressed="${n===i}">${y(i,e.mode)}　${r[t].name}</button>`)}</div>
    <div class="tryMove"><b>첫 기술</b> 아래 › 앞으로 › 약공격 ${k(n,a[0])} <small>${n?`아래, 왼쪽, U`:e.mode===1?`숫자 2, 6, Q`:`↓ → Q 또는 2 6 Q`} 순서로 누르세요</small></div>
    <div class="moveList">
      <div><h3>고유 기술</h3>${b(a,(e,t)=>{let r=u({bio:s},e[2],t);return`<div class="move"><span>${r.name}<small>${r.super?`필살기 · 게이지 MAX`:r.grab?`잡기 · 가드 무시`:r.zone===2?`하단`:r.launch?`띄우기`:r.zone===0?`정면 공격`:`강타`}${r.hits>1?` · `+r.hits+`타`:``}</small></span>${k(n,e)}</div>`})}</div>
      <div><h3>연속기</h3>${b(c,(e,t)=>`<div class="move"><span>${o[t]}</span>${k(n,e)}</div>`)}
      <p>가까이서 첫 타를 맞힌 뒤 차례로 입력하세요. 고유 기술은 방향 두 번과 공격 한 번으로 발동합니다.</p></div>
    </div>
    <h3>기본 조작 ${n?`· 방향키와 U I J K`:e.mode===1?`· 숫자패드 또는 위쪽 숫자키`:`· 방향키 또는 숫자키`}</h3>
    <div class="keylist">${b(t[n],(e,t)=>`<div>${C(e)} ${i[t]}</div>`)}</div>
    <p>뒤로 누르면 가드합니다. 막은 공격은 체력 피해 없이 닿은 파츠만 조금 손상됩니다. 잡기는 가드를 뚫습니다. 파괴가 임박한 부위는 붉게 깜박입니다.
</p>
    <h3>파츠 파손</h3>
    <div class="damageInfo">${b(s.parts,(e,t)=>`<div>${t===2?``:l[t]+` · `}${e}<small>${d[t]}</small></div>`)}</div>
    <footer>악타이온 원형 <a href="https://www.thingiverse.com/thing:3718226" rel="noopener noreferrer" target="_blank">Megasoma actaeon · dendeba</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · 형상 및 관절 수정</footer>
  `,`COMMAND LIST`)}function j(e,t){let n=e.players[t],i=r[n];return`<div class="inspector ${x(t)}">
    <div class="spec"><small>${y(t,e.mode)}　/　IT${String(n+1).padStart(2,`0`)}</small><h2>${i.name}</h2><i>${i.latin}</i></div>
    ${S(`close`,`close`,`닫기`)}
    <div class="inspectBottom">
      <p>${g(`inspect`)} 드래그로 회전　·　휠로 확대</p>
      <div>${b(i.parts,(e,t)=>`<button data-act="detach:${t}">${e} 파손</button>`)}<button data-act="restore">${g(`reset`)} 복원</button></div>
    </div></div>`}var M=()=>D(`일시 정지`,`<div class="stack">
  <button class="primary" data-act="close">계속하기 ${C(`Esc`)}</button>
  <button data-act="guide">기술표 ${C(`F1`)}</button>
  <button data-act="start">처음부터 다시</button>
  <button data-act="menu">캐릭터 선택</button>
  </div>`,`PAUSE`);function N(e,t){let n=e.f[e.winner].bio;return D(`${y(e.winner,t.mode)}　${n.name} 승리`,`
    <strong class="score">${e.wins[0]}　–　${e.wins[1]}</strong>
    <div class="stack"><button class="primary" data-act="start">재대결 ${C(`Enter`)}</button>
    <button data-act="menu">캐릭터 선택</button></div>`,`MATCH RESULT`)}var P=(e,t)=>`
  <div class="hud">
    ${b(e.f,({bio:e},n)=>`<div id="hp${n}" class="vitals ${x(n)}">
      <div class="hname"><em>${y(n,t.mode)}</em>${m(e.id)} <span class="dots"></span></div>
      <div class="gauge">${p(`hp`,`체력`)}<div class="health"><i></i><b></b></div></div>
      <div class="parts">${b(e.parts,(e,t)=>`<span>${e}</span>`)}</div>
      <div class="burst"><b></b><strong></strong></div>
    </div>`)}
    <div class="clock">${p(`timer`,`시간`)}<b id="timer">60</b><small id="round"></small></div>
    <div class="message" id="message"></div>
    <button id="skip" data-act="skip">건너뛰기 ${C(`Enter`)}</button>
    <div id="special"></div>
    ${b(e.f,(e,t)=>`<div class="hitText ${x(t)}" id="hit${t}"><div></div><b></b></div>`)}
    <div class="battleTools">${S(`pause`,`pause`,`일시 정지`)} ${S(`guide`,`book`,`기술표 F1`)}<div id="tools">${T(t.sound)}</div></div>
    <div class="helper">${e.training?`<button data-act="restore">${C(`R`)} 위치·파츠 복원</button><div id="log"></div>`:`${C(`Esc`)} 일시 정지　 ${C(`F1`)} 기술표`}</div>
    <div class="touch">${b([0,1],e=>`<div>${b(e?[6,7,4,5]:[3,0,1,2],t=>`<button data-key="${t}">${e?[`약`,`강`,`하`,`↑ 강`][t-4]:[`◀`,`▶`,`▼`,`▲`][t]}</button>`)}</div>`)}</div>
  </div>`,F=(e,t)=>{e.innerHTML!==t&&(e.innerHTML=t)};function I(e){let n=e=>document.getElementById(e);F(n(`timer`),e.training?`∞`:String(Math.ceil(e.time/60)).padStart(2,`0`)),F(n(`round`),e.training?`PRACTICE`:`ROUND ${e.round}`);let r=e.phase===`intro`;n(`skip`).hidden=!r;let i=r?e.delay>68?``:e.delay>28?e.round>3?`ROUND `+e.round:`round`+e.round:`fight`:e.phase===`ko`?e.winner<0?`DRAW`:e.time===0?`TIME UP`:`ko`:``,a=n(`message`);a.dataset.title!==i&&(a.dataset.title=i,a.innerHTML=d[i]?p(i):i?`<span>`+i+`</span>`:``);let o=e.cinematic;n(`special`).classList.toggle(`show`,!!o),o&&F(n(`special`),`<b>`+e.f[o.side].move.name+`</b>`);for(let t of e.f){let r=n(`hp${t.side}`);r.style.setProperty(`--hp`,t.hp/120),r.style.setProperty(`--power`,t.power/100),r.classList.toggle(`max`,t.power===100),r.classList.toggle(`poison`,t.venom>0),F(r.querySelector(`.dots`),[0,1].map(n=>`<i class="${e.wins[t.side]>n?`won`:``}"></i>`).join(``)),r.querySelectorAll(`.parts span`).forEach((e,n)=>{e.style.setProperty(`--life`,(t.lost[n]>=s(t.bio.id,n)?0:100-t.damage[n]*100/l[n])+`%`),e.classList.toggle(`danger`,t.damage[n]/l[n]>=.65),e.classList.toggle(`broken`,t.lost[n]>0);let r=t.bio.parts[n]+(t.lost[n]?` ×`+t.lost[n]:``);e.textContent!==r&&(e.textContent=r)}),F(r.querySelector(`.burst strong`),t.power===100?`MAX`:Math.floor(t.power)+`%`);let i=n(`hit`+t.side);F(i.firstElementChild,t.recent>0&&t.hits>=2?`<strong>${t.hits}</strong>${p(`hits`,`HITS`)} <small>${t.total} DAMAGE</small>`:``),F(i.lastElementChild,t.tagTime?t.tag:``)}e.training&&F(n(`log`),e.f[0].log.map(e=>C(t[0][e.key])).join(``))}export{_ as a,N as c,I as d,j as i,O as l,P as n,E as o,g as r,M as s,A as t,T as u};