import{f as e}from"./main-1bOL3XfL.js";var t={cockpit:`КАБИНА`,hood:`КАПОТ`,chase:`ВИД СЗАДИ`},n=`WASD   SHIFT СЦЕПЛ   ${e.handbrake.toUpperCase()} РУЧНИК   ${e.tuningTablet} ТЮНИНГ   ${e.toggleAssist} СТАБ   ${e.toggleTransmission} АКПП/МКПП   F/L ФАРЫ   ${e.wipers} ДВОРНИКИ   ${e.exitCar} ВЫЙТИ   ${e.camera} КАМЕРА   ${e.reset} СБРОС`,r=`WASD   SHIFT СЦЕПЛ   ${e.handbrake.toUpperCase()} РУЧНИК   ${e.tuningTablet} ТЮНИНГ   ${e.toggleAssist} СТАБ   ${e.toggleTransmission} АКПП/МКПП   ${e.shift.replace(/\s+/g,``)} КПП   F/L ФАРЫ   ${e.wipers} ДВОРНИКИ   ${e.exitCar} ВЫЙТИ   ${e.camera} КАМЕРА`,i=n,a=`W ВЪЕХАТЬ В ПОРТАЛ   ${e.tuningTablet} ТЮНИНГ   ${e.toggleAssist} СТАБ   ${e.headlights} ФАРЫ   ${e.exit.toUpperCase()} ВЫЙТИ`,o=90,s=90,c=68,l=140,u=260,d=2*Math.PI*c*(u/360),f=9500,p=8e3;function m(e,t=c){let n=e*Math.PI/180;return[o+t*Math.cos(n),s+t*Math.sin(n)]}function h(e,t,n=c){let[r,i]=m(e,n),[a,o]=m(t,n),s=+(Math.abs(t-e)>180);return`M ${r.toFixed(2)} ${i.toFixed(2)} A ${n} ${n} 0 ${s} 1 ${a.toFixed(2)} ${o.toFixed(2)}`}function g(){let e=h(l,400),t=h(358.9473684210526,400),n=``;for(let e=0;e<=19;e++){let t=e*500,r=l+t/f*u,i=e%2==0,a=t>=p,[o,s]=m(r,i?61:64.5),[c,d]=m(r,72);if(n+=`<line class="thud-tick${i?` major`:``}${a?` red`:``}" x1="${o.toFixed(1)}" y1="${s.toFixed(1)}" x2="${c.toFixed(1)}" y2="${d.toFixed(1)}" />`,i&&(e===0||e===4||e===8||e===12||e===16||e===18)){let[t,i]=m(r,52.5);n+=`<text class="thud-tick-label${a?` red`:``}" x="${t.toFixed(1)}" y="${i.toFixed(1)}">${e/2}</text>`}}let[r,i]=m(l);return`
    <svg class="thud-tach-svg" viewBox="0 0 180 180" aria-hidden="true">
      <defs>
        <linearGradient id="thudRpmGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#fff4df" stop-opacity="0.88" />
          <stop offset="68%" stop-color="#ffb478" stop-opacity="0.96" />
          <stop offset="100%" stop-color="#f2573e" stop-opacity="1" />
        </linearGradient>
      </defs>
      <path class="thud-arc-bg" d="${e}" />
      <path class="thud-arc-redline" d="${t}" />
      <path class="thud-arc-fill" data-field="rpm-arc" d="${e}"
        stroke-dasharray="${d.toFixed(2)}"
        stroke-dashoffset="${d.toFixed(2)}" />
      ${n}
      <circle class="thud-needle-tip" data-field="rpm-tip" cx="${r.toFixed(1)}" cy="${i.toFixed(1)}" r="3.1" />
    </svg>
  `}function ee(e){let t=Number.isFinite(e)&&e>0?e:0,n=Math.floor(t/60),r=t-n*60,i=Math.floor(r),a=Math.floor((r-i)*10);return`${String(n).padStart(2,`0`)}:${String(i).padStart(2,`0`)}.${a}`}function te(e,t,n){if(typeof t==`string`&&t.trim().length>0)return t.trim().toUpperCase();if(e===0||e===`N`||e===`n`)return`N`;if(e===-1||e===`R`||e===`r`)return`R`;if(Number.isFinite(e)){let t=String(Math.max(1,Math.min(6,Math.round(e))));return n===!0?`${t}A`:t}return String(e||`1`)}function _(o={}){let s=o.parent??(typeof document<`u`?document.body:null),c=typeof o.onExit==`function`?o.onExit:null;if(!s||typeof document>`u`)return{element:null,show(){},hide(){},isVisible:()=>!1,update(){},setBanner(){},setFlash(){},showToast(){},setMode(){},dispose(){}};let h=document.createElement(`div`);h.id=`track-hud`,h.hidden=!0,h.dataset.phase=`hidden`,h.dataset.cam=`cockpit`,h.setAttribute(`aria-live`,`polite`),h.innerHTML=`
    <div class="thud-scrim-tl" aria-hidden="true"></div>
    <div class="thud-scrim-br" aria-hidden="true"></div>

    <div class="thud-tl-stack">
      <div class="thud-timing">
        <div class="thud-pos">
          <span class="thud-pos-num" data-field="pos">3</span>
          <span class="thud-pos-sep">/</span>
          <span class="thud-pos-total" data-field="total">4</span>
        </div>
        <div class="thud-divider" aria-hidden="true"></div>
        <div class="thud-meta">
          <div class="thud-lap-row">
            <span>КРУГ</span>
            <b data-field="lap">1</b><span data-field="laps">/5</span>
          </div>
          <div class="thud-clock" data-field="time">00:00.0</div>
          <div class="thud-weather" data-field="weather" aria-hidden="true"></div>
          <div class="thud-assist" data-field="assist" aria-hidden="true"></div>
        </div>
      </div>

      <div class="thud-sector-toast" data-field="sector-toast" data-delta="neutral" aria-hidden="true">
        <span data-field="sector-name"></span>
        <span class="thud-sector-delta" data-field="sector-delta"></span>
      </div>
    </div>

    <div class="thud-cam-toast" data-field="cam-toast" aria-hidden="true">КАБИНА</div>

    <button type="button" class="thud-exit" data-action="exit">ESC ПАУЗА</button>

    <div class="thud-banner" data-tone="warm" aria-hidden="true">
      <div class="thud-banner-kicker" data-field="banner-kicker"></div>
      <div class="thud-banner-rule" aria-hidden="true"></div>
      <div class="thud-banner-title" data-field="banner-title"></div>
      <div class="thud-banner-detail" data-field="banner-detail"></div>
    </div>

    <div class="thud-drift-score" data-field="drift-score" data-state="idle" aria-hidden="true">
      <span class="thud-drift-wall" data-field="drift-wall"></span>
      <span class="thud-drift-mult" data-field="drift-mult"></span>
      <span data-field="drift-pts"></span>
    </div>

    <div class="thud-tach" data-field="tach">
      <div class="thud-thermals" data-field="thermals" aria-hidden="true">
        <span class="thud-wheel-dot" data-wheel="0"></span>
        <span class="thud-wheel-dot" data-wheel="1"></span>
        <span class="thud-wheel-dot" data-wheel="2"></span>
        <span class="thud-wheel-dot" data-wheel="3"></span>
      </div>
      <div class="thud-drift" data-field="drift" aria-hidden="true"></div>
      ${g()}
      <div class="thud-tach-center">
        <div class="thud-gear" data-field="gear">N</div>
        <div class="thud-speed" data-field="speed">0</div>
        <div class="thud-unit">КМ/Ч</div>
      </div>
    </div>

    <div class="thud-stall" data-field="stall-prompt" style="position:absolute;left:50%;bottom:calc(max(1.35rem, env(safe-area-inset-bottom)) + 2.3rem);transform:translateX(-50%);font:500 .76rem/1 var(--mono, ui-monospace, monospace);letter-spacing:.2em;text-transform:uppercase;color:#ffb483;text-shadow:0 1px 10px rgb(6 8 10 / .95);opacity:0;transition:opacity .24s ease;pointer-events:none;white-space:nowrap;" aria-hidden="true">МОТОР ЗАГЛОХ — ${e.ignition} ЗАЖИГАНИЕ</div>

    <div class="thud-walk-prompt" data-field="walk-prompt" style="position:absolute;left:50%;bottom:max(1.45rem, env(safe-area-inset-bottom));transform:translateX(-50%);font:500 .72rem/1.3 var(--mono, ui-monospace, monospace);letter-spacing:.18em;text-transform:uppercase;color:rgb(255 243 220 / .86);text-shadow:0 1px 10px rgb(6 8 10 / .95);opacity:0;transition:opacity .26s ease;pointer-events:none;white-space:nowrap;text-align:center;" aria-hidden="true"></div>

    <div class="thud-hints" data-field="hints">
      ${i}
    </div>

    <div class="thud-concussion" data-field="concussion" aria-hidden="true"></div>
    <div class="thud-flash" data-tone="portal" aria-hidden="true"></div>
  `,s.appendChild(h);let _=e=>h.querySelector(`[data-field="${e}"]`),v={pos:_(`pos`),total:_(`total`),lap:_(`lap`),laps:_(`laps`),time:_(`time`),weather:_(`weather`),assist:_(`assist`),camToast:_(`cam-toast`),sectorToast:_(`sector-toast`),sectorName:_(`sector-name`),sectorDelta:_(`sector-delta`),driftScore:_(`drift-score`),driftWall:_(`drift-wall`),driftMult:_(`drift-mult`),driftPts:_(`drift-pts`),thermals:_(`thermals`),wheelDots:[h.querySelector(`[data-wheel="0"]`),h.querySelector(`[data-wheel="1"]`),h.querySelector(`[data-wheel="2"]`),h.querySelector(`[data-wheel="3"]`)],concussion:_(`concussion`),tach:_(`tach`),drift:_(`drift`),rpmArc:_(`rpm-arc`),rpmTip:_(`rpm-tip`),speed:_(`speed`),gear:_(`gear`),hints:_(`hints`),stallPrompt:_(`stall-prompt`),walkPrompt:_(`walk-prompt`),timing:h.querySelector(`.thud-timing`),scrimTl:h.querySelector(`.thud-scrim-tl`),scrimBr:h.querySelector(`.thud-scrim-br`),banner:h.querySelector(`.thud-banner`),bannerKicker:_(`banner-kicker`),bannerTitle:_(`banner-title`),bannerDetail:_(`banner-detail`),flash:h.querySelector(`.thud-flash`),exitBtn:h.querySelector(`[data-action="exit"]`)},y=e=>{e.preventDefault(),e.stopPropagation(),c?.()};v.exitBtn?.addEventListener(`click`,y);let b=!1,x=-1,S=``,C=-1,w=-1,T=-1,E=-1,D=``,O=``,k=``,A=``,j=null,M=``,N=!1,P=null,F=!1,I=null,L=null,R=null,z=``,B=-1,V=!1,H=``;function U(e){let t=Number(e);return!Number.isFinite(t)||t<58?`#67a8ff`:t<72?`#5fd4b8`:t<=104?`#6be5a4`:t<=118?`#ffb85c`:`#ff5e47`}function W(){I!==null&&(clearTimeout(I),I=null),L!==null&&(clearTimeout(L),L=null),R!==null&&(clearTimeout(R),R=null)}function G(){P=null,F=!1,v.hints?.classList.remove(`faded`)}function K(){b=!0,h.hidden=!1}function q(){b=!1,h.hidden=!0,h.dataset.phase=`hidden`,W(),G(),Q(0),$(0),Z(null),v.sectorToast?.classList.remove(`show`),v.driftScore?.classList.remove(`show`),v.thermals?.classList.remove(`show`),v.weather&&(v.weather.style.opacity=`0`,v.weather.textContent=``,O=``),v.stallPrompt&&(v.stallPrompt.style.opacity=`0`,v.stallPrompt.setAttribute(`aria-hidden`,`true`),V=!1),v.walkPrompt&&(v.walkPrompt.style.opacity=`0`,v.walkPrompt.textContent=``,v.walkPrompt.setAttribute(`aria-hidden`,`true`),H=``),J(!1)}function J(e){let t=e?`0`:``,n=e?`none`:``;for(let e of[v.timing,v.tach,v.scrimTl,v.scrimBr,v.hints,v.driftScore,v.sectorToast])e&&(e.style.opacity=t,e.style.pointerEvents=n)}function Y(){return b}function X(e=`hidden`){h.dataset.phase=e,e===`hidden`?q():(e===`portal_idle`||e===`portal_drive`?(J(!1),G(),v.hints&&(v.hints.textContent=a),v.exitBtn&&(v.exitBtn.textContent=`ESC ВЫХОД`)):e===`racing`?(J(!1),G(),v.hints&&(v.hints.textContent=i),v.exitBtn&&(v.exitBtn.textContent=`ESC ПАУЗА`)):e===`track_walk`?(J(!0),v.exitBtn&&(v.exitBtn.textContent=`ESC ПАУЗА`),v.stallPrompt&&(v.stallPrompt.style.opacity=`0`,V=!1)):J(!1),e!==`track_walk`&&v.walkPrompt&&(v.walkPrompt.style.opacity=`0`,v.walkPrompt.textContent=``,v.walkPrompt.setAttribute(`aria-hidden`,`true`),H=``),b||K())}function Z(e){if(R!==null&&(clearTimeout(R),R=null),!e||!e.title){v.banner.classList.remove(`visible`),v.banner.setAttribute(`aria-hidden`,`true`);return}let t=e.tone||`warm`;v.banner.dataset.tone=t,v.bannerKicker.textContent=e.kicker||``,v.bannerTitle.textContent=e.title,v.bannerDetail.textContent=e.detail||``,v.banner.classList.add(`visible`),v.banner.setAttribute(`aria-hidden`,`false`),t===`warm`&&(R=setTimeout(()=>{R=null,v.banner.classList.remove(`visible`),v.banner.setAttribute(`aria-hidden`,`true`)},2500))}function Q(e=0,t=`portal`){let n=Math.max(0,Math.min(1,Number.isFinite(e)?e:0));v.flash.dataset.tone=t===`blackhole`?`blackhole`:`portal`,v.flash.style.opacity=n>.002?n.toFixed(3):`0`}function $(e=0){if(!v.concussion)return;let t=Math.max(0,Math.min(1,Number.isFinite(e)?e:0)),n=t>.005?Math.round(t*200)/200:0;n!==B&&(B=n,v.concussion.style.opacity=n>0?(n*.92).toFixed(3):`0`,v.concussion.style.backdropFilter=n>.02?`saturate(${(1-n*.72).toFixed(2)}) contrast(${(1+n*.14).toFixed(2)})`:`none`)}function ne(e,t=1400){v.camToast&&e&&(v.camToast.textContent=String(e).replace(/\u00b7/g,` `).trim(),v.camToast.classList.add(`show`),I!==null&&clearTimeout(I),I=setTimeout(()=>{I=null,v.camToast?.classList.remove(`show`)},Math.max(400,Number(t)||1400)))}function re(e){if(e&&v.sectorToast&&v.sectorName&&v.sectorDelta){if(v.sectorName.textContent=e.sectorName||``,Number.isFinite(e.deltaSec)){let t=e.deltaSec<=0?`-`:`+`;v.sectorDelta.textContent=`${t}${Math.abs(e.deltaSec).toFixed(2)} с`,v.sectorToast.dataset.delta=e.deltaSec<=.005?`fast`:`slow`}else Number.isFinite(e.sectorTimeSec)?(v.sectorDelta.textContent=`${e.sectorTimeSec.toFixed(2)} с`,v.sectorToast.dataset.delta=`neutral`):(v.sectorDelta.textContent=``,v.sectorToast.dataset.delta=`neutral`);v.sectorToast.classList.add(`show`),L!==null&&clearTimeout(L),L=setTimeout(()=>{L=null,v.sectorToast?.classList.remove(`show`)},2600)}}function ie(e={}){if(!b)return;let i=Math.max(0,Math.round(e.speedKmh??0));if(i!==x&&(x=i,v.speed.textContent=String(i)),!F&&h.dataset.phase===`racing`&&i>10){let e=typeof performance<`u`?performance.now():Date.now();P===null?P=e:e-P>=5e3&&(F=!0,v.hints?.classList.add(`faded`))}let a=te(e.gear,e.gearDisplay,e.autoShift);if(a!==S&&(S=a,v.gear.textContent=a,v.gear.dataset.neutral=a===`N`?`1`:`0`,v.gear.dataset.auto=a.endsWith(`A`)?`1`:`0`),typeof e.assistLevel==`number`&&Number.isFinite(e.assistLevel)){let t=e.assistLevel,n=t<=.15?`off`:t>=.7?`full`:`keyboard`;n!==k&&(k=n,v.assist&&(v.assist.textContent=n===`off`?`СТАБ ВЫКЛ`:n===`full`?`СТАБ ПОЛНЫЙ`:`СТАБ КЛАВА`,v.assist.style.color=n===`off`?`#ff7a5c`:n===`full`?`#5fe8a6`:`rgb(255 243 220 / .54)`,v.assist.style.opacity=`1`))}if(typeof e.autoShift==`boolean`&&e.autoShift!==j){let t=j!==null;j=e.autoShift,h.dataset.phase===`racing`&&v.hints&&(v.hints.textContent=e.autoShift?n:r),t&&v.camToast&&(v.camToast.textContent=e.autoShift?`АКПП (AT)`:`МКПП (MT)`,v.camToast.classList.add(`show`),I!==null&&clearTimeout(I),I=setTimeout(()=>{I=null,v.camToast.classList.remove(`show`)},1400))}let o=Math.abs(Number(e.driftAngleDeg)||0),s=o>=12&&i>=18,c=s?`${Math.round(Math.min(89,o))}°`:``;if(c!==M&&v.drift&&(M=c,v.drift.textContent=c,v.drift.classList.toggle(`show`,s)),v.thermals&&Array.isArray(e.tireTempsC)&&e.tireTempsC.length>=4){v.thermals.classList.add(`show`);let t=Array.isArray(e.brakeTempsC)?e.brakeTempsC:null;for(let n=0;n<4;n++){let r=v.wheelDots[n];if(!r)continue;let i=U(e.tireTempsC[n]);r.style.backgroundColor=i;let a=t&&Number(t[n])||0;r.style.boxShadow=a>420?`0 0 7px rgba(255, 118, 56, ${Math.min(.95,(a-420)/280).toFixed(2)})`:`0 0 6px rgb(6 8 10 / .85)`}}if(v.driftScore&&e.driftScore){let t=e.driftScore,n=t.active||t.status===`banked`||t.status===`lost`,r=t.active?t.comboPoints:t.lastBankedPoints,i=n?`${t.status}|${r}|${t.multiplier}|${+!!t.wallBonusActive}`:`hidden`;i!==z&&(z=i,v.driftScore.dataset.state=t.status||`idle`,v.driftScore.classList.toggle(`show`,n),n&&(v.driftWall.textContent=t.active&&t.wallBonusActive?`СТЕНА`:``,v.driftMult.textContent=t.active&&t.multiplier>1?`×${t.multiplier}`:``,t.status===`lost`?v.driftPts.textContent=`СБРОС`:t.status===`banked`?v.driftPts.textContent=`+${r.toLocaleString(`ru-RU`)}`:v.driftPts.textContent=r.toLocaleString(`ru-RU`)))}let g=e.maxRpm??f,_=e.redlineRpm??p,y=Math.max(0,Math.min(g,e.rpm??950)),L=Math.max(0,Math.min(1,y/g)),R=d*(1-L);v.rpmArc.style.strokeDashoffset=R.toFixed(2);let[B,W]=m(l+L*u);v.rpmTip.setAttribute(`cx`,B.toFixed(1)),v.rpmTip.setAttribute(`cy`,W.toFixed(1));let G=y>=_;G!==N&&(N=G,v.tach.classList.toggle(`redline`,G));let K=Math.max(1,Math.round(e.position??1)),q=Math.max(1,Math.round(e.totalCars??4));K!==C&&(C=K,v.pos.textContent=String(K)),q!==w&&(w=q,v.total.textContent=String(q));let J=Math.max(1,Math.round(e.lap??1)),Y=Math.max(1,Math.round(e.totalLaps??1));J!==T&&(T=J,v.lap.textContent=String(J)),Y!==E&&(E=Y,v.laps.textContent=`/${Y}`);let X=ee(e.raceTimeSec??0);if(X!==D&&(D=X,v.time.textContent=X),v.weather){let t=typeof e.weatherLabel==`string`?e.weatherLabel.replace(/\u00b7/g,` `).trim():``,n=Number(e.rainIntensity)||0,r=Number(e.wetness)||0,i=t.length>0&&(n>.02||r>.05||!/закат/i.test(t)),a=i?t:``;a!==O&&(O=a,v.weather.textContent=a,v.weather.style.opacity=i?`1`:`0`,v.weather.setAttribute(`aria-hidden`,i?`false`:`true`))}if(v.stallPrompt){let t=!!e.stalled&&!e.cranking;t!==V&&(V=t,v.stallPrompt.style.opacity=t?`1`:`0`,v.stallPrompt.setAttribute(`aria-hidden`,t?`false`:`true`))}if(v.walkPrompt&&h.dataset.phase===`track_walk`){let t=e.walkNearCar?`E — СЕСТЬ ЗА РУЛЬ HONDA S800   F ФОНАРЬ   T ТЕПЛОВИЗОР`:`ПОДОЙДИ К HONDA S800, ЧТОБЫ СЕСТЬ   F ФОНАРЬ   T ТЕПЛОВИЗОР`;t!==H&&(H=t,v.walkPrompt.textContent=t,v.walkPrompt.style.opacity=`1`,v.walkPrompt.setAttribute(`aria-hidden`,`false`))}let Z=e.cameraMode||`cockpit`;if(Z!==A){let e=A!==``;A=Z,h.dataset.cam=Z,e&&v.camToast&&(v.camToast.textContent=t[Z]||String(Z).toUpperCase(),v.camToast.classList.add(`show`),I!==null&&clearTimeout(I),I=setTimeout(()=>{I=null,v.camToast.classList.remove(`show`)},1300))}}function ae(){W(),v.exitBtn?.removeEventListener(`click`,y),h.remove(),b=!1}return{element:h,show:K,hide:q,isVisible:Y,update:ie,setBanner:Z,setFlash:Q,setConcussion:$,showToast:ne,showSectorSplit:re,setMode:X,dispose:ae}}export{_ as createTrackHUD};