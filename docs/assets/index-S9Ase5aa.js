(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Oo=[{seat:1,label:"P1",callsign:"DRAGOON-1",color:"#22e5ff",hex:2287103},{seat:2,label:"P2",callsign:"DRAGOON-2",color:"#ffb82e",hex:16758830},{seat:3,label:"P3",callsign:"DRAGOON-3",color:"#34eb89",hex:3468169},{seat:4,label:"P4",callsign:"DRAGOON-4",color:"#ff5c5c",hex:16735324},{seat:5,label:"P5",callsign:"DRAGOON-5",color:"#60a5fa",hex:6333946},{seat:6,label:"P6",callsign:"DRAGOON-6",color:"#d9f94b",hex:14285131}],Fh={launch_init:{speaker:"AI",en:"All stations online. Gunship Dragoon Six, catapult sequence engaged.",jp:"全ステーション起動完了。ガンシップ・ドラグーン6、発進シークエンス開始。"},launch_go:{speaker:"COMMANDER",en:"Three, two, one... Launch! Clear the carrier bay and engage hostiles!",jp:"3、2、1……発進！母艦ドックを離脱、敵部隊を迎撃せよ！"},space_scouts:{speaker:"COMMANDER",en:"Enemy fighter squadrons dead ahead! All gunners, weapons free!",jp:"前方より敵戦闘機編隊！全砲手、攻撃開始！"},battleship_warn:{speaker:"AI",en:"Warning! Massive warp signature detected! Enemy dreadnought emerging ahead!",jp:"警告！大規模ワープ反応！敵巨大戦艦が前方に出現！"},battleship_target:{speaker:"COMMANDER",en:"Focus fire on the dreadnought turrets and destroy its main reactor core!",jp:"敵戦艦の砲台を叩き、中央リアクターコアを破壊せよ！"},battleship_down:{speaker:"COMMANDER",en:"Enemy dreadnought destroyed! Outstanding teamwork! Prepare for planetfall!",jp:"敵戦艦を撃破！見事な連携だ！惑星降下に備えろ！"},reentry_start:{speaker:"AI",en:"Entering planetary atmosphere. Thermal shields active. Hull temperature rising.",jp:"大気圏へ突入。耐熱シールド展開。機体表面温度が急上昇中。"},reentry_steer:{speaker:"COMMANDER",en:"Pilot, steer clear of the burning debris! Gunners, shoot down the interceptors!",jp:"パイロット、燃え盛る破片を回避しろ！砲手は迎撃機を落とせ！"},city_enter:{speaker:"COMMANDER",en:"We cleared the cloud layer! Entering metropolis airspace. Defend the skyline!",jp:"雲海を突破！都市圏上空に進入。市街地を防衛せよ！"},city_heavy:{speaker:"AI",en:"Caution. High-rise skyscraper corridor ahead. Heavy assault cruisers closing.",jp:"注意。高層ビル街を通過中。敵重襲撃艇が接近中。"},mountain_enter:{speaker:"COMMANDER",en:"Metropolis secured! Pushing into the mountain range toward the enemy cannon!",jp:"都市圏を突破！山岳地帯を抜け、敵巨大砲台の拠点へ向かう！"},mountain_canyon:{speaker:"AI",en:"Low altitude alert. Anti-air batteries and rock spires detected in the canyon.",jp:"低空飛行警報。渓谷内に岩柱および対空砲台を多数確認。"},cannon_sight:{speaker:"COMMANDER",en:"Target sighted! The enemy Giant Cannon! Stop it before it fires!",jp:"目標を視認！敵の巨大砲台だ！発射前に破壊せよ！"},cannon_weakpoints:{speaker:"AI",en:"Weak points locked. Destroy the cooling vents and strike the central firing core!",jp:"弱点をロックオン。冷却ユニットを破壊し、中央発射コアを撃破せよ！"},cannon_charge:{speaker:"AI",en:"Alert! Giant Cannon energy at eighty percent! Concentrate all firepower on the core!",jp:"緊急警報！巨大砲台の充填率80%！全火力をコアに集中せよ！"},cannon_destroyed:{speaker:"COMMANDER",en:"Direct hit! The Giant Cannon is going critical! Pull up, Dragoon Six!",jp:"直撃！巨大砲台が臨界爆発を起こす！機首を上げろ、ドラグーン6！"},mission_complete:{speaker:"COMMANDER",en:"Giant Cannon neutralized! Mission accomplished! Great job, crew!",jp:"巨大砲台の完全沈黙を確認！作戦完了！よくやった、クルー諸君！"},slice_launch:{speaker:"COMMANDER",en:"Dragoon squadron, launch!",jp:"ドラグーン隊、発進！"},slice_fleet:{speaker:"AI",en:"Allied fleet covering our launch. Fleet engagement ahead — stay in formation.",jp:"味方艦隊が発進を援護しています。前方で艦隊戦交戦中。隊形を維持してください。"},slice_bandits:{speaker:"COMMANDER",en:"Bandits inbound!",jp:"敵機接近！"},slice_cruiser:{speaker:"AI",en:"Cruiser on our flank. Target its turrets.",jp:"側面に敵巡洋艦。砲塔を狙ってください。"},slice_carrier_fleet:{speaker:"COMMANDER",en:"Enemy carrier fleet ahead! Thread through them — the mothership is behind!",jp:"前方に中型敵母艦の艦隊だ！通り抜けろ、母船はその先だ！"},slice_shield:{speaker:"COMMANDER",en:"That mothership is enormous! Take out the launch-bay shield generators!",jp:"でかい母船だ！発進口のシールド発生器を破壊せよ！"},slice_shield_down:{speaker:"COMMANDER",en:"Bay shield down! Fly against the launch stream, into the hangar!",jp:"発進口シールド消滅！発進の流れに逆らって格納庫へ突入せよ！"},slice_bay:{speaker:"AI",en:"Counterflow entry. Enemy fighters launching all around us!",jp:"逆流突入中。周囲で敵機が次々発進しています！"},slice_hangar:{speaker:"AI",en:"Hangar open. Going in!",jp:"ハッチ開放。突入します！"},slice_hangar_deck:{speaker:"AI",en:"Hangar deck. Parked fighters and fuel tanks — light them up!",jp:"格納庫デッキです。駐機中の敵機と燃料タンクを叩いてください！"},slice_inner_hatch:{speaker:"COMMANDER",en:"Inner hatch ahead! Shoot it down!",jp:"前方に内部ハッチ！撃ってこじ開けろ！"},slice_hatch_down:{speaker:"AI",en:"Hatch breached. Factory deck ahead.",jp:"ハッチ破壊。先は船内工場です。"},slice_factory:{speaker:"AI",en:"Factory deck. They are building fighters on the line — wreck it!",jp:"船内工場です。生産ラインで敵機を量産中 — 破壊してください！"},slice_interior:{speaker:"AI",en:"Hull interior. Watch the bulkheads!",jp:"艦内です。隔壁に注意してください！"},slice_drones:{speaker:"COMMANDER",en:"Defense drones! Almost to the core!",jp:"防衛ドローンだ！コアはもうすぐだ！"},slice_core:{speaker:"AI",en:"Energy core exposed. All guns, fire!",jp:"エネルギーコア露出。全砲門、撃て！"},slice_escape:{speaker:"COMMANDER",en:"Get out of there, Dragoons!",jp:"そこから脱出しろ、ドラグーン隊！"},slice_victory:{speaker:"COMMANDER",en:"Target destroyed. Well done.",jp:"目標破壊。よくやった。"},hull_critical:{speaker:"AI",en:"Warning! Hull integrity critical! Pilot, take evasive action!",jp:"警告！機体装甲が危険域！パイロット、回避行動を取れ！"},mission_failed:{speaker:"COMMANDER",en:"Hull breach! Dragoon Six cannot hold! Emergency retreat!",jp:"装甲限界！これ以上の戦闘継続は不能！緊急離脱せよ！"}};function na(i){return 440*Math.pow(2,(i-69)/12)}const xs={lobby:{bpm:108,bass:[38,0,38,0,41,0,41,0,43,0,43,0,45,0,43,0],lead:[62,0,0,65,69,0,0,0,67,0,65,0,64,0,0,0],arp:[50,57,62,57,53,57,65,57,55,62,67,62,57,64,69,64],drums:[1,0,0,0,2,0,0,0,1,0,1,0,2,0,0,3]},launch:{bpm:132,bass:[40,40,52,40,40,40,52,40,43,43,55,43,45,45,57,47],lead:[64,0,67,0,71,0,76,0,74,0,71,0,69,71,74,76],arp:[52,59,64,59,52,59,64,67,55,62,67,62,57,64,69,71],drums:[1,3,1,3,2,3,1,3,1,3,1,3,2,3,2,3]},space:{bpm:142,bass:[45,45,57,45,43,43,55,43,41,41,53,41,43,43,45,48],lead:[69,0,72,74,76,0,72,0,74,0,72,69,67,0,69,72],arp:[57,60,64,69,55,59,62,67,53,57,60,65,55,59,64,67],drums:[1,3,3,1,2,3,1,3,1,3,1,3,2,3,1,2]},boss_ship:{bpm:152,bass:[38,38,38,50,39,39,39,51,41,41,41,53,39,39,38,36],lead:[62,65,69,0,70,69,65,0,67,70,74,0,73,0,69,0],arp:[50,53,57,62,51,55,58,63,53,57,60,65,52,55,61,64],drums:[1,1,3,1,2,3,1,1,1,3,1,3,2,2,1,2]},reentry:{bpm:156,bass:[40,40,40,40,41,41,41,41,43,43,43,43,41,41,40,38],lead:[76,0,75,0,76,79,76,0,74,0,72,0,71,72,74,0],arp:[52,55,59,64,53,57,60,65,55,59,62,67,53,56,62,65],drums:[1,3,1,3,2,3,1,3,1,1,2,3,1,2,2,3]},city:{bpm:146,bass:[43,0,55,43,46,0,58,46,48,0,60,48,46,43,41,43],lead:[67,70,74,0,77,0,74,70,72,0,75,74,70,0,67,0],arp:[55,58,62,67,58,62,65,70,60,63,67,72,58,62,65,67],drums:[1,3,1,3,2,3,3,1,1,3,1,3,2,3,1,2]},mountain:{bpm:148,bass:[45,45,57,45,48,48,60,48,50,50,62,50,48,45,43,40],lead:[69,0,76,0,79,76,74,72,74,0,76,0,72,69,67,64],arp:[57,64,69,64,60,67,72,67,62,69,74,69,60,64,67,64],drums:[1,3,1,1,2,3,1,3,1,3,1,1,2,3,2,2]},boss_final:{bpm:162,bass:[38,50,38,50,41,53,41,53,43,55,43,55,44,56,45,57],lead:[74,0,74,77,81,0,79,77,76,0,79,76,74,73,74,77],arp:[50,57,62,69,53,60,65,72,55,62,67,74,56,61,68,73],drums:[1,1,2,1,2,1,1,2,1,1,2,1,2,2,2,2]},victory:{bpm:126,bass:[48,0,48,0,50,0,50,0,52,0,55,0,48,0,0,0],lead:[72,0,76,79,84,0,79,0,81,0,79,76,72,0,0,0],arp:[60,64,67,72,62,65,69,74,64,67,71,76,60,64,67,72],drums:[1,0,3,0,2,0,3,1,1,0,3,0,2,2,1,0]}};class Oh{constructor(t){if(this.ctx=null,this.masterGain=null,this.bgmGain=null,this.sfxGain=null,this.noiseBuffer=null,this.bgmEnabled=!0,this.sfxEnabled=!0,this.voiceEnabled=!0,this.bgmMode="lobby",this.stepIndex=0,this.nextNoteTime=0,this.schedulerId=null,this.onVoiceCaption=t||(()=>{}),this.enVoices=[],typeof window<"u"&&"speechSynthesis"in window){const e=()=>{const n=window.speechSynthesis.getVoices()||[];this.enVoices=n.filter(s=>s.lang&&s.lang.toLowerCase().startsWith("en"))};e(),window.speechSynthesis.onvoiceschanged=e}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.8,this.masterGain.connect(this.ctx.destination),this.bgmGain=this.ctx.createGain(),this.bgmGain.gain.value=this.bgmEnabled?.34:0,this.bgmGain.connect(this.masterGain),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxEnabled?.55:0,this.sfxGain.connect(this.masterGain);const e=this.ctx.sampleRate,n=this.ctx.createBuffer(1,e*1.5,e),s=n.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.noiseBuffer=n,this.startSequencer()}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setBgmEnabled(t){this.bgmEnabled=t,this.bgmGain&&this.ctx&&this.bgmGain.gain.setTargetAtTime(t?.34:0,this.ctx.currentTime,.04)}setSfxEnabled(t){this.sfxEnabled=t,this.sfxGain&&this.ctx&&this.sfxGain.gain.setTargetAtTime(t?.55:0,this.ctx.currentTime,.04)}setVoiceEnabled(t){this.voiceEnabled=t,!t&&typeof window<"u"&&"speechSynthesis"in window&&window.speechSynthesis.cancel()}setBgmMode(t){xs[t]&&(this.bgmMode=t)}startSequencer(){this.schedulerId||(this.nextNoteTime=this.ctx.currentTime+.06,this.schedulerId=setInterval(()=>{if(!(!this.ctx||this.ctx.state!=="running"))for(;this.nextNoteTime<this.ctx.currentTime+.14;){this.scheduleStep(this.stepIndex,this.nextNoteTime);const e=60/(xs[this.bgmMode]||xs.space).bpm/4;this.nextNoteTime+=e,this.stepIndex=(this.stepIndex+1)%16}},35))}scheduleStep(t,e){if(!this.bgmEnabled||!this.ctx)return;const n=xs[this.bgmMode]||xs.space,s=60/n.bpm/4,r=n.bass[t];if(r>0){const c=this.ctx.createOscillator(),h=this.ctx.createBiquadFilter(),u=this.ctx.createGain();c.type="sawtooth",c.frequency.setValueAtTime(na(r),e),h.type="lowpass",h.frequency.setValueAtTime(920,e),h.frequency.exponentialRampToValueAtTime(220,e+s*.9),u.gain.setValueAtTime(.32,e),u.gain.exponentialRampToValueAtTime(.001,e+s*.95),c.connect(h).connect(u).connect(this.bgmGain),c.start(e),c.stop(e+s)}const a=n.arp[t];if(a>0){const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="triangle",c.frequency.setValueAtTime(na(a),e),h.gain.setValueAtTime(.14,e),h.gain.exponentialRampToValueAtTime(.001,e+s*.85),c.connect(h).connect(this.bgmGain),c.start(e),c.stop(e+s)}const o=n.lead[t];if(o>0){const c=this.ctx.createOscillator(),h=this.ctx.createBiquadFilter(),u=this.ctx.createGain();c.type="square",c.frequency.setValueAtTime(na(o),e),h.type="lowpass",h.frequency.setValueAtTime(2600,e),u.gain.setValueAtTime(.15,e),u.gain.exponentialRampToValueAtTime(.001,e+s*1.75),c.connect(h).connect(u).connect(this.bgmGain),c.start(e),c.stop(e+s*1.8)}const l=n.drums[t];if(l===1){const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="sine",c.frequency.setValueAtTime(145,e),c.frequency.exponentialRampToValueAtTime(42,e+.11),h.gain.setValueAtTime(.45,e),h.gain.exponentialRampToValueAtTime(.001,e+.13),c.connect(h).connect(this.bgmGain),c.start(e),c.stop(e+.14)}else if(l===2&&this.noiseBuffer){const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="highpass",h.frequency.setValueAtTime(1100,e);const u=this.ctx.createGain();u.gain.setValueAtTime(.24,e),u.gain.exponentialRampToValueAtTime(.001,e+.12),c.connect(h).connect(u).connect(this.bgmGain),c.start(e),c.stop(e+.13)}else if(l===3&&this.noiseBuffer){const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="highpass",h.frequency.setValueAtTime(6500,e);const u=this.ctx.createGain();u.gain.setValueAtTime(.08,e),u.gain.exponentialRampToValueAtTime(.001,e+.045),c.connect(h).connect(u).connect(this.bgmGain),c.start(e),c.stop(e+.05)}}playLaser(t=1,e=!1){if(!this.sfxEnabled||!this.ctx)return;const n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain(),a=1+(t-1)%6*.07;e?(s.type="sawtooth",s.frequency.setValueAtTime(520*a,n),s.frequency.exponentialRampToValueAtTime(95,n+.34),r.gain.setValueAtTime(.38,n),r.gain.exponentialRampToValueAtTime(.001,n+.36),s.connect(r).connect(this.sfxGain),s.start(n),s.stop(n+.38)):(s.type="square",s.frequency.setValueAtTime(980*a,n),s.frequency.exponentialRampToValueAtTime(240*a,n+.085),r.gain.setValueAtTime(.14,n),r.gain.exponentialRampToValueAtTime(.001,n+.09),s.connect(r).connect(this.sfxGain),s.start(n),s.stop(n+.095))}playHit(t=!1){if(!this.sfxEnabled||!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type=t?"sine":"triangle",n.frequency.setValueAtTime(t?620:1240,e),n.frequency.exponentialRampToValueAtTime(t?480:620,e+.055),s.gain.setValueAtTime(.14,e),s.gain.exponentialRampToValueAtTime(.001,e+.06),n.connect(s).connect(this.sfxGain),n.start(e),n.stop(e+.065)}playExplosion(t=1.2){if(!this.sfxEnabled||!this.ctx||!this.noiseBuffer)return;const e=this.ctx.currentTime,n=Math.min(1.2,.25+t*.16),s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(t>2.2?950:1400,e),r.frequency.exponentialRampToValueAtTime(90,e+n);const a=this.ctx.createGain();if(a.gain.setValueAtTime(Math.min(.65,.24+t*.1),e),a.gain.exponentialRampToValueAtTime(.001,e+n),s.connect(r).connect(a).connect(this.sfxGain),s.start(e),s.stop(e+n+.02),t>=2){const o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(110,e),o.frequency.exponentialRampToValueAtTime(28,e+n*.9),l.gain.setValueAtTime(.42,e),l.gain.exponentialRampToValueAtTime(.001,e+n),o.connect(l).connect(this.sfxGain),o.start(e),o.stop(e+n)}}playDamage(){if(!this.sfxEnabled||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(175,t),e.frequency.exponentialRampToValueAtTime(48,t+.26),n.gain.setValueAtTime(.45,t),n.gain.exponentialRampToValueAtTime(.001,t+.28),e.connect(n).connect(this.sfxGain),e.start(t),e.stop(t+.3)}playEvade(){if(!this.sfxEnabled||!this.ctx)return;const t=this.ctx.currentTime;[660,990].forEach((e,n)=>{const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="triangle",s.frequency.setValueAtTime(e,t+n*.055),r.gain.setValueAtTime(.16,t+n*.055),r.gain.exponentialRampToValueAtTime(.001,t+n*.055+.12),s.connect(r).connect(this.sfxGain),s.start(t+n*.055),s.stop(t+n*.055+.13)})}playWarning(){if(!this.sfxEnabled||!this.ctx)return;const t=this.ctx.currentTime;for(let e=0;e<2;e++){const n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(760,t+e*.22),n.frequency.linearRampToValueAtTime(520,t+e*.22+.16),s.gain.setValueAtTime(.22,t+e*.22),s.gain.exponentialRampToValueAtTime(.001,t+e*.22+.18),n.connect(s).connect(this.sfxGain),n.start(t+e*.22),n.stop(t+e*.22+.19)}}playRadioBeep(){if(!this.sfxEnabled||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(1480,t),e.frequency.setValueAtTime(1860,t+.045),n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+.11),e.connect(n).connect(this.sfxGain),e.start(t),e.stop(t+.12)}speakCue(t){const e=Fh[t];if(e&&(this.playRadioBeep(),this.onVoiceCaption(e),!!this.voiceEnabled&&!(typeof window>"u"||!("speechSynthesis"in window))))try{window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(e.en);if(n.lang="en-US",n.volume=1,e.speaker==="AI"?(n.pitch=1.15,n.rate=1.08):(n.pitch=.9,n.rate=1.04),this.enVoices.length>0){const s=e.speaker==="AI"?this.enVoices.find(r=>/google us|samantha|zira|female/i.test(r.name))||this.enVoices[0]:this.enVoices.find(r=>/david|daniel|alex|google uk|male/i.test(r.name))||this.enVoices[0];s&&(n.voice=s)}window.speechSynthesis.speak(n)}catch{}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bo="170",Bh=0,dl=1,zh=2,kc=1,kh=2,Gn=3,In=0,je=1,un=2,ii=0,Qi=1,ln=2,pl=3,ml=4,Gh=5,Mi=100,Vh=101,Hh=102,Wh=103,Xh=104,qh=200,Yh=201,jh=202,$h=203,Wa=204,Xa=205,Zh=206,Jh=207,Kh=208,Qh=209,tu=210,eu=211,nu=212,iu=213,su=214,qa=0,Ya=1,ja=2,is=3,$a=4,Za=5,Ja=6,Ka=7,zo=0,ru=1,au=2,si=0,ou=1,lu=2,cu=3,hu=4,uu=5,fu=6,du=7,Gc=300,ss=301,rs=302,Qa=303,to=304,Yr=306,eo=1e3,bi=1001,no=1002,nn=1003,pu=1004,qs=1005,Cn=1006,ia=1007,Ei=1008,Yn=1009,Vc=1010,Hc=1011,Fs=1012,ko=1013,Ti=1014,Pn=1015,Vs=1016,Go=1017,Vo=1018,as=1020,Wc=35902,Xc=1021,qc=1022,bn=1023,Yc=1024,jc=1025,ts=1026,os=1027,Ho=1028,Wo=1029,$c=1030,Xo=1031,qo=1033,Sr=33776,br=33777,Er=33778,wr=33779,io=35840,so=35841,ro=35842,ao=35843,oo=36196,lo=37492,co=37496,ho=37808,uo=37809,fo=37810,po=37811,mo=37812,go=37813,_o=37814,xo=37815,vo=37816,Mo=37817,yo=37818,So=37819,bo=37820,Eo=37821,Tr=36492,wo=36494,To=36495,Zc=36283,Ao=36284,Ro=36285,Co=36286,mu=3200,gu=3201,Yo=0,_u=1,ni="",hn="srgb",us="srgb-linear",jr="linear",ue="srgb",Di=7680,gl=519,xu=512,vu=513,Mu=514,Jc=515,yu=516,Su=517,bu=518,Eu=519,_l=35044,sa=35048,xl="300 es",Vn=2e3,Dr=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ra=Math.PI/180,Po=180/Math.PI;function ds(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function wu(i,t){return(i%t+t)%t}function aa(i,t,e){return(1-e)*i+e*t}function vs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,n,s,r,a,o,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],S=s[1],x=s[4],v=s[7],C=s[2],A=s[5],R=s[8];return r[0]=a*_+o*S+l*C,r[3]=a*m+o*x+l*A,r[6]=a*p+o*v+l*R,r[1]=c*_+h*S+u*C,r[4]=c*m+h*x+u*A,r[7]=c*p+h*v+u*R,r[2]=d*_+f*S+g*C,r[5]=d*m+f*x+g*A,r[8]=d*p+f*v+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(oa.makeScale(t,e)),this}rotate(t){return this.premultiply(oa.makeRotation(-t)),this}translate(t,e){return this.premultiply(oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const oa=new Yt;function Kc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tu(){const i=Ur("canvas");return i.style.display="block",i}const vl={};function Cs(i){i in vl||(vl[i]=!0,console.warn(i))}function Au(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ru(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Cu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const se={enabled:!0,workingColorSpace:us,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=Wn(i.r),i.g=Wn(i.g),i.b=Wn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ni?jr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ml=[.64,.33,.3,.6,.15,.06],yl=[.2126,.7152,.0722],Sl=[.3127,.329],bl=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[us]:{primaries:Ml,whitePoint:Sl,transfer:jr,toXYZ:bl,fromXYZ:El,luminanceCoefficients:yl,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:Ml,whitePoint:Sl,transfer:ue,toXYZ:bl,fromXYZ:El,luminanceCoefficients:yl,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}});let Ui;class Pu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ui===void 0&&(Ui=Ur("canvas")),Ui.width=t.width,Ui.height=t.height;const n=Ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ur("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Lu=0;class Qc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(la(s[a].image)):r.push(la(s[a]))}else r=la(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function la(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Iu=0;class He extends fs{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=bi,s=bi,r=Cn,a=Ei,o=bn,l=Yn,c=He.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=ds(),this.name="",this.source=new Qc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case eo:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case no:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case eo:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case no:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Gc;He.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,s=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(f+1)/2,C=(p+1)/2,A=(h+d)/4,R=(u+_)/4,I=(g+m)/4;return x>v&&x>C?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=R/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=I/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=R/r,s=I/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Du extends fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new He(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Qc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends Du{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class th extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Uu extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class en{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*_,S=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const C=Math.sqrt(x),A=Math.atan2(C,p*S);m=Math.sin(m*A)/C,o=Math.sin(o*A)/C}const v=o*S;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ca.copy(this).projectOnVector(t),this.sub(ca)}reflect(t){return this.sub(ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ca=new L,wl=new en;class Ci{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ms),js.subVectors(this.max,Ms),Ni.subVectors(t.a,Ms),Fi.subVectors(t.b,Ms),Oi.subVectors(t.c,Ms),Zn.subVectors(Fi,Ni),Jn.subVectors(Oi,Fi),ci.subVectors(Ni,Oi);let e=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-ci.z,ci.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,ci.z,0,-ci.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-ci.y,ci.x,0];return!ha(e,Ni,Fi,Oi,js)||(e=[1,0,0,0,1,0,0,0,1],!ha(e,Ni,Fi,Oi,js))?!1:($s.crossVectors(Zn,Jn),e=[$s.x,$s.y,$s.z],ha(e,Ni,Fi,Oi,js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Fn=[new L,new L,new L,new L,new L,new L,new L,new L],_n=new L,Ys=new Ci,Ni=new L,Fi=new L,Oi=new L,Zn=new L,Jn=new L,ci=new L,Ms=new L,js=new L,$s=new L,hi=new L;function ha(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hi.fromArray(i,r);const o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=t.dot(hi),c=e.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Nu=new Ci,ys=new L,ua=new L;class Pi{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Nu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);const e=ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(ua)),this.expandByPoint(ys.copy(t.center).sub(ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const On=new L,fa=new L,Zs=new L,Kn=new L,da=new L,Js=new L,pa=new L;class jo{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fa.copy(t).add(e).multiplyScalar(.5),Zs.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(fa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Zs),o=Kn.dot(this.direction),l=-Kn.dot(Zs),c=Kn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fa).addScaledVector(Zs,d),f}intersectSphere(t,e){On.subVectors(t.center,this.origin);const n=On.dot(this.direction),s=On.dot(On)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,r){da.subVectors(e,t),Js.subVectors(n,t),pa.crossVectors(da,Js);let a=this.direction.dot(pa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,t);const l=o*this.direction.dot(Js.crossVectors(Kn,Js));if(l<0)return null;const c=o*this.direction.dot(da.cross(Kn));if(c<0||l+c>a)return null;const h=-o*Kn.dot(pa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),a=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fu,t,Ou)}lookAt(t,e,n){const s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Qn.crossVectors(n,Je),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Qn.crossVectors(n,Je)),Qn.normalize(),Ks.crossVectors(Je,Qn),s[0]=Qn.x,s[4]=Ks.x,s[8]=Je.x,s[1]=Qn.y,s[5]=Ks.y,s[9]=Je.y,s[2]=Qn.z,s[6]=Ks.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],x=n[7],v=n[11],C=n[15],A=s[0],R=s[4],I=s[8],M=s[12],y=s[1],w=s[5],U=s[9],D=s[13],F=s[2],q=s[6],G=s[10],J=s[14],X=s[3],ht=s[7],xt=s[11],wt=s[15];return r[0]=a*A+o*y+l*F+c*X,r[4]=a*R+o*w+l*q+c*ht,r[8]=a*I+o*U+l*G+c*xt,r[12]=a*M+o*D+l*J+c*wt,r[1]=h*A+u*y+d*F+f*X,r[5]=h*R+u*w+d*q+f*ht,r[9]=h*I+u*U+d*G+f*xt,r[13]=h*M+u*D+d*J+f*wt,r[2]=g*A+_*y+m*F+p*X,r[6]=g*R+_*w+m*q+p*ht,r[10]=g*I+_*U+m*G+p*xt,r[14]=g*M+_*D+m*J+p*wt,r[3]=S*A+x*y+v*F+C*X,r[7]=S*R+x*w+v*q+C*ht,r[11]=S*I+x*U+v*G+C*xt,r[15]=S*M+x*D+v*J+C*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+_*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],S=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,x=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,v=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,C=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,A=e*S+n*x+s*v+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=S*R,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*R,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*p+n*l*p)*R,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*R,t[4]=x*R,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*R,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*R,t[8]=v*R,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*R,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*p+e*o*p)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*R,t[12]=C*R,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*R,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,S=l*c,x=l*h,v=l*u,C=n.x,A=n.y,R=n.z;return s[0]=(1-(_+p))*C,s[1]=(f+v)*C,s[2]=(g-x)*C,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(d+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+x)*R,s[9]=(m-S)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Bi.set(s[0],s[1],s[2]).length();const a=Bi.set(s[4],s[5],s[6]).length(),o=Bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);const c=1/r,h=1/a,u=1/o;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Vn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(o===Vn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Dr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Vn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h;let g,_;if(o===Vn)g=(a+r)*u,_=-2*u;else if(o===Dr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Bi=new L,xn=new ee,Fu=new L(0,0,0),Ou=new L(1,1,1),Qn=new L,Ks=new L,Je=new L,Tl=new ee,Al=new en;class ze{constructor(t=0,e=0,n=0,s=ze.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Al.setFromEuler(this),this.setFromQuaternion(Al,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ze.DEFAULT_ORDER="XYZ";class eh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bu=0;const Rl=new L,zi=new en,Bn=new ee,Qs=new L,Ss=new L,zu=new L,ku=new en,Cl=new L(1,0,0),Pl=new L(0,1,0),Ll=new L(0,0,1),Il={type:"added"},Gu={type:"removed"},ki={type:"childadded",child:null},ma={type:"childremoved",child:null};class Ae extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new L,e=new ze,n=new en,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Yt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(Cl,t)}rotateY(t){return this.rotateOnAxis(Pl,t)}rotateZ(t){return this.rotateOnAxis(Ll,t)}translateOnAxis(t,e){return Rl.copy(t).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cl,t)}translateY(t){return this.translateOnAxis(Pl,t)}translateZ(t){return this.translateOnAxis(Ll,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Ss,Qs,this.up):Bn.lookAt(Qs,Ss,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Bn),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Il),ki.child=t,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gu),ma.child=t,this.dispatchEvent(ma),ma.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Il),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,ku,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ae.DEFAULT_UP=new L(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new L,zn=new L,ga=new L,kn=new L,Gi=new L,Vi=new L,Dl=new L,_a=new L,xa=new L,va=new L,Ma=new fe,ya=new fe,Sa=new fe;class Sn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),zn.subVectors(n,e),ga.subVectors(t,e);const a=vn.dot(vn),o=vn.dot(zn),l=vn.dot(ga),c=zn.dot(zn),h=zn.dot(ga),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(a,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ma.setScalar(0),ya.setScalar(0),Sa.setScalar(0),Ma.fromBufferAttribute(t,e),ya.fromBufferAttribute(t,n),Sa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ma,r.x),a.addScaledVector(ya,r.y),a.addScaledVector(Sa,r.z),a}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),zn.subVectors(t,e),vn.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),vn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Sn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Gi.subVectors(s,n),Vi.subVectors(r,n),_a.subVectors(t,n);const l=Gi.dot(_a),c=Vi.dot(_a);if(l<=0&&c<=0)return e.copy(n);xa.subVectors(t,s);const h=Gi.dot(xa),u=Vi.dot(xa);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Gi,a);va.subVectors(t,r);const f=Gi.dot(va),g=Vi.dot(va);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Vi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Dl.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Dl,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Gi,a).addScaledVector(Vi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},tr={h:0,s:0,l:0};function ba(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=wu(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ba(a,r,t+1/3),this.g=ba(a,r,t),this.b=ba(a,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){const n=nh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return se.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Be(Oe.r*255,0,255))*65536+Math.round(Be(Oe.g*255,0,255))*256+Math.round(Be(Oe.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=hn){se.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,s=Oe.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(tr);const n=aa(ti.h,tr.h,e),s=aa(ti.s,tr.s,e),r=aa(ti.l,tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Jt;Jt.NAMES=nh;let Vu=0;class oi extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=ds(),this.name="",this.blending=Qi,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class cn extends oi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ze,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new L,er=new ct;class _e{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_l,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array),r=Xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_l&&(t.usage=this.usage),t}}class ih extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class sh extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Qt extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Hu=0;const an=new ee,Ea=new Ae,Hi=new L,Ke=new Ci,bs=new Ci,Pe=new L;class ye extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kc(t)?sh:ih)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return Ea.lookAt(t),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(Ke.min,bs.min),Ke.expandByPoint(Pe),Pe.addVectors(Ke.max,bs.max),Ke.expandByPoint(Pe)):(Ke.expandByPoint(bs.min),Ke.expandByPoint(bs.max))}Ke.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pe.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(t,c),Pe.add(Hi)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new L,l[I]=new L;const c=new L,h=new L,u=new L,d=new ct,f=new ct,g=new ct,_=new L,m=new L;function p(I,M,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(w),o[I].add(_),o[M].add(_),o[y].add(_),l[I].add(m),l[M].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,M=S.length;I<M;++I){const y=S[I],w=y.start,U=y.count;for(let D=w,F=w+U;D<F;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const x=new L,v=new L,C=new L,A=new L;function R(I){C.fromBufferAttribute(s,I),A.copy(C);const M=o[I];x.copy(M),x.sub(C.multiplyScalar(C.dot(M))).normalize(),v.crossVectors(A,M);const w=v.dot(l[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,w)}for(let I=0,M=S.length;I<M;++I){const y=S[I],w=y.start,U=y.count;for(let D=w,F=w+U;D<F;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new _e(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ul=new ee,ui=new jo,nr=new Pi,Nl=new L,ir=new L,sr=new L,rr=new L,wa=new L,ar=new L,Fl=new L,or=new L;class he extends Ae{constructor(t=new ye,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ar.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(wa.fromBufferAttribute(u,t),a?ar.addScaledVector(wa,h):ar.addScaledVector(wa.sub(e),h))}e.add(ar)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(nr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(nr,Nl)===null||ui.origin.distanceToSquared(Nl)>(t.far-t.near)**2))&&(Ul.copy(r).invert(),ui.copy(t.ray).applyMatrix4(Ul),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,C=x;v<C;v+=3){const A=o.getX(v),R=o.getX(v+1),I=o.getX(v+2);s=lr(this,p,t,n,c,h,u,A,R,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);s=lr(this,a,t,n,c,h,u,S,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,C=x;v<C;v+=3){const A=v,R=v+1,I=v+2;s=lr(this,p,t,n,c,h,u,A,R,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=m,x=m+1,v=m+2;s=lr(this,a,t,n,c,h,u,S,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Wu(i,t,e,n,s,r,a,o){let l;if(t.side===je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===In,o),l===null)return null;or.copy(o),or.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(or);return c<e.near||c>e.far?null:{distance:c,point:or.clone(),object:i}}function lr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ir),i.getVertexPosition(l,sr),i.getVertexPosition(c,rr);const h=Wu(i,t,e,n,ir,sr,rr,Fl);if(h){const u=new L;Sn.getBarycoord(Fl,ir,sr,rr,u),s&&(h.uv=Sn.getInterpolatedAttribute(s,o,l,c,u,new ct)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,o,l,c,u,new ct)),a&&(h.normal=Sn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};Sn.getNormal(ir,sr,rr,d.normal),h.face=d,h.barycoord=u}return h}class ps extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function g(_,m,p,S,x,v,C,A,R,I,M){const y=v/R,w=C/I,U=v/2,D=C/2,F=A/2,q=R+1,G=I+1;let J=0,X=0;const ht=new L;for(let xt=0;xt<G;xt++){const wt=xt*w-D;for(let Vt=0;Vt<q;Vt++){const ae=Vt*y-U;ht[_]=ae*S,ht[m]=wt*x,ht[p]=F,c.push(ht.x,ht.y,ht.z),ht[_]=0,ht[m]=0,ht[p]=A>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Vt/R),u.push(1-xt/I),J+=1}}for(let xt=0;xt<I;xt++)for(let wt=0;wt<R;wt++){const Vt=d+wt+q*xt,ae=d+wt+q*(xt+1),Z=d+(wt+1)+q*(xt+1),ot=d+(wt+1)+q*xt;l.push(Vt,ae,ot),l.push(ae,Z,ot),X+=6}o.addGroup(f,X,M),f+=X,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ls(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ke(i){const t={};for(let e=0;e<i.length;e++){const n=ls(i[e]);for(const s in n)t[s]=n[s]}return t}function Xu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const qu={clone:ls,merge:ke};var Yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ai extends oi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yu,this.fragmentShader=ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Xu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ah extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ei=new L,Ol=new ct,Bl=new ct;class tn extends ah{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Po*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,Ol,Bl),e.subVectors(Bl,Ol)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ra*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Wi=-90,Xi=1;class $u extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new tn(Wi,Xi,t,e);s.layers=this.layers,this.add(s);const r=new tn(Wi,Xi,t,e);r.layers=this.layers,this.add(r);const a=new tn(Wi,Xi,t,e);a.layers=this.layers,this.add(a);const o=new tn(Wi,Xi,t,e);o.layers=this.layers,this.add(o);const l=new tn(Wi,Xi,t,e);l.layers=this.layers,this.add(l);const c=new tn(Wi,Xi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class oh extends He{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ss,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zu extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ps(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:ii});r.uniforms.tEquirect.value=e;const a=new he(s,r),o=e.minFilter;return e.minFilter===Ei&&(e.minFilter=Cn),new $u(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Ta=new L,Ju=new L,Ku=new Yt;class xi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ta.subVectors(n,e).cross(Ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ta),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ku.getNormalMatrix(t),s=this.coplanarPoint(Ta).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new Pi,cr=new L;class $o{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],S=s[13],x=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,m-f,v-p).normalize(),n[1].setComponents(l+r,d+c,m+f,v+p).normalize(),n[2].setComponents(l+a,d+h,m+g,v+S).normalize(),n[3].setComponents(l-a,d-h,m-g,v-S).normalize(),n[4].setComponents(l-o,d-u,m-_,v-x).normalize(),e===Vn)n[5].setComponents(l+o,d+u,m+_,v+x).normalize();else if(e===Dr)n[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(cr.x=s.normal.x>0?t.max.x:t.min.x,cr.y=s.normal.y>0?t.max.y:t.min.y,cr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function lh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qu(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class sn extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const S=p*d-a;for(let x=0;x<c;x++){const v=x*u-r;g.push(v,-S,0),_.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const x=S+c*p,v=S+c*(p+1),C=S+1+c*(p+1),A=S+1+c*p;f.push(x,v,A),f.push(v,C,A)}this.setIndex(f),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.width,t.height,t.widthSegments,t.heightSegments)}}var tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ef=`#ifdef USE_ALPHAHASH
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
#endif`,nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,of=`#ifdef USE_AOMAP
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
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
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
#endif`,hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pf=`#ifdef USE_IRIDESCENCE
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
#endif`,mf=`#ifdef USE_BUMPMAP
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ef=`#define PI 3.141592653589793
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
} // validated`,wf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tf=`vec3 transformedNormal = objectNormal;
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
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",If=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Df=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vf=`#ifdef USE_GRADIENTMAP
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
}`,Hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qf=`uniform bool receiveShadow;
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
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,jf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kf=`PhysicalMaterial material;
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
#endif`,Qf=`struct PhysicalMaterial {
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
}`,td=`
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
#endif`,ed=`#if defined( RE_IndirectDiffuse )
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
#endif`,nd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,id=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ad=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,od=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hd=`#if defined( USE_POINTS_UV )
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
#endif`,ud=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,md=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gd=`#ifdef USE_MORPHTARGETS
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
#endif`,_d=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bd=`#ifdef USE_NORMALMAP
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
#endif`,Ed=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Td=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ad=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ld=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Id=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ud=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Od=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zd=`float getShadowMask() {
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
}`,kd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gd=`#ifdef USE_SKINNING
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
#endif`,Vd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hd=`#ifdef USE_SKINNING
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
#endif`,Wd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jd=`#ifdef USE_TRANSMISSION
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
#endif`,$d=`#ifdef USE_TRANSMISSION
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
#endif`,Zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ep=`uniform sampler2D t2D;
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ip=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`#include <common>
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
}`,op=`#if DEPTH_PACKING == 3200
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
}`,lp=`#define DISTANCE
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
}`,cp=`#define DISTANCE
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`uniform float scale;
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
}`,dp=`uniform vec3 diffuse;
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
}`,pp=`#include <common>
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#define LAMBERT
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
}`,_p=`#define LAMBERT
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
}`,xp=`#define MATCAP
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
}`,vp=`#define MATCAP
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
}`,Mp=`#define NORMAL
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
}`,yp=`#define NORMAL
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
}`,Sp=`#define PHONG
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
}`,bp=`#define PHONG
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
}`,Ep=`#define STANDARD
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
}`,wp=`#define STANDARD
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
}`,Tp=`#define TOON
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
}`,Ap=`#define TOON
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
}`,Rp=`uniform float size;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Pp=`#include <common>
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
}`,Lp=`uniform vec3 color;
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
}`,Ip=`uniform float rotation;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:tf,alphahash_pars_fragment:ef,alphamap_fragment:nf,alphamap_pars_fragment:sf,alphatest_fragment:rf,alphatest_pars_fragment:af,aomap_fragment:of,aomap_pars_fragment:lf,batching_pars_vertex:cf,batching_vertex:hf,begin_vertex:uf,beginnormal_vertex:ff,bsdfs:df,iridescence_fragment:pf,bumpmap_pars_fragment:mf,clipping_planes_fragment:gf,clipping_planes_pars_fragment:_f,clipping_planes_pars_vertex:xf,clipping_planes_vertex:vf,color_fragment:Mf,color_pars_fragment:yf,color_pars_vertex:Sf,color_vertex:bf,common:Ef,cube_uv_reflection_fragment:wf,defaultnormal_vertex:Tf,displacementmap_pars_vertex:Af,displacementmap_vertex:Rf,emissivemap_fragment:Cf,emissivemap_pars_fragment:Pf,colorspace_fragment:Lf,colorspace_pars_fragment:If,envmap_fragment:Df,envmap_common_pars_fragment:Uf,envmap_pars_fragment:Nf,envmap_pars_vertex:Ff,envmap_physical_pars_fragment:Yf,envmap_vertex:Of,fog_vertex:Bf,fog_pars_vertex:zf,fog_fragment:kf,fog_pars_fragment:Gf,gradientmap_pars_fragment:Vf,lightmap_pars_fragment:Hf,lights_lambert_fragment:Wf,lights_lambert_pars_fragment:Xf,lights_pars_begin:qf,lights_toon_fragment:jf,lights_toon_pars_fragment:$f,lights_phong_fragment:Zf,lights_phong_pars_fragment:Jf,lights_physical_fragment:Kf,lights_physical_pars_fragment:Qf,lights_fragment_begin:td,lights_fragment_maps:ed,lights_fragment_end:nd,logdepthbuf_fragment:id,logdepthbuf_pars_fragment:sd,logdepthbuf_pars_vertex:rd,logdepthbuf_vertex:ad,map_fragment:od,map_pars_fragment:ld,map_particle_fragment:cd,map_particle_pars_fragment:hd,metalnessmap_fragment:ud,metalnessmap_pars_fragment:fd,morphinstance_vertex:dd,morphcolor_vertex:pd,morphnormal_vertex:md,morphtarget_pars_vertex:gd,morphtarget_vertex:_d,normal_fragment_begin:xd,normal_fragment_maps:vd,normal_pars_fragment:Md,normal_pars_vertex:yd,normal_vertex:Sd,normalmap_pars_fragment:bd,clearcoat_normal_fragment_begin:Ed,clearcoat_normal_fragment_maps:wd,clearcoat_pars_fragment:Td,iridescence_pars_fragment:Ad,opaque_fragment:Rd,packing:Cd,premultiplied_alpha_fragment:Pd,project_vertex:Ld,dithering_fragment:Id,dithering_pars_fragment:Dd,roughnessmap_fragment:Ud,roughnessmap_pars_fragment:Nd,shadowmap_pars_fragment:Fd,shadowmap_pars_vertex:Od,shadowmap_vertex:Bd,shadowmask_pars_fragment:zd,skinbase_vertex:kd,skinning_pars_vertex:Gd,skinning_vertex:Vd,skinnormal_vertex:Hd,specularmap_fragment:Wd,specularmap_pars_fragment:Xd,tonemapping_fragment:qd,tonemapping_pars_fragment:Yd,transmission_fragment:jd,transmission_pars_fragment:$d,uv_pars_fragment:Zd,uv_pars_vertex:Jd,uv_vertex:Kd,worldpos_vertex:Qd,background_vert:tp,background_frag:ep,backgroundCube_vert:np,backgroundCube_frag:ip,cube_vert:sp,cube_frag:rp,depth_vert:ap,depth_frag:op,distanceRGBA_vert:lp,distanceRGBA_frag:cp,equirect_vert:hp,equirect_frag:up,linedashed_vert:fp,linedashed_frag:dp,meshbasic_vert:pp,meshbasic_frag:mp,meshlambert_vert:gp,meshlambert_frag:_p,meshmatcap_vert:xp,meshmatcap_frag:vp,meshnormal_vert:Mp,meshnormal_frag:yp,meshphong_vert:Sp,meshphong_frag:bp,meshphysical_vert:Ep,meshphysical_frag:wp,meshtoon_vert:Tp,meshtoon_frag:Ap,points_vert:Rp,points_frag:Cp,shadow_vert:Pp,shadow_frag:Lp,sprite_vert:Ip,sprite_frag:Dp},dt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},An={basic:{uniforms:ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:ke([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:ke([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:ke([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:ke([dt.points,dt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:ke([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:ke([dt.common,dt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:ke([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:ke([dt.sprite,dt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:ke([dt.common,dt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:ke([dt.lights,dt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};An.physical={uniforms:ke([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const hr={r:0,b:0,g:0},di=new ze,Up=new ee;function Np(i,t,e,n,s,r,a){const o=new Jt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function _(S){let x=!1;const v=g(S);v===null?p(o,l):v&&v.isColor&&(p(v,1),x=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,x){const v=g(x);v&&(v.isCubeTexture||v.mapping===Yr)?(h===void 0&&(h=new he(new ps(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:ls(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),di.copy(x.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Up.makeRotationFromEuler(di)),h.material.toneMapped=se.getTransfer(v.colorSpace)!==ue,(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new he(new sn(2,2),new ai({name:"BackgroundMaterial",uniforms:ls(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=se.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,x){S.getRGB(hr,rh(i)),n.buffers.color.setClear(hr.r,hr.g,hr.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:_,addToRenderList:m}}function Fp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(y,w,U,D,F){let q=!1;const G=u(D,U,w);r!==G&&(r=G,c(r.object)),q=f(y,D,U,F),q&&g(y,D,U,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,v(y,w,U,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,w,U){const D=U.wireframe===!0;let F=n[y.id];F===void 0&&(F={},n[y.id]=F);let q=F[w.id];q===void 0&&(q={},F[w.id]=q);let G=q[D];return G===void 0&&(G=d(l()),q[D]=G),G}function d(y){const w=[],U=[],D=[];for(let F=0;F<e;F++)w[F]=0,U[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:U,attributeDivisors:D,object:y,attributes:{},index:null}}function f(y,w,U,D){const F=r.attributes,q=w.attributes;let G=0;const J=U.getAttributes();for(const X in J)if(J[X].location>=0){const xt=F[X];let wt=q[X];if(wt===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(wt=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(wt=y.instanceColor)),xt===void 0||xt.attribute!==wt||wt&&xt.data!==wt.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function g(y,w,U,D){const F={},q=w.attributes;let G=0;const J=U.getAttributes();for(const X in J)if(J[X].location>=0){let xt=q[X];xt===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(xt=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(xt=y.instanceColor));const wt={};wt.attribute=xt,xt&&xt.data&&(wt.data=xt.data),F[X]=wt,G++}r.attributes=F,r.attributesNum=G,r.index=D}function _(){const y=r.newAttributes;for(let w=0,U=y.length;w<U;w++)y[w]=0}function m(y){p(y,0)}function p(y,w){const U=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;U[y]=1,D[y]===0&&(i.enableVertexAttribArray(y),D[y]=1),F[y]!==w&&(i.vertexAttribDivisor(y,w),F[y]=w)}function S(){const y=r.newAttributes,w=r.enabledAttributes;for(let U=0,D=w.length;U<D;U++)w[U]!==y[U]&&(i.disableVertexAttribArray(U),w[U]=0)}function x(y,w,U,D,F,q,G){G===!0?i.vertexAttribIPointer(y,w,U,F,q):i.vertexAttribPointer(y,w,U,D,F,q)}function v(y,w,U,D){_();const F=D.attributes,q=U.getAttributes(),G=w.defaultAttributeValues;for(const J in q){const X=q[J];if(X.location>=0){let ht=F[J];if(ht===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor)),ht!==void 0){const xt=ht.normalized,wt=ht.itemSize,Vt=t.get(ht);if(Vt===void 0)continue;const ae=Vt.buffer,Z=Vt.type,ot=Vt.bytesPerElement,Ct=Z===i.INT||Z===i.UNSIGNED_INT||ht.gpuType===ko;if(ht.isInterleavedBufferAttribute){const ut=ht.data,Ot=ut.stride,Ht=ht.offset;if(ut.isInstancedInterleavedBuffer){for(let kt=0;kt<X.locationSize;kt++)p(X.location+kt,ut.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let kt=0;kt<X.locationSize;kt++)m(X.location+kt);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let kt=0;kt<X.locationSize;kt++)x(X.location+kt,wt/X.locationSize,Z,xt,Ot*ot,(Ht+wt/X.locationSize*kt)*ot,Ct)}else{if(ht.isInstancedBufferAttribute){for(let ut=0;ut<X.locationSize;ut++)p(X.location+ut,ht.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ut=0;ut<X.locationSize;ut++)m(X.location+ut);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let ut=0;ut<X.locationSize;ut++)x(X.location+ut,wt/X.locationSize,Z,xt,wt*ot,wt/X.locationSize*ut*ot,Ct)}}else if(G!==void 0){const xt=G[J];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(X.location,xt);break;case 3:i.vertexAttrib3fv(X.location,xt);break;case 4:i.vertexAttrib4fv(X.location,xt);break;default:i.vertexAttrib1fv(X.location,xt)}}}}S()}function C(){I();for(const y in n){const w=n[y];for(const U in w){const D=w[U];for(const F in D)h(D[F].object),delete D[F];delete w[U]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const w=n[y.id];for(const U in w){const D=w[U];for(const F in D)h(D[F].object),delete D[F];delete w[U]}delete n[y.id]}function R(y){for(const w in n){const U=n[w];if(U[y.id]===void 0)continue;const D=U[y.id];for(const F in D)h(D[F].object),delete D[F];delete U[y.id]}}function I(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Op(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Bp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const I=R===Vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Yn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Pn&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:C,maxSamples:A}}function zp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new xi,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const S=r?0:n,x=S*4;let v=p.clippingState||null;l.value=v,v=h(g,d,x,f);for(let C=0;C!==x;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)a.copy(u[x]).applyMatrix4(S,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function kp(i){let t=new WeakMap;function e(a,o){return o===Qa?a.mapping=ss:o===to&&(a.mapping=rs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Qa||o===to)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Zu(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ch extends ah{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ji=4,zl=[.125,.215,.35,.446,.526,.582],yi=20,Aa=new ch,kl=new Jt;let Ra=null,Ca=0,Pa=0,La=!1;const vi=(1+Math.sqrt(5))/2,qi=1/vi,Gl=[new L(-vi,qi,0),new L(vi,qi,0),new L(-qi,0,vi),new L(qi,0,vi),new L(0,vi,-qi),new L(0,vi,qi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Vl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ra,Ca,Pa),this._renderer.xr.enabled=La,t.scissorTest=!1,ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Vs,format:bn,colorSpace:us,depthBuffer:!1},s=Hl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gp(r)),this._blurMaterial=Vp(r,t,e)}return s}_compileMaterial(t){const e=new he(this._lodPlanes[0],t);this._renderer.compile(e,Aa)}_sceneToCubeUV(t,e,n,s){const o=new tn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(kl),h.toneMapping=si,h.autoClear=!1;const f=new cn({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new he(new ps,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(kl),_=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):S===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const x=this._cubeSize;ur(s,S*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ss||t.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new he(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ur(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Aa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Gl[(s-r-1)%Gl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new he(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*yi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):yi;m>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yi}`);const p=[];let S=0;for(let R=0;R<yi;++R){const I=R/_,M=Math.exp(-I*I/2);p.push(M),R===0?S+=M:R<m&&(S+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const v=this._sizeLods[s],C=3*v*(s>x-Ji?s-x+Ji:0),A=4*(this._cubeSize-v);ur(e,C,A,3*v,2*v),l.setRenderTarget(e),l.render(u,Aa)}}function Gp(i){const t=[],e=[],n=[];let s=i;const r=i-Ji+1+zl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ji?l=zl[a-i+Ji-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,I=A>2?0:-1,M=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];S.set(M,_*g*A),x.set(d,m*g*A);const y=[A,A,A,A,A,A];v.set(y,p*g*A)}const C=new ye;C.setAttribute("position",new _e(S,_)),C.setAttribute("uv",new _e(x,m)),C.setAttribute("faceIndex",new _e(v,p)),t.push(C),s>Ji&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hl(i,t,e){const n=new Ai(i,t,e);return n.texture.mapping=Yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ur(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Vp(i,t,e){const n=new Float32Array(yi),s=new L(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Wl(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Xl(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Zo(){return`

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
	`}function Hp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Qa||l===to,h=l===ss||l===rs;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Vl(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Vl(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Wp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Cs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xp(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const S=f.array;_=f.version;for(let x=0,v=S.length;x<v;x+=3){const C=S[x+0],A=S[x+1],R=S[x+2];d.push(C,A,A,R,R,C)}}else if(g!==void 0){const S=g.array;_=g.version;for(let x=0,v=S.length/3-1;x<v;x+=3){const C=x+0,A=x+1,R=x+2;d.push(C,A,A,R,R,C)}}else return;const m=new(Kc(d)?sh:ih)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function qp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Yp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jp(i,t,e){const n=new WeakMap,s=new fe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let y=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let C=o.attributes.position.count*v,A=1;C>t.maxTextureSize&&(A=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const R=new Float32Array(C*A*4*u),I=new th(R,C,A,u);I.type=Pn,I.needsUpdate=!0;const M=v*4;for(let w=0;w<u;w++){const U=p[w],D=S[w],F=x[w],q=C*A*4*w;for(let G=0;G<U.count;G++){const J=G*M;g===!0&&(s.fromBufferAttribute(U,G),R[q+J+0]=s.x,R[q+J+1]=s.y,R[q+J+2]=s.z,R[q+J+3]=0),_===!0&&(s.fromBufferAttribute(D,G),R[q+J+4]=s.x,R[q+J+5]=s.y,R[q+J+6]=s.z,R[q+J+7]=0),m===!0&&(s.fromBufferAttribute(F,G),R[q+J+8]=s.x,R[q+J+9]=s.y,R[q+J+10]=s.z,R[q+J+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new ct(C,A)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function $p(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class hh extends He{constructor(t,e,n,s,r,a,o,l,c,h=ts){if(h!==ts&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ts&&(n=Ti),n===void 0&&h===os&&(n=as),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const uh=new He,ql=new hh(1,1),fh=new th,dh=new Uu,ph=new oh,Yl=[],jl=[],$l=new Float32Array(16),Zl=new Float32Array(9),Jl=new Float32Array(4);function ms(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Yl[s];if(r===void 0&&(r=new Float32Array(s),Yl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $r(i,t){let e=jl[t];e===void 0&&(e=new Int32Array(t),jl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function t0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Jl.set(n),i.uniformMatrix2fv(this.addr,!1,Jl),Ce(e,n)}}function e0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Zl.set(n),i.uniformMatrix3fv(this.addr,!1,Zl),Ce(e,n)}}function n0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;$l.set(n),i.uniformMatrix4fv(this.addr,!1,$l),Ce(e,n)}}function i0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function s0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function r0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function a0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function o0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function l0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function c0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function h0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function u0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ql.compareFunction=Jc,r=ql):r=uh,e.setTexture2D(t||r,s)}function f0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dh,s)}function d0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ph,s)}function p0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fh,s)}function m0(i){switch(i){case 5126:return Zp;case 35664:return Jp;case 35665:return Kp;case 35666:return Qp;case 35674:return t0;case 35675:return e0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return r0;case 35669:case 35673:return a0;case 5125:return o0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return p0}}function g0(i,t){i.uniform1fv(this.addr,t)}function _0(i,t){const e=ms(t,this.size,2);i.uniform2fv(this.addr,e)}function x0(i,t){const e=ms(t,this.size,3);i.uniform3fv(this.addr,e)}function v0(i,t){const e=ms(t,this.size,4);i.uniform4fv(this.addr,e)}function M0(i,t){const e=ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function y0(i,t){const e=ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function S0(i,t){const e=ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function b0(i,t){i.uniform1iv(this.addr,t)}function E0(i,t){i.uniform2iv(this.addr,t)}function w0(i,t){i.uniform3iv(this.addr,t)}function T0(i,t){i.uniform4iv(this.addr,t)}function A0(i,t){i.uniform1uiv(this.addr,t)}function R0(i,t){i.uniform2uiv(this.addr,t)}function C0(i,t){i.uniform3uiv(this.addr,t)}function P0(i,t){i.uniform4uiv(this.addr,t)}function L0(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||uh,r[a])}function I0(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||dh,r[a])}function D0(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ph,r[a])}function U0(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fh,r[a])}function N0(i){switch(i){case 5126:return g0;case 35664:return _0;case 35665:return x0;case 35666:return v0;case 35674:return M0;case 35675:return y0;case 35676:return S0;case 5124:case 35670:return b0;case 35667:case 35671:return E0;case 35668:case 35672:return w0;case 35669:case 35673:return T0;case 5125:return A0;case 36294:return R0;case 36295:return C0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return I0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return U0}}class F0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m0(e.type)}}class O0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N0(e.type)}}class B0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ia=/(\w+)(\])?(\[|\.)?/g;function Kl(i,t){i.seq.push(t),i.map[t.id]=t}function z0(i,t,e){const n=i.name,s=n.length;for(Ia.lastIndex=0;;){const r=Ia.exec(n),a=Ia.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kl(e,c===void 0?new F0(o,i,t):new O0(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new B0(o),Kl(e,u)),e=u}}}class Ar{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);z0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Ql(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const k0=37297;let G0=0;function V0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const tc=new Yt;function H0(i){se._getMatrix(tc,se.workingColorSpace,i);const t=`mat3( ${tc.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case jr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ec(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+V0(i.getShaderSource(t),a)}else return s}function W0(i,t){const e=H0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function X0(i,t){let e;switch(t){case ou:e="Linear";break;case lu:e="Reinhard";break;case cu:e="Cineon";break;case hu:e="ACESFilmic";break;case fu:e="AgX";break;case du:e="Neutral";break;case uu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const fr=new L;function q0(){se.getLuminanceCoefficients(fr);const i=fr.x.toFixed(4),t=fr.y.toFixed(4),e=fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function j0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ps(i){return i!==""}function nc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ic(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lo(i){return i.replace(Z0,K0)}const J0=new Map;function K0(i,t){let e=$t[t];if(e===void 0){const n=J0.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lo(e)}const Q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sc(i){return i.replace(Q0,tm)}function tm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function em(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function nm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ss:case rs:t="ENVMAP_TYPE_CUBE";break;case Yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function im(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case rs:t="ENVMAP_MODE_REFRACTION";break}return t}function sm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zo:t="ENVMAP_BLENDING_MULTIPLY";break;case ru:t="ENVMAP_BLENDING_MIX";break;case au:t="ENVMAP_BLENDING_ADD";break}return t}function rm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function am(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=em(e),c=nm(e),h=im(e),u=sm(e),d=rm(e),f=Y0(e),g=j0(r),_=s.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ps).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ps).join(`
`),p.length>0&&(p+=`
`)):(m=[rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),p=[rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?$t.tonemapping_pars_fragment:"",e.toneMapping!==si?X0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,W0("linearToOutputTexel",e.outputColorSpace),q0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ps).join(`
`)),a=Lo(a),a=nc(a,e),a=ic(a,e),o=Lo(o),o=nc(o,e),o=ic(o,e),a=sc(a),o=sc(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=S+m+a,v=S+p+o,C=Ql(s,s.VERTEX_SHADER,x),A=Ql(s,s.FRAGMENT_SHADER,v);s.attachShader(_,C),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(w){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_).trim(),D=s.getShaderInfoLog(C).trim(),F=s.getShaderInfoLog(A).trim();let q=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,A);else{const J=ec(s,C,"vertex"),X=ec(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+J+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||F==="")&&(G=!1);G&&(w.diagnostics={runnable:q,programLog:U,vertexShader:{log:D,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(C),s.deleteShader(A),I=new Ar(s,_),M=$0(s,_)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,k0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=A,this}let om=0;class lm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new cm(t),e.set(t,n)),n}}class cm{constructor(t){this.id=om++,this.code=t,this.usedTimes=0}}function hm(i,t,e,n,s,r,a){const o=new eh,l=new lm,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,w,U,D){const F=U.fog,q=D.geometry,G=M.isMeshStandardMaterial?U.environment:null,J=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),X=J&&J.mapping===Yr?J.image.height:null,ht=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const xt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,wt=xt!==void 0?xt.length:0;let Vt=0;q.morphAttributes.position!==void 0&&(Vt=1),q.morphAttributes.normal!==void 0&&(Vt=2),q.morphAttributes.color!==void 0&&(Vt=3);let ae,Z,ot,Ct;if(ht){const ce=An[ht];ae=ce.vertexShader,Z=ce.fragmentShader}else ae=M.vertexShader,Z=M.fragmentShader,l.update(M),ot=l.getVertexShaderID(M),Ct=l.getFragmentShaderID(M);const ut=i.getRenderTarget(),Ot=i.state.buffers.depth.getReversed(),Ht=D.isInstancedMesh===!0,kt=D.isBatchedMesh===!0,ne=!!M.map,Q=!!M.matcap,at=!!J,P=!!M.aoMap,Ut=!!M.lightMap,nt=!!M.bumpMap,Et=!!M.normalMap,ft=!!M.displacementMap,Bt=!!M.emissiveMap,St=!!M.metalnessMap,T=!!M.roughnessMap,b=M.anisotropy>0,z=M.clearcoat>0,j=M.dispersion>0,tt=M.iridescence>0,$=M.sheen>0,Pt=M.transmission>0,mt=b&&!!M.anisotropyMap,bt=z&&!!M.clearcoatMap,Kt=z&&!!M.clearcoatNormalMap,st=z&&!!M.clearcoatRoughnessMap,Tt=tt&&!!M.iridescenceMap,zt=tt&&!!M.iridescenceThicknessMap,Gt=$&&!!M.sheenColorMap,At=$&&!!M.sheenRoughnessMap,te=!!M.specularMap,jt=!!M.specularColorMap,pe=!!M.specularIntensityMap,N=Pt&&!!M.transmissionMap,_t=Pt&&!!M.thicknessMap,Y=!!M.gradientMap,K=!!M.alphaMap,yt=M.alphaTest>0,vt=!!M.alphaHash,Xt=!!M.extensions;let be=si;M.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(be=i.toneMapping);const Ne={shaderID:ht,shaderType:M.type,shaderName:M.name,vertexShader:ae,fragmentShader:Z,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:Ct,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:kt,batchingColor:kt&&D._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&D.instanceColor!==null,instancingMorph:Ht&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:us,alphaToCoverage:!!M.alphaToCoverage,map:ne,matcap:Q,envMap:at,envMapMode:at&&J.mapping,envMapCubeUVHeight:X,aoMap:P,lightMap:Ut,bumpMap:nt,normalMap:Et,displacementMap:d&&ft,emissiveMap:Bt,normalMapObjectSpace:Et&&M.normalMapType===_u,normalMapTangentSpace:Et&&M.normalMapType===Yo,metalnessMap:St,roughnessMap:T,anisotropy:b,anisotropyMap:mt,clearcoat:z,clearcoatMap:bt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:st,dispersion:j,iridescence:tt,iridescenceMap:Tt,iridescenceThicknessMap:zt,sheen:$,sheenColorMap:Gt,sheenRoughnessMap:At,specularMap:te,specularColorMap:jt,specularIntensityMap:pe,transmission:Pt,transmissionMap:N,thicknessMap:_t,gradientMap:Y,opaque:M.transparent===!1&&M.blending===Qi&&M.alphaToCoverage===!1,alphaMap:K,alphaTest:yt,alphaHash:vt,combine:M.combine,mapUv:ne&&_(M.map.channel),aoMapUv:P&&_(M.aoMap.channel),lightMapUv:Ut&&_(M.lightMap.channel),bumpMapUv:nt&&_(M.bumpMap.channel),normalMapUv:Et&&_(M.normalMap.channel),displacementMapUv:ft&&_(M.displacementMap.channel),emissiveMapUv:Bt&&_(M.emissiveMap.channel),metalnessMapUv:St&&_(M.metalnessMap.channel),roughnessMapUv:T&&_(M.roughnessMap.channel),anisotropyMapUv:mt&&_(M.anisotropyMap.channel),clearcoatMapUv:bt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(M.sheenRoughnessMap.channel),specularMapUv:te&&_(M.specularMap.channel),specularColorMapUv:jt&&_(M.specularColorMap.channel),specularIntensityMapUv:pe&&_(M.specularIntensityMap.channel),transmissionMapUv:N&&_(M.transmissionMap.channel),thicknessMapUv:_t&&_(M.thicknessMap.channel),alphaMapUv:K&&_(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Et||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!q.attributes.uv&&(ne||K),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ot,skinning:D.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Vt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:ne&&M.map.isVideoTexture===!0&&se.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:Bt&&M.emissiveMap.isVideoTexture===!0&&se.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===un,flipSided:M.side===je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Xt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&M.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const w in M.defines)y.push(w),y.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(S(y,M),x(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function S(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){const y=g[M.type];let w;if(y){const U=An[y];w=qu.clone(U.uniforms)}else w=M.uniforms;return w}function C(M,y){let w;for(let U=0,D=h.length;U<D;U++){const F=h[U];if(F.cacheKey===y){w=F,++w.usedTimes;break}}return w===void 0&&(w=new am(i,y,M,r),h.push(w)),w}function A(M){if(--M.usedTimes===0){const y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:I}}function um(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function fm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ac(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function oc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||fm),n.length>1&&n.sort(d||ac),s.length>1&&s.sort(d||ac)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function dm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new oc,i.set(n,[a])):s>=r.length?(a=new oc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function pm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Jt};break;case"SpotLight":e={position:new L,direction:new L,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function mm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let gm=0;function _m(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xm(i){const t=new pm,e=mm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new ee,a=new ee;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,x=0,v=0,C=0,A=0,R=0;c.sort(_m);for(let M=0,y=c.length;M<y;M++){const w=c[M],U=w.color,D=w.intensity,F=w.distance,q=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=U.r*D,u+=U.g*D,d+=U.b*D;else if(w.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(w.sh.coefficients[G],D);R++}else if(w.isDirectionalLight){const G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const J=w.shadow,X=e.get(w);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=w.shadow.matrix,S++}n.directional[f]=G,f++}else if(w.isSpotLight){const G=t.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(U).multiplyScalar(D),G.distance=F,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,n.spot[_]=G;const J=w.shadow;if(w.map&&(n.spotLightMap[C]=w.map,C++,J.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[_]=J.matrix,w.castShadow){const X=e.get(w);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=q,v++}_++}else if(w.isRectAreaLight){const G=t.get(w);G.color.copy(U).multiplyScalar(D),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=G,m++}else if(w.isPointLight){const G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){const J=w.shadow,X=e.get(w);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=w.shadow.matrix,x++}n.point[g]=G,g++}else if(w.isHemisphereLight){const G=t.get(w);G.skyColor.copy(w.color).multiplyScalar(D),G.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==x||I.numSpotShadows!==v||I.numSpotMaps!==C||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=x,I.numSpotShadows=v,I.numSpotMaps=C,I.numLightProbes=R,n.version=gm++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function lc(i){const t=new xm(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function vm(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new lc(i),t.set(s,[o])):r>=a.length?(o=new lc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Mm extends oi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ym extends oi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Sm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bm=`uniform sampler2D shadow_pass;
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
}`;function Em(i,t,e){let n=new $o;const s=new ct,r=new ct,a=new fe,o=new Mm({depthPacking:gu}),l=new ym,c={},h=e.maxTextureSize,u={[In]:je,[je]:In,[un]:un},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Sm,fragmentShader:bm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ye;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new he(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let p=this.type;this.render=function(A,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const M=i.getRenderTarget(),y=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ii),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=p!==Gn&&this.type===Gn,F=p===Gn&&this.type!==Gn;for(let q=0,G=A.length;q<G;q++){const J=A[q],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ht=X.getFrameExtents();if(s.multiply(ht),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,X.mapSize.y=r.y)),X.map===null||D===!0||F===!0){const wt=this.type!==Gn?{minFilter:nn,magFilter:nn}:{};X.map!==null&&X.map.dispose(),X.map=new Ai(s.x,s.y,wt),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const xt=X.getViewportCount();for(let wt=0;wt<xt;wt++){const Vt=X.getViewport(wt);a.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),U.viewport(a),X.updateMatrices(J,wt),n=X.getFrustum(),v(R,I,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===Gn&&S(X,I),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,w)};function S(A,R){const I=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ai(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,I,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,I,f,_,null)}function x(A,R,I,M){let y=null;const w=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)y=w;else if(y=I.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const U=y.uuid,D=R.uuid;let F=c[U];F===void 0&&(F={},c[U]=F);let q=F[D];q===void 0&&(q=y.clone(),F[D]=q,R.addEventListener("dispose",C)),y=q}if(y.visible=R.visible,y.wireframe=R.wireframe,M===Gn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=i.properties.get(y);U.light=I}return y}function v(A,R,I,M,y){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Gn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const D=t.update(A),F=A.material;if(Array.isArray(F)){const q=D.groups;for(let G=0,J=q.length;G<J;G++){const X=q[G],ht=F[X.materialIndex];if(ht&&ht.visible){const xt=x(A,ht,M,y);A.onBeforeShadow(i,A,R,I,D,xt,X),i.renderBufferDirect(I,null,D,xt,A,X),A.onAfterShadow(i,A,R,I,D,xt,X)}}}else if(F.visible){const q=x(A,F,M,y);A.onBeforeShadow(i,A,R,I,D,q,null),i.renderBufferDirect(I,null,D,q,A,null),A.onAfterShadow(i,A,R,I,D,q,null)}}const U=A.children;for(let D=0,F=U.length;D<F;D++)v(U[D],R,I,M,y)}function C(A){A.target.removeEventListener("dispose",C);for(const I in c){const M=c[I],y=A.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const wm={[qa]:Ya,[ja]:Ja,[$a]:Ka,[is]:Za,[Ya]:qa,[Ja]:ja,[Ka]:$a,[Za]:is};function Tm(i,t){function e(){let N=!1;const _t=new fe;let Y=null;const K=new fe(0,0,0,0);return{setMask:function(yt){Y!==yt&&!N&&(i.colorMask(yt,yt,yt,yt),Y=yt)},setLocked:function(yt){N=yt},setClear:function(yt,vt,Xt,be,Ne){Ne===!0&&(yt*=be,vt*=be,Xt*=be),_t.set(yt,vt,Xt,be),K.equals(_t)===!1&&(i.clearColor(yt,vt,Xt,be),K.copy(_t))},reset:function(){N=!1,Y=null,K.set(-1,0,0,0)}}}function n(){let N=!1,_t=!1,Y=null,K=null,yt=null;return{setReversed:function(vt){if(_t!==vt){const Xt=t.get("EXT_clip_control");_t?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const be=yt;yt=null,this.setClear(be)}_t=vt},getReversed:function(){return _t},setTest:function(vt){vt?ut(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(vt){Y!==vt&&!N&&(i.depthMask(vt),Y=vt)},setFunc:function(vt){if(_t&&(vt=wm[vt]),K!==vt){switch(vt){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case $a:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=vt}},setLocked:function(vt){N=vt},setClear:function(vt){yt!==vt&&(_t&&(vt=1-vt),i.clearDepth(vt),yt=vt)},reset:function(){N=!1,Y=null,K=null,yt=null,_t=!1}}}function s(){let N=!1,_t=null,Y=null,K=null,yt=null,vt=null,Xt=null,be=null,Ne=null;return{setTest:function(ce){N||(ce?ut(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(ce){_t!==ce&&!N&&(i.stencilMask(ce),_t=ce)},setFunc:function(ce,mn,Un){(Y!==ce||K!==mn||yt!==Un)&&(i.stencilFunc(ce,mn,Un),Y=ce,K=mn,yt=Un)},setOp:function(ce,mn,Un){(vt!==ce||Xt!==mn||be!==Un)&&(i.stencilOp(ce,mn,Un),vt=ce,Xt=mn,be=Un)},setLocked:function(ce){N=ce},setClear:function(ce){Ne!==ce&&(i.clearStencil(ce),Ne=ce)},reset:function(){N=!1,_t=null,Y=null,K=null,yt=null,vt=null,Xt=null,be=null,Ne=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,x=null,v=null,C=null,A=null,R=new Jt(0,0,0),I=0,M=!1,y=null,w=null,U=null,D=null,F=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,J=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=J>=2);let ht=null,xt={};const wt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),ae=new fe().fromArray(wt),Z=new fe().fromArray(Vt);function ot(N,_t,Y,K){const yt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(N,vt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<Y;Xt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(_t+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return vt}const Ct={};Ct[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),a.setFunc(is),nt(!1),Et(dl),ut(i.CULL_FACE),P(ii);function ut(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ot(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ht(N,_t){return u[N]!==_t?(i.bindFramebuffer(N,_t),u[N]=_t,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_t),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function kt(N,_t){let Y=f,K=!1;if(N){Y=d.get(_t),Y===void 0&&(Y=[],d.set(_t,Y));const yt=N.textures;if(Y.length!==yt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Xt=yt.length;vt<Xt;vt++)Y[vt]=i.COLOR_ATTACHMENT0+vt;Y.length=yt.length,K=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,K=!0);K&&i.drawBuffers(Y)}function ne(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Q={[Mi]:i.FUNC_ADD,[Vh]:i.FUNC_SUBTRACT,[Hh]:i.FUNC_REVERSE_SUBTRACT};Q[Wh]=i.MIN,Q[Xh]=i.MAX;const at={[qh]:i.ZERO,[Yh]:i.ONE,[jh]:i.SRC_COLOR,[Wa]:i.SRC_ALPHA,[tu]:i.SRC_ALPHA_SATURATE,[Kh]:i.DST_COLOR,[Zh]:i.DST_ALPHA,[$h]:i.ONE_MINUS_SRC_COLOR,[Xa]:i.ONE_MINUS_SRC_ALPHA,[Qh]:i.ONE_MINUS_DST_COLOR,[Jh]:i.ONE_MINUS_DST_ALPHA,[eu]:i.CONSTANT_COLOR,[nu]:i.ONE_MINUS_CONSTANT_COLOR,[iu]:i.CONSTANT_ALPHA,[su]:i.ONE_MINUS_CONSTANT_ALPHA};function P(N,_t,Y,K,yt,vt,Xt,be,Ne,ce){if(N===ii){_===!0&&(Ot(i.BLEND),_=!1);return}if(_===!1&&(ut(i.BLEND),_=!0),N!==Gh){if(N!==m||ce!==M){if((p!==Mi||v!==Mi)&&(i.blendEquation(i.FUNC_ADD),p=Mi,v=Mi),ce)switch(N){case Qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ln:i.blendFunc(i.ONE,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ln:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,x=null,C=null,A=null,R.set(0,0,0),I=0,m=N,M=ce}return}yt=yt||_t,vt=vt||Y,Xt=Xt||K,(_t!==p||yt!==v)&&(i.blendEquationSeparate(Q[_t],Q[yt]),p=_t,v=yt),(Y!==S||K!==x||vt!==C||Xt!==A)&&(i.blendFuncSeparate(at[Y],at[K],at[vt],at[Xt]),S=Y,x=K,C=vt,A=Xt),(be.equals(R)===!1||Ne!==I)&&(i.blendColor(be.r,be.g,be.b,Ne),R.copy(be),I=Ne),m=N,M=!1}function Ut(N,_t){N.side===un?Ot(i.CULL_FACE):ut(i.CULL_FACE);let Y=N.side===je;_t&&(Y=!Y),nt(Y),N.blending===Qi&&N.transparent===!1?P(ii):P(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const K=N.stencilWrite;o.setTest(K),K&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Bt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function Et(N){N!==Bh?(ut(i.CULL_FACE),N!==w&&(N===dl?i.cullFace(i.BACK):N===zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),w=N}function ft(N){N!==U&&(G&&i.lineWidth(N),U=N)}function Bt(N,_t,Y){N?(ut(i.POLYGON_OFFSET_FILL),(D!==_t||F!==Y)&&(i.polygonOffset(_t,Y),D=_t,F=Y)):Ot(i.POLYGON_OFFSET_FILL)}function St(N){N?ut(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function T(N){N===void 0&&(N=i.TEXTURE0+q-1),ht!==N&&(i.activeTexture(N),ht=N)}function b(N,_t,Y){Y===void 0&&(ht===null?Y=i.TEXTURE0+q-1:Y=ht);let K=xt[Y];K===void 0&&(K={type:void 0,texture:void 0},xt[Y]=K),(K.type!==N||K.texture!==_t)&&(ht!==Y&&(i.activeTexture(Y),ht=Y),i.bindTexture(N,_t||Ct[N]),K.type=N,K.texture=_t)}function z(){const N=xt[ht];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Gt(N){ae.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ae.copy(N))}function At(N){Z.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function te(N,_t){let Y=c.get(_t);Y===void 0&&(Y=new WeakMap,c.set(_t,Y));let K=Y.get(N);K===void 0&&(K=i.getUniformBlockIndex(_t,N.name),Y.set(N,K))}function jt(N,_t){const K=c.get(_t).get(N);l.get(_t)!==K&&(i.uniformBlockBinding(_t,K,N.__bindingPointIndex),l.set(_t,K))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ht=null,xt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,x=null,v=null,C=null,A=null,R=new Jt(0,0,0),I=0,M=!1,y=null,w=null,U=null,D=null,F=null,ae.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Ot,bindFramebuffer:Ht,drawBuffers:kt,useProgram:ne,setBlending:P,setMaterial:Ut,setFlipSided:nt,setCullFace:Et,setLineWidth:ft,setPolygonOffset:Bt,setScissorTest:St,activeTexture:T,bindTexture:b,unbindTexture:z,compressedTexImage2D:j,compressedTexImage3D:tt,texImage2D:Tt,texImage3D:zt,updateUBOMapping:te,uniformBlockBinding:jt,texStorage2D:Kt,texStorage3D:st,texSubImage2D:$,texSubImage3D:Pt,compressedTexSubImage2D:mt,compressedTexSubImage3D:bt,scissor:Gt,viewport:At,reset:pe}}function cc(i,t,e,n){const s=Am(n);switch(e){case Xc:return i*t;case Yc:return i*t;case jc:return i*t*2;case Ho:return i*t/s.components*s.byteLength;case Wo:return i*t/s.components*s.byteLength;case $c:return i*t*2/s.components*s.byteLength;case Xo:return i*t*2/s.components*s.byteLength;case qc:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case qo:return i*t*4/s.components*s.byteLength;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Er:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:case ao:return Math.max(i,16)*Math.max(t,8)/4;case io:case ro:return Math.max(i,8)*Math.max(t,8)/2;case oo:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tr:case wo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zc:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ro:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Am(i){switch(i){case Yn:case Vc:return{byteLength:1,components:1};case Fs:case Hc:case Vs:return{byteLength:2,components:1};case Go:case Vo:return{byteLength:2,components:4};case Ti:case ko:case Pn:return{byteLength:4,components:1};case Wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Rm(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return f?new OffscreenCanvas(T,b):Ur("canvas")}function _(T,b,z){let j=1;const tt=St(T);if((tt.width>z||tt.height>z)&&(j=z/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const $=Math.floor(j*tt.width),Pt=Math.floor(j*tt.height);u===void 0&&(u=g($,Pt));const mt=b?g($,Pt):u;return mt.width=$,mt.height=Pt,mt.getContext("2d").drawImage(T,0,0,$,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+Pt+")."),mt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(T,b,z,j,tt=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=b;if(b===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),b===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),b===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),b===i.RGBA){const Pt=tt?jr:se.getTransfer(j);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=Pt===ue?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(T,b){let z;return T?b===null||b===Ti||b===as?z=i.DEPTH24_STENCIL8:b===Pn?z=i.DEPTH32F_STENCIL8:b===Fs&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ti||b===as?z=i.DEPTH_COMPONENT24:b===Pn?z=i.DEPTH_COMPONENT32F:b===Fs&&(z=i.DEPTH_COMPONENT16),z}function C(T,b){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==nn&&T.minFilter!==Cn?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function A(T){const b=T.target;b.removeEventListener("dispose",A),I(b),b.isVideoTexture&&h.delete(b)}function R(T){const b=T.target;b.removeEventListener("dispose",R),y(b)}function I(T){const b=n.get(T);if(b.__webglInit===void 0)return;const z=T.source,j=d.get(z);if(j){const tt=j[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&M(T),Object.keys(j).length===0&&d.delete(z)}n.remove(T)}function M(T){const b=n.get(T);i.deleteTexture(b.__webglTexture);const z=T.source,j=d.get(z);delete j[b.__cacheKey],a.memory.textures--}function y(T){const b=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let tt=0;tt<b.__webglFramebuffer[j].length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[j][tt]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=T.textures;for(let j=0,tt=z.length;j<tt;j++){const $=n.get(z[j]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(z[j])}n.remove(T)}let w=0;function U(){w=0}function D(){const T=w;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),w+=1,T}function F(T){const b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function q(T,b){const z=n.get(T);if(T.isVideoTexture&&ft(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,T,b);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function G(T,b){const z=n.get(T);if(T.version>0&&z.__version!==T.version){Z(z,T,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function J(T,b){const z=n.get(T);if(T.version>0&&z.__version!==T.version){Z(z,T,b);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function X(T,b){const z=n.get(T);if(T.version>0&&z.__version!==T.version){ot(z,T,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}const ht={[eo]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[no]:i.MIRRORED_REPEAT},xt={[nn]:i.NEAREST,[pu]:i.NEAREST_MIPMAP_NEAREST,[qs]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[ia]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},wt={[xu]:i.NEVER,[Eu]:i.ALWAYS,[vu]:i.LESS,[Jc]:i.LEQUAL,[Mu]:i.EQUAL,[bu]:i.GEQUAL,[yu]:i.GREATER,[Su]:i.NOTEQUAL};function Vt(T,b){if(b.type===Pn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Cn||b.magFilter===ia||b.magFilter===qs||b.magFilter===Ei||b.minFilter===Cn||b.minFilter===ia||b.minFilter===qs||b.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ht[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ht[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ht[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,xt[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,xt[b.minFilter]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,wt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===nn||b.minFilter!==qs&&b.minFilter!==Ei||b.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ae(T,b){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",A));const j=b.source;let tt=d.get(j);tt===void 0&&(tt={},d.set(j,tt));const $=F(b);if($!==T.__cacheKey){tt[$]===void 0&&(tt[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),tt[$].usedTimes++;const Pt=tt[T.__cacheKey];Pt!==void 0&&(tt[T.__cacheKey].usedTimes--,Pt.usedTimes===0&&M(b)),T.__cacheKey=$,T.__webglTexture=tt[$].texture}return z}function Z(T,b,z){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);const tt=ae(T,b),$=b.source;e.bindTexture(j,T.__webglTexture,i.TEXTURE0+z);const Pt=n.get($);if($.version!==Pt.__version||tt===!0){e.activeTexture(i.TEXTURE0+z);const mt=se.getPrimaries(se.workingColorSpace),bt=b.colorSpace===ni?null:se.getPrimaries(b.colorSpace),Kt=b.colorSpace===ni||mt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let st=_(b.image,!1,s.maxTextureSize);st=Bt(b,st);const Tt=r.convert(b.format,b.colorSpace),zt=r.convert(b.type);let Gt=x(b.internalFormat,Tt,zt,b.colorSpace,b.isVideoTexture);Vt(j,b);let At;const te=b.mipmaps,jt=b.isVideoTexture!==!0,pe=Pt.__version===void 0||tt===!0,N=$.dataReady,_t=C(b,st);if(b.isDepthTexture)Gt=v(b.format===os,b.type),pe&&(jt?e.texStorage2D(i.TEXTURE_2D,1,Gt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Gt,st.width,st.height,0,Tt,zt,null));else if(b.isDataTexture)if(te.length>0){jt&&pe&&e.texStorage2D(i.TEXTURE_2D,_t,Gt,te[0].width,te[0].height);for(let Y=0,K=te.length;Y<K;Y++)At=te[Y],jt?N&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,At.width,At.height,Tt,zt,At.data):e.texImage2D(i.TEXTURE_2D,Y,Gt,At.width,At.height,0,Tt,zt,At.data);b.generateMipmaps=!1}else jt?(pe&&e.texStorage2D(i.TEXTURE_2D,_t,Gt,st.width,st.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,Tt,zt,st.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,st.width,st.height,0,Tt,zt,st.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){jt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Gt,te[0].width,te[0].height,st.depth);for(let Y=0,K=te.length;Y<K;Y++)if(At=te[Y],b.format!==bn)if(Tt!==null)if(jt){if(N)if(b.layerUpdates.size>0){const yt=cc(At.width,At.height,b.format,b.type);for(const vt of b.layerUpdates){const Xt=At.data.subarray(vt*yt/At.data.BYTES_PER_ELEMENT,(vt+1)*yt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,vt,At.width,At.height,1,Tt,Xt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,At.width,At.height,st.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Gt,At.width,At.height,st.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,At.width,At.height,st.depth,Tt,zt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Gt,At.width,At.height,st.depth,0,Tt,zt,At.data)}else{jt&&pe&&e.texStorage2D(i.TEXTURE_2D,_t,Gt,te[0].width,te[0].height);for(let Y=0,K=te.length;Y<K;Y++)At=te[Y],b.format!==bn?Tt!==null?jt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Gt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?N&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,At.width,At.height,Tt,zt,At.data):e.texImage2D(i.TEXTURE_2D,Y,Gt,At.width,At.height,0,Tt,zt,At.data)}else if(b.isDataArrayTexture)if(jt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Gt,st.width,st.height,st.depth),N)if(b.layerUpdates.size>0){const Y=cc(st.width,st.height,b.format,b.type);for(const K of b.layerUpdates){const yt=st.data.subarray(K*Y/st.data.BYTES_PER_ELEMENT,(K+1)*Y/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,st.width,st.height,1,Tt,zt,yt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Tt,zt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,st.width,st.height,st.depth,0,Tt,zt,st.data);else if(b.isData3DTexture)jt?(pe&&e.texStorage3D(i.TEXTURE_3D,_t,Gt,st.width,st.height,st.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Tt,zt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,st.width,st.height,st.depth,0,Tt,zt,st.data);else if(b.isFramebufferTexture){if(pe)if(jt)e.texStorage2D(i.TEXTURE_2D,_t,Gt,st.width,st.height);else{let Y=st.width,K=st.height;for(let yt=0;yt<_t;yt++)e.texImage2D(i.TEXTURE_2D,yt,Gt,Y,K,0,Tt,zt,null),Y>>=1,K>>=1}}else if(te.length>0){if(jt&&pe){const Y=St(te[0]);e.texStorage2D(i.TEXTURE_2D,_t,Gt,Y.width,Y.height)}for(let Y=0,K=te.length;Y<K;Y++)At=te[Y],jt?N&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Tt,zt,At):e.texImage2D(i.TEXTURE_2D,Y,Gt,Tt,zt,At);b.generateMipmaps=!1}else if(jt){if(pe){const Y=St(st);e.texStorage2D(i.TEXTURE_2D,_t,Gt,Y.width,Y.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,zt,st)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Tt,zt,st);m(b)&&p(j),Pt.__version=$.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ot(T,b,z){if(b.image.length!==6)return;const j=ae(T,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);const $=n.get(tt);if(tt.version!==$.__version||j===!0){e.activeTexture(i.TEXTURE0+z);const Pt=se.getPrimaries(se.workingColorSpace),mt=b.colorSpace===ni?null:se.getPrimaries(b.colorSpace),bt=b.colorSpace===ni||Pt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Kt=b.isCompressedTexture||b.image[0].isCompressedTexture,st=b.image[0]&&b.image[0].isDataTexture,Tt=[];for(let K=0;K<6;K++)!Kt&&!st?Tt[K]=_(b.image[K],!0,s.maxCubemapSize):Tt[K]=st?b.image[K].image:b.image[K],Tt[K]=Bt(b,Tt[K]);const zt=Tt[0],Gt=r.convert(b.format,b.colorSpace),At=r.convert(b.type),te=x(b.internalFormat,Gt,At,b.colorSpace),jt=b.isVideoTexture!==!0,pe=$.__version===void 0||j===!0,N=tt.dataReady;let _t=C(b,zt);Vt(i.TEXTURE_CUBE_MAP,b);let Y;if(Kt){jt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,te,zt.width,zt.height);for(let K=0;K<6;K++){Y=Tt[K].mipmaps;for(let yt=0;yt<Y.length;yt++){const vt=Y[yt];b.format!==bn?Gt!==null?jt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,0,0,vt.width,vt.height,Gt,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,te,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,0,0,vt.width,vt.height,Gt,At,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,te,vt.width,vt.height,0,Gt,At,vt.data)}}}else{if(Y=b.mipmaps,jt&&pe){Y.length>0&&_t++;const K=St(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,te,K.width,K.height)}for(let K=0;K<6;K++)if(st){jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Tt[K].width,Tt[K].height,Gt,At,Tt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,te,Tt[K].width,Tt[K].height,0,Gt,At,Tt[K].data);for(let yt=0;yt<Y.length;yt++){const Xt=Y[yt].image[K].image;jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,0,0,Xt.width,Xt.height,Gt,At,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,te,Xt.width,Xt.height,0,Gt,At,Xt.data)}}else{jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Gt,At,Tt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,te,Gt,At,Tt[K]);for(let yt=0;yt<Y.length;yt++){const vt=Y[yt];jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,0,0,Gt,At,vt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,te,Gt,At,vt.image[K])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),$.__version=tt.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Ct(T,b,z,j,tt,$){const Pt=r.convert(z.format,z.colorSpace),mt=r.convert(z.type),bt=x(z.internalFormat,Pt,mt,z.colorSpace),Kt=n.get(b),st=n.get(z);if(st.__renderTarget=b,!Kt.__hasExternalTextures){const Tt=Math.max(1,b.width>>$),zt=Math.max(1,b.height>>$);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,bt,Tt,zt,b.depth,0,Pt,mt,null):e.texImage2D(tt,$,bt,Tt,zt,0,Pt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Et(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,tt,st.__webglTexture,0,nt(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,tt,st.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(T,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){const j=b.depthTexture,tt=j&&j.isDepthTexture?j.type:null,$=v(b.stencilBuffer,tt),Pt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=nt(b);Et(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,$,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,T)}else{const j=b.textures;for(let tt=0;tt<j.length;tt++){const $=j[tt],Pt=r.convert($.format,$.colorSpace),mt=r.convert($.type),bt=x($.internalFormat,Pt,mt,$.colorSpace),Kt=nt(b);z&&Et(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,bt,b.width,b.height):Et(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,bt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,bt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const tt=j.__webglTexture,$=nt(b);if(b.depthTexture.format===ts)Et(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(b.depthTexture.format===os)Et(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ht(T){const b=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=j}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ot(b.__webglFramebuffer,T)}else if(z){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),ut(b.__webglDepthbuffer[j],T,!1);else{const tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ut(b.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(T,b,z){const j=n.get(T);b!==void 0&&Ct(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ht(T)}function ne(T){const b=T.texture,z=n.get(T),j=n.get(b);T.addEventListener("dispose",R);const tt=T.textures,$=T.isWebGLCubeRenderTarget===!0,Pt=tt.length>1;if(Pt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,a.memory.textures++),$){z.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[mt]=[];for(let bt=0;bt<b.mipmaps.length;bt++)z.__webglFramebuffer[mt][bt]=i.createFramebuffer()}else z.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let mt=0;mt<b.mipmaps.length;mt++)z.__webglFramebuffer[mt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let mt=0,bt=tt.length;mt<bt;mt++){const Kt=n.get(tt[mt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Et(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let mt=0;mt<tt.length;mt++){const bt=tt[mt];z.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[mt]);const Kt=r.convert(bt.format,bt.colorSpace),st=r.convert(bt.type),Tt=x(bt.internalFormat,Kt,st,bt.colorSpace,T.isXRRenderTarget===!0),zt=nt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Tt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,z.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,b);for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)Ct(z.__webglFramebuffer[mt][bt],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,bt);else Ct(z.__webglFramebuffer[mt],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let mt=0,bt=tt.length;mt<bt;mt++){const Kt=tt[mt],st=n.get(Kt);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Vt(i.TEXTURE_2D,Kt),Ct(z.__webglFramebuffer,T,Kt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),m(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(mt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,j.__webglTexture),Vt(mt,b),b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)Ct(z.__webglFramebuffer[bt],T,b,i.COLOR_ATTACHMENT0,mt,bt);else Ct(z.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,mt,0);m(b)&&p(mt),e.unbindTexture()}T.depthBuffer&&Ht(T)}function Q(T){const b=T.textures;for(let z=0,j=b.length;z<j;z++){const tt=b[z];if(m(tt)){const $=S(T),Pt=n.get(tt).__webglTexture;e.bindTexture($,Pt),p($),e.unbindTexture()}}}const at=[],P=[];function Ut(T){if(T.samples>0){if(Et(T)===!1){const b=T.textures,z=T.width,j=T.height;let tt=i.COLOR_BUFFER_BIT;const $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(T),mt=b.length>1;if(mt)for(let bt=0;bt<b.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let bt=0;bt<b.length;bt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[bt]);const Kt=n.get(b[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,z,j,0,0,z,j,tt,i.NEAREST),l===!0&&(at.length=0,P.length=0,at.push(i.COLOR_ATTACHMENT0+bt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(at.push($),P.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let bt=0;bt<b.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[bt]);const Kt=n.get(b[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function nt(T){return Math.min(s.maxSamples,T.samples)}function Et(T){const b=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ft(T){const b=a.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function Bt(T,b){const z=T.colorSpace,j=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==us&&z!==ni&&(se.getTransfer(z)===ue?(j!==bn||tt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function St(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=J,this.setTextureCube=X,this.rebindTextures=kt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Et}function Cm(i,t){function e(n,s=ni){let r;const a=se.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===ko)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Vs)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===bn)return i.RGBA;if(n===Yc)return i.LUMINANCE;if(n===jc)return i.LUMINANCE_ALPHA;if(n===ts)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===Ho)return i.RED;if(n===Wo)return i.RED_INTEGER;if(n===$c)return i.RG;if(n===Xo)return i.RG_INTEGER;if(n===qo)return i.RGBA_INTEGER;if(n===Sr||n===br||n===Er||n===wr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oo||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oo||n===lo)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===co)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===Mo||n===yo||n===So||n===bo||n===Eo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ho)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===po)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===So)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tr||n===wo||n===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tr)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===Ao||n===Ro||n===Co)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Pm extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class it extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lm={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new it;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Im=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dm=`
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

}`;class Um{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new He,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ai({vertexShader:Im,fragmentShader:Dm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nm extends fs{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new Um,m=e.getContextAttributes();let p=null,S=null;const x=[],v=[],C=new ct;let A=null;const R=new tn;R.viewport=new fe;const I=new tn;I.viewport=new fe;const M=[R,I],y=new Pm;let w=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ot=x[Z];return ot===void 0&&(ot=new Da,x[Z]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Z){let ot=x[Z];return ot===void 0&&(ot=new Da,x[Z]=ot),ot.getGripSpace()},this.getHand=function(Z){let ot=x[Z];return ot===void 0&&(ot=new Da,x[Z]=ot),ot.getHandSpace()};function D(Z){const ot=v.indexOf(Z.inputSource);if(ot===-1)return;const Ct=x[ot];Ct!==void 0&&(Ct.update(Z.inputSource,Z.frame,c||a),Ct.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",q);for(let Z=0;Z<x.length;Z++){const ot=v[Z];ot!==null&&(v[Z]=null,x[Z].disconnect(ot))}w=null,U=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,ae.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ai(f.framebufferWidth,f.framebufferHeight,{format:bn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,Ct=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?os:ts,Ct=m.stencil?as:Ti);const Ot={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Ai(d.textureWidth,d.textureHeight,{format:bn,type:Yn,depthTexture:new hh(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(Z){for(let ot=0;ot<Z.removed.length;ot++){const Ct=Z.removed[ot],ut=v.indexOf(Ct);ut>=0&&(v[ut]=null,x[ut].disconnect(Ct))}for(let ot=0;ot<Z.added.length;ot++){const Ct=Z.added[ot];let ut=v.indexOf(Ct);if(ut===-1){for(let Ht=0;Ht<x.length;Ht++)if(Ht>=v.length){v.push(Ct),ut=Ht;break}else if(v[Ht]===null){v[Ht]=Ct,ut=Ht;break}if(ut===-1)break}const Ot=x[ut];Ot&&Ot.connect(Ct)}}const G=new L,J=new L;function X(Z,ot,Ct){G.setFromMatrixPosition(ot.matrixWorld),J.setFromMatrixPosition(Ct.matrixWorld);const ut=G.distanceTo(J),Ot=ot.projectionMatrix.elements,Ht=Ct.projectionMatrix.elements,kt=Ot[14]/(Ot[10]-1),ne=Ot[14]/(Ot[10]+1),Q=(Ot[9]+1)/Ot[5],at=(Ot[9]-1)/Ot[5],P=(Ot[8]-1)/Ot[0],Ut=(Ht[8]+1)/Ht[0],nt=kt*P,Et=kt*Ut,ft=ut/(-P+Ut),Bt=ft*-P;if(ot.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Bt),Z.translateZ(ft),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ot[10]===-1)Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const St=kt+ft,T=ne+ft,b=nt-Bt,z=Et+(ut-Bt),j=Q*ne/T*St,tt=at*ne/T*St;Z.projectionMatrix.makePerspective(b,z,j,tt,St,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ht(Z,ot){ot===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ot.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ot=Z.near,Ct=Z.far;_.texture!==null&&(_.depthNear>0&&(ot=_.depthNear),_.depthFar>0&&(Ct=_.depthFar)),y.near=I.near=R.near=ot,y.far=I.far=R.far=Ct,(w!==y.near||U!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),w=y.near,U=y.far),R.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,y.layers.mask=R.layers.mask|I.layers.mask;const ut=Z.parent,Ot=y.cameras;ht(y,ut);for(let Ht=0;Ht<Ot.length;Ht++)ht(Ot[Ht],ut);Ot.length===2?X(y,R,I):y.projectionMatrix.copy(R.projectionMatrix),xt(Z,y,ut)};function xt(Z,ot,Ct){Ct===null?Z.matrix.copy(ot.matrixWorld):(Z.matrix.copy(Ct.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ot.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Po*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let wt=null;function Vt(Z,ot){if(h=ot.getViewerPose(c||a),g=ot,h!==null){const Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let ut=!1;Ct.length!==y.cameras.length&&(y.cameras.length=0,ut=!0);for(let Ht=0;Ht<Ct.length;Ht++){const kt=Ct[Ht];let ne=null;if(f!==null)ne=f.getViewport(kt);else{const at=u.getViewSubImage(d,kt);ne=at.viewport,Ht===0&&(t.setRenderTargetTextures(S,at.colorTexture,d.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(S))}let Q=M[Ht];Q===void 0&&(Q=new tn,Q.layers.enable(Ht),Q.viewport=new fe,M[Ht]=Q),Q.matrix.fromArray(kt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(kt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ne.x,ne.y,ne.width,ne.height),Ht===0&&(y.matrix.copy(Q.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ut===!0&&y.cameras.push(Q)}const Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){const Ht=u.getDepthInformation(Ct[0]);Ht&&Ht.isValid&&Ht.texture&&_.init(t,Ht,s.renderState)}}for(let Ct=0;Ct<x.length;Ct++){const ut=v[Ct],Ot=x[Ct];ut!==null&&Ot!==void 0&&Ot.update(ut,ot,c||a)}wt&&wt(Z,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}const ae=new lh;ae.setAnimationLoop(Vt),this.setAnimationLoop=function(Z){wt=Z},this.dispose=function(){}}}const pi=new ze,Fm=new ee;function Om(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,rh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),x=S.envMap,v=S.envMapRotation;x&&(m.envMap.value=x,pi.copy(v),pi.x*=-1,pi.y*=-1,pi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),m.envMapRotation.value.setFromMatrix4(Fm.makeRotationFromEuler(pi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bm(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){const v=x.program;n.uniformBlockBinding(S,v)}function c(S,x){let v=s[S.id];v===void 0&&(g(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",m));const C=x.program;n.updateUBOMapping(S,C);const A=t.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function h(S){const x=u();S.__bindingPointIndex=x;const v=i.createBuffer(),C=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const x=s[S.id],v=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,R=v.length;A<R;A++){const I=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,y=I.length;M<y;M++){const w=I[M];if(f(w,A,M,C)===!0){const U=w.__offset,D=Array.isArray(w.value)?w.value:[w.value];let F=0;for(let q=0;q<D.length;q++){const G=D[q],J=_(G);typeof G=="number"||typeof G=="boolean"?(w.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,U+F,w.__data)):G.isMatrix3?(w.__data[0]=G.elements[0],w.__data[1]=G.elements[1],w.__data[2]=G.elements[2],w.__data[3]=0,w.__data[4]=G.elements[3],w.__data[5]=G.elements[4],w.__data[6]=G.elements[5],w.__data[7]=0,w.__data[8]=G.elements[6],w.__data[9]=G.elements[7],w.__data[10]=G.elements[8],w.__data[11]=0):(G.toArray(w.__data,F),F+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,x,v,C){const A=S.value,R=x+"_"+v;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{const I=C[R];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return C[R]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(S){const x=S.uniforms;let v=0;const C=16;for(let R=0,I=x.length;R<I;R++){const M=Array.isArray(x[R])?x[R]:[x[R]];for(let y=0,w=M.length;y<w;y++){const U=M[y],D=Array.isArray(U.value)?U.value:[U.value];for(let F=0,q=D.length;F<q;F++){const G=D[F],J=_(G),X=v%C,ht=X%J.boundary,xt=X+ht;v+=ht,xt!==0&&C-xt<J.storage&&(v+=C-xt),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=J.storage}}}const A=v%C;return A>0&&(v+=C-A),S.__size=v,S.__cache={},this}function _(S){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function m(S){const x=S.target;x.removeEventListener("dispose",m);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class zm{constructor(t={}){const{canvas:e=Tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const S=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=si,this.toneMappingExposure=1;const v=this;let C=!1,A=0,R=0,I=null,M=-1,y=null;const w=new fe,U=new fe;let D=null;const F=new Jt(0);let q=0,G=e.width,J=e.height,X=1,ht=null,xt=null;const wt=new fe(0,0,G,J),Vt=new fe(0,0,G,J);let ae=!1;const Z=new $o;let ot=!1,Ct=!1;const ut=new ee,Ot=new ee,Ht=new L,kt=new fe,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function at(){return I===null?X:1}let P=n;function Ut(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bo}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),P===null){const O="webgl2";if(P=Ut(O,E),P===null)throw Ut(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let nt,Et,ft,Bt,St,T,b,z,j,tt,$,Pt,mt,bt,Kt,st,Tt,zt,Gt,At,te,jt,pe,N;function _t(){nt=new Wp(P),nt.init(),jt=new Cm(P,nt),Et=new Bp(P,nt,t,jt),ft=new Tm(P,nt),Et.reverseDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),Bt=new Yp(P),St=new um,T=new Rm(P,nt,ft,St,Et,jt,Bt),b=new kp(v),z=new Hp(v),j=new Qu(P),pe=new Fp(P,j),tt=new Xp(P,j,Bt,pe),$=new $p(P,tt,j,Bt),Gt=new jp(P,Et,T),st=new zp(St),Pt=new hm(v,b,z,nt,Et,pe,st),mt=new Om(v,St),bt=new dm,Kt=new vm(nt),zt=new Np(v,b,z,ft,$,f,l),Tt=new Em(v,$,Et),N=new Bm(P,Bt,Et,ft),At=new Op(P,nt,Bt),te=new qp(P,nt,Bt),Bt.programs=Pt.programs,v.capabilities=Et,v.extensions=nt,v.properties=St,v.renderLists=bt,v.shadowMap=Tt,v.state=ft,v.info=Bt}_t();const Y=new Nm(v,P);this.xr=Y,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(G,J,!1))},this.getSize=function(E){return E.set(G,J)},this.setSize=function(E,O,H=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,J=O,e.width=Math.floor(E*X),e.height=Math.floor(O*X),H===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(G*X,J*X).floor()},this.setDrawingBufferSize=function(E,O,H){G=E,J=O,X=H,e.width=Math.floor(E*H),e.height=Math.floor(O*H),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(wt)},this.setViewport=function(E,O,H,W){E.isVector4?wt.set(E.x,E.y,E.z,E.w):wt.set(E,O,H,W),ft.viewport(w.copy(wt).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(Vt)},this.setScissor=function(E,O,H,W){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,O,H,W),ft.scissor(U.copy(Vt).multiplyScalar(X).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(E){ft.setScissorTest(ae=E)},this.setOpaqueSort=function(E){ht=E},this.setTransparentSort=function(E){xt=E},this.getClearColor=function(E){return E.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(E=!0,O=!0,H=!0){let W=0;if(E){let B=!1;if(I!==null){const lt=I.texture.format;B=lt===qo||lt===Xo||lt===Wo}if(B){const lt=I.texture.type,Mt=lt===Yn||lt===Ti||lt===Fs||lt===as||lt===Go||lt===Vo,Lt=zt.getClearColor(),It=zt.getClearAlpha(),Wt=Lt.r,qt=Lt.g,Dt=Lt.b;Mt?(g[0]=Wt,g[1]=qt,g[2]=Dt,g[3]=It,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Wt,_[1]=qt,_[2]=Dt,_[3]=It,P.clearBufferiv(P.COLOR,0,_))}else W|=P.COLOR_BUFFER_BIT}O&&(W|=P.DEPTH_BUFFER_BIT),H&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),bt.dispose(),Kt.dispose(),St.dispose(),b.dispose(),z.dispose(),$.dispose(),pe.dispose(),N.dispose(),Pt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",rl),Y.removeEventListener("sessionend",al),li.stop()};function K(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=Bt.autoReset,O=Tt.enabled,H=Tt.autoUpdate,W=Tt.needsUpdate,B=Tt.type;_t(),Bt.autoReset=E,Tt.enabled=O,Tt.autoUpdate=H,Tt.needsUpdate=W,Tt.type=B}function vt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xt(E){const O=E.target;O.removeEventListener("dispose",Xt),be(O)}function be(E){Ne(E),St.remove(E)}function Ne(E){const O=St.get(E).programs;O!==void 0&&(O.forEach(function(H){Pt.releaseProgram(H)}),E.isShaderMaterial&&Pt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,H,W,B,lt){O===null&&(O=ne);const Mt=B.isMesh&&B.matrixWorld.determinant()<0,Lt=Dh(E,O,H,W,B);ft.setMaterial(W,Mt);let It=H.index,Wt=1;if(W.wireframe===!0){if(It=tt.getWireframeAttribute(H),It===void 0)return;Wt=2}const qt=H.drawRange,Dt=H.attributes.position;let re=qt.start*Wt,me=(qt.start+qt.count)*Wt;lt!==null&&(re=Math.max(re,lt.start*Wt),me=Math.min(me,(lt.start+lt.count)*Wt)),It!==null?(re=Math.max(re,0),me=Math.min(me,It.count)):Dt!=null&&(re=Math.max(re,0),me=Math.min(me,Dt.count));const xe=me-re;if(xe<0||xe===1/0)return;pe.setup(B,W,Lt,H,It);let We,oe=At;if(It!==null&&(We=j.get(It),oe=te,oe.setIndex(We)),B.isMesh)W.wireframe===!0?(ft.setLineWidth(W.wireframeLinewidth*at()),oe.setMode(P.LINES)):oe.setMode(P.TRIANGLES);else if(B.isLine){let Nt=W.linewidth;Nt===void 0&&(Nt=1),ft.setLineWidth(Nt*at()),B.isLineSegments?oe.setMode(P.LINES):B.isLineLoop?oe.setMode(P.LINE_LOOP):oe.setMode(P.LINE_STRIP)}else B.isPoints?oe.setMode(P.POINTS):B.isSprite&&oe.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)oe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))oe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Nt=B._multiDrawStarts,Nn=B._multiDrawCounts,le=B._multiDrawCount,gn=It?j.get(It).bytesPerElement:1,Ii=St.get(W).currentProgram.getUniforms();for(let Ze=0;Ze<le;Ze++)Ii.setValue(P,"_gl_DrawID",Ze),oe.render(Nt[Ze]/gn,Nn[Ze])}else if(B.isInstancedMesh)oe.renderInstances(re,xe,B.count);else if(H.isInstancedBufferGeometry){const Nt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Nn=Math.min(H.instanceCount,Nt);oe.renderInstances(re,xe,Nn)}else oe.render(re,xe)};function ce(E,O,H){E.transparent===!0&&E.side===un&&E.forceSinglePass===!1?(E.side=je,E.needsUpdate=!0,Xs(E,O,H),E.side=In,E.needsUpdate=!0,Xs(E,O,H),E.side=un):Xs(E,O,H)}this.compile=function(E,O,H=null){H===null&&(H=E),p=Kt.get(H),p.init(O),x.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==H&&E.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const W=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const lt=B.material;if(lt)if(Array.isArray(lt))for(let Mt=0;Mt<lt.length;Mt++){const Lt=lt[Mt];ce(Lt,H,B),W.add(Lt)}else ce(lt,H,B),W.add(lt)}),x.pop(),p=null,W},this.compileAsync=function(E,O,H=null){const W=this.compile(E,O,H);return new Promise(B=>{function lt(){if(W.forEach(function(Mt){St.get(Mt).currentProgram.isReady()&&W.delete(Mt)}),W.size===0){B(E);return}setTimeout(lt,10)}nt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let mn=null;function Un(E){mn&&mn(E)}function rl(){li.stop()}function al(){li.start()}const li=new lh;li.setAnimationLoop(Un),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(E){mn=E,Y.setAnimationLoop(E),E===null?li.stop():li.start()},Y.addEventListener("sessionstart",rl),Y.addEventListener("sessionend",al),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,O,I),p=Kt.get(E,x.length),p.init(O),x.push(p),Ot.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Z.setFromProjectionMatrix(Ot),Ct=this.localClippingEnabled,ot=st.init(this.clippingPlanes,Ct),m=bt.get(E,S.length),m.init(),S.push(m),Y.enabled===!0&&Y.isPresenting===!0){const lt=v.xr.getDepthSensingMesh();lt!==null&&ea(lt,O,-1/0,v.sortObjects)}ea(E,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ht,xt),Q=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Q&&zt.addToRenderList(m,E),this.info.render.frame++,ot===!0&&st.beginShadows();const H=p.state.shadowsArray;Tt.render(H,E,O),ot===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){const lt=O.cameras;if(B.length>0)for(let Mt=0,Lt=lt.length;Mt<Lt;Mt++){const It=lt[Mt];ll(W,B,E,It)}Q&&zt.render(E);for(let Mt=0,Lt=lt.length;Mt<Lt;Mt++){const It=lt[Mt];ol(m,E,It,It.viewport)}}else B.length>0&&ll(W,B,E,O),Q&&zt.render(E),ol(m,E,O);I!==null&&(T.updateMultisampleRenderTarget(I),T.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(v,E,O),pe.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],ot===!0&&st.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ea(E,O,H,W){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){W&&kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ot);const Mt=$.update(E),Lt=E.material;Lt.visible&&m.push(E,Mt,Lt,H,kt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){const Mt=$.update(E),Lt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),kt.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),kt.copy(Mt.boundingSphere.center)),kt.applyMatrix4(E.matrixWorld).applyMatrix4(Ot)),Array.isArray(Lt)){const It=Mt.groups;for(let Wt=0,qt=It.length;Wt<qt;Wt++){const Dt=It[Wt],re=Lt[Dt.materialIndex];re&&re.visible&&m.push(E,Mt,re,H,kt.z,Dt)}}else Lt.visible&&m.push(E,Mt,Lt,H,kt.z,null)}}const lt=E.children;for(let Mt=0,Lt=lt.length;Mt<Lt;Mt++)ea(lt[Mt],O,H,W)}function ol(E,O,H,W){const B=E.opaque,lt=E.transmissive,Mt=E.transparent;p.setupLightsView(H),ot===!0&&st.setGlobalState(v.clippingPlanes,H),W&&ft.viewport(w.copy(W)),B.length>0&&Ws(B,O,H),lt.length>0&&Ws(lt,O,H),Mt.length>0&&Ws(Mt,O,H),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function ll(E,O,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Ai(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Vs:Yn,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const lt=p.state.transmissionRenderTarget[W.id],Mt=W.viewport||w;lt.setSize(Mt.z,Mt.w);const Lt=v.getRenderTarget();v.setRenderTarget(lt),v.getClearColor(F),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),Q&&zt.render(H);const It=v.toneMapping;v.toneMapping=si;const Wt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),ot===!0&&st.setGlobalState(v.clippingPlanes,W),Ws(E,H,W),T.updateMultisampleRenderTarget(lt),T.updateRenderTargetMipmap(lt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Dt=0,re=O.length;Dt<re;Dt++){const me=O[Dt],xe=me.object,We=me.geometry,oe=me.material,Nt=me.group;if(oe.side===un&&xe.layers.test(W.layers)){const Nn=oe.side;oe.side=je,oe.needsUpdate=!0,cl(xe,H,W,We,oe,Nt),oe.side=Nn,oe.needsUpdate=!0,qt=!0}}qt===!0&&(T.updateMultisampleRenderTarget(lt),T.updateRenderTargetMipmap(lt))}v.setRenderTarget(Lt),v.setClearColor(F,q),Wt!==void 0&&(W.viewport=Wt),v.toneMapping=It}function Ws(E,O,H){const W=O.isScene===!0?O.overrideMaterial:null;for(let B=0,lt=E.length;B<lt;B++){const Mt=E[B],Lt=Mt.object,It=Mt.geometry,Wt=W===null?Mt.material:W,qt=Mt.group;Lt.layers.test(H.layers)&&cl(Lt,O,H,It,Wt,qt)}}function cl(E,O,H,W,B,lt){E.onBeforeRender(v,O,H,W,B,lt),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(v,O,H,W,E,lt),B.transparent===!0&&B.side===un&&B.forceSinglePass===!1?(B.side=je,B.needsUpdate=!0,v.renderBufferDirect(H,O,W,B,E,lt),B.side=In,B.needsUpdate=!0,v.renderBufferDirect(H,O,W,B,E,lt),B.side=un):v.renderBufferDirect(H,O,W,B,E,lt),E.onAfterRender(v,O,H,W,B,lt)}function Xs(E,O,H){O.isScene!==!0&&(O=ne);const W=St.get(E),B=p.state.lights,lt=p.state.shadowsArray,Mt=B.state.version,Lt=Pt.getParameters(E,B.state,lt,O,H),It=Pt.getProgramCacheKey(Lt);let Wt=W.programs;W.environment=E.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(E.isMeshStandardMaterial?z:b).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",Xt),Wt=new Map,W.programs=Wt);let qt=Wt.get(It);if(qt!==void 0){if(W.currentProgram===qt&&W.lightsStateVersion===Mt)return ul(E,Lt),qt}else Lt.uniforms=Pt.getUniforms(E),E.onBeforeCompile(Lt,v),qt=Pt.acquireProgram(Lt,It),Wt.set(It,qt),W.uniforms=Lt.uniforms;const Dt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=st.uniform),ul(E,Lt),W.needsLights=Nh(E),W.lightsStateVersion=Mt,W.needsLights&&(Dt.ambientLightColor.value=B.state.ambient,Dt.lightProbe.value=B.state.probe,Dt.directionalLights.value=B.state.directional,Dt.directionalLightShadows.value=B.state.directionalShadow,Dt.spotLights.value=B.state.spot,Dt.spotLightShadows.value=B.state.spotShadow,Dt.rectAreaLights.value=B.state.rectArea,Dt.ltc_1.value=B.state.rectAreaLTC1,Dt.ltc_2.value=B.state.rectAreaLTC2,Dt.pointLights.value=B.state.point,Dt.pointLightShadows.value=B.state.pointShadow,Dt.hemisphereLights.value=B.state.hemi,Dt.directionalShadowMap.value=B.state.directionalShadowMap,Dt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Dt.spotShadowMap.value=B.state.spotShadowMap,Dt.spotLightMatrix.value=B.state.spotLightMatrix,Dt.spotLightMap.value=B.state.spotLightMap,Dt.pointShadowMap.value=B.state.pointShadowMap,Dt.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=qt,W.uniformsList=null,qt}function hl(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=Ar.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function ul(E,O){const H=St.get(E);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function Dh(E,O,H,W,B){O.isScene!==!0&&(O=ne),T.resetTextureUnits();const lt=O.fog,Mt=W.isMeshStandardMaterial?O.environment:null,Lt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:us,It=(W.isMeshStandardMaterial?z:b).get(W.envMap||Mt),Wt=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,qt=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Dt=!!H.morphAttributes.position,re=!!H.morphAttributes.normal,me=!!H.morphAttributes.color;let xe=si;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xe=v.toneMapping);const We=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,oe=We!==void 0?We.length:0,Nt=St.get(W),Nn=p.state.lights;if(ot===!0&&(Ct===!0||E!==y)){const rn=E===y&&W.id===M;st.setState(W,E,rn)}let le=!1;W.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Nn.state.version||Nt.outputColorSpace!==Lt||B.isBatchedMesh&&Nt.batching===!1||!B.isBatchedMesh&&Nt.batching===!0||B.isBatchedMesh&&Nt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Nt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Nt.instancing===!1||!B.isInstancedMesh&&Nt.instancing===!0||B.isSkinnedMesh&&Nt.skinning===!1||!B.isSkinnedMesh&&Nt.skinning===!0||B.isInstancedMesh&&Nt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Nt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Nt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Nt.instancingMorph===!1&&B.morphTexture!==null||Nt.envMap!==It||W.fog===!0&&Nt.fog!==lt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==st.numPlanes||Nt.numIntersection!==st.numIntersection)||Nt.vertexAlphas!==Wt||Nt.vertexTangents!==qt||Nt.morphTargets!==Dt||Nt.morphNormals!==re||Nt.morphColors!==me||Nt.toneMapping!==xe||Nt.morphTargetsCount!==oe)&&(le=!0):(le=!0,Nt.__version=W.version);let gn=Nt.currentProgram;le===!0&&(gn=Xs(W,O,B));let Ii=!1,Ze=!1,gs=!1;const ve=gn.getUniforms(),wn=Nt.uniforms;if(ft.useProgram(gn.program)&&(Ii=!0,Ze=!0,gs=!0),W.id!==M&&(M=W.id,Ze=!0),Ii||y!==E){ft.buffers.depth.getReversed()?(ut.copy(E.projectionMatrix),Ru(ut),Cu(ut),ve.setValue(P,"projectionMatrix",ut)):ve.setValue(P,"projectionMatrix",E.projectionMatrix),ve.setValue(P,"viewMatrix",E.matrixWorldInverse);const jn=ve.map.cameraPosition;jn!==void 0&&jn.setValue(P,Ht.setFromMatrixPosition(E.matrixWorld)),Et.logarithmicDepthBuffer&&ve.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Ze=!0,gs=!0)}if(B.isSkinnedMesh){ve.setOptional(P,B,"bindMatrix"),ve.setOptional(P,B,"bindMatrixInverse");const rn=B.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),ve.setValue(P,"boneTexture",rn.boneTexture,T))}B.isBatchedMesh&&(ve.setOptional(P,B,"batchingTexture"),ve.setValue(P,"batchingTexture",B._matricesTexture,T),ve.setOptional(P,B,"batchingIdTexture"),ve.setValue(P,"batchingIdTexture",B._indirectTexture,T),ve.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&ve.setValue(P,"batchingColorTexture",B._colorsTexture,T));const _s=H.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&Gt.update(B,H,gn),(Ze||Nt.receiveShadow!==B.receiveShadow)&&(Nt.receiveShadow=B.receiveShadow,ve.setValue(P,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(wn.envMap.value=It,wn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(wn.envMapIntensity.value=O.environmentIntensity),Ze&&(ve.setValue(P,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&Uh(wn,gs),lt&&W.fog===!0&&mt.refreshFogUniforms(wn,lt),mt.refreshMaterialUniforms(wn,W,X,J,p.state.transmissionRenderTarget[E.id]),Ar.upload(P,hl(Nt),wn,T)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ar.upload(P,hl(Nt),wn,T),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(P,"center",B.center),ve.setValue(P,"modelViewMatrix",B.modelViewMatrix),ve.setValue(P,"normalMatrix",B.normalMatrix),ve.setValue(P,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const rn=W.uniformsGroups;for(let jn=0,$n=rn.length;jn<$n;jn++){const fl=rn[jn];N.update(fl,gn),N.bind(fl,gn)}}return gn}function Uh(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Nh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,O,H){St.get(E.texture).__webglTexture=O,St.get(E.depthTexture).__webglTexture=H;const W=St.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=H===void 0,W.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){const H=St.get(E);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,H=0){I=E,A=O,R=H;let W=!0,B=null,lt=!1,Mt=!1;if(E){const It=St.get(E);if(It.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(It.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(It.__hasExternalTextures)T.rebindTextures(E,St.get(E.texture).__webglTexture,St.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Dt=E.depthTexture;if(It.__boundDepthTexture!==Dt){if(Dt!==null&&St.has(Dt)&&(E.width!==Dt.image.width||E.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const Wt=E.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Mt=!0);const qt=St.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[O])?B=qt[O][H]:B=qt[O],lt=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?B=St.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?B=qt[H]:B=qt,w.copy(E.viewport),U.copy(E.scissor),D=E.scissorTest}else w.copy(wt).multiplyScalar(X).floor(),U.copy(Vt).multiplyScalar(X).floor(),D=ae;if(ft.bindFramebuffer(P.FRAMEBUFFER,B)&&W&&ft.drawBuffers(E,B),ft.viewport(w),ft.scissor(U),ft.setScissorTest(D),lt){const It=St.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,It.__webglTexture,H)}else if(Mt){const It=St.get(E.texture),Wt=O||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,It.__webglTexture,H||0,Wt)}M=-1},this.readRenderTargetPixels=function(E,O,H,W,B,lt,Mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Lt=Lt[Mt]),Lt){ft.bindFramebuffer(P.FRAMEBUFFER,Lt);try{const It=E.texture,Wt=It.format,qt=It.type;if(!Et.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-W&&H>=0&&H<=E.height-B&&P.readPixels(O,H,W,B,jt.convert(Wt),jt.convert(qt),lt)}finally{const It=I!==null?St.get(I).__webglFramebuffer:null;ft.bindFramebuffer(P.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(E,O,H,W,B,lt,Mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Lt=Lt[Mt]),Lt){const It=E.texture,Wt=It.format,qt=It.type;if(!Et.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-W&&H>=0&&H<=E.height-B){ft.bindFramebuffer(P.FRAMEBUFFER,Lt);const Dt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Dt),P.bufferData(P.PIXEL_PACK_BUFFER,lt.byteLength,P.STREAM_READ),P.readPixels(O,H,W,B,jt.convert(Wt),jt.convert(qt),0);const re=I!==null?St.get(I).__webglFramebuffer:null;ft.bindFramebuffer(P.FRAMEBUFFER,re);const me=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Au(P,me,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Dt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,lt),P.deleteBuffer(Dt),P.deleteSync(me),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,H=0){E.isTexture!==!0&&(Cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);const W=Math.pow(2,-H),B=Math.floor(E.image.width*W),lt=Math.floor(E.image.height*W),Mt=O!==null?O.x:0,Lt=O!==null?O.y:0;T.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,Mt,Lt,B,lt),ft.unbindTexture()},this.copyTextureToTexture=function(E,O,H=null,W=null,B=0){E.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],O=arguments[2],B=arguments[3]||0,H=null);let lt,Mt,Lt,It,Wt,qt,Dt,re,me;const xe=E.isCompressedTexture?E.mipmaps[B]:E.image;H!==null?(lt=H.max.x-H.min.x,Mt=H.max.y-H.min.y,Lt=H.isBox3?H.max.z-H.min.z:1,It=H.min.x,Wt=H.min.y,qt=H.isBox3?H.min.z:0):(lt=xe.width,Mt=xe.height,Lt=xe.depth||1,It=0,Wt=0,qt=0),W!==null?(Dt=W.x,re=W.y,me=W.z):(Dt=0,re=0,me=0);const We=jt.convert(O.format),oe=jt.convert(O.type);let Nt;O.isData3DTexture?(T.setTexture3D(O,0),Nt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(T.setTexture2DArray(O,0),Nt=P.TEXTURE_2D_ARRAY):(T.setTexture2D(O,0),Nt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);const Nn=P.getParameter(P.UNPACK_ROW_LENGTH),le=P.getParameter(P.UNPACK_IMAGE_HEIGHT),gn=P.getParameter(P.UNPACK_SKIP_PIXELS),Ii=P.getParameter(P.UNPACK_SKIP_ROWS),Ze=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,xe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,It),P.pixelStorei(P.UNPACK_SKIP_ROWS,Wt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,qt);const gs=E.isDataArrayTexture||E.isData3DTexture,ve=O.isDataArrayTexture||O.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const wn=St.get(E),_s=St.get(O),rn=St.get(wn.__renderTarget),jn=St.get(_s.__renderTarget);ft.bindFramebuffer(P.READ_FRAMEBUFFER,rn.__webglFramebuffer),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let $n=0;$n<Lt;$n++)gs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.get(E).__webglTexture,B,qt+$n),E.isDepthTexture?(ve&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.get(O).__webglTexture,B,me+$n),P.blitFramebuffer(It,Wt,lt,Mt,Dt,re,lt,Mt,P.DEPTH_BUFFER_BIT,P.NEAREST)):ve?P.copyTexSubImage3D(Nt,B,Dt,re,me+$n,It,Wt,lt,Mt):P.copyTexSubImage2D(Nt,B,Dt,re,me+$n,It,Wt,lt,Mt);ft.bindFramebuffer(P.READ_FRAMEBUFFER,null),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ve?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Nt,B,Dt,re,me,lt,Mt,Lt,We,oe,xe.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Nt,B,Dt,re,me,lt,Mt,Lt,We,xe.data):P.texSubImage3D(Nt,B,Dt,re,me,lt,Mt,Lt,We,oe,xe):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,B,Dt,re,lt,Mt,We,oe,xe.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,B,Dt,re,xe.width,xe.height,We,xe.data):P.texSubImage2D(P.TEXTURE_2D,B,Dt,re,lt,Mt,We,oe,xe);P.pixelStorei(P.UNPACK_ROW_LENGTH,Nn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,le),P.pixelStorei(P.UNPACK_SKIP_PIXELS,gn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ii),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ze),B===0&&O.generateMipmaps&&P.generateMipmap(Nt),ft.unbindTexture()},this.copyTextureToTexture3D=function(E,O,H=null,W=null,B=0){return E.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,W=arguments[1]||null,E=arguments[2],O=arguments[3],B=arguments[4]||0),Cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,H,W,B)},this.initRenderTarget=function(E){St.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),ft.unbindTexture()},this.resetState=function(){A=0,R=0,I=null,ft.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}class Jo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new Jo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class km extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ze,this.environmentIntensity=1,this.environmentRotation=new ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Gm extends He{constructor(t=null,e=1,n=1,s,r,a,o,l,c=nn,h=nn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hc extends _e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Yi=new ee,uc=new ee,dr=[],fc=new Ci,Vm=new ee,Es=new he,ws=new Pi;class dc extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),fc.copy(t.boundingBox).applyMatrix4(Yi),this.boundingBox.union(fc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),ws.copy(t.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),t.ray.intersectsSphere(ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yi),uc.multiplyMatrices(n,Yi),Es.matrixWorld=uc,Es.raycast(t,dr);for(let a=0,o=dr.length;a<o;a++){const l=dr[a];l.instanceId=r,l.object=this,e.push(l)}dr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new hc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gm(new Float32Array(s*this.count),s,this.count,Ho,Pn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class mh extends oi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Nr=new L,Fr=new L,pc=new ee,Ts=new jo,pr=new Pi,Ua=new L,mc=new L;class Hm extends Ae{constructor(t=new ye,e=new mh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Nr.fromBufferAttribute(e,s-1),Fr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Nr.distanceTo(Fr);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(s),pr.radius+=r,t.ray.intersectsSphere(pr)===!1)return;pc.copy(s).invert(),Ts.copy(t.ray).applyMatrix4(pc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),S=h.getX(_+1),x=mr(this,t,Ts,l,p,S);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=mr(this,t,Ts,l,_,m);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const p=mr(this,t,Ts,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=mr(this,t,Ts,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function mr(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(Nr.fromBufferAttribute(a,s),Fr.fromBufferAttribute(a,r),e.distanceSqToSegment(Nr,Fr,Ua,mc)>n)return;Ua.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ua);if(!(l<t.near||l>t.far))return{distance:l,point:mc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const gc=new L,_c=new L;class Wm extends Hm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)gc.fromBufferAttribute(e,s),_c.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gc.distanceTo(_c);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Io extends oi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const xc=new ee,Do=new jo,gr=new Pi,_r=new L;class vc extends Ae{constructor(t=new ye,e=new Io){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(s),gr.radius+=r,t.ray.intersectsSphere(gr)===!1)return;xc.copy(s).invert(),Do.copy(t.ray).applyMatrix4(xc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);_r.fromBufferAttribute(u,m),Mc(_r,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)_r.fromBufferAttribute(u,g),Mc(_r,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Mc(i,t,e,n,s,r,a){const o=Do.distanceSqToPoint(i);if(o<e){const l=new L;Do.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Dn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],r=[],a=[],o=new L,l=new ee;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Be(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Be(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ko extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Xm extends Ko{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Qo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const xr=new L,Na=new Qo,Fa=new Qo,Oa=new Qo;class gh extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(xr.subVectors(s[0],s[1]).add(s[0]),c=xr);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Na.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Fa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Oa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Na.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Fa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Oa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Na.calc(l),Fa.calc(l),Oa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function yc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function qm(i,t){const e=1-i;return e*e*t}function Ym(i,t){return 2*(1-i)*i*t}function jm(i,t){return i*i*t}function Ls(i,t,e,n){return qm(i,t)+Ym(i,e)+jm(i,n)}function $m(i,t){const e=1-i;return e*e*e*t}function Zm(i,t){const e=1-i;return 3*e*e*i*t}function Jm(i,t){return 3*(1-i)*i*i*t}function Km(i,t){return i*i*i*t}function Is(i,t,e,n,s){return $m(i,t)+Zm(i,e)+Jm(i,n)+Km(i,s)}class _h extends Dn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Is(t,s.x,r.x,a.x,o.x),Is(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qm extends Dn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Is(t,s.x,r.x,a.x,o.x),Is(t,s.y,r.y,a.y,o.y),Is(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xh extends Dn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tg extends Dn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vh extends Dn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ls(t,s.x,r.x,a.x),Ls(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eg extends Dn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ls(t,s.x,r.x,a.x),Ls(t,s.y,r.y,a.y),Ls(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mh extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(yc(o,l.x,c.x,h.x,u.x),yc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var Uo=Object.freeze({__proto__:null,ArcCurve:Xm,CatmullRomCurve3:gh,CubicBezierCurve:_h,CubicBezierCurve3:Qm,EllipseCurve:Ko,LineCurve:xh,LineCurve3:tg,QuadraticBezierCurve:vh,QuadraticBezierCurve3:eg,SplineCurve:Mh});class ng extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Uo[s.type]().fromJSON(s))}return this}}class Sc extends ng{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new xh(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new vh(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new _h(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Mh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Ko(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class pn extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new L,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Rn extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;S(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(f,2));function S(){const v=new L,C=new L;let A=0;const R=(e-t)/n;for(let I=0;I<=r;I++){const M=[],y=I/r,w=y*(e-t)+t;for(let U=0;U<=s;U++){const D=U/s,F=D*l+o,q=Math.sin(F),G=Math.cos(F);C.x=w*q,C.y=-y*n+m,C.z=w*G,u.push(C.x,C.y,C.z),v.set(q,R,G).normalize(),d.push(v.x,v.y,v.z),f.push(D,1-y),M.push(g++)}_.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){const y=_[M][I],w=_[M+1][I],U=_[M+1][I+1],D=_[M][I+1];(t>0||M!==0)&&(h.push(y,w,D),A+=3),(e>0||M!==r-1)&&(h.push(w,U,D),A+=3)}c.addGroup(p,A,0),p+=A}function x(v){const C=g,A=new ct,R=new L;let I=0;const M=v===!0?t:e,y=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const w=g;for(let U=0;U<=s;U++){const F=U/s*l+o,q=Math.cos(F),G=Math.sin(F);R.x=M*G,R.y=m*y,R.z=M*q,u.push(R.x,R.y,R.z),d.push(0,y,0),A.x=q*.5+.5,A.y=G*.5*y+.5,f.push(A.x,A.y),g++}for(let U=0;U<s;U++){const D=C+U,F=w+U;v===!0?h.push(F,F+1,D):h.push(F+1,F,D),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hn extends Rn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Hn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zr extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const x=new L,v=new L,C=new L;for(let A=0;A<e.length;A+=3)f(e[A+0],x),f(e[A+1],v),f(e[A+2],C),l(x,v,C,S)}function l(S,x,v,C){const A=C+1,R=[];for(let I=0;I<=A;I++){R[I]=[];const M=S.clone().lerp(v,I/A),y=x.clone().lerp(v,I/A),w=A-I;for(let U=0;U<=w;U++)U===0&&I===A?R[I][U]=M:R[I][U]=M.clone().lerp(y,U/w)}for(let I=0;I<A;I++)for(let M=0;M<2*(A-I)-1;M++){const y=Math.floor(M/2);M%2===0?(d(R[I][y+1]),d(R[I+1][y]),d(R[I][y])):(d(R[I][y+1]),d(R[I+1][y+1]),d(R[I+1][y]))}}function c(S){const x=new L;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(S),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const S=new L;for(let x=0;x<r.length;x+=3){S.x=r[x+0],S.y=r[x+1],S.z=r[x+2];const v=m(S)/2/Math.PI+.5,C=p(S)/Math.PI+.5;a.push(v,1-C)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){const x=a[S+0],v=a[S+2],C=a[S+4],A=Math.max(x,v,C),R=Math.min(x,v,C);A>.9&&R<.1&&(x<.2&&(a[S+0]+=1),v<.2&&(a[S+2]+=1),C<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,x){const v=S*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const S=new L,x=new L,v=new L,C=new L,A=new ct,R=new ct,I=new ct;for(let M=0,y=0;M<r.length;M+=9,y+=6){S.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),A.set(a[y+0],a[y+1]),R.set(a[y+2],a[y+3]),I.set(a[y+4],a[y+5]),C.copy(S).add(x).add(v).divideScalar(3);const w=m(C);_(A,y+0,S,w),_(R,y+2,x,w),_(I,y+4,v,w)}}function _(S,x,v,C){C<0&&S.x===1&&(a[x]=S.x-1),v.x===0&&v.z===0&&(a[x]=C/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.vertices,t.indices,t.radius,t.details)}}class Os extends Sc{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Sc().fromJSON(s))}return this}}const ig={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=yh(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(n&&(r=lg(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Bs(r,a,e,o,l,f,0),a}};function yh(i,t,e,n,s){let r,a;if(s===vg(i,t,e,n)>0)for(r=t;r<e;r+=n)a=bc(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=bc(r,i[r],i[r+1],a);return a&&Jr(a,a.next)&&(ks(a),a=a.next),a}function Ri(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Jr(e,e.next)||Se(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Bs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&dg(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?rg(i,n,s,r):sg(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ks(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ag(Ri(i),t,e),Bs(i,t,e,n,s,r,2)):a===2&&og(i,t,e,n,s,r):Bs(Ri(i),t,e,n,s,r,1);break}}}function sg(i){const t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ki(s,o,r,l,a,c,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function rg(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Se(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=No(f,g,t,e,n),S=No(_,m,t,e,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=S;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ki(o,h,l,u,c,d,x.x,x.y)&&Se(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Ki(o,h,l,u,c,d,v.x,v.y)&&Se(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ki(o,h,l,u,c,d,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Ki(o,h,l,u,c,d,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ag(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Jr(s,r)&&Sh(s,n,n.next,r)&&zs(s,r)&&zs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ks(n),ks(n.next),n=i=r),n=n.next}while(n!==i);return Ri(n)}function og(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gg(a,o)){let l=bh(a,o);a=Ri(a,a.next),l=Ri(l,l.next),Bs(a,t,e,n,s,r,0),Bs(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function lg(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=yh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(mg(c));for(s.sort(cg),r=0;r<s.length;r++)e=hg(s[r],e);return e}function cg(i,t){return i.x-t.x}function hg(i,t){const e=ug(i,t);if(!e)return t;const n=bh(e,i);return Ri(n,n.next),Ri(e,e.next)}function ug(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ki(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),zs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&fg(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function fg(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function dg(i,t,e,n){let s=i;do s.z===0&&(s.z=No(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pg(s)}function pg(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function No(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ki(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function gg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_g(i,t)&&(zs(i,t)&&zs(t,i)&&xg(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||Jr(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Jr(i,t){return i.x===t.x&&i.y===t.y}function Sh(i,t,e,n){const s=Mr(Se(i,t,e)),r=Mr(Se(i,t,n)),a=Mr(Se(e,n,i)),o=Mr(Se(e,n,t));return!!(s!==r&&a!==o||s===0&&vr(i,e,t)||r===0&&vr(i,n,t)||a===0&&vr(e,i,n)||o===0&&vr(e,t,n))}function vr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Mr(i){return i>0?1:i<0?-1:0}function _g(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Sh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zs(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function xg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bh(i,t){const e=new Fo(i.i,i.x,i.y),n=new Fo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bc(i,t,e,n){const s=new Fo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class ri{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ri.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ec(t),wc(n,t);let a=t.length;e.forEach(Ec);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,wc(n,e[l]);const o=ig.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Ec(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function wc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Kr extends ye{constructor(t=new Os([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Mg;let x,v=!1,C,A,R,I;p&&(x=p.getSpacedPoints(h),v=!0,d=!1,C=p.computeFrenetFrames(h,!1),A=new L,R=new L,I=new L),d||(m=0,f=0,g=0,_=0);const M=o.extractPoints(c);let y=M.shape;const w=M.holes;if(!ri.isClockWise(y)){y=y.reverse();for(let Q=0,at=w.length;Q<at;Q++){const P=w[Q];ri.isClockWise(P)&&(w[Q]=P.reverse())}}const D=ri.triangulateShape(y,w),F=y;for(let Q=0,at=w.length;Q<at;Q++){const P=w[Q];y=y.concat(P)}function q(Q,at,P){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(at,P)}const G=y.length,J=D.length;function X(Q,at,P){let Ut,nt,Et;const ft=Q.x-at.x,Bt=Q.y-at.y,St=P.x-Q.x,T=P.y-Q.y,b=ft*ft+Bt*Bt,z=ft*T-Bt*St;if(Math.abs(z)>Number.EPSILON){const j=Math.sqrt(b),tt=Math.sqrt(St*St+T*T),$=at.x-Bt/j,Pt=at.y+ft/j,mt=P.x-T/tt,bt=P.y+St/tt,Kt=((mt-$)*T-(bt-Pt)*St)/(ft*T-Bt*St);Ut=$+ft*Kt-Q.x,nt=Pt+Bt*Kt-Q.y;const st=Ut*Ut+nt*nt;if(st<=2)return new ct(Ut,nt);Et=Math.sqrt(st/2)}else{let j=!1;ft>Number.EPSILON?St>Number.EPSILON&&(j=!0):ft<-Number.EPSILON?St<-Number.EPSILON&&(j=!0):Math.sign(Bt)===Math.sign(T)&&(j=!0),j?(Ut=-Bt,nt=ft,Et=Math.sqrt(b)):(Ut=ft,nt=Bt,Et=Math.sqrt(b/2))}return new ct(Ut/Et,nt/Et)}const ht=[];for(let Q=0,at=F.length,P=at-1,Ut=Q+1;Q<at;Q++,P++,Ut++)P===at&&(P=0),Ut===at&&(Ut=0),ht[Q]=X(F[Q],F[P],F[Ut]);const xt=[];let wt,Vt=ht.concat();for(let Q=0,at=w.length;Q<at;Q++){const P=w[Q];wt=[];for(let Ut=0,nt=P.length,Et=nt-1,ft=Ut+1;Ut<nt;Ut++,Et++,ft++)Et===nt&&(Et=0),ft===nt&&(ft=0),wt[Ut]=X(P[Ut],P[Et],P[ft]);xt.push(wt),Vt=Vt.concat(wt)}for(let Q=0;Q<m;Q++){const at=Q/m,P=f*Math.cos(at*Math.PI/2),Ut=g*Math.sin(at*Math.PI/2)+_;for(let nt=0,Et=F.length;nt<Et;nt++){const ft=q(F[nt],ht[nt],Ut);ut(ft.x,ft.y,-P)}for(let nt=0,Et=w.length;nt<Et;nt++){const ft=w[nt];wt=xt[nt];for(let Bt=0,St=ft.length;Bt<St;Bt++){const T=q(ft[Bt],wt[Bt],Ut);ut(T.x,T.y,-P)}}}const ae=g+_;for(let Q=0;Q<G;Q++){const at=d?q(y[Q],Vt[Q],ae):y[Q];v?(R.copy(C.normals[0]).multiplyScalar(at.x),A.copy(C.binormals[0]).multiplyScalar(at.y),I.copy(x[0]).add(R).add(A),ut(I.x,I.y,I.z)):ut(at.x,at.y,0)}for(let Q=1;Q<=h;Q++)for(let at=0;at<G;at++){const P=d?q(y[at],Vt[at],ae):y[at];v?(R.copy(C.normals[Q]).multiplyScalar(P.x),A.copy(C.binormals[Q]).multiplyScalar(P.y),I.copy(x[Q]).add(R).add(A),ut(I.x,I.y,I.z)):ut(P.x,P.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){const at=Q/m,P=f*Math.cos(at*Math.PI/2),Ut=g*Math.sin(at*Math.PI/2)+_;for(let nt=0,Et=F.length;nt<Et;nt++){const ft=q(F[nt],ht[nt],Ut);ut(ft.x,ft.y,u+P)}for(let nt=0,Et=w.length;nt<Et;nt++){const ft=w[nt];wt=xt[nt];for(let Bt=0,St=ft.length;Bt<St;Bt++){const T=q(ft[Bt],wt[Bt],Ut);v?ut(T.x,T.y+x[h-1].y,x[h-1].x+P):ut(T.x,T.y,u+P)}}}Z(),ot();function Z(){const Q=s.length/3;if(d){let at=0,P=G*at;for(let Ut=0;Ut<J;Ut++){const nt=D[Ut];Ot(nt[2]+P,nt[1]+P,nt[0]+P)}at=h+m*2,P=G*at;for(let Ut=0;Ut<J;Ut++){const nt=D[Ut];Ot(nt[0]+P,nt[1]+P,nt[2]+P)}}else{for(let at=0;at<J;at++){const P=D[at];Ot(P[2],P[1],P[0])}for(let at=0;at<J;at++){const P=D[at];Ot(P[0]+G*h,P[1]+G*h,P[2]+G*h)}}n.addGroup(Q,s.length/3-Q,0)}function ot(){const Q=s.length/3;let at=0;Ct(F,at),at+=F.length;for(let P=0,Ut=w.length;P<Ut;P++){const nt=w[P];Ct(nt,at),at+=nt.length}n.addGroup(Q,s.length/3-Q,1)}function Ct(Q,at){let P=Q.length;for(;--P>=0;){const Ut=P;let nt=P-1;nt<0&&(nt=Q.length-1);for(let Et=0,ft=h+m*2;Et<ft;Et++){const Bt=G*Et,St=G*(Et+1),T=at+Ut+Bt,b=at+nt+Bt,z=at+nt+St,j=at+Ut+St;Ht(T,b,z,j)}}}function ut(Q,at,P){l.push(Q),l.push(at),l.push(P)}function Ot(Q,at,P){kt(Q),kt(at),kt(P);const Ut=s.length/3,nt=S.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);ne(nt[0]),ne(nt[1]),ne(nt[2])}function Ht(Q,at,P,Ut){kt(Q),kt(at),kt(Ut),kt(at),kt(P),kt(Ut);const nt=s.length/3,Et=S.generateSideWallUV(n,s,nt-6,nt-3,nt-2,nt-1);ne(Et[0]),ne(Et[1]),ne(Et[3]),ne(Et[1]),ne(Et[2]),ne(Et[3])}function kt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function ne(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return yg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Uo[s.type]().fromJSON(s)),new Kr(n,t.options)}}const Mg={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-u),new ct(d,1-g),new ct(_,1-p)]:[new ct(o,1-l),new ct(h,1-u),new ct(f,1-g),new ct(m,1-p)]}};function yg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Si extends Zr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Si(t.radius,t.detail)}}class Te extends Zr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Te(t.radius,t.detail)}}class Ds extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new L,g=new ct;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const S=p+m,x=S,v=S+n+1,C=S+n+2,A=S+1;o.push(x,v,A),o.push(v,C,A)}}this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class tl extends ye{constructor(t=new Os([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(a,2));function c(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;ri.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const S=g[m];ri.isClockWise(S)===!0&&(g[m]=S.reverse())}const _=ri.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const S=g[m];f=f.concat(S)}for(let m=0,p=f.length;m<p;m++){const S=f[m];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let m=0,p=_.length;m<p;m++){const S=_[m],x=S[0]+u,v=S[1]+u,C=S[2]+u;n.push(x,v,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Sg(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new tl(n,t.curveSegments)}}function Sg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class qe extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new L,d=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const S=[],x=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){const A=C/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+v,1-x),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const x=h[p][S+1],v=h[p][S],C=h[p+1][S],A=h[p+1][S+1];(p!==0||a>0)&&f.push(x,v,A),(p!==n-1||l<Math.PI)&&f.push(v,C,A)}this.setIndex(f),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ge extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;a.push(_,m,S),a.push(m,p,S)}this.setIndex(a),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class bg extends oi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Eg extends oi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ze,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class el extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class wg extends el{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ba=new ee,Tc=new L,Ac=new L;class Eh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Tc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tc),Ac.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ac),e.updateMatrixWorld(),Ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ba),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ba)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Rc=new ee,As=new L,za=new L;class Tg extends Eh{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),As.setFromMatrixPosition(t.matrixWorld),n.position.copy(As),za.copy(n.position),za.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(za),n.updateMatrixWorld(),s.makeTranslation(-As.x,-As.y,-As.z),Rc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc)}}class Cc extends el{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ag extends Eh{constructor(){super(new ch(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pc extends el{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Ag}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bo);const Mn=Math.PI/180,Or=80,Br=45,Rg=new L(0,0,1),Cg=new en(-Math.SQRT1_2,0,0,Math.SQRT1_2);class Pg{constructor(){this.enabled=!1,this.supported=typeof window<"u"&&"DeviceOrientationEvent"in window,this.hasReading=!1,this.targetYaw=0,this.targetPitch=0,this.yaw=0,this.pitch=0,this._baseQuatInv=null,this._euler=new ze,this._q0=new en,this._qCurrent=new en,this._qRel=new en,this._relEuler=new ze(0,0,0,"YXZ"),this._onOrientation=t=>this.handleOrientation(t)}getScreenOrientationRad(){return window.screen&&window.screen.orientation&&typeof window.screen.orientation.angle=="number"?window.screen.orientation.angle*Mn:typeof window.orientation=="number"?window.orientation*Mn:0}async enable(){if(!this.supported)return{ok:!1,reason:"この端末・ブラウザはジャイロセンサーに対応していません（タッチドラッグで操作できます）"};try{if(typeof DeviceOrientationEvent.requestPermission=="function"&&await DeviceOrientationEvent.requestPermission()!=="granted")return{ok:!1,reason:"ジャイロセンサーの許可が拒否されました"}}catch{return{ok:!1,reason:"ジャイロ権限のリクエストに失敗しました（HTTPS環境が必要な場合があります）"}}return this.enabled||(window.addEventListener("deviceorientation",this._onOrientation,!0),this.enabled=!0),this.recenter(),{ok:!0}}disable(){this.enabled&&(window.removeEventListener("deviceorientation",this._onOrientation,!0),this.enabled=!1),this.hasReading=!1,this._baseQuatInv=null}recenter(){this._baseQuatInv=null,this.targetYaw=0,this.targetPitch=0}addManualDelta(t,e){const n=Or*Mn,s=Br*Mn;this.targetYaw=Math.max(-n,Math.min(n,this.targetYaw+t)),this.targetPitch=Math.max(-s,Math.min(s,this.targetPitch+e))}handleOrientation(t){if(t.alpha==null||t.beta==null||t.gamma==null)return;const e=t.alpha*Mn,n=t.beta*Mn,s=t.gamma*Mn,r=this.getScreenOrientationRad();this._euler.set(n,e,-s,"YXZ"),this._qCurrent.setFromEuler(this._euler),this._qCurrent.multiply(Cg),this._qCurrent.multiply(this._q0.setFromAxisAngle(Rg,-r)),this._baseQuatInv||(this._baseQuatInv=this._qCurrent.clone().invert(),this.hasReading=!0),this._qRel.copy(this._baseQuatInv).multiply(this._qCurrent),this._relEuler.setFromQuaternion(this._qRel,"YXZ");const a=Or*Mn,o=Br*Mn;this.targetYaw=Math.max(-a,Math.min(a,this._relEuler.y)),this.targetPitch=Math.max(-o,Math.min(o,this._relEuler.x)),this.hasReading=!0}update(t){const e=Math.min(1,t*16);this.yaw+=(this.targetYaw-this.yaw)*e,this.pitch+=(this.targetPitch-this.pitch)*e}getYawDeg(){return Math.round(this.yaw/Mn)}getPitchDeg(){return Math.round(this.pitch/Mn)}}function Lg(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ye;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Lc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);const g=Lc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Lc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new _e(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);o.setComponent(d+u,g,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const ka=new Map;function et(i,t={}){const e=[i,t.emissive??0,t.emissiveIntensity??0,t.metalness??.35,t.roughness??.5,t.opacity??1].join("|");return ka.has(e)||ka.set(e,new bg({color:i,flatShading:!0,metalness:t.metalness??.35,roughness:t.roughness??.5,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??0,transparent:(t.opacity??1)<1,opacity:t.opacity??1,side:t.doubleSide?un:In})),ka.get(e)}const Ft=(i,t=1.6)=>et(i,{emissive:i,emissiveIntensity:t,metalness:0,roughness:.4});function Ln(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Ig(i,t,e,n=.08){const s=Math.min(n,i/2.01,t/2.01,e/2.01),r=new Os,a=-i/2+s,o=-t/2+s,l=i-2*s,c=t-2*s;r.moveTo(a,o),r.lineTo(a+l,o),r.lineTo(a+l,o+c),r.lineTo(a,o+c),r.closePath();const h=new Kr(r,{depth:Math.max(e-2*s,.01),bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:1,steps:1});return h.translate(0,0,-e/2+s),h}function mi(i,t,e,n=.15){const s=e*n,r=[-i/2,0,e/2],a=[i/2,0,e/2],o=[i/2,0,-e/2],l=[-i/2,0,-e/2],c=[-i/2,t,-e/2+s],h=[i/2,t,-e/2+s];return wh([[r,a,o,l],[l,o,h,c],[a,r,c,h],[r,l,c],[o,a,h]].map(u=>u.length===3?[u[0],u[1],u[2],u[2]]:u))}function wh(i){const t=[];for(const[n,s,r,a]of i)t.push(...n,...s,...r,...n,...r,...a);const e=new ye;return e.setAttribute("position",new Qt(t,3)),e.setAttribute("uv",new Qt(new Float32Array(t.length/3*2),2)),e.computeVertexNormals(),e}function ns(i,t=8){const e=a=>{const o=[],l=a.w/2,c=a.h/2,h=.38,u=[[-l*(1-h),c],[l*(1-h),c],[l,c*(1-h)],[l,-c*(1-h)],[l*(1-h),-c],[-l*(1-h),-c],[-l,-c*(1-h)],[-l,c*(1-h)]];for(const[d,f]of u)o.push([d,f+(a.y||0),a.z]);return o},n=i.map(e),s=[];for(let a=0;a<n.length-1;a++)for(let o=0;o<t;o++){const l=(o+1)%t;s.push([n[a][o],n[a+1][o],n[a+1][l],n[a][l]])}const r=(a,o)=>{const l=[0,a.reduce((c,h)=>c+h[1],0)/a.length,a[0][2]];for(let c=0;c<t;c++){const h=(c+1)%t;s.push(o?[l,a[h],a[c],a[c]]:[l,a[c],a[h],a[h]])}};return r(n[0],!1),r(n[n.length-1],!0),wh(s)}function pt(i,t,e,n=0,s=0,r=0,a=0,o=0,l=0){const c=new he(t,e);return c.position.set(n,s,r),c.rotation.set(a,o,l),i.add(c),c}const V=(i,t,e,n,s,r,a,o,l=0,c=0,h=0)=>pt(i,new ps(t,e,n),s,r,a,o,l,c,h),dn=(i,t,e,n,s,r,a,o,l=0,c=0,h=0,u)=>pt(i,Ig(t,e,n,u??Math.min(t,e,n)*.18),s,r,a,o,l,c,h),Me=(i,t,e,n,s,r,a,o,l,c=0,h=0,u=0)=>pt(i,new Rn(t,e,n,s),r,a,o,l,c,h,u),Ue=(i,t,e,n,s,r,a,o,l=0,c=0,h=0)=>pt(i,new Hn(t,e,n),s,r,a,o,l,c,h);function En(i,t,e,n,s,r,a,o){const l=new it;l.position.set(r,a,o),i.add(l),Me(l,t*.72,t,e,12,n,0,0,0,Math.PI/2),Me(l,t*.98,t*.8,e*.35,12,et(1711396,{metalness:.6,roughness:.35}),0,0,-e*.32,Math.PI/2);const c=pt(l,new pn(t*.78,14),s,0,0,-e*.46,0,Math.PI,0);c.material=s,Ue(l,t*.34,e*.7,10,et(2830136,{metalness:.7,roughness:.3}),0,0,-e*.2,-Math.PI/2);for(let h=0;h<6;h++){const u=h/6*Math.PI*2;V(l,t*.1,t*.42,e*.8,n,Math.cos(u)*t*.92,Math.sin(u)*t*.92,0,0,0,u+Math.PI/2)}return l}function cs(i,t,e,n,s,r,a,o,l={}){const c=l.barrels??2,h=new it;h.name="turret",h.position.set(r,a,o),h.rotation.y=l.ry??0,i.add(h),Me(h,t*1.15,t*1.35,t*.5,10,n,0,t*.25,0);const u=new it;u.position.y=t*.5,h.add(u),dn(u,t*1.9,t*.95,t*2.5,e,0,t*.45,-t*.15),dn(u,t*1.5,t*.5,t*1.1,n,0,t*1.05,-t*.7);const d=new it;d.position.set(0,t*.55,t*.9),u.add(d),d.rotation.x=-(l.elevation??.12);for(let f=0;f<c;f++){const g=c===1?0:(f-(c-1)/2)*t*.62;Me(d,t*.16,t*.2,t*3.4,8,n,g,0,t*1.7,Math.PI/2),Me(d,t*.24,t*.24,t*.5,8,e,g,0,t*3.15,Math.PI/2),pt(d,new pn(t*.13,8),s,g,0,t*3.41)}return V(u,t*.5,t*.22,t*.1,s,0,t*.72,t*1.12),h.userData.head=u,h.userData.pitch=d,h}function Dg(i,t,e,n,s,r,a,o,l,c=0,h=0){const u=Ln(h||12345),d=new it;d.position.set(a,o,l),d.rotation.y=c,i.add(d);const f=new sn(n,s);for(let g=0;g<t;g++){if(u()<.18)continue;const _=new he(f,r);_.position.set((g-(t-1)/2)*e,0,0),d.add(_)}return d}function Ug(i,t,e,n,s,r={}){const a=Ln(s),o=new it;i.add(o);const l=r.maxSize??1;for(let c=0;c<e;c++){const h=n[Math.floor(a()*n.length)],u=(.3+a()*1.4)*l,d=(.25+a()*.9)*l,f=(.3+a()*1.8)*l,g=t.x[0]+a()*(t.x[1]-t.x[0]),_=t.y[0]+a()*(t.y[1]-t.y[0]),m=t.z[0]+a()*(t.z[1]-t.z[0]);if(a()<.22){const p=f*2.2;Me(o,u*.22,u*.22,p,8,h,g,_,m,Math.PI/2,0,0)}else V(o,u,d,f,h,g,_,m,0,r.alignY?0:(a()-.5)*.12,0)}return o}function zr(i,t,e,n,s,r,a){const o=new it;return o.position.set(s,r,a),i.add(o),Me(o,.05,.12,t,6,e,0,t/2,0),V(o,t*.55,.07,.07,e,0,t*.78,0),V(o,t*.38,.07,.07,e,0,t*.92,0),pt(o,new qe(.16,7,5),n,0,t+.1,0),o}function Ga(i){let t=0,e=0;return i.traverse(n=>{if(n.isMesh){e++;const s=n.geometry;t+=(s.index?s.index.count:s.attributes.position.count)/3}}),{tris:Math.round(t),meshes:e}}function yn(i,t=new Set){i.updateMatrixWorld(!0);const e=new Map,n=(r,a)=>{const o=a||t.has(r);if(r.isMesh&&!o){const l=r.geometry.clone().applyMatrix4(r.matrixWorld),c=l.index?l.toNonIndexed():l;for(const h of Object.keys(c.attributes))["position","normal","uv","color"].includes(h)||c.deleteAttribute(h);e.has(r.material)||e.set(r.material,[]),e.get(r.material).push(c)}for(const l of r.children)n(l,o)};n(i,!1);const s=new it;s.name=i.name+"-merged";for(const[r,a]of e){const o=Lg(a,!1);o&&s.add(new he(o,r))}for(const r of t){const a=r.clone(!0);a.matrixAutoUpdate=!1,a.matrix.copy(r.matrixWorld),s.add(a)}return s}const k={light:et(12896462,{metalness:.35,roughness:.45}),hull:et(11120310,{metalness:.4,roughness:.45}),hull2:et(9278364,{metalness:.42,roughness:.46}),armor:et(7633797,{metalness:.45,roughness:.44}),dark:et(3817287,{metalness:.55,roughness:.38}),dark2:et(5660006,{metalness:.5,roughness:.42})},rt={glowO:Ft(16742938,1.9),glowR:Ft(16722458,2),glowY:Ft(16761405,1.5),window:Ft(16757596,1.2),accent:et(10238506,{metalness:.35,roughness:.5})},de={light:et(11125474,{metalness:.35,roughness:.45}),hull:et(8232132,{metalness:.4,roughness:.45}),hull2:et(6258603,{metalness:.42,roughness:.46}),armor:et(4613263,{metalness:.45,roughness:.44}),dark:et(2569805,{metalness:.55,roughness:.38}),dark2:et(3821939,{metalness:.5,roughness:.42})},ie={glowC:Ft(3531007,1.8),glowB:Ft(2788095,1.6),window:Ft(12577535,1.15),accent:et(2779804,{metalness:.35,roughness:.5}),glass:et(936550,{emissive:1744856,emissiveIntensity:.85,metalness:.2,roughness:.25})},fn=(i,t,e,n,s,r,a=14,o=10)=>pt(i,new qe(t,a,o),e,n,s,r),Ee=(i,t,e,n,s,r,a,o=0,l=0,c=0,h=36)=>pt(i,new Ge(t,e,8,h),n,s,r,a,o,l,c);function Le(i,t,e,n,s,r=0,a={}){const o=Ln(a.seed??99);for(let l=0;l<e;l++){if(a.skip&&a.skip(l))continue;const c=l/e*Math.PI*2+(a.phase??0),h=Array.isArray(s)?s[Math.floor(o()*s.length)]:s,u=n*(a.jitter?.75+o()*.6:1),d=a.bevel?dn(i,u,n*(a.hRatio??1),n*(a.dRatio??1),h,Math.cos(c)*t,Math.sin(c)*t,r,0,0,c+Math.PI/2,n*.16):V(i,u,n*(a.hRatio??1),n*(a.dRatio??1),h,Math.cos(c)*t,Math.sin(c)*t,r,0,0,c+Math.PI/2);a.tilt&&(d.rotation.x=(o()-.5)*a.tilt)}}function Zi(i,t,e,n,s,r,a,o,l={}){const c=new it;return c.position.set(s,r,a),c.rotation.z=o-Math.PI/2,i.add(c),cs(c,t,e[0],e[1],n,0,0,0,l)}function Ic(){const i=new it;i.name="playerShip";const t=[];pt(i,ns([{z:1.65,w:.35,h:.4,y:0},{z:1.25,w:.95,h:.85,y:.02},{z:.5,w:1.25,h:1.1,y:.05},{z:-.5,w:1.35,h:1.15,y:.05},{z:-1.25,w:1.1,h:.95,y:.02}]),k.hull),fn(i,.33,ie.glass,0,.4,.92,12,8),Ee(i,.35,.06,k.dark,0,.4,.92,.5,0,0,18),dn(i,.9,.3,1.1,k.dark2,0,.52,.35,-.08,0,0,.08),fn(i,.14,ie.glowC,0,-.05,1.62,10,8);for(const s of[-1,1])Me(i,.07,.09,.85,8,k.dark,s*.42,-.32,1.35,Math.PI/2),pt(i,new pn(.055,8),ie.glowC,s*.42,-.32,1.78),V(i,.1,.1,1.5,ie.glowC,s*.64,.18,.15),V(i,.34,.12,.7,ie.accent,s*.58,.5,-.55);for(let s=0;s<3;s++)dn(i,.85-s*.07,.13,.6,s%2?k.armor:k.light,0,.62,-.15-s*.5,.04,0,0,.04);for(const s of[-1,1]){const r=new it;r.position.set(s*1.35,-.05,-.15),i.add(r),V(i,.85,.22,.5,k.dark2,s*.85,.05,-.15,0,0,s*.1),Me(i,.09,.09,.9,8,k.dark,s*.85,-.28,-.15,0,0,Math.PI/2),pt(r,ns([{z:1,w:.3,h:.35,y:0},{z:.55,w:.72,h:.72,y:0},{z:-.3,w:.8,h:.8,y:0},{z:-.95,w:.62,h:.62,y:0}]),k.hull2),fn(r,.23,ie.glass,0,.36,.42,11,8),Ee(r,.25,.05,k.dark,0,.36,.42,.5,0,0,16);for(const a of[-.16,.16])Me(r,.06,.075,.8,8,k.dark,s*.18,a-.05,1.15,Math.PI/2),pt(r,new pn(.045,8),ie.glowC,s*.18,a-.05,1.56);En(r,.34,.55,k.dark,ie.glowC,0,0,-1.15),V(r,.08,.08,1.3,ie.glowC,s*.42,.1,-.1)}t.push(cs(i,.34,k.hull2,k.dark,ie.glowC,0,.62,-.85,{barrels:2,elevation:.15}));const e=cs(i,.3,k.dark2,k.dark,ie.glowC,0,-.62,-.5,{barrels:2,elevation:.2});e.rotation.x=Math.PI,t.push(e);const n=new it;n.position.set(0,.02,-1.45),i.add(n),Ee(n,.85,.13,k.armor,0,0,0,0,0,0,28),Le(n,.85,10,.2,[k.dark2,k.light],0,{hRatio:.8,dRatio:1.4});for(let s=0;s<5;s++){const r=s/5*Math.PI*2;V(n,.14,.14,.3,ie.glowC,Math.cos(r)*.85,Math.sin(r)*.85,-.12)}En(i,.42,.7,k.dark,ie.glowC,0,.02,-1.55);for(let s=0;s<3;s++){const r=s/3*Math.PI*2+.5;V(i,.12,.75,.12,k.dark2,Math.cos(r)*.45,Math.sin(r)*.45,-1.35,0,0,r+Math.PI/2)}return zr(i,.65,k.dark,ie.glowC,.35,.6,-.3),i.userData={turrets:t,spinners:[{obj:n,axis:"z",speed:.8}]},i}const kr=[{id:"fang",label:"ファング"},{id:"scythe",label:"サイス"},{id:"lance",label:"ランス"},{id:"claw",label:"クロウ"},{id:"halberd",label:"ハルバード"}],Us=[{id:"gray",label:"灰色"},{id:"red",label:"赤色"},{id:"black",label:"黒＋蛍光ミドリ"}],Gr={gray:{...k,glow1:rt.glowR,glow2:rt.glowO,glow3:rt.glowY},red:{light:et(14711378,{metalness:.35,roughness:.45}),hull:et(12729128,{metalness:.4,roughness:.45}),hull2:et(10497056,{metalness:.42,roughness:.46}),armor:et(8134938,{metalness:.45,roughness:.44}),dark:et(3674639,{metalness:.55,roughness:.38}),dark2:et(5905686,{metalness:.5,roughness:.42}),glow1:Ft(16765501,2),glow2:Ft(16747050,1.9),glow3:Ft(16773836,1.5)},black:{light:et(4542297,{metalness:.45,roughness:.4}),hull:et(2567476,{metalness:.5,roughness:.42}),hull2:et(1777702,{metalness:.5,roughness:.44}),armor:et(3357508,{metalness:.52,roughness:.4}),dark:et(724497,{metalness:.6,roughness:.36}),dark2:et(1316893,{metalness:.55,roughness:.4}),glow1:Ft(54838,1.35),glow2:Ft(2883358,1.25),glow3:Ft(5504814,1.1)}},$e=(i,t,e,n,s,r,a=1,o=1,l=1)=>{const c=pt(i,new Te(t,0),e,n,s,r);return c.scale.set(a,o,l),c};function Ng(i,t,e,n=1,s=.9,r=0){const a=e/2,o=[0,a,t/2],l=[0,a,-t/2],c=[n*i,a+r,-t*s],h=[0,-a,t/2],u=[0,-a,-t/2],d=[n*i,-a+r,-t*s],f=[o,l,c,h,d,u,o,c,d,o,d,h,l,u,d,l,d,c,o,h,u,o,u,l],g=[];for(const m of f)g.push(...m);const _=new ye;return _.setAttribute("position",new Qt(g,3)),_.setAttribute("uv",new Qt(new Float32Array(g.length/3*2),2)),_.computeVertexNormals(),_}const Ve=(i,t,e,n,s,r,a,o,l=1,c=.9,h=0,u=0,d=0,f=0)=>pt(i,Ng(t,e,n,l,c,h),s,r,a,o,u,d,f);function Hs(i,t,e,n,s,r=.34){$e(t,r,i.glow1,e,n,s,1.7,.42,.55);const a=V(t,r*2.3,.09,.34,i.dark,e,n+r*.52,s+.02);a.rotation.x=.5}function Fg(i){const t=new it;$e(t,1,i.hull,0,0,.1,.9,.72,1.9),$e(t,.8,i.hull2,0,.12,-.85,1,.62,1),Ue(t,.34,1.5,4,i.armor,0,0,2.05,Math.PI/2,0,Math.PI/4);for(const e of[-1,1])Ve(t,2.3,1.9,.22,i.hull2,e*.45,.12,.35,e,1.05,-.72),Ve(t,1.5,1.15,.17,i.armor,e*.5,-.22,-.55,e,1.2,-.35),Ue(t,.2,2,4,i.dark,e*.66,-.34,1.8,Math.PI/2-.22,0,e*.14),pt(t,new sn(.14,1.5),i.glow2,e*.78,.16,.1,0,e*Math.PI/2,Math.PI/2);return Ve(t,1.35,1.2,.18,i.armor,0,.32,-.7,1,1.15,0,0,0,Math.PI/2),Hs(i,t,0,.3,1.55),$e(t,.34,i.glow2,0,0,-1.78,1,.7,.6),t}function Og(i){const t=new it,e=$e(t,1,i.hull,-.25,0,0,.75,.95,1.85);return e.rotation.z=.12,Ue(t,.3,1.6,4,i.armor,-.25,.05,2,Math.PI/2,0,Math.PI/4),Ve(t,2.9,1.55,.22,i.hull2,.1,.35,.55,1,-.55,.25,0,0,-.18),Ve(t,2,1.05,.17,i.armor,.05,-.05,.1,1,-.2,.1,0,0,-.3),Ve(t,1.15,1.3,.18,i.armor,-.6,-.1,-.35,-1,1.25,-.35),Ue(t,.16,2,4,i.dark,-.25,-.3,-1.85,-Math.PI/2+.22,0,0),Ve(t,1.2,.95,.11,i.dark2,-.25,.45,-.95,1,1.3,0,0,0,Math.PI/2-.25),Ue(t,.14,1.3,4,i.dark,-.55,-.45,1.15,Math.PI/2-.35,0,.3),Ve(t,1,.75,.1,i.dark2,-.3,-.5,-.75,-1,1.4,-.3),Hs(i,t,-.25,.38,1.35,.3),pt(t,new sn(.13,1.6),i.glow2,.42,.05,.15,0,Math.PI/2,Math.PI/2),$e(t,.3,i.glow2,-.25,0,-1.85,.8,.8,.6),t}function Bg(i){const t=new it;Ue(t,.26,3.1,4,i.armor,0,0,1.55,Math.PI/2,0,Math.PI/4),$e(t,.85,i.hull,0,0,-.55,.7,.88,1.5),$e(t,.7,i.hull2,0,0,-1.55,.85,.95,.85);for(let e=0;e<4;e++){const n=new it;n.rotation.z=e/4*Math.PI*2+Math.PI/4,t.add(n),Ve(n,1.3,.95,.17,e%2?i.armor:i.hull2,.18,0,-1.15,1,1.35,0)}for(const e of[-1,1])Ue(t,.13,1,4,i.dark,e*.62,-.28,.15,Math.PI/2-.5,0,e*.7);return Hs(i,t,0,.34,.62,.28),pt(t,new sn(.12,1.9),i.glow2,0,-.52,-.35,Math.PI/2,0,0),$e(t,.36,i.glow2,0,0,-2.25,.9,.9,.55),t}function zg(i){const t=new it,e=$e(t,1,i.hull,0,.25,-.25,.95,1,1.6);e.rotation.x=.28,$e(t,.72,i.hull2,0,.02,.95,.85,.7,.9);for(const[n,s]of[[-.82,2.2],[0,2.6],[.82,2.2]]){const r=Ue(t,.3,s,4,i.armor,n,-.42,1.3,Math.PI/2+.34,0,n*-.2);r.scale.x=.48;const a=Ue(t,.17,.95,4,i.dark,n*1.18,-.95,2.25,Math.PI/2+.85,0,n*-.35);a.scale.x=.48}for(let n=0;n<3;n++)Ue(t,.3-n*.06,1.4-n*.3,4,i.dark,0,.95-n*.12,.45-n*.75,-.55,0,Math.PI/4);for(const n of[-1,1])Ve(t,1.25,1.05,.17,i.hull2,n*.55,.42,-.5,n,1.3,.3);return Hs(i,t,0,.32,1.62,.36),$e(t,.32,i.glow2,0,.42,-1.85,.9,.75,.55),t}function kg(i){const t=new it;$e(t,.95,i.hull,0,-.15,-.2,.72,.95,1.8),Ue(t,.24,2.1,4,i.armor,0,-.05,1.95,Math.PI/2,0,Math.PI/4),Ve(t,2.15,1.95,.2,i.hull2,0,.35,.55,1,1,0,0,0,Math.PI/2),Ve(t,1.45,1.3,.17,i.armor,0,.3,-.85,1,1.25,0,0,0,Math.PI/2-.18),Ve(t,1.5,1.15,.18,i.armor,0,-.55,.75,1,-.85,0,0,0,-Math.PI/2);for(const e of[-1,1])Ve(t,1.05,.95,.1,i.dark2,e*.35,-.3,-.9,e,1.35,-.3),pt(t,new sn(.12,1.4),i.glow2,e*.52,-.1,-.15,0,e*Math.PI/2,Math.PI/2);return Ue(t,.15,1.15,4,i.dark,0,.62,-1.35,-.7,0,Math.PI/4),Ve(t,.95,.7,.1,i.dark2,0,-.5,-1.15,1,1.4,0,0,0,-Math.PI/2+.3),Hs(i,t,0,.18,1.28,.29),$e(t,.3,i.glow2,0,-.15,-1.95,.75,.9,.55),t}const Gg=[Fg,Og,Bg,zg,kg],Vg=[.82,.9,.88,.92,.9];function nl(i=0,t="gray"){const n=((typeof i=="number"?i:kr.findIndex(o=>o.id===i))%5+5)%5,s=Gr[t]||Gr.gray,r=Gg[n](s);r.scale.setScalar(Vg[n]);const a=new it;return a.add(r),a.name=`zako_${kr[n].id}_${t}`,a.userData.zakoType=n,a.userData.zakoColor=t,a.userData.spinners=r.userData.spinners||[],a}function Hg(i="gray"){const t=Gr[i]||Gr.gray,e=new it;e.name="defenseDrone",pt(e,new Te(.62,0),t.hull2),pt(e,new Te(.24,0),t.glow1,0,0,.52);const n=new it;n.rotation.set(1.1,.2,0),e.add(n),pt(n,new Ge(.85,.08,3,8),t.dark2);for(let s=0;s<4;s++){const r=s/4*Math.PI*2+.4;Ue(e,.16,.8,4,t.armor,Math.cos(r)*.66,Math.sin(r)*.66,-.3,.5,0,r-Math.PI/2)}return pt(e,new pn(.2,6),t.glow2,0,0,-.64,0,Math.PI,0),e.userData={spinners:[{obj:n,axis:"z",speed:2.4}]},e}function Wg(){const i=new it;i.name="allyFighter",pt(i,new Te(.95,0),de.hull).scale.set(.85,.85,1.8),pt(i,new Te(.3,0),ie.glowC,0,.12,1.55);const t=new it;t.position.z=-.55,i.add(t),pt(t,new Ge(1.22,.11,3,10),de.armor);for(const e of[-1,1])Ue(i,.36,1.7,4,de.hull2,e*1.12,-.1,-.45,Math.PI/2,0,0),V(i,.12,.12,1.5,ie.glowC,e*.72,.28,.1);return pt(i,new Te(.34,0),ie.glowB,0,0,-1.78),i.userData={spinners:[{obj:t,axis:"z",speed:1.2}]},i}function Dc(){const i=new it;i.name="enemyCruiser";const t=[],e=[],n=Ln(90210),s=[[34,2.2],[26,3.4],[16,4.6],[4,5.4],[-8,5],[-20,4.2],[-30,3.2],[-37,2]];for(let l=0;l<s.length-1;l++){const[c,h]=s[l],[u,d]=s[l+1];Me(i,h,d,c-u,10,l%2?k.hull2:k.hull,0,(c+u)/2,0),Ee(i,Math.max(h,d)+.35,.42,k.dark,0,u,0,Math.PI/2,0,0,24)}fn(i,3.1,k.armor,0,36.5,0,16,12),fn(i,1.15,rt.glowR,0,36.5,2.75,12,9),Ee(i,1.45,.3,k.dark,0,36.5,2.6,0,0,0,20),Ue(i,.5,7,8,k.dark2,0,42.5,0),fn(i,.55,rt.glowR,0,46.4,0,9,7),zr(i,6,k.dark,rt.glowO,2.2,38.5,-1.5),[{y:20,R:13.5,turrets:4},{y:2,R:17,turrets:6},{y:-17,R:14.5,turrets:4}].forEach((l,c)=>{const h=new it;h.position.y=l.y,i.add(h),Ee(h,l.R,1.7,k.hull2,0,0,0,Math.PI/2,0,0,44),Ee(h,l.R,.55,k.dark,0,1.9,0,Math.PI/2,0,0,44);for(const d of[1.55,-1.55]){const f=new it;f.position.y=d,f.rotation.x=Math.PI/2,h.add(f),Le(f,l.R,30,2.5,[k.armor,k.hull,k.light,k.hull2],0,{hRatio:.55,dRatio:1.15,bevel:!0,seed:100+c*10+d,jitter:!0})}const u=new it;u.rotation.x=Math.PI/2,h.add(u),Le(u,l.R+1.72,44,.85,rt.window,0,{hRatio:.62,dRatio:.25,seed:200+c,skip:d=>d%5===3}),Ee(h,l.R-1.85,.28,rt.glowO,0,0,0,Math.PI/2,0,0,44);for(let d=0;d<6;d++){const f=d/6*Math.PI*2+c*.35,g=l.R-3;V(h,g,1.15,1.7,k.dark2,Math.cos(f)*(3+g/2),0,-Math.sin(f)*(3+g/2),0,f,0),V(h,g*.8,.4,.4,rt.glowO,Math.cos(f)*(3+g/2),.85,-Math.sin(f)*(3+g/2),0,f,0)}for(let d=0;d<l.turrets;d++){const f=d/l.turrets*Math.PI*2+c*.6,g=cs(h,1.05,k.hull2,k.dark,rt.glowO,Math.cos(f)*l.R,2.1,-Math.sin(f)*l.R,{barrels:2,ry:-f+Math.PI/2,elevation:.35});t.push(g)}e.push({obj:h,axis:"y",speed:(c%2?-1:1)*.05})});for(let l=0;l<6;l++){const c=l/7*Math.PI*2+.4,h=26-l*9.5+(n()-.5)*4,u=21+n()*6,d=Math.cos(c)*u,f=Math.sin(c)*u,g=new it;g.position.set(d,h,f),g.rotation.y=-c,i.add(g);const _=4.5+n()*3,m=6+n()*7,p=4.5+n()*3;dn(g,_,m,p,l%2?k.hull:k.hull2,0,0,0,0,0,(n()-.5)*.2,.5),dn(g,_*.7,m*.4,p*.7,k.armor,0,m*.55,0,0,.4,0,.4),V(g,_+.25,.5,p+.25,rt.glowO,0,-m*.28,0),Dg(g,4,1.05,.62,.48,rt.window,0,m*.12,p/2+.06,0,300+l),l%2===0&&t.push(cs(g,.8,k.dark2,k.dark,rt.glowY,0,m/2+.4,0,{barrels:2,ry:n()*3,elevation:.4})),En(g,1.15,2.2,k.dark,rt.glowO,0,-m/2-.8,0),g.children[g.children.length-1].rotation.x=Math.PI/2;const S=new L(Math.cos(c)*6,h,Math.sin(c)*6),x=new L(d,h,f),v=new L().subVectors(x,S),C=new he(new Rn(.22,.22,v.length(),6),et(16742938,{emissive:16742938,emissiveIntensity:1.1,opacity:.75}));C.position.copy(S).addScaledVector(v,.5),C.quaternion.setFromUnitVectors(new L(0,1,0),v.normalize()),i.add(C),fn(i,.65,rt.glowY,S.x,S.y,S.z,9,7)}const a=new it;a.position.y=-38,i.add(a),fn(a,4.4,k.armor,0,0,0,16,12),Ee(a,4.6,.6,k.dark,0,-1.2,0,Math.PI/2,0,0,28);const o=En(a,2.9,5,k.dark,rt.glowO,0,-5.2,0);o.rotation.x=Math.PI/2;for(let l=0;l<4;l++){const c=l/4*Math.PI*2+.4,h=new it;h.position.set(Math.cos(c)*5.2,-2.6,Math.sin(c)*5.2),h.rotation.set(Math.sin(c)*.55,0,-Math.cos(c)*.55),a.add(h);const u=En(h,1.5,3.2,k.dark,rt.glowY,0,-1.6,0);u.rotation.x=Math.PI/2,V(a,4.6,.9,1.3,k.dark2,Math.cos(c)*3.4,-1.4,Math.sin(c)*3.4,0,-c,0)}for(let l=0;l<9;l++){const c=28-l*7.5;Xg(i,c,5.9-Math.abs(c)*.045,12,rt.window,.7)}return Ug(i,{x:[-5.5,5.5],y:[-30,30],z:[-5.5,5.5]},70,[k.dark2,k.armor,k.dark],777,{maxSize:1.5}),i.userData={turrets:t,spinners:e},i}function Xg(i,t,e,n,s,r){const a=new it;a.position.y=t,a.rotation.x=Math.PI/2,i.add(a),Le(a,e,n,r,s,0,{hRatio:.65,dRatio:.3,skip:o=>o%4===2,seed:t*10})}function Va(){const i=new it;i.name="enemyDreadnought";const t=[],e=[],n=Ln(13579),s=126,r=new it;i.add(r),Ee(r,s,15,k.hull,0,0,0,0,0,0,72),Ee(r,s,9,k.hull2,0,0,10,0,0,0,72),Ee(r,s,9,k.armor,0,0,-10,0,0,0,72),Le(r,s+13.5,56,13,[k.armor,k.hull2,k.light,k.hull],0,{hRatio:.62,dRatio:1.5,bevel:!0,seed:11,jitter:!0}),Le(r,s-13.5,48,11,[k.dark2,k.armor,k.hull2],0,{hRatio:.6,dRatio:1.4,bevel:!0,seed:12,jitter:!0}),Le(r,s,64,9.5,[k.light,k.hull,k.hull2],16.5,{hRatio:.72,dRatio:.55,bevel:!0,seed:13,jitter:!0}),Le(r,s,64,9.5,[k.hull2,k.armor],-16.5,{hRatio:.72,dRatio:.55,bevel:!0,seed:14,jitter:!0}),Le(r,s+7,96,2.1,rt.window,17.2,{hRatio:.62,dRatio:.3,seed:21,skip:_=>_%6===4}),Le(r,s-7.5,88,2.1,rt.window,17.2,{hRatio:.62,dRatio:.3,seed:22,skip:_=>_%5===3}),Le(r,s+19.5,72,2.4,rt.window,0,{hRatio:.6,dRatio:1.6,seed:23,skip:_=>_%4===2}),Ee(r,s-15.5,.9,rt.glowO,0,0,6,0,0,0,72),Ee(r,s+15.5,.9,rt.glowO,0,0,-6,0,0,0,72);for(let _=0;_<16;_++){const m=_/16*Math.PI*2+.12;t.push(Zi(r,3.4,[k.hull2,k.dark],rt.glowO,Math.cos(m)*(s+16),Math.sin(m)*(s+16),4,m,{barrels:3,elevation:.25}))}for(let _=0;_<12;_++){const m=_/12*Math.PI*2+.3;t.push(Zi(r,2.4,[k.dark2,k.dark],rt.glowY,Math.cos(m)*(s-16),Math.sin(m)*(s-16),6,m+Math.PI,{barrels:2,elevation:.4}))}for(let _=0;_<10;_++){const m=_/10*Math.PI*2+.31;En(r,6.5,13,k.dark,rt.glowO,Math.cos(m)*s,Math.sin(m)*s,-24)}for(let _=0;_<18;_++){const m=_/18*Math.PI*2+.17,p=s+30+_%3*5,S=dn(r,17,9,2.2,_%3?k.armor:k.light,Math.cos(m)*p,Math.sin(m)*p,(n()-.5)*14,0,0,m+Math.PI/2,.7);S.rotation.x=(n()-.5)*.35,V(r,12,1.1,1.1,rt.glowO,Math.cos(m)*p,Math.sin(m)*p,2.2,0,0,m+Math.PI/2)}e.push({obj:r,axis:"z",speed:.016});const a=new it;i.add(a);const o=new qe(46,28,20,0,Math.PI*2,.72,Math.PI-.72);pt(a,o,k.hull,0,0,-4,Math.PI/2,0,0);const l=new qe(47.5,24,16,0,Math.PI*2,.72,Math.PI-.72);pt(a,l,k.hull2,0,0,-10,Math.PI/2,0,0);for(let _=0;_<60;_++){const m=n()*Math.PI*2,p=Math.acos(2*n()-1),S=new L(Math.sin(p)*Math.cos(m),Math.cos(p),Math.sin(p)*Math.sin(m));if(S.z>.55&&Math.hypot(S.x,S.y)<.62)continue;const x=dn(a,11+n()*8,2.2,11+n()*8,[k.armor,k.light,k.hull2,k.dark2][_%4],S.x*46.5,S.y*46.5,-4+S.z*46.5,0,0,0,.8);x.lookAt(x.position.clone().add(S)),x.rotateX(Math.PI/2)}for(const[_,m,p]of[[.55,39,14],[0,46.8,-4],[-.55,39,-22]])Le(a,m,56,2,rt.window,p,{hRatio:.62,dRatio:.35,seed:30+_*10,skip:S=>S%6===5});Ee(a,46.8,1.1,rt.glowO,0,0,-4,0,0,0,64);for(let _=0;_<10;_++){const m=_/10*Math.PI*2+.2;t.push(Zi(a,2.7,[k.hull2,k.dark],rt.glowO,Math.cos(m)*47,Math.sin(m)*47,-6,m,{barrels:2,elevation:.3}))}En(a,13,20,k.dark,rt.glowO,0,0,-56);for(let _=0;_<6;_++){const m=_/6*Math.PI*2;En(a,5.5,12,k.dark,rt.glowY,Math.cos(m)*30,Math.sin(m)*30,-44)}for(let _=0;_<4;_++){const m=_/4*Math.PI*2+Math.PI/4,p=s-44,S=44+p/2;V(i,p,9,13,k.hull2,Math.cos(m)*S,Math.sin(m)*S,-4,0,0,m),V(i,p*.92,2.2,2.2,rt.glowO,Math.cos(m)*S,Math.sin(m)*S,3.4,0,0,m);for(let x=0;x<5;x++){const v=56+x*(p-16)/4;dn(i,9,12.5,15,x%2?k.armor:k.light,Math.cos(m)*v,Math.sin(m)*v,-4,0,0,m,1)}t.push(Zi(i,2.5,[k.dark2,k.dark],rt.glowY,Math.cos(m)*(s-34),Math.sin(m)*(s-34),4,m,{barrels:2,elevation:.45}))}const c=new it;c.position.set(0,0,38),i.add(c);const h=52,u=30;V(c,h+14,7,16,k.armor,0,u/2+3.5,4),V(c,h+14,7,16,k.armor,0,-u/2-3.5,4),V(c,7,u,16,k.hull2,-h/2-3.5,0,4),V(c,7,u,16,k.hull2,h/2+3.5,0,4),Le(c,33,20,5.2,[k.light,k.hull],11,{hRatio:.72,dRatio:.5,bevel:!0,seed:41,skip:_=>Math.abs(Math.sin(_/20*Math.PI*2))<.2}),V(c,h+6,1.1,1.1,rt.glowR,0,u/2+.6,12.2),V(c,h+6,1.1,1.1,rt.glowO,0,-u/2-.6,12.2);for(const _ of[-1,1]){V(c,1.1,u,1.1,rt.glowO,_*(h/2+.6),0,12.2);for(let m=0;m<3;m++)V(c,1.4,5.5,26,rt.glowY,_*(h/2-.4),-9+m*9,-8)}const d=et(2896186,{metalness:.5,roughness:.55,doubleSide:!0});V(c,h,1.6,58,d,0,-u/2+.8,-17),V(c,h,1.6,58,d,0,u/2-.8,-17),V(c,1.6,u,58,d,-h/2+.8,0,-17),V(c,1.6,u,58,d,h/2-.8,0,-17),V(c,h,u,1.6,et(1316637,{metalness:.2,roughness:.9}),0,0,-45);for(const _ of[-16,0,16]){V(c,.9,.5,56,rt.glowO,_-2.6,-u/2+1.8,-16),V(c,.9,.5,56,rt.glowO,_+2.6,-u/2+1.8,-16);for(let m=0;m<8;m++)V(c,6.4,.5,1.1,k.dark,_,-u/2+1.7,8-m*7)}for(let _=0;_<6;_++)V(c,14,.7,1.4,_%2?rt.glowY:rt.glowO,0,u/2-2,6-_*9);pt(c,new pn(7.5,16),rt.glowO,0,1,-44),Ee(c,10,1.1,k.dark,0,1,-43.6,0,0,0,24),[[-19,-6],[19,-6],[-19,-26],[19,-26]].forEach(([_,m],p)=>{const S=nl(p%5,Us[p%3].id);S.scale.setScalar(1.9),S.position.set(_,-u/2+5.2,m),c.add(S)});for(const _ of[-1,1])t.push(Zi(i,2.2,[k.dark2,k.dark],rt.glowY,_*40,-30,36,Math.atan2(-30,_*40),{barrels:2,elevation:.5}));const f=[],g=[];for(const _ of[-1,1]){const m=new it;m.position.set(0,_*(s+4),0),_<0&&(m.rotation.z=Math.PI),i.add(m),Me(m,15,18,9,20,k.dark2,0,2,0),Me(m,12,14.5,6,20,k.hull2,0,8.5,0);const p=fn(m,10.5,Ft(16731410,1.35),0,12,0,20,14),S=new it;S.position.y=15,m.add(S),Ee(S,14,1.15,k.dark,0,0,0,Math.PI/2,0,0,36);const x=new it;x.rotation.x=Math.PI/2,S.add(x),Le(x,14,10,3,rt.glowR,0,{hRatio:.8,dRatio:.8,seed:51});const v=new it;v.position.y=19.5,v.rotation.z=.45,m.add(v),Ee(v,11.5,.85,k.armor,0,0,0,Math.PI/2,0,0,32);const C=new it;C.rotation.x=Math.PI/2,v.add(C),Le(C,11.5,8,2.4,rt.glowY,0,{hRatio:.8,dRatio:.8,seed:52});for(let A=0;A<4;A++){const R=A/4*Math.PI*2+.4;V(m,2.2,15,2.2,k.dark,Math.cos(R)*15.5,6,Math.sin(R)*15.5,Math.sin(R)*.2,0,-Math.cos(R)*.2)}m.name="shieldGen",p.name="shieldDome",S.name="shieldRingA",v.name="shieldRingB",g.push({group:m,dome:p,ring:S,ring2:v}),e.push({obj:S,axis:"y",speed:.9},{obj:v,axis:"y",speed:-1.4})}return i.userData={turrets:t,shieldGens:g,spinners:e,hangar:{group:c,iris:f},setHatchOpen(_){c.position.z=38}},i.userData.setHatchOpen(0),i}function qg(i=0){const t=new it;t.name="enemyMediumCarrier";const e=[],n=[],s=[],r=et(1053464,{metalness:.2,roughness:.95}),a=(M,y,w,U,D,F,q,G=0)=>pt(M,new sn(y,w),U,D,F,q,0,G,0),o=(M,y,w,U,D,F,q)=>(M.name=`destructible_${y}`,s.push({obj:M,kind:y,hp:w,score:U,radius:D,canFire:F,explodeScale:q}),M),l=(M,y,w,U,D)=>{const F=new it;F.position.set(M,y,w),F.scale.setScalar(U),t.add(F),V(F,6.4,1.6,6.4,k.dark2,0,.8,0),V(F,5.2,2.6,6.2,k.hull2,0,2.9,-.4);for(const q of[-1.5,1.5])V(F,.75,.75,7.5,k.dark,q,3.6,4.6),a(F,.8,.8,rt.glowO,q,3.6,8.4);return a(F,2.6,.9,rt.glowR,0,3.4,2.75),e.push(F),o(F,"aaTurret",42,600,8,D,1.7)},c=(M,y,w,U)=>{const D=new it;D.position.set(M,y,w),D.scale.setScalar(U),t.add(D),Me(D,3.4,4.1,1.8,6,k.dark2,0,.9,0),V(D,6.6,3.2,7.2,k.armor,0,3.4,-.5);for(const F of[-2.1,0,2.1])V(D,.85,.85,8.6,k.dark,F,4.2,5.2),a(D,.9,.9,rt.glowY,F,4.2,9.55);return a(D,3.4,1,rt.glowR,0,3.9,3.15),e.push(D),o(D,"defenseCannon",65,900,9.5,!0,2)},h=(M,y,w,U,D=0)=>{const F=new it;F.position.set(M,y,w),F.rotation.y=D,F.scale.setScalar(U),t.add(F),V(F,7.4,8.2,5.4,k.hull2,0,0,0),V(F,8.2,1.4,6,k.dark2,0,4.6,0);for(const q of[-1.9,1.9])for(const G of[-2,1.6])a(F,2.5,2.5,r,q,G,2.76),a(F,1.1,1.1,rt.glowO,q,G,2.82);return a(F,7.4,.8,rt.glowR,0,-3.4,2.76),o(F,"missilePod",55,800,8.5,!1,2.1)},u=(M,y,w,U)=>{const D=new it;return D.position.set(M,y,w),D.scale.setScalar(U),t.add(D),V(D,4.6,2.2,4.6,k.dark2,0,1.1,0),Me(D,.55,.95,10.5,5,k.dark,0,7.2,0),V(D,8.6,.7,.7,k.dark,0,10.6,0),pt(D,new Hn(3.1,1.7,6),k.armor,0,12.6,1.2,Math.PI/2.6,0,0),pt(D,new Te(1.15,0),rt.glowR,0,13.4,0),a(D,2.2,.8,rt.glowO,0,1.4,2.36),o(D,"sensorTower",36,700,7.5,!1,1.6)},d=(M,y,w,U)=>{const D=new it;return D.position.set(M,y,w),D.scale.setScalar(U),t.add(D),Me(D,3.3,3.3,12.5,8,k.armor,0,0,0),V(D,3.4,1.5,3.4,k.dark2,0,6.9,0),a(D,4.6,1,rt.glowO,0,2.2,3.32),a(D,4.6,1,rt.glowR,0,-3.4,3.32),o(D,"fuelTank",30,650,8,!1,2.4)},f=[[-17,66],[17,66],[29,52],[31,40],[24,14],[17,-22],[9,-52],[0,-84],[-9,-52],[-17,-22],[-24,14],[-31,40],[-29,52]],g=new Os;f.forEach(([M,y],w)=>w?g.lineTo(M,y):g.moveTo(M,y)),g.closePath();const _=new Kr(g,{depth:27,bevelEnabled:!0,bevelThickness:3.2,bevelSize:2.7,bevelSegments:1,steps:1});_.translate(0,0,-13.5),pt(t,_,k.hull);for(const[M,y,w,U]of[[-19,50,11,9],[19,50,11,9],[-20,-2,9,14],[20,-2,9,14],[-11,-38,8,13],[11,-38,8,13]])V(t,w,U,2.2,k.hull2,M,y,17.2);const m=pt(t,mi(7,5.5,58,.06),k.light,0,-34,18.5,Math.PI/2,0,0);m.rotation.z=Math.PI,a(t,1.1,58,rt.glowO,0,-40,21.6),pt(t,new Te(2.2,0),rt.glowR,0,-79,10);for(const M of[-1,1])pt(t,mi(3.2,28,16,.1),k.armor,M*12,-34,0,0,0,Math.PI+M*.42),a(t,.9,14,rt.glowO,M*15.5,-50,5).rotation.z=M*.42;const p=new it;p.position.set(0,64,0),t.add(p),pt(p,ns([{z:17,w:9,h:5,y:2.5},{z:7,w:29,h:21,y:10.5},{z:-5,w:34,h:28,y:14},{z:-20,w:10,h:8,y:4}]),k.light);const S=a(p,17,1.1,rt.glowR,0,16.5,12.4);S.rotation.x=-.62;const x=a(p,11,.8,rt.window,0,20.5,10.6);x.rotation.x=-.62;for(const M of[-1,1])pt(p,mi(4.5,17,26,.12),k.armor,M*19,0,-3,0,0,M*.38),a(p,15,.9,rt.window,M*17.8,10,0,M*Math.PI/2),a(p,.9,11,rt.glowO,M*24.5,7,6).rotation.z=M*.38;pt(p,mi(3.2,19,34,.08),k.hull2,0,20,-7),a(p,.8,12,rt.glowO,1.7,27,-16,Math.PI/2).rotation.z=.5,a(p,.8,12,rt.glowO,-1.7,27,-16,-Math.PI/2).rotation.z=-.5;const v=new it;v.position.set(0,36,-13),p.add(v),pt(v,mi(15,3.4,2.2,.1),k.dark2,0,-1.7,0),pt(v,new Te(1.4,0),rt.glowR,0,1.2,0),n.push({obj:v,axis:"y",speed:.7});for(const M of[-1,1]){V(t,16,6,14,k.dark2,M*28,44,0),a(t,14,1.1,rt.glowO,M*28,47.6,7.1);const y=new it;y.position.set(M*38,42,0),t.add(y),pt(y,ns([{z:15,w:4,h:5,y:0},{z:4,w:14,h:18,y:0},{z:-13,w:11,h:14,y:0}]),k.hull2),a(y,17,1.8,rt.glowO,M*6.4,2.5,0,M*Math.PI/2),a(y,9,.8,rt.glowR,0,-3.4,8.7),a(y,6,.7,rt.glowO,0,-6.8,8.2)}const C=M=>{const y=[[66,17],[52,29],[40,31],[14,24],[-22,17],[-52,9],[-84,0]];for(let w=0;w<y.length-1;w++){const[U,D]=y[w],[F,q]=y[w+1];if(M<=U&&M>=F)return D+(q-D)*(U-M)/(U-F)}return 0};for(const M of[-1,1]){const y=M*Math.PI/2,w=[[47,15,17,2,k.armor],[30,18,22,-3,k.hull2],[11,19,18,3,k.dark2],[-9,18,21,-2,k.armor],[-29,17,16,2,k.hull2],[-47,14,13,0,k.dark2]];for(const[G,J,X,ht,xt]of w){const wt=M*(C(G)+.8),Vt=-M*.2;V(t,4.2,J,X,xt,wt,G,ht,0,0,Vt),a(t,X*.62,.9,rt.glowO,M*(C(G)+3.05),G+J*.22,ht,y)}for(const[G,J,X]of[[33,42,11],[-19,70,10]]){const ht=M*(C(G)+1.6);V(t,3.4,J,3.6,k.dark2,ht,G,X,0,0,-M*.2),a(t,.8,J*.82,rt.glowR,M*(C(G)+3.4),G,X,y).rotation.z=-M*.2}const U=new it;U.position.set(M*25.5,-6,0),t.add(U),pt(U,ns([{z:13,w:5,h:6,y:0},{z:3,w:13,h:15,y:0},{z:-12,w:10,h:12,y:0}]),k.hull2),V(U,14,2.4,19,k.dark2,0,8.2,0),a(U,16,1.6,rt.glowO,M*6.2,1.5,0,y),a(U,8,.8,rt.glowR,0,-4.2,10.2);const D=new it;D.position.set(M*28.5,33,-7),t.add(D),Me(D,4.4,5.6,17,7,k.armor,0,0,0,Math.PI/2),Me(D,5.9,5.9,2.2,7,k.dark2,0,0,4,Math.PI/2),pt(D,new pn(3.6,7),rt.glowO,0,0,-8.6,0,Math.PI,0),a(D,13,.9,rt.glowR,M*5.2,1.8,0,y),pt(t,mi(19,3,21,.12),k.armor,M*33,57,-3,0,0,-M*.42),a(t,15,.8,rt.glowO,M*39,61.5,-3,y).rotation.z=-M*.42;const F=new it;F.position.set(M*36,-16,0),t.add(F),V(F,34,2.2,27,k.dark2,0,0,0),V(F,34,3.2,2,k.armor,0,-2.4,12.5),V(F,34,3.2,2,k.armor,0,-2.4,-12.5);for(const G of[-8,0,8])pt(F,new sn(31,.9),rt.glowO,0,1.16,G,-Math.PI/2,0,0);a(F,26,1,rt.glowR,M*17.1,.4,0,y);for(const G of[-9,9])V(F,20,2.4,2.4,k.dark,-M*8,-7.5,G,0,0,M*.62);pt(F,mi(3,7,24,.15),k.armor,-M*15.5,1.1,0,0,0,M*.5);let q=i*7+(M>0?3:0);for(const G of[32,44])for(const J of[-8,0,8]){const X=nl(q%5,Us[(q*2+i)%3].id);q++,X.position.set(M*G,-11.6,J),X.rotation.y=M*Math.PI/2,X.scale.setScalar(1.75),t.add(X),o(X,"parkedFighter",22,450,7,!1,1.3)}for(let G=0;G<4;G++){const J=42-G*20;a(t,2.4,1.1,rt.window,M*(C(J)+3.1),J,-6+G%2*9,y)}}const A=new it;A.position.set(0,24,15.8),t.add(A);const R=(M,y,w)=>{const U=new Os;return M.forEach(([D,F],q)=>q?U.lineTo(D,F):U.moveTo(D,F)),U.closePath(),pt(A,new tl(U),y,0,0,w)};R([[-13,23],[13,23],[17.5,8],[13.5,-17],[0,-27],[-13.5,-17],[-17.5,8]],k.hull2,1.2),R([[-9.5,18],[9.5,18],[13,6],[9.5,-13],[0,-21],[-9.5,-13],[-13,6]],k.light,2.6),V(A,5.2,44,2.6,k.armor,0,0,5.2),a(A,1.1,40,rt.glowO,0,0,6.6);for(const M of[-1,1])a(A,.7,26,k.dark,M*8.6,1,2.8).rotation.z=M*.22,a(A,.8,15,rt.glowR,M*11.8,9,2.9).rotation.z=M*.22,a(A,7,.7,rt.glowO,M*7.5,-15.5,2.9).rotation.z=-M*.35;a(A,13,.8,rt.glowY,0,19.5,2.9);for(const M of[-1,1]){for(let y=0;y<6;y++){const w=52-y*15,U=w>14?28-(52-w)*.16:22-(14-w)*.18;a(t,1.8,1.2,rt.window,M*(U-3),w,18.4)}a(t,.9,32,rt.glowO,M*24.5,30,15.5).rotation.z=M*.12}for(const[M,y,w]of[[0,50,6.5],[-13,42,3.8],[13,42,3.8]])pt(t,new Hn(w,10,7),k.dark,M,y,-19,-Math.PI/2,0,0),pt(t,new pn(w*.72,7),rt.glowO,M,y,-23.6,0,Math.PI,0);for(const M of[-1,1])l(M*24,53,15,1.3,!0),l(M*25.5,3.2,0,1.15,!0),l(M*13.5,-44,15,1.1,!1),l(M*38,51.5,2,1.25,!0),c(M*19.5,42,19,1.25),h(M*38,40,13.5,1.25),h(M*17.5,-30,0,1.15,M*Math.PI/2),u(M*26,60,13,1.2),d(M*26,16,15,1.25),d(M*9.5,-60,11,1.1),d(M*27.5,21,-7,1.15),l(M*15.5,-40,5,1.05,!0).rotation.y=M*Math.PI/2;const I=new it;for(;t.children.length;)I.add(t.children[0]);return I.scale.setScalar(.85),I.position.y=-8.5,t.add(I),t.userData={turrets:e,spinners:n,destructibles:s},t}function Uc(){const i=new it;i.name="allyBattleship";const t=[],e=[],n=Ln(24680);pt(i,ns([{z:104,w:2,h:3,y:0},{z:84,w:13,h:15,y:0},{z:52,w:21,h:24,y:0},{z:12,w:25,h:28,y:0},{z:-34,w:23,h:26,y:0},{z:-72,w:16,h:19,y:0},{z:-100,w:5,h:7,y:0}]),de.hull),fn(i,4.2,de.light,0,0,100,16,12),fn(i,1.7,ie.glowC,0,0,103.6,12,9);for(const r of[-1,1])V(i,.8,.8,130,ie.glowC,r*11.6,5.5,2,0,r*.035,0),V(i,.8,.8,110,ie.glowC,r*10.8,-7,-4,0,r*.04,0);Ee(i,13.5,1,ie.glowC,0,0,62,0,0,0,40),Ee(i,12.2,1,de.dark,0,0,-58,0,0,0,40);for(let r=0;r<44;r++){const a=78-n()*156,o=13.5-Math.abs(a)*.055,l=n()*Math.PI*2,c=dn(i,8+n()*7,1.8,9+n()*8,[de.armor,de.light,de.hull2,de.dark2][r%4],Math.cos(l)*o,Math.sin(l)*o,a,0,0,0,.7);c.lookAt(Math.cos(l)*o*2,Math.sin(l)*o*2,a),c.rotateX(Math.PI/2)}for(const r of[44,18,-10,-38])Le(i,14.2-Math.abs(r)*.04,40,1.8,ie.window,r,{hRatio:.62,dRatio:.35,seed:60+r,skip:a=>a%6===4});for(const[r,a,o]of[[14.5,34,0],[15.5,2,0],[14.5,-30,0],[-14.5,20,1],[-15,-14,1]]){const l=cs(i,2.6,de.hull2,de.dark,ie.glowC,0,r,a,{barrels:3,ry:(n()-.5)*.7,elevation:.22});o&&(l.rotation.x=Math.PI),t.push(l)}const s=[];for(const[r,a]of[[38,47],[-40,52]]){const o=new it;o.position.z=r,i.add(o),Ee(o,a,4.6,de.hull2,0,0,0,0,0,0,56),Ee(o,a,1.6,ie.glowC,0,0,4.8,0,0,0,56),Le(o,a+4.2,36,6.5,[de.armor,de.light,de.hull],0,{hRatio:.6,dRatio:1.25,bevel:!0,seed:70+r,jitter:!0}),Le(o,a,48,1.9,ie.window,5.2,{hRatio:.62,dRatio:.3,seed:71+r,skip:l=>l%5===3});for(let l=0;l<4;l++){const c=l/4*Math.PI*2+.4,h=Math.cos(c)*a,u=Math.sin(c)*a;fn(o,6.2,de.armor,h,u,0,14,10),t.push(Zi(o,2,[de.hull2,de.dark],ie.glowC,h*1.06,u*1.06,3,c,{barrels:2,elevation:.35})),En(o,3.4,7,de.dark,ie.glowC,h,u,-8)}for(let l=0;l<4;l++){const c=l/4*Math.PI*2,h=a-12;V(o,h,3.6,5,de.dark2,Math.cos(c)*(12+h/2),Math.sin(c)*(12+h/2),0,0,0,c),V(o,h*.9,1.1,1.1,ie.glowC,Math.cos(c)*(12+h/2),Math.sin(c)*(12+h/2),2.8,0,0,c)}s.push(o),e.push({obj:o,axis:"z",speed:r>0?.12:-.09})}En(i,8.5,15,de.dark,ie.glowC,0,0,-106);for(let r=0;r<4;r++){const a=r/4*Math.PI*2+.4;En(i,3.6,9,de.dark,ie.glowB,Math.cos(a)*11,Math.sin(a)*11,-96)}for(let r=0;r<10;r++){const a=r/10*Math.PI*2+.3,o=60-r*13,l=30+r%2*7,c=dn(i,11,6,1.6,r%3?de.armor:de.light,Math.cos(a)*l,Math.sin(a)*l,o,0,0,a+Math.PI/2,.6);c.rotation.y=(n()-.5)*.4,V(i,7.5,.9,.9,ie.glowC,Math.cos(a)*l,Math.sin(a)*l,o+1.4,0,0,a+Math.PI/2)}return zr(i,13,de.dark,ie.glowC,5,13,-52),zr(i,10,de.dark,ie.glowC,-6,12,48),i.userData={turrets:t,spinners:e,warpRings:s},i}const Tn=[{id:1,dur:14,en:"CUT 01 // LAUNCH",jp:"味方母艦カタパルトから発進",bgm:"launch",cue:"slice_launch"},{id:2,dur:16,en:"CUT 02 // ALLIED FLEET",jp:"味方艦隊に見送られて — 艦隊戦の中へ",bgm:"space",cue:"slice_fleet"},{id:3,dur:14,en:"CUT 03 // BANDITS INBOUND",jp:"敵編隊 第1波",bgm:"space",cue:"slice_bandits"},{id:4,dur:22,en:"CUT 04 // CARRIER FLEET BREAKTHROUGH",jp:"中型敵母艦の艦隊を通り抜けろ",bgm:"space",cue:"slice_carrier_fleet"},{id:5,dur:20,en:"CUT 05 // MOTHERSHIP",jp:"敵母船 — 発進口シールド発生器を破壊せよ",bgm:"boss_ship",cue:"slice_shield"},{id:6,dur:10,en:"CUT 06 // LAUNCH BAY BREACH",jp:"離発着口へ逆流突入",bgm:"boss_ship",cue:"slice_bay"},{id:7,dur:16,en:"CUT 07 // HANGAR DECK",jp:"格納庫デッキ — 駐機中の敵機を叩け",bgm:"reentry",cue:"slice_hangar_deck"},{id:8,dur:12,en:"CUT 08 // INNER HATCH",jp:"内部ハッチを撃って破壊せよ",bgm:"reentry",cue:"slice_inner_hatch"},{id:9,dur:20,en:"CUT 09 // FACTORY DECK",jp:"船内工場 — 生産ラインを破壊せよ",bgm:"reentry",cue:"slice_factory"},{id:10,dur:18,en:"CUT 10 // REACTOR CORE",jp:"エネルギーコア・弱点",bgm:"boss_final",cue:"slice_core"},{id:11,dur:10,en:"CUT 11 // ESCAPE",jp:"爆発から脱出",bgm:"boss_final",cue:"slice_escape"},{id:12,dur:8,en:"CUT 12 // TARGET DESTROYED",jp:"母船大爆発・帰還",bgm:"victory",cue:"slice_victory"}],Rr=Tn.reduce((i,t)=>i+t.dur,0),gt=(i,t,e)=>new L(i,t,e),gi=(i,t,e)=>Math.max(t,Math.min(e,i)),on=(i,t,e)=>i+(t-i)*e,Yg=[[0,0,300],[0,0,120],[0,3,-80],[-55,14,-300],[-150,30,-520],[-80,16,-740],[45,4,-905],[25,2,-1030],[-30,8,-1160],[-104,22,-1348],[107,-64,-1472],[-111,-54,-1592],[126,40,-1698],[150,105,-1835],[430,210,-1660],[150,500,-1580],[-470,170,-1540],[-230,-420,-1520],[270,-340,-1480],[90,-60,-1780],[0,0,-1900],[0,0,-2040],[6,3,-2210],[-7,-2,-2370],[0,0,-2480],[4,2,-2520],[0,0,-2620],[8,4,-2780],[-8,-4,-2930],[0,0,-3040],[58,26,-3120],[66,-12,-3220],[8,-26,-3290],[-14,10,-3460],[16,-12,-3620],[0,0,-3780],[130,55,-3960],[300,95,-4140]],jg=[0,2,6,8,13,18,21,24,26,29,32,35],ji=gt(0,0,-2050),yr=[{pos:gt(-186,46,-1348),rotY:.28,scale:1.28},{pos:gt(190,-40,-1472),rotY:-.32,scale:1.42},{pos:gt(-194,-30,-1592),rotY:.16,scale:1.32},{pos:gt(208,66,-1698),rotY:-.48,scale:1.16},{pos:gt(-545,235,-1760),rotY:.55,scale:1.02}],De=gt(0,0,-3180),Ha=gt(0,0,-1955),_i=-2560,Rs=1.9;class $g{constructor(t,e={}){this.canvas=t,this.hooks=e,this.mode="attract",this.time=0,this.cutIndex=-1,this.score=0,this.hull=100,this.plasma=0,this.kills=0,this.shots=0,this.hits=0,this.crewScores=[0,0,0,0,0,0],this.input={aimYaw:0,aimPitch:0,firing:!1,plasmaHeld:!1,steerX:0,steerY:0},this.autoplay=!1,this.speedMul=1,this.shake=0,this.fireTimer=0,this.gunSide=1,this.plasmaCharging=!1,this.targets=[],this.bullets=[],this.spawnQueue=[],this.rand=Ln(20261224),this.renderer=new zm({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.scene=new km,this.scene.background=new Jt(263692),this.scene.fog=new Jo(263692,1100,5400),this.camera=new tn(68,16/9,.1,14e3),this.rig=new it,this.rig.add(this.camera),this.scene.add(this.rig),this._buildLights(),this._buildRail(),this._buildEnvironment(),this._buildShips(),this._buildSwarm(),this._buildInterior(),this._buildEffects(),this._buildPlayerAndWingmen(),this._last=performance.now(),this._raf=requestAnimationFrame(n=>this._loop(n)),this.resize()}_buildLights(){this.scene.add(new wg(12440575,1712176,.85));const t=new Pc(16777215,2.4);t.position.set(600,900,400),this.scene.add(t);const e=new Pc(8956671,.5);e.position.set(-700,-300,-500),this.scene.add(e),this.interiorLight=new Cc(16752720,0,420,1.2),this.scene.add(this.interiorLight),this.coreLight=new Cc(16734746,0,520,1.1),this.coreLight.position.copy(De),this.scene.add(this.coreLight)}_buildRail(){const t=Yg.map(r=>gt(...r));this.curve=new gh(t,!1,"centripetal",.5),this.curve.arcLengthDivisions=1200;const e=this.curve.getLength(),n=this.curve.getSpacedPoints(2400);this.cutU=jg.map(r=>{const a=t[r];let o=0,l=1e18;return n.forEach((c,h)=>{const u=c.distanceToSquared(a);u<l&&(l=u,o=h)}),o/2400}),this.cutU.push(1),this.railLength=e,this.cutStartTime=[];let s=0;for(const r of Tn)this.cutStartTime.push(s),s+=r.dur}_uAtTime(t){let e=Tn.length-1;for(let r=0;r<Tn.length;r++)if(t<this.cutStartTime[r]+Tn[r].dur){e=r;break}const n=gi((t-this.cutStartTime[e])/Tn[e].dur,0,1),s=n;return{u:on(this.cutU[e],this.cutU[e+1],s),cut:e,local:n}}_buildEnvironment(){const t=new ye,e=2600,n=new Float32Array(e*3),s=new Float32Array(e*3),r=Ln(777);for(let f=0;f<e;f++){const g=r()*Math.PI*2,_=Math.acos(2*r()-1),m=3800;n[f*3]=m*Math.sin(_)*Math.cos(g),n[f*3+1]=m*Math.cos(_),n[f*3+2]=-2e3+m*Math.sin(_)*Math.sin(g);const p=.55+r()*.45,S=r()<.25;s[f*3]=p,s[f*3+1]=p*(S?.85:.95),s[f*3+2]=p*(S?.7:1)}t.setAttribute("position",new _e(n,3)),t.setAttribute("color",new _e(s,3)),this.stars=new vc(t,new Io({size:1.7,sizeAttenuation:!1,vertexColors:!0,fog:!1,depthWrite:!1})),this.scene.add(this.stars);const a=new it;a.position.set(-2700,-1350,-4600),pt(a,new qe(620,28,20),et(4020856,{metalness:.05,roughness:.95})),pt(a,new qe(636,28,20),et(7321599,{emissive:2779903,emissiveIntensity:.35,opacity:.16}));const o=pt(a,new Ds(760,1150,48),et(10336460,{opacity:.28,doubleSide:!0,metalness:0,roughness:1}));o.rotation.x=Math.PI/2.35,this.scene.add(a);const l=new Si(1,0),c=new dc(l,et(6975608,{roughness:.9}),150),h=new ee,u=new en,d=new ze;for(let f=0;f<150;f++){const g=r()<.5?-1:1,_=gt(g*(480+r()*900),(r()-.5)*800,-300-r()*2400);d.set(r()*3,r()*3,r()*3),u.setFromEuler(d);const m=4+r()*18;h.compose(_,u,gt(m,m*(.6+r()*.7),m)),c.setMatrixAt(f,h)}this.scene.add(c),this.dock=this._buildDock(),this.scene.add(this.dock)}_buildDock(){const t=new it,e=et(4348284,{metalness:.45,roughness:.55,doubleSide:!0}),n=et(2569805,{metalness:.5,roughness:.5}),s=et(6258603,{metalness:.5,roughness:.45}),r=132,a=68,o=80,l=520;V(t,r,2.4,l,et(3031129,{metalness:.55,roughness:.5}),0,-a/2,o),V(t,r,2,l,e,0,a/2,o),V(t,2,a,l,e,-r/2,0,o),V(t,2,a,l,e,r/2,0,o);for(const c of[-1,1])V(t,.8,.8,l,Ft(3520255,1.6),c*(r/2-1.4),14,o),V(t,.8,.8,l,Ft(3531007,1.4),c*(r/2-1.4),-16,o),V(t,.8,.8,l,Ft(12577535,1.2),c*(r/2-1.4),28,o);for(let c=0;c<11;c++){const h=320-c*48;for(const u of[-1,1])V(t,3.6,a,3.6,c%2?n:s,u*(r/2-1.8),0,h),V(t,1.3,9,1.3,Ft(3531007,1.7),u*(r/2-4.2),8,h-16),V(t,1.3,9,1.3,Ft(16761405,1.4),u*(r/2-4.2),-14,h-16);V(t,r,3.6,3.6,c%2?s:n,0,a/2-1.8,h),V(t,26,1.1,1.8,Ft(c%2?3531007:12577535,1.8),0,a/2-4.4,h-10)}for(const c of[-42,-21,0,21,42]){V(t,3,.9,500,et(1845048,{metalness:.6,roughness:.4}),c,-a/2+1.6,o);for(const h of[-1,1])V(t,.6,.5,500,Ft(c===0?16761405:3520255,1.7),c+h*3.6,-a/2+1.7,o);for(let h=0;h<14;h++)V(t,8.6,.55,2,et(3821939,{metalness:.5,roughness:.45}),c,-a/2+1.5,310-h*37);V(t,11,15,1.3,s,c,-a/2+8.5,330,-.5,0,0),V(t,11,1.2,1.2,Ft(3531007,1.6),c,-a/2+15.2,326.4)}for(const c of[-1,1])V(t,5,a+8,6,s,c*(r/2+1),0,-178);V(t,r+10,5,6,s,0,a/2+2.5,-178),V(t,r+10,5,6,n,0,-a/2-2.5,-178),V(t,r+4,1.2,1.2,Ft(3531007,1.9),0,a/2-.6,-174),V(t,r+4,1.2,1.2,Ft(16761405,1.6),0,-a/2+.6,-174),pt(t,new Ge(88,14,7,26),et(6258603,{metalness:.45,roughness:.46}),0,0,-196),pt(t,new Ge(104,1.8,5,36),Ft(3520255,1.7),0,0,-188);for(let c=0;c<16;c++){const h=c/16*Math.PI*2;V(t,20,9,8,et(c%2?4613263:11125474,{metalness:.45,roughness:.45}),Math.cos(h)*106,Math.sin(h)*106,-192,0,0,h+Math.PI/2),V(t,3.6,1.8,1.8,Ft(12577535,1.5),Math.cos(h+.19)*90,Math.sin(h+.19)*90,-182,0,0,h)}return yn(t)}_prepareShip(t,e){t.updateMatrixWorld(!0);const n=new Set,s=[];t.traverse(a=>{a!==t&&e(a)&&(a.name=`excl_${s.length}_${a.name||"part"}`,n.add(a),s.push(a))});const r=yn(t,n);return r.userData.excluded=s.map((a,o)=>{const l=r.children.find(c=>c.name===a.name);return{orig:a,clone:l}}),r}_buildShips(){this.fleetGroup=new it,this.scene.add(this.fleetGroup),this.bgShips=[];const t=(x,v,C,A,R)=>{const I=this._prepareShip(Uc(),()=>!1);return I.position.set(x,v,C),I.rotation.y=A,I.scale.setScalar(R),I},e=t(-385,115,-700,.38,1.45),n=t(435,-85,-880,-.34,1.3),s=t(-520,-120,-1120,.58,1.65),r=t(560,175,-1240,-.62,1.2),a=t(430,-60,-4200,-.35,1.3),o=this._prepareShip(Dc(),()=>!1);o.position.set(520,110,-1080),o.rotation.z=.12,o.scale.setScalar(1.15);const l=this._prepareShip(Va(),()=>!1);l.position.set(920,330,-1980),l.scale.setScalar(1.1),l.rotation.y=-.4;const c=this._prepareShip(Dc(),()=>!1);c.position.set(-720,250,-1620),c.rotation.z=-.2;for(const[x,v,C]of[[e,"ally","allyStart"],[n,"ally","allyStart"],[s,"ally","allyStart"],[r,"ally","allyStart"],[a,"ally","allyReturn"],[o,"enemy","enemyBg"],[l,"enemy","enemyBg"],[c,"enemy","enemyBg"]])this.fleetGroup.add(x),this.bgShips.push({obj:x,side:v,role:C,basePos:x.position.clone(),phase:this.rand()*10,tilt:0});this.allyReturn=a,this.fleetTimer=0,this.mediumCarrierGroup=new it,this.scene.add(this.mediumCarrierGroup),this.mediumCarrierParts=[],yr.forEach((x,v)=>{const C=qg(v);this.mediumCarrierTris=Ga(C).tris,C.updateMatrixWorld(!0);const A=new Set(C.userData.destructibles.map(y=>y.obj)),R=this._prepareShip(C,y=>A.has(y));for(const{clone:y}of R.userData.excluded)y.visible=!1;R.position.copy(x.pos),R.rotation.y=x.rotY,R.scale.setScalar(x.scale),this.mediumCarrierGroup.add(R);const I=Math.cos(x.rotY),M=Math.sin(x.rotY);for(const y of C.userData.destructibles){const w=y.obj.getWorldPosition(new L),U=this._coloredMerge(y.obj);U.children[0].geometry.translate(-w.x,-w.y,-w.z),U.scale.setScalar(x.scale),U.rotation.y=x.rotY,U.position.set(x.pos.x+(w.x*I+w.z*M)*x.scale,x.pos.y+w.y*x.scale,x.pos.z+(-w.x*M+w.z*I)*x.scale),this.mediumCarrierGroup.add(U),this.mediumCarrierParts.push({node:U,meta:y,scale:x.scale})}}),this.allyPatrolGroup=new it,this.scene.add(this.allyPatrolGroup),this.allyPatrol=[];const h=this._coloredMerge(Uc());[{center:gt(-680,190,-560),radius:210,speed:.11,scale:.5},{center:gt(720,-160,-860),radius:230,speed:-.09,scale:.55},{center:gt(-780,-80,-1220),radius:240,speed:.08,scale:.48},{center:gt(820,260,-1460),radius:260,speed:-.07,scale:.6},{center:gt(-900,160,-1720),radius:280,speed:.06,scale:.66},{center:gt(960,-260,-1820),radius:300,speed:-.055,scale:.7},{center:gt(240,130,-4300),radius:260,speed:.07,scale:.8}].forEach((x,v)=>{const C=h.clone();C.scale.setScalar(x.scale),this.allyPatrolGroup.add(C),this.allyPatrol.push({ship:C,...x,phase:v*1.93,tilt:.24+v%3*.14})});const d=Va();d.updateMatrixWorld(!0);const f=new Set(d.userData.shieldGens.map(x=>x.group)),g=[...d.userData.turrets].map(x=>({t:x,p:x.getWorldPosition(new L)})).sort((x,v)=>v.p.z-x.p.z),_=new Set(g.slice(0,10).map(x=>x.t));this.dreadnought=this._prepareShip(d,x=>f.has(x)||_.has(x)),this.dreadnought.position.copy(ji),this.dreadnought.scale.setScalar(Rs),this.scene.add(this.dreadnought),this.shieldGenObjs=[],this.dreadTurretObjs=[];for(const{orig:x,clone:v}of this.dreadnought.userData.excluded)f.has(x)?this.shieldGenObjs.push(v):this.dreadTurretObjs.push(v);this.shieldBubble=new he(new qe(196*Rs,24,16),new cn({color:16731410,transparent:!0,opacity:.05,blending:ln,depthWrite:!1,side:In,fog:!1})),this.shieldBubble.position.copy(ji),this.scene.add(this.shieldBubble),this.bayBarrier=new it,this.bayBarrier.position.copy(Ha);const m=new cn({color:16731410,transparent:!0,opacity:.16,blending:ln,depthWrite:!1,side:un,fog:!1});this.bayBarrier.add(new he(new sn(99,57),m));const p=new he(new sn(99,57,12,7),new cn({color:16742938,transparent:!0,opacity:.4,wireframe:!0,blending:ln,depthWrite:!1,fog:!1}));this.bayBarrier.add(p),this.scene.add(this.bayBarrier),this.finaleDread=this._prepareShip(Va(),()=>!1),this.finaleDread.position.set(-540,130,-4520),this.finaleDread.scale.setScalar(Rs),this.finaleDread.rotation.set(.15,.5,.1),this.finaleDread.visible=!1,this.scene.add(this.finaleDread),this.zakoTemplates=[];for(let x=0;x<kr.length;x++)for(const v of Us)this.zakoTemplates.push(this._coloredMerge(nl(x,v.id)));this.zakoTris=this.zakoTemplates.map(x=>Ga(x).tris),this.fighterTemplate=this.zakoTemplates[0],this.droneTemplates=Us.map(x=>this._coloredMerge(Hg(x.id))),this.droneTemplate=this.droneTemplates[0],this.fighterTris=this.zakoTris[0],this.droneTris=Ga(this.droneTemplate).tris,this._zakoSeq=0,this.allyFighterTemplate=this._coloredMerge(Wg()),this.catapultGroup=new it,this.scene.add(this.catapultGroup),this.catapultCraft=[];const S=[-42,-21,21,42];for(let x=0;x<16;x++){const v=S[x%S.length],C=this.allyFighterTemplate.clone();C.scale.setScalar(2.3);const A=new he(new Hn(.85,6.5,8),new cn({color:3520255,transparent:!0,opacity:.5,blending:ln,depthWrite:!1,fog:!1}));A.position.set(0,0,-3.4),A.rotation.x=-Math.PI/2,C.add(A),this.catapultGroup.add(C),this.catapultCraft.push({ship:C,flame:A,laneX:v,laneY:-11+x%3*7.5,phase:x/16,cycle:3.1+x%4*.3,veer:(x%2?1:-1)*(.7+x%3*.35)})}}_swarmGeometry(t){const e=[],n=(u,d,f)=>{const g=u.index?u.toNonIndexed():u;f&&g.applyMatrix4(f);const _=g.attributes.position.count,m=new Float32Array(_*3),p=new Jt(d);for(let S=0;S<_;S++)m.set([p.r,p.g,p.b],S*3);g.setAttribute("color",new _e(m,3));for(const S of Object.keys(g.attributes))["position","normal","color"].includes(S)||g.deleteAttribute(S);e.push(g)},s=(u,d,f,g=0,_=0,m=0,p=1,S=1,x=1)=>new ee().compose(gt(u,d,f),new en().setFromEuler(new ze(g,_,m)),gt(p,S,x));if(t==="enemy"){n(new Te(1,0),8686485,s(0,0,0,0,0,0,1,1,1.35)),n(new Te(.36,0),16725284,s(0,.05,1.15)),n(new Ds(1.32,1.58,10),5660006,s(0,0,-.1,.85,.25,0));for(let u=0;u<3;u++){const d=u/3*Math.PI*2+Math.PI/2;n(new Hn(.3,1.7,4),7633797,s(Math.cos(d)*1.25,Math.sin(d)*1.25,-.75,-Math.PI/2.6,0,d-Math.PI/2))}n(new Te(.3,0),16742938,s(0,0,-1.35))}else{n(new Te(1,0),6259640,s(0,0,0,0,0,0,.85,.85,1.7)),n(new Te(.3,0),3531007,s(0,.1,1.45)),n(new Ds(1.15,1.38,10),4022166,s(0,0,-.55));for(const u of[-1,1])n(new Hn(.34,1.5,4),4878245,s(u*1.05,-.1,-.5,Math.PI/2,0,0));n(new Te(.32,0),3531007,s(0,0,-1.7))}let r=0;for(const u of e)r+=u.attributes.position.count;const a=new Float32Array(r*3),o=new Float32Array(r*3),l=new Float32Array(r*3);let c=0;for(const u of e)a.set(u.attributes.position.array,c*3),o.set(u.attributes.normal.array,c*3),l.set(u.attributes.color.array,c*3),c+=u.attributes.position.count;const h=new ye;return h.setAttribute("position",new _e(a,3)),h.setAttribute("normal",new _e(o,3)),h.setAttribute("color",new _e(l,3)),h}_buildSwarm(){const t=Ln(424242),e=[[-260,90,-620,175],[310,-70,-860,195],[-350,-50,-1120,185],[270,150,-1380,205],[-450,230,-1650,235],[480,-190,-1750,225],[0,330,-1250,265],[-190,-270,-760,165],[540,270,-1050,215],[-580,-170,-1450,245],[-320,160,-4320,270]],n=[];for(let l=0;l<12;l++){const c=Math.floor((l+1)/2),h=l===0?0:l%2?1:-1;n.push(gt(h*c*17,(l%3-1)*5,-c*19))}this.squads={enemy:[],ally:[]};for(const[l,c,h,u]of e)for(let d=0;d<2;d++){const f=gt(t()-.5,t()-.5,t()-.5).normalize(),g=gt(0,1,0).cross(f).normalize();g.lengthSq()<.01&&g.set(1,0,0);const _=f.clone().cross(g).normalize(),m=d===0?1:-1,p=m*(.16+t()*.13),S=t()*Math.PI*2,x=gt(l+(t()-.5)*120,c+(t()-.5)*90,h+(t()-.5)*120),v=d===0?"enemy":"ally",C=d===0?"ally":"enemy";this.squads[v].push({center:x,u:g,v:_,radius:u*(.85+t()*.3),speed:p,phase:S,count:v==="enemy"?10:9}),this.squads[C].push({center:x,u:g,v:_,radius:u*(.92+t()*.3),speed:p,phase:S-m*.42,count:C==="enemy"?10:9})}this.streams={enemy:[],ally:[]};const s=[["enemy",gt(-900,200,-950),gt(1,-.06,-.12)],["ally",gt(900,-160,-720),gt(-1,.08,-.1)],["enemy",gt(850,320,-1500),gt(-1,-.1,.06)],["ally",gt(-880,-300,-1300),gt(1,.12,-.05)],["enemy",gt(-700,-380,-560),gt(1,.16,-.22)],["ally",gt(760,420,-1780),gt(-1,-.14,.1)]];for(const[l,c,h]of s)this.streams[l].push({start:c,dir:h.normalize(),length:1750,speed:62+t()*26,count:16,phase:t()*1750});this.launchCount=72,this.catapultLaunchCount=48;const r=l=>this.squads[l].reduce((c,h)=>c+h.count,0)+this.streams[l].reduce((c,h)=>c+h.count,0)+(l==="enemy"?this.launchCount+this.catapultLaunchCount:0);this.swarm={},this._hideLaunch=!1;for(const l of["enemy","ally"]){const c=r(l),h=new it;this.scene.add(h);const u=new cn({vertexColors:!0,side:un}),d=x=>l==="ally"?0:x%5*3+(x*2+Math.floor(x/5))%3,f=l==="ally"?1:15,g=new Array(f).fill(0);for(let x=0;x<c;x++)g[d(x)]++;const _=[];let m=0;for(let x=0;x<f;x++){const v=l==="ally"?this._swarmGeometry(l):this.zakoTemplates[x].children[0].geometry;m+=v.attributes.position.count/3*g[x];const C=new dc(v,u,Math.max(1,g[x]));C.count=g[x],C.frustumCulled=!1,C.instanceMatrix.setUsage(sa),h.add(C),_.push(C)}const p=new Array(c),S=new Array(f).fill(0);for(let x=0;x<c;x++){const v=d(x);p[x]={mesh:_[v],local:S[v]++}}this.swarm[l]={group:h,meshes:_,buckets:p,count:c,tris:Math.round(m/c),pos:Array.from({length:c},()=>new L(0,0,99999)),deadUntil:new Float32Array(c),scale:l==="enemy"?4.2:4.3}}this.stats={bgEnemy:this.swarm.enemy.count,bgAlly:this.swarm.ally.count,bgLaunch:this.launchCount,bgEnemyTris:this.swarm.enemy.tris,bgAllyTris:this.swarm.ally.tris,fighterTris:this.fighterTris,droneTris:this.droneTris,zakoTypes:kr.length,zakoColors:Us.length,zakoTris:this.zakoTris,swarmMeshes:this.swarm.enemy.meshes.length+this.swarm.ally.meshes.length,dreadDiameter:Math.round(338.6*Rs),dreadRatio:Math.round(338.6*Rs/3.7),mediumCarriers:yr.length,allyPatrol:this.allyPatrol.length,mediumCarrierTris:this.mediumCarrierTris,mediumCarrierParts:this.mediumCarrierParts.length,allyMotherships:this.bgShips.filter(l=>l.role==="allyStart").length,catapultCraft:this.catapultCraft.length};const a=240;this.bgBeamMax=a,this.bgBeamHead=0,this.bgBeamPos=new Float32Array(a*6),this.bgBeamCol=new Float32Array(a*6),this.bgBeamBase=new Float32Array(a*3),this.bgBeamLife=new Float32Array(a),this.bgBeamMaxLife=new Float32Array(a);const o=new ye;o.setAttribute("position",new _e(this.bgBeamPos,3).setUsage(sa)),o.setAttribute("color",new _e(this.bgBeamCol,3).setUsage(sa)),this.bgBeams=new Wm(o,new mh({vertexColors:!0,transparent:!0,opacity:.95,blending:ln,depthWrite:!1,fog:!1})),this.bgBeams.frustumCulled=!1,this.scene.add(this.bgBeams),this._beamBudget=0,this._boomBudget=0,this._swarmTick=0,this._updateSwarm(0,0,!1)}_updateSwarm(t,e,n){if(this.speedMul>2&&++this._swarmTick%10!==0)return;const s=new ee,r=new en,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L,d=[];for(let f=0;f<16;f++){const g=Math.floor((f+1)/2),_=f===0?0:f%2?1:-1;d.push([_*g*17,(f%3-1)*5,-g*19])}for(const f of["enemy","ally"]){const g=this.swarm[f];let _=0;const m=(p,S,x,v=1)=>{g.pos[_].copy(p);const C=e<g.deadUntil[_]||f==="enemy"&&this._hideLaunch&&_>=g.count-this.launchCount;l.set(0,1,0),Math.abs(S.y)>.92&&l.set(1,0,0),s.lookAt(h.copy(p).add(S),p,l),r.setFromRotationMatrix(s),r.multiply(new en().setFromAxisAngle(gt(0,0,1),x));const A=C?0:g.scale*v;s.compose(p,r,u.set(A,A,A));const R=g.buckets[_];R.mesh.setMatrixAt(R.local,s),_++};for(const p of this.squads[f]){const S=p.phase+e*p.speed,x=Math.cos(S),v=Math.sin(S);a.copy(p.center).addScaledVector(p.u,x*p.radius).addScaledVector(p.v,v*p.radius),o.copy(p.u).multiplyScalar(-v).addScaledVector(p.v,x).multiplyScalar(Math.sign(p.speed)).normalize(),c.crossVectors(l.set(0,1,0),o).normalize();const C=-Math.sign(p.speed)*.85;for(let A=0;A<p.count;A++){const[R,I,M]=d[A];h.copy(a).addScaledVector(c,R).addScaledVector(o,M),h.y+=I+Math.sin(e*1.7+A*1.3+p.phase)*2.2,m(h,o,C+Math.sin(e*2.1+A)*.18)}}for(const p of this.streams[f]){c.crossVectors(l.set(0,1,0),p.dir).normalize();for(let S=0;S<p.count;S++){const x=(p.phase+e*p.speed+S*4)%p.length,[v,C,A]=d[S%12];h.copy(p.start).addScaledVector(p.dir,x).addScaledVector(c,v*1.25).addScaledVector(p.dir,A),h.y+=C*1.6+Math.sin(e*1.4+S*2)*3,m(h,p.dir,Math.sin(e*.9+S*1.1)*.4)}}if(f==="enemy")for(let p=0;p<this.catapultLaunchCount;p++){const S=yr[p%4],x=S.pos.x<0?1:-1,v=(Math.floor(p/4)%3-1)*8*.85*S.scale,A=(e/7+p/this.catapultLaunchCount)%1,R=A*A*(.55+.45*A),I=x*50*.85*S.scale,M=v,y=Math.cos(S.rotY),w=Math.sin(S.rotY),U=S.pos.x+I*y+M*w,D=S.pos.y+(-25*.85-8.5)*S.scale,F=S.pos.z+(-I*w+M*y);h.set(U+x*R*150+Math.sin(A*4+p)*5*A,D+R*R*(p%2?95:-80),F-R*R*330),o.set(x*(1-R*.75),(p%2?.42:-.36)*R,-R*1.15).normalize();const q=Math.min(1,A/.05)*(A>.93?Math.max(0,(1-A)/.07):1);m(h,o,x*R*.8,q*.92)}if(f==="enemy")for(let p=0;p<this.launchCount;p++){const S=(p%3-1)*25,v=(e/8.5+p/this.launchCount)%1,C=v*v*(.55+.45*v),A=S===0?p%2?1:-1:Math.sign(S);h.set(S+A*C*C*340+Math.sin(v*5+p)*6*v,Math.sin(p*2.39)*9+C*C*(p%2?190:-170),-2025+C*760),o.set(A*C*1.5,(p%2?.75:-.68)*C,1).normalize();const R=Math.min(1,v/.04)*(v>.94?Math.max(0,(1-v)/.06):1);m(h,o,A*C*.9,R)}for(const p of g.meshes)p.instanceMatrix.needsUpdate=!0}if(n){for(this._beamBudget+=t*48;this._beamBudget>=1;){this._beamBudget-=1;const f=this.rand()<.5?"enemy":"ally",g=f==="enemy"?"ally":"enemy",_=this.swarm[f],m=this.swarm[g];let p=!1;for(let S=0;S<6&&!p;S++){const x=Math.floor(this.rand()*_.count),v=Math.floor(this.rand()*m.count);if(e<_.deadUntil[x]||e<m.deadUntil[v])continue;const C=_.pos[x],A=m.pos[v],R=C.distanceTo(A);if(R<40||R>780)continue;const I=this.bgBeamHead;this.bgBeamHead=(this.bgBeamHead+1)%this.bgBeamMax;const M=this.rand()<.45;this.bgBeamPos.set([C.x,C.y,C.z,A.x+(M?(this.rand()-.5)*60:0),A.y+(M?(this.rand()-.5)*44:0),A.z+(M?(this.rand()-.5)*60:0)],I*6);const y=f==="enemy"?[1.7,.42,.16]:[.25,1.25,1.7];this.bgBeamBase.set(y,I*3),this.bgBeamLife[I]=this.bgBeamMaxLife[I]=.13+this.rand()*.18,p=!0}}for(this._boomBudget+=t*3.4;this._boomBudget>=1;){this._boomBudget-=1;const f=this.rand()<.52?"enemy":"ally",g=this.swarm[f],_=Math.floor(this.rand()*g.count);e<g.deadUntil[_]||(this.explosion(g.pos[_],1.5+this.rand()*1.1,16752701),this.rand()<.65&&(g.deadUntil[_]=e+2.5+this.rand()*3.5))}for(let f=0;f<this.bgBeamMax;f++){if(this.bgBeamLife[f]<=0)continue;this.bgBeamLife[f]-=t;const g=Math.max(0,this.bgBeamLife[f]/this.bgBeamMaxLife[f]);this.bgBeamCol.set([this.bgBeamBase[f*3]*g,this.bgBeamBase[f*3+1]*g,this.bgBeamBase[f*3+2]*g,this.bgBeamBase[f*3]*g*.35,this.bgBeamBase[f*3+1]*g*.35,this.bgBeamBase[f*3+2]*g*.35],f*6),this.bgBeamLife[f]<=0&&(this.bgBeamPos[f*6+2]=99999,this.bgBeamPos[f*6+5]=99999)}this.bgBeams.geometry.attributes.position.needsUpdate=!0,this.bgBeams.geometry.attributes.color.needsUpdate=!0}}_coloredMerge(t){t.updateMatrixWorld(!0);const e=[];t.traverse(u=>{if(!u.isMesh)return;const d=u.geometry.clone().applyMatrix4(u.matrixWorld),f=d.index?d.toNonIndexed():d,g=f.attributes.position.count,_=new Float32Array(g*3),m=u.material.color.clone();u.material.emissiveIntensity>.5&&m.multiplyScalar(1.5);for(let p=0;p<g;p++)_.set([m.r,m.g,m.b],p*3);f.setAttribute("color",new _e(_,3));for(const p of Object.keys(f.attributes))["position","normal","color"].includes(p)||f.deleteAttribute(p);e.push(f)});let n=0;for(const u of e)n+=u.attributes.position.count;const s=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n*3);let o=0;for(const u of e)s.set(u.attributes.position.array,o*3),r.set(u.attributes.normal.array,o*3),a.set(u.attributes.color.array,o*3),o+=u.attributes.position.count;const l=new ye;l.setAttribute("position",new _e(s,3)),l.setAttribute("normal",new _e(r,3)),l.setAttribute("color",new _e(a,3));const c=new he(l,new Eg({vertexColors:!0,flatShading:!0})),h=new it;return h.add(c),h}_tunnelSet(t,e,n,s={}){const r=new it,a=Math.abs(e-t),o=(t+e)/2,l=et(4146511,{metalness:.45,roughness:.6,doubleSide:!0}),c=new he(new Rn(n,n,a,14,1,!0),l);c.rotation.x=Math.PI/2,c.position.z=o,r.add(c);const h=et(2303791,{metalness:.5,roughness:.5}),u=et(6975867,{metalness:.5,roughness:.45}),d=Math.floor(a/42);for(let f=0;f<=d;f++){const g=t+(e-t)*f/d;pt(r,new Ge(n-.6,1.1,5,18),f%2?h:u,0,0,g);for(let _=0;_<6;_++){const m=_/6*Math.PI*2+.26;V(r,1.1,1.1,7,Ft(f%2?16742938:16761405,1.5),Math.cos(m)*(n-1.6),Math.sin(m)*(n-1.6),g-14)}}for(let f=0;f<5;f++){const g=f/5*Math.PI*2+.7;Me(r,1.3,1.3,a,7,h,Math.cos(g)*(n-2.6),Math.sin(g)*(n-2.6),o,Math.PI/2)}if(s.alarm)for(let f=0;f<d;f++){const g=t+(e-t)*(f+.5)/d;V(r,6,1.2,1.2,Ft(16722458,1.9),0,n-2.2,g)}return yn(r)}_hallSet(t,e,n,s,r={}){const a=new it,o=Math.abs(e-t),l=(t+e)/2,c=et(r.wall??3817545,{metalness:.45,roughness:.6,doubleSide:!0});V(a,n,1.6,o,c,0,s/2,l),V(a,n,1.6,o,c,0,-s/2,l),V(a,1.6,s,o,c,-n/2,0,l),V(a,1.6,s,o,c,n/2,0,l);const h=et(2303791,{metalness:.5,roughness:.5}),u=et(6975867,{metalness:.5,roughness:.45});V(a,n-4,1.2,o,et(2896186,{metalness:.55,roughness:.5}),0,-s/2+.6,l);for(const f of[-1,1])V(a,1.1,.5,o,Ft(r.guide??16761405,1.4),f*(n/2-7),-s/2+1.4,l),V(a,.9,.9,o,Ft(16742938,1.2),f*(n/2-1.2),s/2-6,l);const d=Math.floor(o/46);for(let f=0;f<=d;f++){const g=t+(e-t)*f/d;for(const _ of[-1,1])V(a,3.2,s,3.2,f%2?h:u,_*(n/2-1.6),0,g);V(a,n,3.2,3.2,f%2?u:h,0,s/2-1.6,g),V(a,16,1.1,1.6,Ft(f%2?16761405:16773836,1.6),0,s/2-3.6,g);for(const _ of[-1,1])V(a,1.2,7,1.2,Ft(r.alarm?16722458:16742938,1.5),_*(n/2-3.4),8,g-12)}return yn(a)}_zone(t,e,n){return t.userData.zone=[e,n],this._zoneObjs.push(t),t}_buildInterior(){this.interiorGroup=new it,this.scene.add(this.interiorGroup),this._zoneObjs=[],this.interiorGroup.add(this._zone(this._hallSet(-1980,-2520,112,64,{guide:16761405}),5,7)),this.interiorGroup.add(this._zone(this._tunnelSet(-2520,-2640,34),7,8)),this.interiorGroup.add(this._zone(this._hallSet(-2640,-3060,132,78,{wall:3356995,guide:3520255}),8,9)),this.interiorGroup.add(this._zone(this._tunnelSet(-3310,-3800,23,{alarm:!0}),10,10));const t=new it;for(const l of[-25,0,25]){for(const c of[-1,1])V(t,1,.6,500,Ft(16742938,1.5),l+c*3.4,-30.4,-2250);for(let c=0;c<16;c++)V(t,8.5,.5,1.6,et(2303791,{metalness:.5,roughness:.5}),l,-30.5,-2020-c*31)}for(let l=0;l<6;l++){const c=-2080-l*84;V(t,104,3.4,4.5,et(5660006,{metalness:.5,roughness:.45}),0,27,c),V(t,7,5,6,et(3817287,{metalness:.5,roughness:.45}),l%2?-18:18,23.5,c),V(t,2.2,2.2,2.2,Ft(16761405,1.6),l%2?-18:18,20.4,c)}this.interiorGroup.add(this._zone(yn(t),5,7)),this.parkedFighters=[];for(const l of[-1,1])for(let c=0;c<6;c++){const h=this._pickZako(c+(l>0?6:0)).clone();h.scale.setScalar(3.9),h.position.set(l*40,-23,-2075-c*82),h.rotation.y=l*.16,this.interiorGroup.add(this._zone(h,5,7)),this.parkedFighters.push(h)}this.fuelTanks=[];for(const[l,c]of[[-48,-2140],[48,-2300],[-48,-2440]]){const h=new it;h.position.set(l,-21,c);const u=pt(h,new Rn(6.5,6.5,17,12),et(9278364,{metalness:.5,roughness:.4}));u.rotation.x=Math.PI/2,pt(h,new Ge(6.6,.9,5,16),Ft(16722458,1.5),0,0,4),pt(h,new Ge(6.6,.9,5,16),et(3817287,{metalness:.5,roughness:.45}),0,0,-4),V(h,9,2.4,12,et(3817287,{metalness:.5,roughness:.45}),0,-7.6,0),this.interiorGroup.add(this._zone(h,5,7)),this.fuelTanks.push(h)}this.innerDoor={z:_i,broken:!1,plates:[]};const e=new it;e.position.set(0,0,_i);const n=et(5660006,{metalness:.5,roughness:.45});V(e,150,26,5,n,0,43,0),V(e,150,26,5,n,0,-43,0),V(e,42,62,5,n,-54,0,0),V(e,42,62,5,n,54,0,0),V(e,70,3.4,6,et(2303791,{metalness:.5,roughness:.5}),0,31.5,0),V(e,70,3.4,6,et(2303791,{metalness:.5,roughness:.5}),0,-31.5,0);for(const l of[-1,1])V(e,3.4,62,6,et(2303791,{metalness:.5,roughness:.5}),l*34.5,0,0),V(e,1.4,58,1.4,Ft(16722458,1.8),l*32.6,0,3.4);V(e,66,1.4,1.4,Ft(16722458,1.8),0,29.6,3.4),V(e,66,1.4,1.4,Ft(16722458,1.8),0,-29.6,3.4);for(const[l,c]of[[-16.5,15],[16.5,15],[-16.5,-15],[16.5,-15]]){const h=new it;h.position.set(l,c,0),V(h,32,29,3.6,et(7633797,{metalness:.5,roughness:.42}),0,0,0),V(h,26,3.2,1.4,et(3817287,{metalness:.5,roughness:.45}),0,8,2.2),V(h,26,3.2,1.4,et(3817287,{metalness:.5,roughness:.45}),0,-8,2.2),V(h,3.2,22,1.4,Ft(16761405,1.4),l>0?-13:13,0,2.2),pt(h,new Rn(4.6,4.6,2.2,10),et(5660006,{metalness:.55,roughness:.4}),l>0?-9:9,c>0?-8:8,2.4).rotation.x=Math.PI/2,pt(h,new pn(2.6,10),Ft(16722458,1.9),l>0?-9:9,c>0?-8:8,3.6),e.add(h),this.innerDoor.plates.push({plate:h,home:h.position.clone()})}this.innerDoor.group=e,this.interiorGroup.add(this._zone(e,6,8));const s=new it;for(const l of[-1,1]){V(s,17,2.2,380,et(2303791,{metalness:.5,roughness:.55}),l*44,-26,-2850),V(s,15,.8,380,et(3817287,{metalness:.4,roughness:.7}),l*44,-24.6,-2850);for(const c of[-1,1])V(s,1,1,380,Ft(3520255,1.3),l*44+c*8.2,-24.2,-2850);for(let c=0;c<12;c++)V(s,15,.5,2.2,et(5660006,{metalness:.5,roughness:.45}),l*44,-24.1,-2670-c*33);Me(s,2,2,380,8,et(5660006,{metalness:.5,roughness:.45}),l*62,14,-2850,Math.PI/2),Me(s,1.3,1.3,380,8,Ft(16742938,.9),l*62,9,-2850,Math.PI/2)}for(let l=0;l<6;l++){const c=-2690-l*68;V(s,124,3.6,4.5,et(5660006,{metalness:.5,roughness:.45}),0,33,c),V(s,8,5.5,6.5,et(3817287,{metalness:.5,roughness:.45}),l%2?-30:30,29,c),V(s,2.4,2.4,2.4,Ft(3531007,1.6),l%2?-30:30,25.8,c)}this.interiorGroup.add(this._zone(yn(s),8,9)),this.factoryMovers=[];for(const l of[-1,1])for(let c=0;c<6;c++){const h=new it,u=this._pickZako(c*2+(l>0?7:0)).clone();u.scale.setScalar(2.7),u.position.y=3.2,h.add(u);for(const[f,g]of[[-6,-6],[6,-6],[-6,6],[6,6]])V(h,.7,11,.7,et(16761405,{metalness:.4,roughness:.5}),f,0,g);V(h,13,.7,.7,et(16761405,{metalness:.4,roughness:.5}),0,5.4,-6),V(h,13,.7,.7,et(16761405,{metalness:.4,roughness:.5}),0,5.4,6),V(h,10,1.6,10,et(3817287,{metalness:.5,roughness:.45}),0,-5.2,0);const d=yn(h);d.position.set(l*44,-18.5,-2680-c*63),this.interiorGroup.add(this._zone(d,8,9)),this.factoryMovers.push({unit:d,side:l,offset:c*63+(l>0?31:0)})}this.robotArms=[];for(const l of[-1,1])for(let c=0;c<3;c++){const h=new it;h.position.set(l*58,-30,-2730-c*120),Me(h,5.5,7,7,10,et(5660006,{metalness:.5,roughness:.45}),0,3.5,0),pt(h,new Ge(6.2,.8,5,16),Ft(16761405,1.4),0,7.2,0).rotation.x=Math.PI/2;const u=new it;u.position.y=7.5,h.add(u),V(u,4.6,17,4.6,et(9278364,{metalness:.5,roughness:.42}),0,8.5,0),V(u,1.2,13,1.2,Ft(16742938,1.3),-l*2.6,8.5,0);const d=new it;d.position.y=17,u.add(d),pt(d,new qe(3.1,10,8),et(3817287,{metalness:.55,roughness:.4})),V(d,3.4,15,3.4,et(7633797,{metalness:.5,roughness:.42}),0,7.5,0);const f=new it;f.position.y=15.5,d.add(f),Ue(f,1.5,4.2,8,et(2303791,{metalness:.55,roughness:.4}),0,1.6,0),pt(f,new Te(.85,0),Ft(10217727,2.2),0,4.1,0),u.rotation.z=l*.55,d.rotation.z=-l*1.15,this.interiorGroup.add(this._zone(h,8,9)),this.robotArms.push({base:h,shoulder:u,elbow:d,tip:f,side:l,phase:c*1.7+(l>0?.8:0)})}this.hangingHulls=[];for(let l=0;l<3;l++){const c=new it,h=this._pickZako(l*4+2).clone();h.scale.setScalar(3.1),c.add(h),V(c,.6,15,.6,et(2303791,{metalness:.5,roughness:.5}),-4,11,0),V(c,.6,15,.6,et(2303791,{metalness:.5,roughness:.5}),4,11,0),V(c,11,2.2,7,et(5660006,{metalness:.5,roughness:.45}),0,19,0);const u=yn(c);u.position.set(l%2?20:-20,12,-2740-l*110),this.interiorGroup.add(this._zone(u,8,9)),this.hangingHulls.push({unit:u,offset:l*110})}this.factoryNodes=[];for(const[l,c,h]of[[-60,2,-2760],[60,2,-2880],[-60,2,-2980]]){const u=new it;u.position.set(l,c,h),Me(u,5,6,13,10,et(9278364,{metalness:.5,roughness:.4}),0,0,0),pt(u,new Ge(5.4,.9,5,16),Ft(3531007,1.7),0,3,0).rotation.x=Math.PI/2,pt(u,new Te(2.4,0),Ft(3531007,2),0,8.6,0),this.interiorGroup.add(this._zone(u,8,9)),this.factoryNodes.push(u)}const r=new it,a=new he(new qe(112,22,16),et(3554373,{metalness:.45,roughness:.6,doubleSide:!0}));a.position.copy(De),r.add(a);const o=Ln(31337);for(let l=0;l<26;l++){const c=o()*Math.PI*2,h=.5+o()*2.1,u=gt(Math.sin(h)*Math.cos(c),Math.cos(h),Math.sin(h)*Math.sin(c));if(Math.abs(u.z)>.82)continue;const d=De.clone().addScaledVector(u,100);V(r,7,7,34,et(5660006,{metalness:.5,roughness:.45}),d.x,d.y,d.z).lookAt(De),V(r,1.4,1.4,30,Ft(16742938,1.4),d.x*.97,d.y*.97,De.z+(d.z-De.z)*.97).lookAt(De)}for(let l=0;l<3;l++)pt(r,new Ge(104-l*6,1.6,5,36),et(2303791,{metalness:.5,roughness:.5}),De.x,De.y,De.z).rotation.set(l*.7,l*1.1,0);this.interiorGroup.add(this._zone(yn(r),8,10)),this.coreGroup=new it,this.coreGroup.position.copy(De),this.coreMesh=pt(this.coreGroup,new Si(15,1),Ft(16738842,2.1)),pt(this.coreGroup,new Si(9.5,1),Ft(16765501,2.4)),this.coreRings=[];for(let l=0;l<3;l++){const c=new it;c.rotation.set(l*1.05,l*.7,0),pt(c,new Ge(24+l*4,2.6,6,28),et(7633797,{metalness:.55,roughness:.35}));for(let h=0;h<6;h++){const u=h/6*Math.PI*2;V(c,5,8.5,3.4,et(3817287,{metalness:.55,roughness:.4}),Math.cos(u)*(24+l*4),Math.sin(u)*(24+l*4),0,0,0,u+Math.PI/2),V(c,2,2,2,Ft(16722458,1.8),Math.cos(u+.5)*(24+l*4),Math.sin(u+.5)*(24+l*4),0)}this.coreGroup.add(c),this.coreRings.push({ring:c,speed:(l%2?-1:1)*(.55+l*.22),axis:l})}Me(this.coreGroup,3.4,5.5,78,8,et(3817287,{metalness:.55,roughness:.4}),0,62,0),Me(this.coreGroup,5.5,3.4,78,8,et(3817287,{metalness:.55,roughness:.4}),0,-62,0),this.interiorGroup.add(this._zone(this.coreGroup,9,10)),this.coolingUnits=[];for(let l=0;l<4;l++){const c=l/4*Math.PI*2+.4,h=new it;h.position.set(Math.cos(c)*78,Math.sin(c)*62,De.z+(l%2?34:-34));const u=pt(h,new Rn(8,10,26,10),et(9278364,{metalness:.5,roughness:.4}));u.rotation.x=Math.PI/2,pt(h,new Ge(9.5,1.4,5,16),Ft(3520255,1.6),0,0,8),pt(h,new pn(6.4,12),Ft(3531007,1.9),0,0,13.2);for(let d=0;d<5;d++)V(h,1.6,15,18,et(5660006,{metalness:.5,roughness:.45}),Math.cos(d/5*6.28)*11,Math.sin(d/5*6.28)*11,0,0,0,d/5*6.28);h.lookAt(De.x,De.y,h.position.z+100),this.interiorGroup.add(this._zone(h,9,10)),this.coolingUnits.push(h)}}_buildEffects(){this.pMax=2600,this.pHead=0,this.pPos=new Float32Array(2600*3),this.pCol=new Float32Array(2600*3),this.pVel=new Float32Array(2600*3),this.pLife=new Float32Array(2600),this.pMaxLife=new Float32Array(2600),this.pBaseCol=new Float32Array(2600*3);const e=new ye;e.setAttribute("position",new _e(this.pPos,3)),e.setAttribute("color",new _e(this.pCol,3)),this.particles=new vc(e,new Io({size:2.6,vertexColors:!0,transparent:!0,opacity:.95,blending:ln,depthWrite:!1})),this.particles.frustumCulled=!1,this.scene.add(this.particles);for(let s=0;s<2600;s++)this.pPos[s*3+2]=99999;this.beams=[];const n=new Rn(1,1,1,6,1,!0);n.translate(0,.5,0);for(let s=0;s<56;s++){const r=new he(n,new cn({color:16777215,transparent:!0,opacity:0,blending:ln,depthWrite:!1,fog:!1}));r.visible=!1,r.frustumCulled=!1,this.scene.add(r),this.beams.push({mesh:r,life:0,maxLife:1})}this.flashes=[];for(let s=0;s<24;s++){const r=new he(new qe(1,14,10),new cn({color:16761405,transparent:!0,opacity:0,blending:ln,depthWrite:!1,fog:!1}));r.visible=!1,this.scene.add(r),this.flashes.push({mesh:r,life:0,maxLife:1,scale:1})}this.bulletPool=[];for(let s=0;s<70;s++){const r=new he(new qe(.85,8,6),new cn({color:16734762,fog:!1}));r.visible=!1,this.scene.add(r);const a=new he(new qe(1.7,8,6),new cn({color:16722458,transparent:!0,opacity:.3,blending:ln,depthWrite:!1,fog:!1}));r.add(a),this.bulletPool.push(r)}}_buildPlayerAndWingmen(){const t=yn(Ic());this.playerShip=t,this.playerShip.position.set(0,-3.35,-9.5),this.playerShip.scale.setScalar(.9),this.playerShip.rotation.y=Math.PI,this.rig.add(this.playerShip),this.engineFlames=[];for(const n of[-1.35,0,1.35]){const s=new he(new Hn(.2,1.7,8),new cn({color:3531007,transparent:!0,opacity:.4,blending:ln,depthWrite:!1,fog:!1}));s.position.set(n*.9,-3.3,-6.6),s.rotation.x=Math.PI/2,this.rig.add(s),this.engineFlames.push(s)}this.wingmen=[];const e=[[-16,3,-26],[16,3,-26],[-30,8,-48],[30,8,-48],[0,13,-62]];for(const[n,s,r]of e){const a=yn(Ic());a.scale.setScalar(1.6),a.userData.offset=gt(n,s,r),this.scene.add(a),this.wingmen.push(a)}}explosion(t,e=1,n=16752701){const s=new Jt(n),r=Math.round(26*e);for(let o=0;o<r;o++){const l=this.pHead;this.pHead=(this.pHead+1)%this.pMax;const c=this.rand()*Math.PI*2,h=Math.acos(2*this.rand()-1),u=(9+this.rand()*30)*e;this.pPos.set([t.x,t.y,t.z],l*3),this.pVel.set([u*Math.sin(h)*Math.cos(c),u*Math.cos(h),u*Math.sin(h)*Math.sin(c)],l*3);const d=this.rand();this.pBaseCol.set([on(1,s.r,d),on(.92,s.g,d),on(.75,s.b,d)],l*3),this.pLife[l]=this.pMaxLife[l]=.5+this.rand()*.9}const a=this.flashes.find(o=>o.life<=0)||this.flashes[0];a.mesh.position.copy(t),a.mesh.material.color.set(n),a.life=a.maxLife=.34,a.scale=7*e,a.mesh.visible=!0}beam(t,e,n=3531007,s=.32,r=.12){const a=this.beams.find(c=>c.life<=0)||this.beams[0],o=e.clone().sub(t),l=o.length();a.mesh.position.copy(t),a.mesh.quaternion.setFromUnitVectors(gt(0,1,0),o.normalize()),a.mesh.scale.set(s,l,s),a.mesh.material.color.set(n),a.mesh.material.opacity=.9,a.life=a.maxLife=r,a.mesh.visible=!0}_updateEffects(t){for(let e=0;e<this.pMax;e++){if(this.pLife[e]<=0)continue;if(this.pLife[e]-=t,this.pLife[e]<=0){this.pPos[e*3+2]=99999,this.pCol.set([0,0,0],e*3);continue}const n=Math.max(0,1-t*1.6);this.pVel[e*3]*=n,this.pVel[e*3+1]*=n,this.pVel[e*3+2]*=n,this.pPos[e*3]+=this.pVel[e*3]*t,this.pPos[e*3+1]+=this.pVel[e*3+1]*t,this.pPos[e*3+2]+=this.pVel[e*3+2]*t;const s=this.pLife[e]/this.pMaxLife[e];this.pCol.set([this.pBaseCol[e*3]*s,this.pBaseCol[e*3+1]*s,this.pBaseCol[e*3+2]*s],e*3)}this.particles.geometry.attributes.position.needsUpdate=!0,this.particles.geometry.attributes.color.needsUpdate=!0;for(const e of this.beams)e.life<=0||(e.life-=t,e.mesh.material.opacity=.9*Math.max(0,e.life/e.maxLife),e.life<=0&&(e.mesh.visible=!1));for(const e of this.flashes){if(e.life<=0)continue;e.life-=t;const n=1-Math.max(0,e.life/e.maxLife),s=e.scale*(.35+n*1.15);e.mesh.scale.setScalar(s),e.mesh.material.opacity=.75*(1-n),e.life<=0&&(e.mesh.visible=!1)}}addTarget(t){const e=Object.assign({obj:null,radius:4,hp:30,maxHp:30,score:300,kind:"enemy",alive:!0,fireTimer:2+this.rand()*3,canFire:!1,update:null,onDestroy:null,fixedPos:null,invulnerable:!1},t);return e.maxHp=e.hp,this.targets.push(e),e}targetPos(t,e=new L){return t.fixedPos?e.copy(t.fixedPos):t.obj.getWorldPosition(e)}damageTarget(t,e,n=!0){var r,a,o,l,c,h,u;if(!t.alive||t.invulnerable)return!1;t.hp-=e;const s=this.targetPos(t);return this.explosion(s,.35,16765501),n&&((a=(r=this.hooks).sfx)==null||a.call(r,"hit")),t.hp<=0?(t.alive=!1,this.kills++,this.score+=t.score,n&&(this.crewScores[0]+=t.score),this.explosion(s,t.explodeScale||1.4,16742938),(l=(o=this.hooks).sfx)==null||l.call(o,"explosion",t.explodeScale||1),(h=(c=this.hooks).onPopup)==null||h.call(c,`+${t.score}`,s,"#ffd166"),t.obj&&t.hideOnDestroy!==!1&&(t.obj.visible=!1,t.obj.userData.destroyed=!0),(u=t.onDestroy)==null||u.call(t,t),!0):!1}_pickZako(t){const e=t??this._zakoSeq++,n=(e%5+5)%5,s=((e*2+Math.floor(e/5))%3+3)%3;return this.zakoTemplates[n*3+s]}spawnFormation(t,e={}){const n=new it;this.scene.add(n),(this.spawned||(this.spawned=[])).push(n);const s=[],r=[[0,0,0],[-19,6,14],[19,6,14],[-38,13,30],[38,13,30],[0,-13,22]];for(let o=0;o<t;o++){const l=this._pickZako().clone();l.scale.setScalar(e.scale||3.1),n.add(l);const c=this.addTarget({obj:l,radius:8.5,hp:e.hp||34,score:400,kind:"fighter",canFire:!0,explodeScale:1.1});s.push({ship:l,target:c,offset:gt(...r[o%r.length])})}const a={group:n,members:s,age:0,dur:e.dur||26,lateral:e.lateral??(this.rand()-.5)*90,vertical:e.vertical??(this.rand()-.5)*44,phase:this.rand()*10};return a.update=o=>{a.age+=o;const l=a.age%13/13,c=l<.62?on(265,-55,l/.62):on(-55,265,(l-.62)/.38),h=Math.sin(a.age*.55+a.phase)*34,u=this.playerPos.clone().addScaledVector(this.forward,c).addScaledVector(this.right,a.lateral+h).addScaledVector(this.up,a.vertical+Math.cos(a.age*.4+a.phase)*13),d=n.position.clone();a.snapped?n.position.lerp(u,Math.min(1,o*2.2)):(n.position.copy(u),a.snapped=!0);const f=n.position.clone().sub(d),g=n.position.clone().add(f.lengthSq()>.001?f:this.forward.clone().negate());n.lookAt(g),n.rotateZ(gi(-Math.cos(a.age*.55+a.phase)*.85,-1,1));for(const _ of s)_.ship.position.copy(_.offset),_.ship.rotation.z=Math.sin(a.age*1.7+_.offset.x)*.3,_.ship.rotation.y=0;if(a.age>a.dur){for(const _ of s)_.target.alive&&(_.target.alive=!1);return n.visible=!1,!1}return!0},this.updaters.push(a.update),a}spawnDrones(t,e=[8]){const n=[];for(let s=0;s<t;s++){const r=this.droneTemplates[(s+this._zakoSeq)%3].clone();r.scale.setScalar(3.4),this.scene.add(r),(this.spawned||(this.spawned=[])).push(r);const a=this.addTarget({obj:r,radius:5.6,hp:20,score:300,kind:"drone",canFire:!0,explodeScale:.8}),o={ship:r,target:a,age:-s*.55,lat:(this.rand()-.5)*46,ver:(this.rand()-.5)*30,phase:this.rand()*10};o.update=l=>{if(!a.alive)return!1;if(o.age+=l,o.age<0)return r.visible=!1,!0;r.visible=!0,r.userData.destroyed=!1;const c=o.age%11/11,h=c<.6?on(230,-40,c/.6):on(-40,230,(c-.6)/.4),u=this.playerPos.clone().addScaledVector(this.forward,h).addScaledVector(this.right,o.lat+Math.sin(o.age*1.6+o.phase)*12).addScaledVector(this.up,o.ver+Math.cos(o.age*1.3+o.phase)*8);return o.snapped?r.position.lerp(u,Math.min(1,l*3)):(r.position.copy(u),o.snapped=!0),r.lookAt(this.playerPos),r.rotateZ(Math.sin(o.age*2.2+o.phase)*.7),e.includes(this.cutIndex)},n.push(o),this.updaters.push(o.update)}return n}spawnTunnelObstacles(t,e={}){for(const n of t){const r=(this.rand()<.5?-1:1)*(7+this.rand()*8),a=(this.rand()-.5)*16,o=new it;o.position.set(r,a,n);const l=6+this.rand()*4;V(o,l,l*.8,l*1.3,et(7633797,{metalness:.5,roughness:.45}),0,0,0),V(o,l+.4,1.1,l*1.3+.4,Ft(16742938,1.3),0,l*.28,0),V(o,l*.6,l*.5,1.2,et(3817287,{metalness:.5,roughness:.45}),0,0,l*.68),this.scene.add(o),(this.spawned||(this.spawned=[])).push(o);const c=this.addTarget({obj:o,radius:l*.85,hp:36,score:350,kind:"obstacle",explodeScale:1.2});c.collide={lat:r,ver:a,z:n,r:l*.75,hit:!1},this.colliders.push(c)}}spawnDebris(t){for(const e of t){const n=(this.rand()-.5)*26,s=(this.rand()-.5)*22,r=new he(new Si(3.4+this.rand()*2.6,0),et(6975608,{roughness:.9}));r.position.set(n,s,e),r.rotation.set(this.rand()*3,this.rand()*3,0),this.scene.add(r),(this.spawned||(this.spawned=[])).push(r);const a=this.addTarget({obj:r,radius:5.4,hp:26,score:300,kind:"debris",explodeScale:1});a.collide={lat:n,ver:s,z:e,r:4.6,hit:!1},this.colliders.push(a);const o=(this.rand()-.5)*1.6;this.updaters.push(l=>a.alive?(r.rotation.x+=o*l,r.rotation.y+=o*.7*l,!0):!1)}}start(t=0,e=0){this.mode="playing",this.time=this.cutStartTime[t]+e,this.cutIndex=-1,this.score=0,this.hull=100,this.plasma=0,this.kills=0,this.shots=0,this.hits=0,this.crewScores=[0,0,0,0,0,0];for(const n of this.spawned||[])this.scene.remove(n);for(const n of this.bullets||[])n.mesh.visible=!1;this.spawned=[],this.targets=[],this.bullets=[],this.updaters=[],this.colliders=[],this.spawnQueue=[],this.shieldGensAlive=2,this.coreHp=900,this.coolingAlive=4,this.finaleStarted=!1,this._wingSnap=!0,this._setupStaticTargets(),this._enterCut(this._uAtTime(this.time).cut,!0)}_setupStaticTargets(){this.mediumCarrierParts.forEach(({node:t,meta:e,scale:n})=>{t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:e.radius*n,hp:e.hp,score:e.score,kind:e.kind,canFire:e.canFire,explodeScale:e.explodeScale,cutGate:3,onDestroy:s=>{const r=this.targetPos(s);setTimeout(()=>this.explosion(r,e.explodeScale*.8,5593955),130)}})}),this.dreadTurretObjs.forEach(t=>{t.visible=!0,this.addTarget({obj:t,radius:15,hp:60,score:700,kind:"turret",canFire:!0,explodeScale:2.2,cutGate:4})}),this.shieldGenObjs.forEach(t=>{t.visible=!0,this.addTarget({obj:t,radius:31,hp:320,score:3e3,kind:"shieldGen",explodeScale:4.2,cutGate:4,hideOnDestroy:!1,onDestroy:()=>{var e,n,s,r;this.shieldGensAlive--,t.visible=!1,this.shieldGensAlive<=0&&(this.shieldBubble.visible=!1,this.bayBarrier.visible=!1,this.explosion(Ha,5,16742938),(n=(e=this.hooks).onCue)==null||n.call(e,"slice_shield_down"),(r=(s=this.hooks).onBanner)==null||r.call(s,"LAUNCH BAY EXPOSED","発進口シールド消滅 — 発進の流れに逆らって突入せよ"),this.score+=2e3)}})}),this.shieldBubble.visible=!0,this.bayBarrier.visible=!0;for(const t of this.parkedFighters)t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:8,hp:30,score:450,kind:"parked",explodeScale:1.3,cutGate:6});for(const t of this.fuelTanks)t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:8.5,hp:45,score:900,kind:"fuelTank",explodeScale:2.6,cutGate:6,onDestroy:()=>{this.shake=Math.max(this.shake,.5)}});this.innerDoor.broken=!1,this._doorRescue=!1;for(const{plate:t,home:e}of this.innerDoor.plates)t.visible=!0,t.position.copy(e),t.rotation.set(0,0,0);this.doorTarget=this.addTarget({obj:this.innerDoor.group,fixedPos:gt(0,0,_i),radius:30,hp:300,score:2500,kind:"innerDoor",explodeScale:3.4,cutGate:6,hideOnDestroy:!1,onDestroy:()=>this._breakInnerDoor()});for(const{unit:t}of this.factoryMovers)t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:8.5,hp:42,score:600,kind:"factoryUnit",explodeScale:1.4,cutGate:8});for(const t of this.robotArms)t.base.visible=!0,t.base.userData.destroyed=!1,this.addTarget({obj:t.base,radius:8,hp:75,score:800,kind:"robotArm",explodeScale:1.7,cutGate:8});for(const t of this.factoryNodes)t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:8,hp:55,score:1e3,kind:"factoryNode",explodeScale:2,cutGate:8});this.coolingUnits.forEach(t=>{t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:10,hp:85,score:1200,kind:"cooling",explodeScale:1.8,cutGate:9,onDestroy:()=>{this.coolingAlive--}})}),this.coreTarget=this.addTarget({obj:this.coreGroup,fixedPos:De.clone(),radius:17,hp:900,score:1e4,kind:"core",explodeScale:4,cutGate:9,hideOnDestroy:!1,onDestroy:()=>{var t,e;this.coreHp=0,this.explosion(De,6,16765501),this.shake=Math.max(this.shake,1.2),(e=(t=this.hooks).sfx)==null||e.call(t,"explosion",3)}})}_breakInnerDoor(){var e,n,s,r,a,o;if(this.innerDoor.broken)return;this.innerDoor.broken=!0;const t=gt(0,0,_i);this.explosion(t,4.5,16765501),this.explosion(t.clone().add(gt(-18,12,4)),2.6,16742938),this.explosion(t.clone().add(gt(18,-12,4)),2.6,16742938),this.shake=Math.max(this.shake,.85),(n=(e=this.hooks).sfx)==null||n.call(e,"explosion",2.6),(r=(s=this.hooks).onCue)==null||r.call(s,"slice_hatch_down"),(o=(a=this.hooks).onBanner)==null||o.call(a,"HATCH BREACHED",this._doorRescue?"味方の集中砲火でハッチ破壊 — 工場へ進め":"内部ハッチ破壊 — 船内工場へ進め");for(const{plate:l,home:c}of this.innerDoor.plates){const h=gt(Math.sign(c.x)*(16+this.rand()*12),Math.sign(c.y)*(10+this.rand()*10),-26-this.rand()*18),u=gt((this.rand()-.5)*3.2,(this.rand()-.5)*3.2,(this.rand()-.5)*2);let d=0;this.updaters.push(f=>(d+=f,l.position.addScaledVector(h,f),l.rotation.x+=u.x*f,l.rotation.y+=u.y*f,l.rotation.z+=u.z*f,d>1.6?(l.visible=!1,!1):!0))}}_schedule(t,e){this.spawnQueue.push({at:t,fn:e,done:!1})}_enterCut(t,e=!1){var o,l,c,h,u,d;this.cutIndex=t;const n=Tn[t];(l=(o=this.hooks).onBanner)==null||l.call(o,n.en,n.jp),(h=(c=this.hooks).onCue)==null||h.call(c,n.cue),(d=(u=this.hooks).onBgm)==null||d.call(u,n.bgm);const s=this.cutStartTime[t],r=(f,g)=>this._schedule(s+f,g),a=t<=5||t===11;this.fleetGroup.visible=a,this.swarm.enemy.group.visible=a,this.swarm.ally.group.visible=a,this.bgBeams.visible=a,this._hideLaunch=t===11,this.dreadnought.visible=t>=2&&t<=5,this.shieldBubble.visible=t>=2&&t<=5&&this.shieldGensAlive>0,this.bayBarrier.visible=t>=2&&t<=5&&this.shieldGensAlive>0,this.mediumCarrierGroup.visible=t>=1&&t<=4,this.allyPatrolGroup.visible=t<=5||t===11,this.bgShips.forEach(f=>{f.obj.visible=t===11?f.role==="allyReturn":f.role==="allyStart"?t<=2:f.role==="enemyBg"?t>=1&&t<=5:!1}),this.dock.visible=t===0,this.catapultGroup.visible=t<=1,this.interiorGroup.visible=t>=5&&t<=10;for(const f of this._zoneObjs){const[g,_]=f.userData.zone;f.visible=t>=g&&t<=_&&!f.userData.destroyed}this.finaleDread.visible=t===11;for(const f of this.wingmen)f.visible=t<=2||t===11;if(t===2&&(r(.5,()=>this.spawnFormation(5,{dur:22})),r(8.5,()=>this.spawnFormation(5,{dur:14,lateral:-40}))),t===3&&(r(2,()=>this.spawnFormation(4,{dur:20,scale:2.2})),r(12,()=>this.spawnFormation(4,{dur:12,lateral:52,vertical:18}))),t===4&&(r(1,()=>this.spawnFormation(5,{dur:20})),r(11,()=>this.spawnFormation(3,{dur:11,lateral:-52,vertical:26}))),t===5&&(r(.5,()=>this.spawnFormation(3,{dur:9,lateral:30,vertical:14})),this.shieldGensAlive>0&&r(.9,()=>{for(const f of this.targets.filter(g=>g.kind==="shieldGen"&&g.alive)){const g=this.targetPos(f);this.beam(g.clone().add(gt(-420,190,320)),g,3531007,2.2,.5),this.damageTarget(f,9999,!1)}})),t===6&&r(1.5,()=>this.spawnDrones(6,[6,7])),t===8&&(r(1,()=>this.spawnDrones(8,[8,9])),this.spawnTunnelObstacles([-2760,-2900],{factory:!0})),t===10&&(this.spawnDebris([-3400,-3500,-3580,-3660,-3730]),this.spawnTunnelObstacles([-3440,-3620])),t===11&&!this.finaleStarted&&(this.finaleStarted=!0,this._finaleExplosion()),e)for(const f of this.spawnQueue)!f.done&&f.at<=this.time+.01&&(f.done=!0,f.fn())}_finaleExplosion(){const t=this.finaleDread.position.clone();let e=0;const n=setInterval(()=>{var r,a;if(this.mode!=="playing"){clearInterval(n);return}const s=t.clone().add(gt((this.rand()-.5)*620,(this.rand()-.5)*620,(this.rand()-.5)*170));if(this.explosion(s,4.2+this.rand()*4.2,this.rand()<.4?16765501:16742938),e%3===0&&((a=(r=this.hooks).sfx)==null||a.call(r,"explosion",2.4)),++e>26){clearInterval(n),this.explosion(t,20,16773836),this.shake=Math.max(this.shake,.9),this.finaleDread.visible=!1;for(let o=0;o<40;o++){const l=new he(new Si(2+this.rand()*7,0),et(5660006,{roughness:.8}));l.position.copy(t).add(gt((this.rand()-.5)*560,(this.rand()-.5)*560,(this.rand()-.5)*220)),l.userData.vel=gt((this.rand()-.5)*14,(this.rand()-.5)*14,(this.rand()-.5)*8),this.scene.add(l),(this.spawned||(this.spawned=[])).push(l),this.updaters.push(c=>(l.position.addScaledVector(l.userData.vel,c),l.rotation.x+=c*.4,l.rotation.y+=c*.3,this.mode==="playing"))}}},260)}resize(){const t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}_loop(t){this._raf=requestAnimationFrame(n=>this._loop(n));let e=Math.max(0,Math.min(.05,(t-this._last)/1e3));if(this._last=t,this.mode==="playing"){const n=Math.max(1,Math.round(this.speedMul));for(let s=0;s<n&&this.mode==="playing";s++)this._update(e*this.speedMul/n)}else this.mode==="attract"?(this._updateAttract(e),this._updateEffects(e),this._updateFleetBattle(e,!0)):this._updateEffects(e);this.renderer.render(this.scene,this.camera)}_updateAttract(t){const e=performance.now()/1e3;this.fleetGroup.visible=!0,this.swarm.enemy.group.visible=!0,this.swarm.ally.group.visible=!0,this._hideLaunch=!1,this.bgBeams.visible=!0,this.dreadnought.visible=!0,this.shieldBubble.visible=!0,this.bayBarrier.visible=!0,this.mediumCarrierGroup.visible=!0,this.allyPatrolGroup.visible=!0;for(const r of this.bgShips)r.obj.visible=r.role!=="allyReturn";this.interiorGroup.visible=!1,this.dock.visible=!1,this.catapultGroup.visible=!1,this.finaleDread.visible=!1;for(const r of this.wingmen)r.visible=!1;this.playerShip.visible=!1;for(const r of this.engineFlames)r.visible=!1;const n=e*.07;this.rig.position.set(Math.sin(n)*900,240+Math.sin(e*.11)*90,-2050+Math.cos(n)*900);const s=new ee().lookAt(this.rig.position,gt(ji.x,ji.y+20,ji.z),gt(0,1,0));this.rig.quaternion.setFromRotationMatrix(s),this.camera.rotation.set(0,0,0),this.playerPos=this.rig.position.clone(),this.forward=gt(0,0,-1),this.right=gt(1,0,0),this.up=gt(0,1,0),this._animateShips(t,e),this._updateSwarm(t,e,!0)}_animateShips(t,e){if(this.catapultGroup.visible){const s=this.playerPos?this.playerPos.z:300;for(const r of this.catapultCraft){const a=(e/r.cycle+r.phase)%1,o=a*a*(.35+.65*a),l=Math.min(322,s+78-o*430),c=Math.max(0,(a-.62)/.38),h=r.laneX+Math.sign(r.laneX)*c*c*190,u=r.laneY+c*c*85*r.veer+Math.sin(a*9+r.phase*20)*.7;r.ship.position.set(h,u,l),r.ship.rotation.set(-c*.35*r.veer,Math.PI+Math.sign(r.laneX)*c*.55,Math.sign(r.laneX)*c*.8);const d=2.3*Math.min(1,a/.03)*(a>.96?Math.max(0,(1-a)/.04):1);r.ship.scale.setScalar(Math.max(.001,d)),r.flame.scale.set(1,.5+o*1.5,1),r.flame.material.opacity=.28+o*.4}}if(this.allyPatrolGroup.visible)for(const s of this.allyPatrol){const r=s.phase+e*s.speed,a=gt(s.center.x+Math.cos(r)*s.radius,s.center.y+Math.sin(r*1.7+s.phase)*42,s.center.z+Math.sin(r)*s.radius*.72),o=gt(s.center.x+Math.cos(r+.05*Math.sign(s.speed))*s.radius,a.y,s.center.z+Math.sin(r+.05*Math.sign(s.speed))*s.radius*.72);s.ship.position.copy(a),s.ship.lookAt(o),s.ship.rotateZ(s.tilt*Math.sign(s.speed))}for(const s of this.shieldGenObjs)s.visible&&s.traverse(r=>{r.name.includes("shieldRingA")&&(r.rotation.y+=t*.9),r.name.includes("shieldRingB")&&(r.rotation.y-=t*1.4)});const n=1+Math.sin(e*4.2)*.05;this.coreMesh.scale.setScalar(n);for(const{ring:s,speed:r,axis:a}of this.coreRings)a===0?s.rotation.z+=r*t:a===1?s.rotation.x+=r*t:s.rotation.y+=r*t;if(this.shieldBubble.visible&&(this.shieldBubble.material.opacity=.02+Math.sin(e*2.6)*.008,this.shieldBubble.rotation.y+=t*.05),this.bayBarrier.visible&&(this.bayBarrier.children[0].material.opacity=.13+Math.sin(e*5.2)*.05,this.bayBarrier.children[1].material.opacity=.32+Math.sin(e*5.2+1)*.14),this.interiorGroup.visible){for(const{unit:s,offset:r}of this.factoryMovers)s.position.z=-2662-(r+e*13)%378;for(const s of this.robotArms)s.shoulder.rotation.z=s.side*(.55+Math.sin(e*.7+s.phase)*.22),s.shoulder.rotation.y=Math.sin(e*.45+s.phase*1.3)*.5,s.elbow.rotation.z=-s.side*(1.15+Math.sin(e*.9+s.phase)*.3);for(const{unit:s,offset:r}of this.hangingHulls)s.position.z=-2680-(r+e*9)%330,s.rotation.z=Math.sin(e*.8+r)*.05}}_update(t){var I,M,y;this.time+=t;const e=this.time;if(e>=Rr||this.hull<=0){this._finish();return}const{u:n,cut:s,local:r}=this._uAtTime(e);s!==this.cutIndex&&this._enterCut(s);for(const w of this.spawnQueue)!w.done&&w.at<=e&&(w.done=!0,w.fn());const a=this.curve.getPointAt(n),o=this.curve.getPointAt(Math.min(1,n+.004)),l=o.clone().sub(a).normalize(),h=this.curve.getPointAt(Math.min(1,n+.012)).clone().sub(o).normalize(),u=new L().crossVectors(l,h).y,d=s>=6&&s<=10?26:95,f=gi(u*d,-.4,.4);this.bank=on(this.bank||0,f,Math.min(1,t*2.4));const g=this.input;this.steerPos=this.steerPos||{x:0,y:0},this.steerPos.x=on(this.steerPos.x,g.steerX*10.5,Math.min(1,t*5)),this.steerPos.y=on(this.steerPos.y,g.steerY*6.5,Math.min(1,t*5));const _=gt(0,1,0),m=new L().crossVectors(l,_).normalize();m.lengthSq()<.01&&m.set(1,0,0);const p=new L().crossVectors(m,l).normalize();this.forward=l,this.right=m,this.up=p,this.playerPos=a.clone().addScaledVector(m,this.steerPos.x).addScaledVector(p,this.steerPos.y),this.rig.position.copy(this.playerPos);let S=a.clone().addScaledVector(l,120);const x=(w,U)=>{S.lerp(w,U)};if(s===3){const w=yr[gi(Math.floor(r*4),0,3)];x(w.pos.clone(),.34)}s===1&&x(gt(-200,25,-950),.1),s===4&&x(ji,.82),s===5&&x(Ha,.7),s===7&&x(gt(0,0,_i),.55),s===9&&x(De,.88),s===11&&x(this.finaleDread.position,.55);const v=new ee().lookAt(this.playerPos,S,p);this.rig.quaternion.setFromRotationMatrix(v),this.rig.rotateZ(this.bank+this.steerPos.x*-.012),this.rig.updateMatrixWorld(!0),this.shake=Math.max(0,this.shake-t*1.8);const C=(this.rand()-.5)*this.shake*.05,A=(this.rand()-.5)*this.shake*.05;(s===5||s===10)&&(this.shake=Math.max(this.shake,.22)),this.camera.rotation.set(this.input.aimPitch+A,-this.input.aimYaw+C,0,"YXZ");const R=s===0&&r>.55||s===5||s===10?76:68;this.camera.fov=on(this.camera.fov,R,Math.min(1,t*2)),this.camera.updateProjectionMatrix(),this.playerShip.visible=!0,this.playerShip.rotation.z=-this.steerPos.x*.03+this.bank*.35,this.playerShip.rotation.x=this.steerPos.y*.02;for(const w of this.engineFlames)w.visible=!0,w.scale.set(1,.8+this.rand()*.55+(s===10?.7:0),1);if(this.interiorLight.position.copy(this.playerPos).addScaledVector(l,60),this.interiorLight.intensity=s===0?220:s>=6&&s<=10?260:0,this.coreLight.intensity=s===9?520+Math.sin(e*5)*110:0,this.wingmen.forEach((w,U)=>{if(!w.visible)return;const D=w.userData.offset,F=this.playerPos.clone().addScaledVector(m,D.x).addScaledVector(p,D.y).addScaledVector(l,-D.z*-1);F.y+=Math.sin(e*1.3+U*1.7)*1.6,this._wingSnap?w.position.copy(F):w.position.lerp(F,Math.min(1,t*3.2)),w.lookAt(w.position.clone().add(l)),w.rotateZ(this.bank*.8+Math.sin(e+U)*.08)}),this._wingSnap=!1,(I=this.doorTarget)!=null&&I.alive&&s>=6&&s<=7){const w=1-this.doorTarget.hp/this.doorTarget.maxHp;if(w>0&&(this.innerDoor.group.position.x=(this.rand()-.5)*w*1.6,this.innerDoor.group.position.y=(this.rand()-.5)*w*1.6,this.rand()<w*.5&&this.explosion(gt((this.rand()-.5)*44,(this.rand()-.5)*40,_i+5),.9,16752701)),s===7&&r>.36){if(this._doorRescue=!0,this.rand()<.85){const U=this.playerPos.clone().add(gt((this.rand()-.5)*36,6+this.rand()*10,-14)),D=gt((this.rand()-.5)*46,(this.rand()-.5)*42,_i+4);this.beam(U,D,16758830,.34,.11)}this.damageTarget(this.doorTarget,(r>.52?900:150)*t,!1)}}if(s===8&&this.rand()<.55){const w=this.robotArms[Math.floor(this.rand()*this.robotArms.length)];if(w.base.visible){const U=w.tip.getWorldPosition(new L);this.explosion(U,.4,10217727)}}if(s===9&&this.coreTarget.alive){const U=e%6.5/6.5,D=.38+(4-this.coolingAlive)*.13,F=U<D;this.coreTarget.invulnerable=!F,this.coreMesh.material=Ft(F?16738842:9058836,F?2.2:.8),this.coreHp=Math.max(0,this.coreTarget.hp),r>.86&&this.coreTarget.alive&&this.damageTarget(this.coreTarget,400*t,!1)}if(this.updaters=(this.updaters||[]).filter(w=>w(t)!==!1),this._updateFleetBattle(t,s>=1&&s<=5),(s<=5||s===11)&&this._updateSwarm(t,e,!0),this._updateEnemyFire(t,s),this._updateBullets(t),this._updateShooting(t),this._updateAiGunners(t),this._updateCollisions(),this._animateShips(t,e),this._updateEffects(t),s===10&&this.rand()<.75){const w=this.playerPos.clone().addScaledVector(l,-46).add(gt((this.rand()-.5)*26,(this.rand()-.5)*26,0));this.explosion(w,2.6,16734746)}(y=(M=this.hooks).onHud)==null||y.call(M,this._hudState(s))}_hudState(t){var n,s;let e=null;if(t===4||t===5)e={name:"MOTHERSHIP // 発進口シールド発生器",frac:this.targets.filter(o=>o.kind==="shieldGen").reduce((o,l)=>o+Math.max(0,l.hp),0)/(320*2),parts:`SHIELD GEN: ${this.shieldGensAlive} / 2`};else if(t===7)e={name:"INNER HATCH // 内部ハッチ",frac:Math.max(0,this.doorTarget.hp)/this.doorTarget.maxHp,parts:this.innerDoor.broken?"HATCH BREACHED!":"撃って破壊せよ"};else if(t===8){const r=this.targets.filter(a=>["factoryUnit","robotArm","factoryNode"].includes(a.kind));e={name:"FACTORY DECK // 船内工場",frac:r.filter(a=>a.alive).length/Math.max(1,r.length),parts:`生産設備: ${r.filter(a=>a.alive).length} / ${r.length}`}}else if(t===9)e={name:"ENERGY CORE // 弱点コア",frac:Math.max(0,this.coreTarget.hp)/900,parts:this.coreTarget.invulnerable?"CORE SHIELDED — 冷却装置を撃て":"CORE EXPOSED!"};else if(t===3){const r=this.targets.filter(a=>a.cutGate===3);e={name:"CARRIER FLEET // 中型敵母艦艦隊",frac:r.filter(a=>a.alive).length/Math.max(1,r.length),parts:`破壊可能部位: ${r.filter(a=>a.alive).length} / ${r.length} — 艦隊を通り抜けろ`}}return{cut:Tn[t],timeLeft:Math.max(0,Rr-this.time),score:this.score,hull:Math.max(0,Math.round(this.hull)),plasma:this.plasma,boss:e,crewScores:this.crewScores,aimYaw:this.input.aimYaw,aimPitch:this.input.aimPitch,steerX:((n=this.steerPos)==null?void 0:n.x)/10.5||0,steerY:((s=this.steerPos)==null?void 0:s.y)/6.5||0,bank:this.bank||0}}_updateFleetBattle(t,e){const n=performance.now()/1e3;for(const d of this.bgShips)d.obj.position.y=d.basePos.y+Math.sin(n*.14+d.phase)*7,d.obj.rotation.z+=Math.sin(n*.05+d.phase)*t*.004;if(!e||(this.fleetTimer-=t,this.fleetTimer>0))return;this.fleetTimer=.24+this.rand()*.5;const s=this.bgShips.filter(d=>d.side==="ally"&&d.obj.visible&&d.obj!==this.allyReturn),r=this.bgShips.filter(d=>d.side==="enemy"&&d.obj.visible),a=this.rand()<.5,o=(a?s:r)[Math.floor(this.rand()*(a?s:r).length)],l=(a?r:s)[Math.floor(this.rand()*(a?r:s).length)];if(!o||!l)return;const c=o.obj.position.clone().add(gt((this.rand()-.5)*90,(this.rand()-.5)*60,(this.rand()-.5)*90)),h=l.obj.position.clone().add(gt((this.rand()-.5)*120,(this.rand()-.5)*90,(this.rand()-.5)*80));this.beam(c,h,a?3531007:16734762,1.35,.4),this.rand()<.72&&setTimeout(()=>this.explosion(h,2.6+this.rand()*2.2,16752701),90);const u=r[2];u&&u.tilt<.5&&(u.tilt+=.0016,u.obj.rotation.z=-.2-u.tilt,u.obj.position.y-=.05,this.rand()<.3&&this.explosion(u.obj.position.clone().add(gt((this.rand()-.5)*80,(this.rand()-.5)*80,0)),2.2,16742938))}_aimDirection(){const t=gt(0,0,-1);return t.applyEuler(new ze(this.input.aimPitch,-this.input.aimYaw,0,"YXZ")),t.applyQuaternion(this.rig.quaternion),t.normalize()}_gunWorldPos(){return this.gunSide*=-1,this.rig.localToWorld(gt(this.gunSide*1.5,-2.7,-8))}_rayHit(t,e,n=1400){let s=null,r=n;const a=new L;for(const o of this.targets){if(!o.alive||o.cutGate!==void 0&&this.cutIndex<o.cutGate)continue;this.targetPos(o,a);const l=a.clone().sub(t),c=l.dot(e);if(c<4||c>r)continue;l.addScaledVector(e,-c).length()<o.radius+1.6&&(s=o,r=c)}return s?{target:s,dist:r}:null}_updateShooting(t){var n,s;if(this.autoplay){const r=new L;let a=null,o=1e18;const l=c=>["shieldGen","innerDoor","core"].includes(c)?0:["cooling","factoryNode","fuelTank"].includes(c)?1:c==="turret"?2:3;for(const c of this.targets){if(!c.alive||c.cutGate!==void 0&&this.cutIndex<c.cutGate||c.kind==="bullet")continue;this.targetPos(c,r);const h=r.distanceTo(this.playerPos);if(h>900)continue;const u=r.clone().sub(this.playerPos).normalize().dot(this.forward),d=l(c.kind)*1e4+h;u>(l(c.kind)===0?.35:.72)&&d<o&&(o=d,a=c)}if(a){this.targetPos(a,r);const c=this.rig.worldToLocal(r.clone());this.input.aimYaw=gi(Math.atan2(c.x,-c.z),-.62,.62),this.input.aimPitch=gi(Math.atan2(c.y,Math.hypot(c.x,c.z)),-.45,.45),this.input.firing=!0}else this.input.firing=!1;this.input.steerX=Math.sin(this.time*.7)*.5,this.input.steerY=Math.cos(this.time*.55)*.4}if(this.input.plasmaHeld?(this.plasma=gi(this.plasma+t/1.15,0,1),this.plasmaCharging=!0):this.plasmaCharging&&(this.plasmaCharging=!1,this.plasma>.25&&this._firePlasma(this.plasma),this.plasma=0),this.fireTimer-=t,this.input.firing&&this.fireTimer<=0){this.fireTimer=.115,this.shots++;const r=this.playerPos.clone(),a=this._aimDirection(),o=this._rayHit(r,a),l=this._gunWorldPos();if(o){this.hits++;const c=r.clone().addScaledVector(a,o.dist);this.beam(l,c,3531007,.3,.1),this.damageTarget(o.target,13,!0)}else this.beam(l,r.clone().addScaledVector(a,520),3531007,.26,.09);(s=(n=this.hooks).sfx)==null||s.call(n,"laser")}}_firePlasma(t){var o,l;const e=this.playerPos.clone(),n=this._aimDirection(),s=this._rayHit(e,n),r=s?e.clone().addScaledVector(n,s.dist):e.clone().addScaledVector(n,380);this.beam(this._gunWorldPos(),r,10217727,1.5+t*2.2,.3),this.explosion(r,2.2+t*3,10217727),this.shake=Math.max(this.shake,.35),(l=(o=this.hooks).sfx)==null||l.call(o,"plasma");const a=new L;for(const c of[...this.targets])c.alive&&(this.targetPos(c,a),a.distanceTo(r)<30+t*26&&this.damageTarget(c,90+t*170,!0))}_updateAiGunners(t){if(this.aiTimer=(this.aiTimer||0)-t,this.aiTimer>0)return;this.aiTimer=.55+this.rand()*.7;const e=this.targets.filter(o=>o.alive&&(o.cutGate===void 0||this.cutIndex>=o.cutGate)&&["fighter","drone","turret","parked","factoryUnit","aaTurret","defenseCannon","missilePod","sensorTower","fuelTank"].includes(o.kind));if(!e.length)return;const n=e[Math.floor(this.rand()*e.length)],s=this.targetPos(n);if(s.distanceTo(this.playerPos)>700)return;const r=1+Math.floor(this.rand()*5),a=this.rig.localToWorld(gt((this.rand()-.5)*3.4,-2.4,-8));if(this.rand()<.38){this.beam(a,s,[16758830,3468169,16735324,6333946,14285131][r-1],.24,.1);const o=this.score;this.damageTarget(n,9,!1),this.crewScores[r]+=Math.max(0,this.score-o)}else{const o=s.clone().add(gt((this.rand()-.5)*46,(this.rand()-.5)*36,(this.rand()-.5)*30));this.beam(a,o,10475775,.2,.09)}}_updateEnemyFire(t,e){const n=new L;for(const s of this.targets){if(!s.alive||!s.canFire||s.cutGate!==void 0&&e<s.cutGate||(s.fireTimer-=t,s.fireTimer>0))continue;s.fireTimer=2.4+this.rand()*2.6,this.targetPos(s,n);const r=n.distanceTo(this.playerPos);if(r>640||r<26||n.clone().sub(this.playerPos).normalize().dot(this.forward)<.25)continue;const o=this.playerPos.clone().addScaledVector(this.forward,r*.32).add(gt((this.rand()-.5)*17,(this.rand()-.5)*13,(this.rand()-.5)*10)),l=this.bulletPool.find(u=>!u.visible);if(!l)continue;l.position.copy(n),l.visible=!0;const c=o.sub(n).normalize().multiplyScalar(105),h={mesh:l,vel:c,life:7,target:null};h.target=this.addTarget({obj:l,radius:3.4,hp:1,score:100,kind:"bullet",explodeScale:.5,onDestroy:()=>{l.visible=!1,h.life=0}}),this.bullets.push(h)}}_updateBullets(t){for(const e of this.bullets)if(!(e.life<=0)){if(e.life-=t,e.mesh.position.addScaledVector(e.vel,t),e.life<=0){e.mesh.visible=!1,e.target&&(e.target.alive=!1);continue}e.mesh.position.distanceTo(this.playerPos)<4.6&&(e.life=0,e.mesh.visible=!1,e.target&&(e.target.alive=!1),this._damagePlayer(4.5))}this.bullets=this.bullets.filter(e=>e.life>0)}_damagePlayer(t){var n,s,r,a,o,l;if(this.mode!=="playing")return;typeof location>"u"||new URLSearchParams(location.search).get("god")!=="0"||(this.hull-=t),this.shake=Math.max(this.shake,.65),(s=(n=this.hooks).sfx)==null||s.call(n,"damage"),(a=(r=this.hooks).onDamage)==null||a.call(r),this.hull<=25&&!this._hullWarned&&(this._hullWarned=!0,(l=(o=this.hooks).onCue)==null||l.call(o,"hull_critical"))}_updateCollisions(){var t,e;for(const n of this.colliders||[]){if(!n.alive||!n.collide||n.collide.hit)continue;const s=n.collide;if(Math.abs(this.playerPos.z-s.z)<7){const r=this.playerPos.x-s.lat,a=this.playerPos.y-s.ver;Math.hypot(r,a)<s.r&&(s.hit=!0,this._damagePlayer(9),this.explosion(this.playerPos.clone().addScaledVector(this.forward,14),1.6,16742938),(e=(t=this.hooks).onBanner)==null||e.call(t,"COLLISION!","障害物に接触 — 操舵で回避せよ"))}}}_finish(){var n,s;if(this.mode==="done")return;this.mode="done";const t=this.hull>0,e=t?Math.round(this.hull)*60:0;this.score+=e,this.crewScores[0]+=e,(s=(n=this.hooks).onFinish)==null||s.call(n,{cleared:t,score:this.score,hull:Math.max(0,Math.round(this.hull)),time:Math.min(Rr,this.time),kills:this.kills,accuracy:this.shots?Math.round(this.hits/this.shots*100):0,crewScores:this.crewScores,hullBonus:e})}skipToCut(t,e=0){const n=this.mode==="playing";return this.start(t,e),n}}const Rt=i=>document.getElementById(i),hs=(i,t,e)=>Math.max(t,Math.min(e,i)),$i=new URLSearchParams(location.search),Ie=new Oh(i=>Zg(i)),Ye=new Pg;let Gs=!0,Xn=!0,qn=!0,Nc=null;function il(i,t){Rt("event-banner-title").textContent=i,Rt("event-banner-sub").textContent=t||"",Rt("event-banner").classList.remove("hidden"),clearTimeout(Nc),Nc=setTimeout(()=>Rt("event-banner").classList.add("hidden"),3400)}let Fc=null;function Zg(i){i&&(Rt("comms-speaker").textContent=i.speaker,Rt("comms-en").textContent=i.en,Rt("comms-jp").textContent=i.jp,Rt("comms-bar").classList.remove("hidden"),clearTimeout(Fc),Fc=setTimeout(()=>Rt("comms-bar").classList.add("hidden"),4600))}const Cr=[];function Jg(i,t,e="#ffd166"){Cr.push({text:i,color:e,born:performance.now(),x:innerWidth/2+(Math.random()-.5)*260,y:innerHeight/2-60+(Math.random()-.5)*120})}const Zt=new $g(Rt("gl-canvas"),{onBanner:il,onCue:i=>Ie.speakCue(i),onBgm:i=>Ie.setBgmMode(i),onPopup:Jg,onDamage:()=>{const i=Rt("damage-flash");i.style.opacity="1",setTimeout(()=>{i.style.opacity="0"},90)},sfx:(i,t)=>{i==="laser"?Ie.playLaser(1,!1):i==="plasma"?Ie.playLaser(1,!0):i==="hit"?Ie.playHit(!1):i==="explosion"?Ie.playExplosion(t||1):i==="damage"&&Ie.playDamage()},onHud:Qg,onFinish:n_});window.__sd6={game:Zt,CUTS:Tn,TOTAL_TIME:Rr};const Kg=Rt("hud-crew-strip");Kg.innerHTML=Oo.map((i,t)=>`
  <div class="crew-chip ${t===0?"is-pilot-chip":""}" style="--seat:${i.color}">
    <span class="crew-label">${t===0?"★":""}${i.label}</span>
    <span class="crew-score" id="crew-score-${t}">0</span>
  </div>`).join("");function Th(i){const t=Math.floor(i/60),e=Math.floor(i%60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}let Pr=null;function Qg(i){Pr=i,Rt("hud-phase-en").textContent=i.cut.en,Rt("hud-phase-jp").textContent=i.cut.jp,Rt("hud-timer").textContent=Th(i.timeLeft),Rt("hud-team-score").textContent=String(i.score).padStart(6,"0"),Rt("hud-hull-pct").textContent=`${i.hull}%`;const t=Rt("hud-hull-fill");t.style.width=`${i.hull}%`,t.style.background=i.hull>50?"":i.hull>25?"#ffb82e":"#ff5c5c",Rt("plasma-pct-label").textContent=`${Math.round(i.plasma*100)}%`,Rt("btn-plasma-fire").classList.toggle("charged",i.plasma>.25),i.crewScores.forEach((s,r)=>{const a=Rt(`crew-score-${r}`);a&&(a.textContent=s.toLocaleString())});const e=Rt("boss-hud");i.boss?(e.classList.remove("hidden"),Rt("boss-name").textContent=i.boss.name,Rt("boss-parts").textContent=i.boss.parts,Rt("boss-bar-fill").style.width=`${Math.max(0,i.boss.frac*100)}%`):e.classList.add("hidden"),Rt("gyro-angle-readout").textContent=`${Math.round(i.aimYaw*180/Math.PI)}° / ${Math.round(i.aimPitch*180/Math.PI)}°`;const n=Rt("helm-dot");n&&(n.style.left=`${50+i.steerX*42}%`,n.style.top=`${50-i.steerY*42}%`)}const wi=Rt("hud-canvas"),ge=wi.getContext("2d");function t_(){wi.width=innerWidth*devicePixelRatio,wi.height=innerHeight*devicePixelRatio,wi.style.width=`${innerWidth}px`,wi.style.height=`${innerHeight}px`}const e_=Oo.slice(1).map((i,t)=>({color:i.color,phase:t*1.37,x:0,y:0}));function Ah(){requestAnimationFrame(Ah);const i=wi.width,t=wi.height;if(ge.clearRect(0,0,i,t),Zt.mode!=="playing"||!Pr)return;const e=devicePixelRatio,n=Zt.camera.fov*Math.PI/180,s=2*Math.atan(Math.tan(n/2)*Zt.camera.aspect),r=i/2+Math.tan(Pr.aimYaw)/Math.tan(s/2)*(i/2),a=t/2-Math.tan(Pr.aimPitch)/Math.tan(n/2)*(t/2);Oc(r,a,26*e,"#22e5ff","P1 ★");const o=performance.now()/1e3;e_.forEach((c,h)=>{const u=r+Math.sin(o*.9+c.phase)*i*.16,d=a+Math.cos(o*.7+c.phase*1.3)*t*.13;c.x+=(u-c.x)*.06,c.y+=(d-c.y)*.06,c.x&&Oc(c.x,c.y,15*e,c.color,`P${h+2}`,!0)});const l=performance.now();for(let c=Cr.length-1;c>=0;c--){const h=Cr[c],u=(l-h.born)/1e3;if(u>1.15){Cr.splice(c,1);continue}ge.globalAlpha=1-u/1.15,ge.fillStyle=h.color,ge.font=`700 ${17*e}px Orbitron, sans-serif`,ge.textAlign="center",ge.fillText(h.text,h.x*e,(h.y-u*44)*e)}ge.globalAlpha=1}function Oc(i,t,e,n,s,r=!1){ge.strokeStyle=n,ge.lineWidth=(r?1.4:2.2)*devicePixelRatio,ge.beginPath(),ge.arc(i,t,e,0,Math.PI*2),ge.stroke();const a=e*.45,o=e*1.35;ge.beginPath(),ge.moveTo(i-o,t),ge.lineTo(i-a,t),ge.moveTo(i+a,t),ge.lineTo(i+o,t),ge.moveTo(i,t-o),ge.lineTo(i,t-a),ge.moveTo(i,t+a),ge.lineTo(i,t+o),ge.stroke(),ge.fillStyle=n,ge.font=`700 ${10*devicePixelRatio}px Orbitron, sans-serif`,ge.textAlign="center",ge.fillText(s,i,t+e+13*devicePixelRatio)}requestAnimationFrame(Ah);function Qr(i){Rt("lobby-screen").classList.toggle("hidden",i!=="lobby"),Rt("game-hud").classList.toggle("hidden",i!=="game"),Rt("result-screen").classList.toggle("hidden",i!=="result"),Rt("cockpit-frame").classList.toggle("hidden",i!=="game")}async function sl(i=0,t=0){if(Ie.unlock(),Ie.setBgmEnabled(Xn),Ie.setVoiceEnabled(qn),Gs&&Ye.supported){const e=await Ye.enable();e.ok||il("GYRO OFF",e.reason)}Qr("game"),Zt.start(i,t)}function n_(i){Ie.setBgmMode(i.cleared?"victory":"lobby"),Rt("result-title").textContent=i.cleared?"MISSION ACCOMPLISHED":"MISSION FAILED",Rt("result-subtitle").textContent=i.cleared?`敵ドレッドノートを撃破！ 船体ボーナス +${i.hullBonus.toLocaleString()}`:"機体が限界に達しました。緊急離脱します。",Rt("res-team-score").textContent=i.score.toLocaleString(),Rt("res-hull").textContent=`${i.hull}%`,Rt("res-time").textContent=Th(i.time);const t=(Rt("input-callsign").value||"DRAGOON-1").toUpperCase(),e=Oo.map((n,s)=>({label:n.label,name:s===0?t:`${n.callsign} (AI)`,score:i.crewScores[s],color:n.color,pilot:s===0})).sort((n,s)=>s.score-n.score);Rt("ranking-body").innerHTML=e.map((n,s)=>`
    <tr>
      <td>${s+1}</td>
      <td style="color:${n.color}">${n.pilot?"★ ":""}${n.label} ${n.name}</td>
      <td>${n.score.toLocaleString()}</td>
      <td>${n.pilot?i.kills:"-"}</td>
      <td>${n.pilot?i.accuracy+"%":"-"}</td>
      <td>-</td><td>-</td>
    </tr>`).join(""),setTimeout(()=>Qr("result"),900)}Rt("btn-start-mission").addEventListener("click",()=>sl());Rt("btn-retry").addEventListener("click",()=>sl());Rt("btn-back-lobby").addEventListener("click",()=>{Zt.mode="attract",Ie.setBgmMode("lobby"),Qr("lobby")});function Li(){Rt("btn-lobby-gyro").textContent=`ジャイロ: ${Gs?"発進時ON":"OFF"}`,Rt("btn-lobby-bgm").textContent=`BGM: ${Xn?"ON":"OFF"}`,Rt("btn-lobby-voice").textContent=`英語音声: ${qn?"ON":"OFF"}`,Rt("btn-hud-gyro").classList.toggle("off",!Ye.enabled),Rt("btn-hud-bgm").classList.toggle("off",!Xn),Rt("btn-hud-voice").classList.toggle("off",!qn)}Rt("btn-lobby-gyro").addEventListener("click",()=>{Gs=!Gs,Li()});Rt("btn-lobby-bgm").addEventListener("click",()=>{Xn=!Xn,Ie.unlock(),Ie.setBgmEnabled(Xn),Li()});Rt("btn-lobby-voice").addEventListener("click",()=>{qn=!qn,Ie.setVoiceEnabled(qn),Li()});Rt("btn-hud-gyro").addEventListener("click",async()=>{if(Ye.enabled)Ye.disable();else{const i=await Ye.enable();i.ok||il("GYRO OFF",i.reason)}Li()});Rt("btn-hud-recenter").addEventListener("click",()=>Ye.recenter());Rt("btn-hud-bgm").addEventListener("click",()=>{Xn=!Xn,Ie.setBgmEnabled(Xn),Li()});Rt("btn-hud-voice").addEventListener("click",()=>{qn=!qn,Ie.setVoiceEnabled(qn),Li()});Li();const Qe=new Set,Ns=new Set;let ta=!1,Vr=!1;addEventListener("keydown",i=>{Qe.add(i.code),i.code==="Space"&&(Zt.input.firing=!0,i.preventDefault()),i.code==="KeyF"&&(Zt.input.plasmaHeld=!0),i.code==="KeyC"&&Ye.recenter()});addEventListener("keyup",i=>{Qe.delete(i.code),i.code==="Space"&&(Zt.input.firing=ta||Ns.size>0),i.code==="KeyF"&&(Zt.input.plasmaHeld=Vr)});let Lr=null;addEventListener("mousemove",i=>{if(Zt.mode!=="playing"||Ye.enabled)return;const t=(i.clientX/innerWidth-.5)*2,e=(i.clientY/innerHeight-.5)*2;Lr={yaw:t*(Or*.62)*Math.PI/180,pitch:-e*(Br*.72)*Math.PI/180}});Rt("gl-canvas").addEventListener("mousedown",i=>{Zt.mode==="playing"&&(i.button===2?Zt.input.plasmaHeld=!0:(ta=!0,Zt.input.firing=!0))});addEventListener("mouseup",i=>{i.button===2?Zt.input.plasmaHeld=Vr:(ta=!1,!Qe.has("Space")&&Ns.size===0&&(Zt.input.firing=!1))});addEventListener("contextmenu",i=>i.preventDefault());const Bc=(i,t)=>hs(i*180/Math.PI,-t,t)*Math.PI/180;let Hr=null,Ir=null;Rt("gl-canvas").addEventListener("pointerdown",i=>{Zt.mode!=="playing"||i.pointerType==="mouse"||(Hr=i.pointerId,Ir={x:i.clientX,y:i.clientY})});addEventListener("pointermove",i=>{if(i.pointerId!==Hr||Ye.enabled)return;const t=i.clientX-Ir.x,e=i.clientY-Ir.y;Ir={x:i.clientX,y:i.clientY},Zt.input.aimYaw=Bc(Zt.input.aimYaw+t*.0032,Or),Zt.input.aimPitch=Bc(Zt.input.aimPitch-e*.0032,Br)});addEventListener("pointerup",i=>{i.pointerId===Hr&&(Hr=null)});function Rh(i,t,e){const n=r=>{r.preventDefault(),i.classList.add("active"),t()},s=r=>{r.preventDefault(),i.classList.remove("active"),e()};i.addEventListener("pointerdown",n),i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s),i.addEventListener("pointerleave",s)}for(const i of["btn-fire-left","btn-fire-right"])Rh(Rt(i),()=>{Ns.add(i),Zt.input.firing=!0},()=>{Ns.delete(i),Ns.size===0&&!ta&&!Qe.has("Space")&&(Zt.input.firing=!1)});Rh(Rt("btn-plasma-fire"),()=>{Vr=!0,Zt.input.plasmaHeld=!0},()=>{Vr=!1,Qe.has("KeyF")||(Zt.input.plasmaHeld=!1)});const Ch=Rt("pilot-stick-pad"),Wr=Rt("pilot-stick-knob");let Xr=null,qr={x:0,y:0};function Ph(i){const t=Ch.getBoundingClientRect(),e=hs((i.clientX-(t.left+t.width/2))/(t.width/2),-1,1),n=hs((i.clientY-(t.top+t.height/2))/(t.height/2),-1,1);qr={x:e,y:-n},Wr.style.left=`${50+e*36}%`,Wr.style.top=`${50+n*36}%`}Ch.addEventListener("pointerdown",i=>{Xr=i.pointerId,Ph(i),i.preventDefault()});addEventListener("pointermove",i=>{i.pointerId===Xr&&Ph(i)});addEventListener("pointerup",i=>{i.pointerId===Xr&&(Xr=null,qr={x:0,y:0},Wr.style.left="50%",Wr.style.top="50%")});let zc=performance.now();function Lh(i){requestAnimationFrame(Lh);const t=Math.min(.05,(i-zc)/1e3);zc=i,Ye.enabled?(Ye.update(t),Zt.input.aimYaw=-Ye.yaw,Zt.input.aimPitch=Ye.pitch):Lr&&Zt.mode==="playing"&&!Zt.autoplay&&(Zt.input.aimYaw+=(Lr.yaw-Zt.input.aimYaw)*Math.min(1,t*14),Zt.input.aimPitch+=(Lr.pitch-Zt.input.aimPitch)*Math.min(1,t*14));let e=qr.x,n=qr.y;(Qe.has("KeyA")||Qe.has("ArrowLeft"))&&(e-=1),(Qe.has("KeyD")||Qe.has("ArrowRight"))&&(e+=1),(Qe.has("KeyW")||Qe.has("ArrowUp"))&&(n+=1),(Qe.has("KeyS")||Qe.has("ArrowDown"))&&(n-=1),Zt.autoplay||(Zt.input.steerX=hs(e,-1,1),Zt.input.steerY=hs(n,-1,1)),Rt("rotate-hint").classList.toggle("hidden",!(innerHeight>innerWidth&&Zt.mode==="playing"))}requestAnimationFrame(Lh);function Ih(){Zt.resize(),t_()}addEventListener("resize",Ih);Ih();Qr("lobby");Ie.setBgmMode("lobby");if($i.has("cut")||$i.has("auto")){const i=hs(parseInt($i.get("cut")||"1",10)-1,0,Tn.length-1),t=parseFloat($i.get("t")||"0");Zt.autoplay=$i.has("auto"),Zt.speedMul=parseFloat($i.get("speed")||"1"),Gs=!1,sl(i,t)}
