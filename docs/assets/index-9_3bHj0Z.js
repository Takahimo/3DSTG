(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ba=[{seat:1,label:"P1",callsign:"DRAGOON-1",color:"#22e5ff",hex:2287103},{seat:2,label:"P2",callsign:"DRAGOON-2",color:"#ffb82e",hex:16758830},{seat:3,label:"P3",callsign:"DRAGOON-3",color:"#34eb89",hex:3468169},{seat:4,label:"P4",callsign:"DRAGOON-4",color:"#ff5c5c",hex:16735324},{seat:5,label:"P5",callsign:"DRAGOON-5",color:"#60a5fa",hex:6333946},{seat:6,label:"P6",callsign:"DRAGOON-6",color:"#d9f94b",hex:14285131}],Bh={launch_init:{speaker:"AI",en:"All stations online. Gunship Dragoon Six, catapult sequence engaged.",jp:"全ステーション起動完了。ガンシップ・ドラグーン6、発進シークエンス開始。"},launch_go:{speaker:"COMMANDER",en:"Three, two, one... Launch! Clear the carrier bay and engage hostiles!",jp:"3、2、1……発進！母艦ドックを離脱、敵部隊を迎撃せよ！"},space_scouts:{speaker:"COMMANDER",en:"Enemy fighter squadrons dead ahead! All gunners, weapons free!",jp:"前方より敵戦闘機編隊！全砲手、攻撃開始！"},battleship_warn:{speaker:"AI",en:"Warning! Massive warp signature detected! Enemy dreadnought emerging ahead!",jp:"警告！大規模ワープ反応！敵巨大戦艦が前方に出現！"},battleship_target:{speaker:"COMMANDER",en:"Focus fire on the dreadnought turrets and destroy its main reactor core!",jp:"敵戦艦の砲台を叩き、中央リアクターコアを破壊せよ！"},battleship_down:{speaker:"COMMANDER",en:"Enemy dreadnought destroyed! Outstanding teamwork! Prepare for planetfall!",jp:"敵戦艦を撃破！見事な連携だ！惑星降下に備えろ！"},reentry_start:{speaker:"AI",en:"Entering planetary atmosphere. Thermal shields active. Hull temperature rising.",jp:"大気圏へ突入。耐熱シールド展開。機体表面温度が急上昇中。"},reentry_steer:{speaker:"COMMANDER",en:"Pilot, steer clear of the burning debris! Gunners, shoot down the interceptors!",jp:"パイロット、燃え盛る破片を回避しろ！砲手は迎撃機を落とせ！"},city_enter:{speaker:"COMMANDER",en:"We cleared the cloud layer! Entering metropolis airspace. Defend the skyline!",jp:"雲海を突破！都市圏上空に進入。市街地を防衛せよ！"},city_heavy:{speaker:"AI",en:"Caution. High-rise skyscraper corridor ahead. Heavy assault cruisers closing.",jp:"注意。高層ビル街を通過中。敵重襲撃艇が接近中。"},mountain_enter:{speaker:"COMMANDER",en:"Metropolis secured! Pushing into the mountain range toward the enemy cannon!",jp:"都市圏を突破！山岳地帯を抜け、敵巨大砲台の拠点へ向かう！"},mountain_canyon:{speaker:"AI",en:"Low altitude alert. Anti-air batteries and rock spires detected in the canyon.",jp:"低空飛行警報。渓谷内に岩柱および対空砲台を多数確認。"},cannon_sight:{speaker:"COMMANDER",en:"Target sighted! The enemy Giant Cannon! Stop it before it fires!",jp:"目標を視認！敵の巨大砲台だ！発射前に破壊せよ！"},cannon_weakpoints:{speaker:"AI",en:"Weak points locked. Destroy the cooling vents and strike the central firing core!",jp:"弱点をロックオン。冷却ユニットを破壊し、中央発射コアを撃破せよ！"},cannon_charge:{speaker:"AI",en:"Alert! Giant Cannon energy at eighty percent! Concentrate all firepower on the core!",jp:"緊急警報！巨大砲台の充填率80%！全火力をコアに集中せよ！"},cannon_destroyed:{speaker:"COMMANDER",en:"Direct hit! The Giant Cannon is going critical! Pull up, Dragoon Six!",jp:"直撃！巨大砲台が臨界爆発を起こす！機首を上げろ、ドラグーン6！"},mission_complete:{speaker:"COMMANDER",en:"Giant Cannon neutralized! Mission accomplished! Great job, crew!",jp:"巨大砲台の完全沈黙を確認！作戦完了！よくやった、クルー諸君！"},slice_launch:{speaker:"COMMANDER",en:"Dragoon squadron, launch!",jp:"ドラグーン隊、発進！"},slice_fleet:{speaker:"AI",en:"Allied fleet covering our launch. Fleet engagement ahead — stay in formation.",jp:"味方艦隊が発進を援護しています。前方で艦隊戦交戦中。隊形を維持してください。"},slice_bandits:{speaker:"COMMANDER",en:"Bandits inbound!",jp:"敵機接近！"},slice_cruiser:{speaker:"AI",en:"Cruiser on our flank. Target its turrets.",jp:"側面に敵巡洋艦。砲塔を狙ってください。"},slice_carrier_fleet:{speaker:"COMMANDER",en:"Enemy carrier fleet ahead! Thread through them — the mothership is behind!",jp:"前方に中型敵母艦の艦隊だ！通り抜けろ、母船はその先だ！"},slice_shield:{speaker:"COMMANDER",en:"That mothership is enormous! Take out the launch-bay shield generators!",jp:"でかい母船だ！発進口のシールド発生器を破壊せよ！"},slice_shield_down:{speaker:"COMMANDER",en:"Bay shield down! Fly against the launch stream, into the hangar!",jp:"発進口シールド消滅！発進の流れに逆らって格納庫へ突入せよ！"},slice_bay:{speaker:"AI",en:"Counterflow entry. Enemy fighters launching all around us!",jp:"逆流突入中。周囲で敵機が次々発進しています！"},slice_hangar:{speaker:"AI",en:"Hangar open. Going in!",jp:"ハッチ開放。突入します！"},slice_hangar_deck:{speaker:"AI",en:"Hangar deck. Parked fighters and fuel tanks — light them up!",jp:"格納庫デッキです。駐機中の敵機と燃料タンクを叩いてください！"},slice_inner_hatch:{speaker:"COMMANDER",en:"Inner hatch ahead! Shoot it down!",jp:"前方に内部ハッチ！撃ってこじ開けろ！"},slice_hatch_down:{speaker:"AI",en:"Hatch breached. Factory deck ahead.",jp:"ハッチ破壊。先は船内工場です。"},slice_factory:{speaker:"AI",en:"Factory deck. They are building fighters on the line — wreck it!",jp:"船内工場です。生産ラインで敵機を量産中 — 破壊してください！"},slice_interior:{speaker:"AI",en:"Hull interior. Watch the bulkheads!",jp:"艦内です。隔壁に注意してください！"},slice_drones:{speaker:"COMMANDER",en:"Defense drones! Almost to the core!",jp:"防衛ドローンだ！コアはもうすぐだ！"},slice_core:{speaker:"AI",en:"Energy core exposed. All guns, fire!",jp:"エネルギーコア露出。全砲門、撃て！"},slice_escape:{speaker:"COMMANDER",en:"Get out of there, Dragoons!",jp:"そこから脱出しろ、ドラグーン隊！"},slice_victory:{speaker:"COMMANDER",en:"Target destroyed. Well done.",jp:"目標破壊。よくやった。"},hull_critical:{speaker:"AI",en:"Warning! Hull integrity critical! Pilot, take evasive action!",jp:"警告！機体装甲が危険域！パイロット、回避行動を取れ！"},mission_failed:{speaker:"COMMANDER",en:"Hull breach! Dragoon Six cannot hold! Emergency retreat!",jp:"装甲限界！これ以上の戦闘継続は不能！緊急離脱せよ！"}};function js(i){return 440*Math.pow(2,(i-69)/12)}const vs={lobby:{bpm:114,bass:[48,0,55,0,43,0,50,0,45,0,52,0,41,0,48,0],lead:[72,0,76,79,74,0,71,0,72,0,76,81,77,0,76,0],arp:[60,64,67,72,59,62,67,71,57,60,64,69,57,60,65,69],drums:[1,0,3,0,2,0,3,0,1,0,3,0,2,0,3,3]},launch:{bpm:140,bass:[38,38,50,38,45,45,57,45,43,43,55,43,45,45,57,47],lead:[74,0,78,81,76,0,73,76,79,0,74,78,81,0,78,74],arp:[62,66,69,74,61,64,69,73,59,62,67,71,61,64,69,76],drums:[1,3,2,3,1,3,2,3,1,3,2,3,1,3,2,2]},space:{bpm:150,bass:[43,43,55,43,38,38,50,38,48,48,60,48,50,50,62,50],lead:[79,0,74,76,78,0,74,0,76,0,72,76,74,0,79,0],arp:[59,62,67,71,57,62,66,69,60,64,67,72,57,62,66,74],drums:[1,3,2,3,1,3,2,3,1,3,2,3,1,3,2,2]},boss_ship:{bpm:158,bass:[45,45,57,45,43,43,55,43,50,50,62,50,45,45,57,52],lead:[81,0,76,73,79,0,74,71,78,0,74,69,76,0,81,0],arp:[57,61,64,69,55,59,62,67,54,57,62,66,57,61,64,69],drums:[1,3,2,3,1,3,2,3,1,3,2,3,1,3,2,2]},reentry:{bpm:156,bass:[40,40,52,40,45,45,57,45,47,47,59,47,45,45,57,45],lead:[76,0,80,83,81,0,76,80,83,0,78,83,81,0,76,0],arp:[52,56,59,64,57,61,64,69,59,63,66,71,57,61,64,69],drums:[1,3,2,3,1,3,2,3,1,3,2,3,1,3,2,2]},city:{bpm:148,bass:[48,0,55,48,41,0,48,41,43,0,50,43,48,0,55,60],lead:[72,0,76,79,77,0,72,76,79,0,74,79,84,0,79,76],arp:[60,64,67,72,57,60,65,69,59,62,67,71,60,64,67,72],drums:[1,3,2,3,1,3,2,3,1,3,2,3,1,3,2,2]},mountain:{bpm:150,bass:[43,43,55,43,48,48,60,48,43,43,55,43,50,50,62,50],lead:[74,0,79,0,76,0,72,76,74,0,79,0,78,0,74,0],arp:[59,62,67,71,60,64,67,72,59,62,67,71,57,62,66,69],drums:[1,3,2,3,1,3,2,3,1,3,2,3,1,3,2,2]},boss_final:{bpm:166,bass:[38,38,50,38,48,48,60,48,43,43,55,43,38,38,50,45],lead:[74,0,78,81,84,0,79,76,79,0,74,78,81,0,86,81],arp:[50,54,57,62,48,52,55,60,43,50,55,59,50,54,57,62],drums:[1,3,2,3,1,3,2,3,1,3,2,3,1,2,2,2]},victory:{bpm:128,bass:[48,0,48,0,50,0,50,0,52,0,55,0,48,0,0,0],lead:[72,0,76,79,84,0,79,0,81,0,79,76,72,0,0,0],arp:[60,64,67,72,62,65,69,74,64,67,71,76,60,64,67,72],drums:[1,0,3,0,2,0,3,1,1,0,3,0,2,2,1,0]}};class zh{constructor(t){if(this.ctx=null,this.masterGain=null,this.bgmGain=null,this.sfxGain=null,this.noiseBuffer=null,this.bgmEnabled=!0,this.sfxEnabled=!0,this.voiceEnabled=!0,this.bgmMode="lobby",this.stepIndex=0,this.nextNoteTime=0,this.schedulerId=null,this.onVoiceCaption=t||(()=>{}),this.enVoices=[],typeof window<"u"&&"speechSynthesis"in window){const e=()=>{const n=window.speechSynthesis.getVoices()||[];this.enVoices=n.filter(s=>s.lang&&s.lang.toLowerCase().startsWith("en"))};e(),window.speechSynthesis.onvoiceschanged=e}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.8,this.masterGain.connect(this.ctx.destination),this.bgmGain=this.ctx.createGain(),this.bgmGain.gain.value=this.bgmEnabled?.34:0,this.bgmGain.connect(this.masterGain),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxEnabled?.55:0,this.sfxGain.connect(this.masterGain);const e=this.ctx.sampleRate,n=this.ctx.createBuffer(1,e*1.5,e),s=n.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.noiseBuffer=n,this.startSequencer()}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setBgmEnabled(t){this.bgmEnabled=t,this.bgmGain&&this.ctx&&this.bgmGain.gain.setTargetAtTime(t?.34:0,this.ctx.currentTime,.04)}setSfxEnabled(t){this.sfxEnabled=t,this.sfxGain&&this.ctx&&this.sfxGain.gain.setTargetAtTime(t?.55:0,this.ctx.currentTime,.04)}setVoiceEnabled(t){this.voiceEnabled=t,!t&&typeof window<"u"&&"speechSynthesis"in window&&window.speechSynthesis.cancel()}setBgmMode(t){vs[t]&&(this.bgmMode=t)}startSequencer(){this.schedulerId||(this.nextNoteTime=this.ctx.currentTime+.06,this.schedulerId=setInterval(()=>{if(!(!this.ctx||this.ctx.state!=="running"))for(;this.nextNoteTime<this.ctx.currentTime+.14;){this.scheduleStep(this.stepIndex,this.nextNoteTime);const e=60/(vs[this.bgmMode]||vs.space).bpm/4;this.nextNoteTime+=e,this.stepIndex=(this.stepIndex+1)%16}},35))}scheduleStep(t,e){if(!this.bgmEnabled||!this.ctx)return;const n=vs[this.bgmMode]||vs.space,s=60/n.bpm/4,r=n.bass[t];if(r>0){const c=this.ctx.createOscillator(),h=this.ctx.createBiquadFilter(),u=this.ctx.createGain();c.type="sawtooth",c.frequency.setValueAtTime(js(r),e),h.type="lowpass",h.frequency.setValueAtTime(920,e),h.frequency.exponentialRampToValueAtTime(220,e+s*.9),u.gain.setValueAtTime(.32,e),u.gain.exponentialRampToValueAtTime(.001,e+s*.95),c.connect(h).connect(u).connect(this.bgmGain),c.start(e),c.stop(e+s)}const o=n.arp[t];if(o>0){const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="triangle",c.frequency.setValueAtTime(js(o),e),h.gain.setValueAtTime(.14,e),h.gain.exponentialRampToValueAtTime(.001,e+s*.85),c.connect(h).connect(this.bgmGain),c.start(e),c.stop(e+s)}if(t%4===0)for(const c of[n.arp[t],n.arp[t+1],n.arp[t+2]]){const h=this.ctx.createOscillator(),u=this.ctx.createGain();h.type="triangle",h.frequency.setValueAtTime(js(c),e),u.gain.setValueAtTime(.045,e),u.gain.exponentialRampToValueAtTime(.001,e+s*4.2),h.connect(u).connect(this.bgmGain),h.start(e),h.stop(e+s*4.3)}const a=n.lead[t];if(a>0){const c=this.ctx.createOscillator(),h=this.ctx.createBiquadFilter(),u=this.ctx.createGain();c.type="square",c.frequency.setValueAtTime(js(a),e),h.type="lowpass",h.frequency.setValueAtTime(2600,e),u.gain.setValueAtTime(.15,e),u.gain.exponentialRampToValueAtTime(.001,e+s*1.75),c.connect(h).connect(u).connect(this.bgmGain),c.start(e),c.stop(e+s*1.8)}const l=n.drums[t];if(l===1){const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="sine",c.frequency.setValueAtTime(145,e),c.frequency.exponentialRampToValueAtTime(42,e+.11),h.gain.setValueAtTime(.45,e),h.gain.exponentialRampToValueAtTime(.001,e+.13),c.connect(h).connect(this.bgmGain),c.start(e),c.stop(e+.14)}else if(l===2&&this.noiseBuffer){const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="highpass",h.frequency.setValueAtTime(1100,e);const u=this.ctx.createGain();u.gain.setValueAtTime(.24,e),u.gain.exponentialRampToValueAtTime(.001,e+.12),c.connect(h).connect(u).connect(this.bgmGain),c.start(e),c.stop(e+.13)}else if(l===3&&this.noiseBuffer){const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="highpass",h.frequency.setValueAtTime(6500,e);const u=this.ctx.createGain();u.gain.setValueAtTime(.08,e),u.gain.exponentialRampToValueAtTime(.001,e+.045),c.connect(h).connect(u).connect(this.bgmGain),c.start(e),c.stop(e+.05)}}playLaser(t=1,e=!1){if(!this.sfxEnabled||!this.ctx)return;const n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain(),o=1+(t-1)%6*.07;e?(s.type="sawtooth",s.frequency.setValueAtTime(520*o,n),s.frequency.exponentialRampToValueAtTime(95,n+.34),r.gain.setValueAtTime(.38,n),r.gain.exponentialRampToValueAtTime(.001,n+.36),s.connect(r).connect(this.sfxGain),s.start(n),s.stop(n+.38)):(s.type="square",s.frequency.setValueAtTime(980*o,n),s.frequency.exponentialRampToValueAtTime(240*o,n+.085),r.gain.setValueAtTime(.14,n),r.gain.exponentialRampToValueAtTime(.001,n+.09),s.connect(r).connect(this.sfxGain),s.start(n),s.stop(n+.095))}playHit(t=!1){if(!this.sfxEnabled||!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type=t?"sine":"triangle",n.frequency.setValueAtTime(t?620:1240,e),n.frequency.exponentialRampToValueAtTime(t?480:620,e+.055),s.gain.setValueAtTime(.14,e),s.gain.exponentialRampToValueAtTime(.001,e+.06),n.connect(s).connect(this.sfxGain),n.start(e),n.stop(e+.065)}playExplosion(t=1.2){if(!this.sfxEnabled||!this.ctx||!this.noiseBuffer)return;const e=this.ctx.currentTime,n=Math.min(1.2,.25+t*.16),s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(t>2.2?950:1400,e),r.frequency.exponentialRampToValueAtTime(90,e+n);const o=this.ctx.createGain();if(o.gain.setValueAtTime(Math.min(.65,.24+t*.1),e),o.gain.exponentialRampToValueAtTime(.001,e+n),s.connect(r).connect(o).connect(this.sfxGain),s.start(e),s.stop(e+n+.02),t>=2){const a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(110,e),a.frequency.exponentialRampToValueAtTime(28,e+n*.9),l.gain.setValueAtTime(.42,e),l.gain.exponentialRampToValueAtTime(.001,e+n),a.connect(l).connect(this.sfxGain),a.start(e),a.stop(e+n)}}playDamage(){if(!this.sfxEnabled||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(175,t),e.frequency.exponentialRampToValueAtTime(48,t+.26),n.gain.setValueAtTime(.45,t),n.gain.exponentialRampToValueAtTime(.001,t+.28),e.connect(n).connect(this.sfxGain),e.start(t),e.stop(t+.3)}playEvade(){if(!this.sfxEnabled||!this.ctx)return;const t=this.ctx.currentTime;[660,990].forEach((e,n)=>{const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="triangle",s.frequency.setValueAtTime(e,t+n*.055),r.gain.setValueAtTime(.16,t+n*.055),r.gain.exponentialRampToValueAtTime(.001,t+n*.055+.12),s.connect(r).connect(this.sfxGain),s.start(t+n*.055),s.stop(t+n*.055+.13)})}playWarning(){if(!this.sfxEnabled||!this.ctx)return;const t=this.ctx.currentTime;for(let e=0;e<2;e++){const n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(760,t+e*.22),n.frequency.linearRampToValueAtTime(520,t+e*.22+.16),s.gain.setValueAtTime(.22,t+e*.22),s.gain.exponentialRampToValueAtTime(.001,t+e*.22+.18),n.connect(s).connect(this.sfxGain),n.start(t+e*.22),n.stop(t+e*.22+.19)}}playRadioBeep(){if(!this.sfxEnabled||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(1480,t),e.frequency.setValueAtTime(1860,t+.045),n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+.11),e.connect(n).connect(this.sfxGain),e.start(t),e.stop(t+.12)}speakCue(t){const e=Bh[t];if(e&&(this.playRadioBeep(),this.onVoiceCaption(e),!!this.voiceEnabled&&!(typeof window>"u"||!("speechSynthesis"in window))))try{window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(e.en);if(n.lang="en-US",n.volume=1,e.speaker==="AI"?(n.pitch=1.15,n.rate=1.08):(n.pitch=.9,n.rate=1.04),this.enVoices.length>0){const s=e.speaker==="AI"?this.enVoices.find(r=>/google us|samantha|zira|female/i.test(r.name))||this.enVoices[0]:this.enVoices.find(r=>/david|daniel|alex|google uk|male/i.test(r.name))||this.enVoices[0];s&&(n.voice=s)}window.speechSynthesis.speak(n)}catch{}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const za="170",kh=0,pl=1,Gh=2,Vc=1,Vh=2,Vn=3,Dn=0,Je=1,fn=2,ri=0,ts=1,cn=2,ml=3,gl=4,Hh=5,Si=100,Wh=101,Xh=102,qh=103,Yh=104,jh=200,Zh=201,$h=202,Jh=203,qo=204,Yo=205,Kh=206,Qh=207,tu=208,eu=209,nu=210,iu=211,su=212,ru=213,ou=214,jo=0,Zo=1,$o=2,ss=3,Jo=4,Ko=5,Qo=6,ta=7,ka=0,au=1,lu=2,oi=0,cu=1,hu=2,uu=3,fu=4,du=5,pu=6,mu=7,Hc=300,rs=301,os=302,ea=303,na=304,jr=306,ia=1e3,wi=1001,sa=1002,on=1003,gu=1004,Zs=1005,Cn=1006,io=1007,Ti=1008,Zn=1009,Wc=1010,Xc=1011,Bs=1012,Ga=1013,Ri=1014,Pn=1015,Ws=1016,Va=1017,Ha=1018,as=1020,qc=35902,Yc=1021,jc=1022,bn=1023,Zc=1024,$c=1025,es=1026,ls=1027,Wa=1028,Xa=1029,Jc=1030,qa=1031,Ya=1033,Er=33776,wr=33777,Tr=33778,Ar=33779,ra=35840,oa=35841,aa=35842,la=35843,ca=36196,ha=37492,ua=37496,fa=37808,da=37809,pa=37810,ma=37811,ga=37812,_a=37813,xa=37814,va=37815,Ma=37816,ya=37817,Sa=37818,ba=37819,Ea=37820,wa=37821,Rr=36492,Ta=36494,Aa=36495,Kc=36283,Ra=36284,Ca=36285,Pa=36286,_u=3200,xu=3201,ja=0,vu=1,si="",un="srgb",fs="srgb-linear",Zr="linear",ue="srgb",Ni=7680,_l=519,Mu=512,yu=513,Su=514,Qc=515,bu=516,Eu=517,wu=518,Tu=519,xl=35044,so=35048,vl="300 es",Wn=2e3,Ur=2001;class ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ro=Math.PI/180,La=180/Math.PI;function ps(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function Au(i,t){return(i%t+t)%t}function oo(i,t,e){return(1-e)*i+e*t}function Ms(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,n,s,r,o,a,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],S=s[4],v=s[7],P=s[2],T=s[5],A=s[8];return r[0]=o*_+a*x+l*P,r[3]=o*m+a*S+l*T,r[6]=o*p+a*v+l*A,r[1]=c*_+h*x+u*P,r[4]=c*m+h*S+u*T,r[7]=c*p+h*v+u*A,r[2]=f*_+d*x+g*P,r[5]=f*m+d*S+g*T,r[8]=f*p+d*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ao.makeScale(t,e)),this}rotate(t){return this.premultiply(ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ao=new Yt;function th(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ru(){const i=Nr("canvas");return i.style.display="block",i}const Ml={};function Ls(i){i in Ml||(Ml[i]=!0,console.warn(i))}function Cu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Pu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Lu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const oe={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?Zr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const yl=[.64,.33,.3,.6,.15,.06],Sl=[.2126,.7152,.0722],bl=[.3127,.329],El=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wl=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[fs]:{primaries:yl,whitePoint:bl,transfer:Zr,toXYZ:El,fromXYZ:wl,luminanceCoefficients:Sl,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:yl,whitePoint:bl,transfer:ue,toXYZ:El,fromXYZ:wl,luminanceCoefficients:Sl,outputColorSpaceConfig:{drawingBufferColorSpace:un}}});let Fi;class Iu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fi===void 0&&(Fi=Nr("canvas")),Fi.width=t.width,Fi.height=t.height;const n=Fi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Nr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Du=0;class eh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lo(s[o].image)):r.push(lo(s[o]))}else r=lo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Iu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Uu=0;class Xe extends ds{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=wi,s=wi,r=Cn,o=Ti,a=bn,l=Zn,c=Xe.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=ps(),this.name="",this.source=new eh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ia:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ia:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Hc;Xe.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,s=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,v=(d+1)/2,P=(p+1)/2,T=(h+f)/4,A=(u+_)/4,I=(g+m)/4;return S>v&&S>P?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=A/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=I/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=A/r,s=I/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nu extends ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Xe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new eh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends Nu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nh extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fu extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a;const p=l*f+c*d+h*g+u*_,x=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const P=Math.sqrt(S),T=Math.atan2(P,p*x);m=Math.sin(m*T)/P,a=Math.sin(a*T)/P}const v=a*x;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return co.copy(this).projectOnVector(t),this.sub(co)}reflect(t){return this.sub(co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const co=new L,Tl=new rn;class Li{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),Js.subVectors(this.max,ys),Oi.subVectors(t.a,ys),Bi.subVectors(t.b,ys),zi.subVectors(t.c,ys),Kn.subVectors(Bi,Oi),Qn.subVectors(zi,Bi),ui.subVectors(Oi,zi);let e=[0,-Kn.z,Kn.y,0,-Qn.z,Qn.y,0,-ui.z,ui.y,Kn.z,0,-Kn.x,Qn.z,0,-Qn.x,ui.z,0,-ui.x,-Kn.y,Kn.x,0,-Qn.y,Qn.x,0,-ui.y,ui.x,0];return!ho(e,Oi,Bi,zi,Js)||(e=[1,0,0,0,1,0,0,0,1],!ho(e,Oi,Bi,zi,Js))?!1:(Ks.crossVectors(Kn,Qn),e=[Ks.x,Ks.y,Ks.z],ho(e,Oi,Bi,zi,Js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const On=[new L,new L,new L,new L,new L,new L,new L,new L],_n=new L,$s=new Li,Oi=new L,Bi=new L,zi=new L,Kn=new L,Qn=new L,ui=new L,ys=new L,Js=new L,Ks=new L,fi=new L;function ho(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fi.fromArray(i,r);const a=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),l=t.dot(fi),c=e.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Ou=new Li,Ss=new L,uo=new L;class Ii{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ou.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ss.subVectors(t,this.center);const e=Ss.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ss,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ss.copy(t.center).add(uo)),this.expandByPoint(Ss.copy(t.center).sub(uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new L,fo=new L,Qs=new L,ti=new L,po=new L,tr=new L,mo=new L;class Za{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fo.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(fo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Qs),a=ti.dot(this.direction),l=-ti.dot(Qs),c=ti.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fo).addScaledVector(Qs,f),d}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){po.subVectors(e,t),tr.subVectors(n,t),mo.crossVectors(po,tr);let o=this.direction.dot(mo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ti.subVectors(this.origin,t);const l=a*this.direction.dot(tr.crossVectors(ti,tr));if(l<0)return null;const c=a*this.direction.dot(po.cross(ti));if(c<0||l+c>o)return null;const h=-a*ti.dot(mo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ki.setFromMatrixColumn(t,0).length(),r=1/ki.setFromMatrixColumn(t,1).length(),o=1/ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bu,t,zu)}lookAt(t,e,n){const s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ei.crossVectors(n,tn),ei.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ei.crossVectors(n,tn)),ei.normalize(),er.crossVectors(tn,ei),s[0]=ei.x,s[4]=er.x,s[8]=tn.x,s[1]=ei.y,s[5]=er.y,s[9]=tn.y,s[2]=ei.z,s[6]=er.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],S=n[7],v=n[11],P=n[15],T=s[0],A=s[4],I=s[8],M=s[12],y=s[1],R=s[5],N=s[9],D=s[13],B=s[2],q=s[6],z=s[10],Z=s[14],H=s[3],ht=s[7],tt=s[11],pt=s[15];return r[0]=o*T+a*y+l*B+c*H,r[4]=o*A+a*R+l*q+c*ht,r[8]=o*I+a*N+l*z+c*tt,r[12]=o*M+a*D+l*Z+c*pt,r[1]=h*T+u*y+f*B+d*H,r[5]=h*A+u*R+f*q+d*ht,r[9]=h*I+u*N+f*z+d*tt,r[13]=h*M+u*D+f*Z+d*pt,r[2]=g*T+_*y+m*B+p*H,r[6]=g*A+_*R+m*q+p*ht,r[10]=g*I+_*N+m*z+p*tt,r[14]=g*M+_*D+m*Z+p*pt,r[3]=x*T+S*y+v*B+P*H,r[7]=x*A+S*R+v*q+P*ht,r[11]=x*I+S*N+v*z+P*tt,r[15]=x*M+S*D+v*Z+P*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,S=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,P=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,T=e*x+n*S+s*v+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=x*A,t[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*A,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*A,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*A,t[4]=S*A,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*A,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*A,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*A,t[8]=v*A,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*p-e*u*p)*A,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*A,t[12]=P*A,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*m+e*u*m)*A,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*A,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,x=l*c,S=l*h,v=l*u,P=n.x,T=n.y,A=n.z;return s[0]=(1-(_+p))*P,s[1]=(d+v)*P,s[2]=(g-S)*P,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+S)*A,s[9]=(m-x)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ki.set(s[0],s[1],s[2]).length();const o=ki.set(s[4],s[5],s[6]).length(),a=ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);const c=1/r,h=1/o,u=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Wn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(a===Wn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ur)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h;let g,_;if(a===Wn)g=(o+r)*u,_=-2*u;else if(a===Ur)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ki=new L,xn=new ne,Bu=new L(0,0,0),zu=new L(1,1,1),ei=new L,er=new L,tn=new L,Al=new ne,Rl=new rn;class Ge{constructor(t=0,e=0,n=0,s=Ge.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Al.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Al,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rl.setFromEuler(this),this.setFromQuaternion(Rl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ge.DEFAULT_ORDER="XYZ";class ih{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ku=0;const Cl=new L,Gi=new rn,zn=new ne,nr=new L,bs=new L,Gu=new L,Vu=new rn,Pl=new L(1,0,0),Ll=new L(0,1,0),Il=new L(0,0,1),Dl={type:"added"},Hu={type:"removed"},Vi={type:"childadded",child:null},go={type:"childremoved",child:null};class Pe extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new L,e=new Ge,n=new rn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Yt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ih,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis(Pl,t)}rotateY(t){return this.rotateOnAxis(Ll,t)}rotateZ(t){return this.rotateOnAxis(Il,t)}translateOnAxis(t,e){return Cl.copy(t).applyQuaternion(this.quaternion),this.position.add(Cl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pl,t)}translateY(t){return this.translateOnAxis(Ll,t)}translateZ(t){return this.translateOnAxis(Il,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nr.copy(t):nr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(bs,nr,this.up):zn.lookAt(nr,bs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(zn),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dl),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hu),go.child=t,this.dispatchEvent(go),go.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dl),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,t,Gu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Pe.DEFAULT_UP=new L(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new L,kn=new L,_o=new L,Gn=new L,Hi=new L,Wi=new L,Ul=new L,xo=new L,vo=new L,Mo=new L,yo=new de,So=new de,bo=new de;class Sn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),kn.subVectors(n,e),_o.subVectors(t,e);const o=vn.dot(vn),a=vn.dot(kn),l=vn.dot(_o),c=kn.dot(kn),h=kn.dot(_o),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(o,Gn.y),l.addScaledVector(a,Gn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return yo.setScalar(0),So.setScalar(0),bo.setScalar(0),yo.fromBufferAttribute(t,e),So.fromBufferAttribute(t,n),bo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yo,r.x),o.addScaledVector(So,r.y),o.addScaledVector(bo,r.z),o}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),kn.subVectors(t,e),vn.cross(kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),vn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Sn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Hi.subVectors(s,n),Wi.subVectors(r,n),xo.subVectors(t,n);const l=Hi.dot(xo),c=Wi.dot(xo);if(l<=0&&c<=0)return e.copy(n);vo.subVectors(t,s);const h=Hi.dot(vo),u=Wi.dot(vo);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Hi,o);Mo.subVectors(t,r);const d=Hi.dot(Mo),g=Wi.dot(Mo);if(g>=0&&d<=g)return e.copy(r);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Wi,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ul.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Ul,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Hi,o).addScaledVector(Wi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},ir={h:0,s:0,l:0};function Eo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Au(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Eo(o,r,t+1/3),this.g=Eo(o,r,t),this.b=Eo(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){const n=sh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return oe.fromWorkingColorSpace(ze.copy(this),t),Math.round(ke(ze.r*255,0,255))*65536+Math.round(ke(ze.g*255,0,255))*256+Math.round(ke(ze.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(ze.copy(this),e);const n=ze.r,s=ze.g,r=ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=un){oe.fromWorkingColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,s=ze.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(ir);const n=oo(ni.h,ir.h,e),s=oo(ni.s,ir.s,e),r=oo(ni.l,ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Jt;Jt.NAMES=sh;let Wu=0;class ci extends ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=ps(),this.name="",this.blending=ts,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Yo,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qo&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class hn extends ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new L,sr=new ut;class xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xl,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sr.fromBufferAttribute(this,e),sr.applyMatrix3(t),this.setXY(e,sr.x,sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ms(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ms(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ms(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ms(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ms(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xl&&(t.usage=this.usage),t}}class rh extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class oh extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Xu=0;const ln=new ne,wo=new Pe,Xi=new L,en=new Li,Es=new Li,De=new L;class Se extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(th(t)?oh:rh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return wo.lookAt(t),wo.updateMatrix(),this.applyMatrix4(wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Es.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(en.min,Es.min),en.expandByPoint(De),De.addVectors(en.max,Es.max),en.expandByPoint(De)):(en.expandByPoint(Es.min),en.expandByPoint(Es.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(Xi.fromBufferAttribute(t,c),De.add(Xi)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new L,l[I]=new L;const c=new L,h=new L,u=new L,f=new ut,d=new ut,g=new ut,_=new L,m=new L;function p(I,M,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[I].add(_),a[M].add(_),a[y].add(_),l[I].add(m),l[M].add(m),l[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,M=x.length;I<M;++I){const y=x[I],R=y.start,N=y.count;for(let D=R,B=R+N;D<B;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const S=new L,v=new L,P=new L,T=new L;function A(I){P.fromBufferAttribute(s,I),T.copy(P);const M=a[I];S.copy(M),S.sub(P.multiplyScalar(P.dot(M))).normalize(),v.crossVectors(T,M);const R=v.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,R)}for(let I=0,M=x.length;I<M;++I){const y=x[I],R=y.start,N=y.count;for(let D=R,B=R+N;D<B;D+=3)A(t.getX(D+0)),A(t.getX(D+1)),A(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new xe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nl=new ne,di=new Za,rr=new Ii,Fl=new L,or=new L,ar=new L,lr=new L,To=new L,cr=new L,Ol=new L,hr=new L;class se extends Pe{constructor(t=new Se,e=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(To.fromBufferAttribute(u,t),o?cr.addScaledVector(To,h):cr.addScaledVector(To.sub(e),h))}e.add(cr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(rr.containsPoint(di.origin)===!1&&(di.intersectSphere(rr,Fl)===null||di.origin.distanceToSquared(Fl)>(t.far-t.near)**2))&&(Nl.copy(r).invert(),di.copy(t.ray).applyMatrix4(Nl),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,P=S;v<P;v+=3){const T=a.getX(v),A=a.getX(v+1),I=a.getX(v+2);s=ur(this,p,t,n,c,h,u,T,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const x=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);s=ur(this,o,t,n,c,h,u,x,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,P=S;v<P;v+=3){const T=v,A=v+1,I=v+2;s=ur(this,p,t,n,c,h,u,T,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const x=m,S=m+1,v=m+2;s=ur(this,o,t,n,c,h,u,x,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function qu(i,t,e,n,s,r,o,a){let l;if(t.side===Je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Dn,a),l===null)return null;hr.copy(a),hr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(hr);return c<e.near||c>e.far?null:{distance:c,point:hr.clone(),object:i}}function ur(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,or),i.getVertexPosition(l,ar),i.getVertexPosition(c,lr);const h=qu(i,t,e,n,or,ar,lr,Ol);if(h){const u=new L;Sn.getBarycoord(Ol,or,ar,lr,u),s&&(h.uv=Sn.getInterpolatedAttribute(s,a,l,c,u,new ut)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,a,l,c,u,new ut)),o&&(h.normal=Sn.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new L,materialIndex:0};Sn.getNormal(or,ar,lr,f.normal),h.face=f,h.barycoord=u}return h}class ms extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(_,m,p,x,S,v,P,T,A,I,M){const y=v/A,R=P/I,N=v/2,D=P/2,B=T/2,q=A+1,z=I+1;let Z=0,H=0;const ht=new L;for(let tt=0;tt<z;tt++){const pt=tt*R-D;for(let Ot=0;Ot<q;Ot++){const Kt=Ot*y-N;ht[_]=Kt*x,ht[m]=pt*S,ht[p]=B,c.push(ht.x,ht.y,ht.z),ht[_]=0,ht[m]=0,ht[p]=T>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Ot/A),u.push(1-tt/I),Z+=1}}for(let tt=0;tt<I;tt++)for(let pt=0;pt<A;pt++){const Ot=f+pt+q*tt,Kt=f+pt+q*(tt+1),J=f+(pt+1)+q*(tt+1),lt=f+(pt+1)+q*tt;l.push(Ot,Kt,lt),l.push(Kt,J,lt),H+=6}a.addGroup(d,H,M),d+=H,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function cs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ve(i){const t={};for(let e=0;e<i.length;e++){const n=cs(i[e]);for(const s in n)t[s]=n[s]}return t}function Yu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ah(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const ju={clone:cs,merge:Ve};var Zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class li extends ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zu,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class lh extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new L,Bl=new ut,zl=new ut;class sn extends lh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=La*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return La*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,Bl,zl),e.subVectors(zl,Bl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ro*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qi=-90,Yi=1;class Ju extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(qi,Yi,t,e);s.layers=this.layers,this.add(s);const r=new sn(qi,Yi,t,e);r.layers=this.layers,this.add(r);const o=new sn(qi,Yi,t,e);o.layers=this.layers,this.add(o);const a=new sn(qi,Yi,t,e);a.layers=this.layers,this.add(a);const l=new sn(qi,Yi,t,e);l.layers=this.layers,this.add(l);const c=new sn(qi,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ch extends Xe{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ku extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ch(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:ri});r.uniforms.tEquirect.value=e;const o=new se(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=Cn),new Ju(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Ao=new L,Qu=new L,tf=new Yt;class Mi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ao.subVectors(n,e).cross(Qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ao),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||tf.getNormalMatrix(t),s=this.coplanarPoint(Ao).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new Ii,fr=new L;class $a{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],x=s[13],S=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,m-d,v-p).normalize(),n[1].setComponents(l+r,f+c,m+d,v+p).normalize(),n[2].setComponents(l+o,f+h,m+g,v+x).normalize(),n[3].setComponents(l-o,f-h,m-g,v-x).normalize(),n[4].setComponents(l-a,f-u,m-_,v-S).normalize(),e===Wn)n[5].setComponents(l+a,f+u,m+_,v+S).normalize();else if(e===Ur)n[5].setComponents(a,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(fr.x=s.normal.x>0?t.max.x:t.min.x,fr.y=s.normal.y>0?t.max.y:t.min.y,fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ef(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class En extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const x=p*f-o;for(let S=0;S<c;S++){const v=S*u-r;g.push(v,-x,0),_.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const S=x+c*p,v=x+c*(p+1),P=x+1+c*(p+1),T=x+1+c*p;d.push(S,v,T),d.push(v,P,T)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.width,t.height,t.widthSegments,t.heightSegments)}}var nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sf=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cf=`#ifdef USE_AOMAP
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
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uf=`#ifdef USE_BATCHING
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
#endif`,ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gf=`#ifdef USE_IRIDESCENCE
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
#endif`,_f=`#ifdef USE_BUMPMAP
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tf=`#define PI 3.141592653589793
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
} // validated`,Af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rf=`vec3 transformedNormal = objectNormal;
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
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,If=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Df="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wf=`#ifdef USE_GRADIENTMAP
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
}`,Xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jf=`uniform bool receiveShadow;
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
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,$f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,td=`PhysicalMaterial material;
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
#endif`,ed=`struct PhysicalMaterial {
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
}`,nd=`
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
#endif`,id=`#if defined( RE_IndirectDiffuse )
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
#endif`,sd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,od=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ad=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ld=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ud=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fd=`#if defined( USE_POINTS_UV )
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
#endif`,dd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,md=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_d=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xd=`#ifdef USE_MORPHTARGETS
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
#endif`,vd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Md=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ed=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wd=`#ifdef USE_NORMALMAP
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
#endif`,Td=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ad=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ld=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Id=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ud=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Od=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gd=`float getShadowMask() {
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
}`,Vd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hd=`#ifdef USE_SKINNING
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
#endif`,Wd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xd=`#ifdef USE_SKINNING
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
#endif`,qd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$d=`#ifdef USE_TRANSMISSION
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
#endif`,Jd=`#ifdef USE_TRANSMISSION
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
#endif`,Kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ip=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`#include <common>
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
}`,cp=`#if DEPTH_PACKING == 3200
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
}`,hp=`#define DISTANCE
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
}`,up=`#define DISTANCE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`uniform float scale;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,_p=`uniform vec3 diffuse;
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
}`,xp=`#define LAMBERT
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
}`,vp=`#define LAMBERT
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
}`,Mp=`#define MATCAP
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
}`,yp=`#define MATCAP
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
}`,Sp=`#define NORMAL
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
}`,bp=`#define NORMAL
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
}`,Ep=`#define PHONG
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
}`,wp=`#define PHONG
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
}`,Tp=`#define STANDARD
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
}`,Ap=`#define STANDARD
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
}`,Rp=`#define TOON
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
}`,Cp=`#define TOON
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
}`,Pp=`uniform float size;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Dp=`uniform vec3 color;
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
}`,Up=`uniform float rotation;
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
}`,Np=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:nf,alphahash_pars_fragment:sf,alphamap_fragment:rf,alphamap_pars_fragment:of,alphatest_fragment:af,alphatest_pars_fragment:lf,aomap_fragment:cf,aomap_pars_fragment:hf,batching_pars_vertex:uf,batching_vertex:ff,begin_vertex:df,beginnormal_vertex:pf,bsdfs:mf,iridescence_fragment:gf,bumpmap_pars_fragment:_f,clipping_planes_fragment:xf,clipping_planes_pars_fragment:vf,clipping_planes_pars_vertex:Mf,clipping_planes_vertex:yf,color_fragment:Sf,color_pars_fragment:bf,color_pars_vertex:Ef,color_vertex:wf,common:Tf,cube_uv_reflection_fragment:Af,defaultnormal_vertex:Rf,displacementmap_pars_vertex:Cf,displacementmap_vertex:Pf,emissivemap_fragment:Lf,emissivemap_pars_fragment:If,colorspace_fragment:Df,colorspace_pars_fragment:Uf,envmap_fragment:Nf,envmap_common_pars_fragment:Ff,envmap_pars_fragment:Of,envmap_pars_vertex:Bf,envmap_physical_pars_fragment:Zf,envmap_vertex:zf,fog_vertex:kf,fog_pars_vertex:Gf,fog_fragment:Vf,fog_pars_fragment:Hf,gradientmap_pars_fragment:Wf,lightmap_pars_fragment:Xf,lights_lambert_fragment:qf,lights_lambert_pars_fragment:Yf,lights_pars_begin:jf,lights_toon_fragment:$f,lights_toon_pars_fragment:Jf,lights_phong_fragment:Kf,lights_phong_pars_fragment:Qf,lights_physical_fragment:td,lights_physical_pars_fragment:ed,lights_fragment_begin:nd,lights_fragment_maps:id,lights_fragment_end:sd,logdepthbuf_fragment:rd,logdepthbuf_pars_fragment:od,logdepthbuf_pars_vertex:ad,logdepthbuf_vertex:ld,map_fragment:cd,map_pars_fragment:hd,map_particle_fragment:ud,map_particle_pars_fragment:fd,metalnessmap_fragment:dd,metalnessmap_pars_fragment:pd,morphinstance_vertex:md,morphcolor_vertex:gd,morphnormal_vertex:_d,morphtarget_pars_vertex:xd,morphtarget_vertex:vd,normal_fragment_begin:Md,normal_fragment_maps:yd,normal_pars_fragment:Sd,normal_pars_vertex:bd,normal_vertex:Ed,normalmap_pars_fragment:wd,clearcoat_normal_fragment_begin:Td,clearcoat_normal_fragment_maps:Ad,clearcoat_pars_fragment:Rd,iridescence_pars_fragment:Cd,opaque_fragment:Pd,packing:Ld,premultiplied_alpha_fragment:Id,project_vertex:Dd,dithering_fragment:Ud,dithering_pars_fragment:Nd,roughnessmap_fragment:Fd,roughnessmap_pars_fragment:Od,shadowmap_pars_fragment:Bd,shadowmap_pars_vertex:zd,shadowmap_vertex:kd,shadowmask_pars_fragment:Gd,skinbase_vertex:Vd,skinning_pars_vertex:Hd,skinning_vertex:Wd,skinnormal_vertex:Xd,specularmap_fragment:qd,specularmap_pars_fragment:Yd,tonemapping_fragment:jd,tonemapping_pars_fragment:Zd,transmission_fragment:$d,transmission_pars_fragment:Jd,uv_pars_fragment:Kd,uv_pars_vertex:Qd,uv_vertex:tp,worldpos_vertex:ep,background_vert:np,background_frag:ip,backgroundCube_vert:sp,backgroundCube_frag:rp,cube_vert:op,cube_frag:ap,depth_vert:lp,depth_frag:cp,distanceRGBA_vert:hp,distanceRGBA_frag:up,equirect_vert:fp,equirect_frag:dp,linedashed_vert:pp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:_p,meshlambert_vert:xp,meshlambert_frag:vp,meshmatcap_vert:Mp,meshmatcap_frag:yp,meshnormal_vert:Sp,meshnormal_frag:bp,meshphong_vert:Ep,meshphong_frag:wp,meshphysical_vert:Tp,meshphysical_frag:Ap,meshtoon_vert:Rp,meshtoon_frag:Cp,points_vert:Pp,points_frag:Lp,shadow_vert:Ip,shadow_frag:Dp,sprite_vert:Up,sprite_frag:Np},gt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Rn={basic:{uniforms:Ve([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ve([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ve([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ve([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ve([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ve([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ve([gt.points,gt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ve([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ve([gt.common,gt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ve([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ve([gt.sprite,gt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ve([gt.common,gt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ve([gt.lights,gt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Rn.physical={uniforms:Ve([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const dr={r:0,b:0,g:0},mi=new Ge,Fp=new ne;function Op(i,t,e,n,s,r,o){const a=new Jt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let S=x.isScene===!0?x.background:null;return S&&S.isTexture&&(S=(x.backgroundBlurriness>0?e:t).get(S)),S}function _(x){let S=!1;const v=g(x);v===null?p(a,l):v&&v.isColor&&(p(v,1),S=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,S){const v=g(S);v&&(v.isCubeTexture||v.mapping===jr)?(h===void 0&&(h=new se(new ms(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:cs(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mi.copy(S.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fp.makeRotationFromEuler(mi)),h.material.toneMapped=oe.getTransfer(v.colorSpace)!==ue,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new se(new En(2,2),new li({name:"BackgroundMaterial",uniforms:cs(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=oe.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,S){x.getRGB(dr,ah(i)),n.buffers.color.setClear(dr.r,dr.g,dr.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),l=S,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:m}}function Bp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(y,R,N,D,B){let q=!1;const z=u(D,N,R);r!==z&&(r=z,c(r.object)),q=d(y,D,N,B),q&&g(y,D,N,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(y,R,N,D),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,R,N){const D=N.wireframe===!0;let B=n[y.id];B===void 0&&(B={},n[y.id]=B);let q=B[R.id];q===void 0&&(q={},B[R.id]=q);let z=q[D];return z===void 0&&(z=f(l()),q[D]=z),z}function f(y){const R=[],N=[],D=[];for(let B=0;B<e;B++)R[B]=0,N[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:D,object:y,attributes:{},index:null}}function d(y,R,N,D){const B=r.attributes,q=R.attributes;let z=0;const Z=N.getAttributes();for(const H in Z)if(Z[H].location>=0){const tt=B[H];let pt=q[H];if(pt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor)),tt===void 0||tt.attribute!==pt||pt&&tt.data!==pt.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function g(y,R,N,D){const B={},q=R.attributes;let z=0;const Z=N.getAttributes();for(const H in Z)if(Z[H].location>=0){let tt=q[H];tt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor));const pt={};pt.attribute=tt,tt&&tt.data&&(pt.data=tt.data),B[H]=pt,z++}r.attributes=B,r.attributesNum=z,r.index=D}function _(){const y=r.newAttributes;for(let R=0,N=y.length;R<N;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){const N=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;N[y]=1,D[y]===0&&(i.enableVertexAttribArray(y),D[y]=1),B[y]!==R&&(i.vertexAttribDivisor(y,R),B[y]=R)}function x(){const y=r.newAttributes,R=r.enabledAttributes;for(let N=0,D=R.length;N<D;N++)R[N]!==y[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function S(y,R,N,D,B,q,z){z===!0?i.vertexAttribIPointer(y,R,N,B,q):i.vertexAttribPointer(y,R,N,D,B,q)}function v(y,R,N,D){_();const B=D.attributes,q=N.getAttributes(),z=R.defaultAttributeValues;for(const Z in q){const H=q[Z];if(H.location>=0){let ht=B[Z];if(ht===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor)),ht!==void 0){const tt=ht.normalized,pt=ht.itemSize,Ot=t.get(ht);if(Ot===void 0)continue;const Kt=Ot.buffer,J=Ot.type,lt=Ot.bytesPerElement,Pt=J===i.INT||J===i.UNSIGNED_INT||ht.gpuType===Ga;if(ht.isInterleavedBufferAttribute){const ft=ht.data,Bt=ft.stride,Ht=ht.offset;if(ft.isInstancedInterleavedBuffer){for(let Gt=0;Gt<H.locationSize;Gt++)p(H.location+Gt,ft.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Gt=0;Gt<H.locationSize;Gt++)m(H.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let Gt=0;Gt<H.locationSize;Gt++)S(H.location+Gt,pt/H.locationSize,J,tt,Bt*lt,(Ht+pt/H.locationSize*Gt)*lt,Pt)}else{if(ht.isInstancedBufferAttribute){for(let ft=0;ft<H.locationSize;ft++)p(H.location+ft,ht.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ft=0;ft<H.locationSize;ft++)m(H.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let ft=0;ft<H.locationSize;ft++)S(H.location+ft,pt/H.locationSize,J,tt,pt*lt,pt/H.locationSize*ft*lt,Pt)}}else if(z!==void 0){const tt=z[Z];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(H.location,tt);break;case 3:i.vertexAttrib3fv(H.location,tt);break;case 4:i.vertexAttrib4fv(H.location,tt);break;default:i.vertexAttrib1fv(H.location,tt)}}}}x()}function P(){I();for(const y in n){const R=n[y];for(const N in R){const D=R[N];for(const B in D)h(D[B].object),delete D[B];delete R[N]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const N in R){const D=R[N];for(const B in D)h(D[B].object),delete D[B];delete R[N]}delete n[y.id]}function A(y){for(const R in n){const N=n[R];if(N[y.id]===void 0)continue;const D=N[y.id];for(const B in D)h(D[B].object),delete D[B];delete N[y.id]}}function I(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function zp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function kp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==bn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===Ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Pn&&!I)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:P,maxSamples:T}}function Gp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Mi,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,S=x*4;let v=p.clippingState||null;l.value=v,v=h(g,f,S,d);for(let P=0;P!==S;++P)v[P]=e[P];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=d;S!==_;++S,v+=4)o.copy(u[S]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Vp(i){let t=new WeakMap;function e(o,a){return a===ea?o.mapping=rs:a===na&&(o.mapping=os),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ea||a===na)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Ku(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class uh extends lh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ki=4,kl=[.125,.215,.35,.446,.526,.582],bi=20,Ro=new uh,Gl=new Jt;let Co=null,Po=0,Lo=0,Io=!1;const yi=(1+Math.sqrt(5))/2,ji=1/yi,Vl=[new L(-yi,ji,0),new L(yi,ji,0),new L(-ji,0,yi),new L(ji,0,yi),new L(0,yi,-ji),new L(0,yi,ji),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Hl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Co=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Co,Po,Lo),this._renderer.xr.enabled=Io,t.scissorTest=!1,pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Co=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Ws,format:bn,colorSpace:fs,depthBuffer:!1},s=Wl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hp(r)),this._blurMaterial=Wp(r,t,e)}return s}_compileMaterial(t){const e=new se(this._lodPlanes[0],t);this._renderer.compile(e,Ro)}_sceneToCubeUV(t,e,n,s){const a=new sn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Gl),h.toneMapping=oi,h.autoClear=!1;const d=new hn({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new se(new ms,d);let _=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(Gl),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const S=this._cubeSize;pr(s,x*S,p>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===rs||t.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;pr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ro)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vl[(s-r-1)%Vl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new se(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*bi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):bi;m>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const p=[];let x=0;for(let A=0;A<bi;++A){const I=A/_,M=Math.exp(-I*I/2);p.push(M),A===0?x+=M:A<m&&(x+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const v=this._sizeLods[s],P=3*v*(s>S-Ki?s-S+Ki:0),T=4*(this._cubeSize-v);pr(e,P,T,3*v,2*v),l.setRenderTarget(e),l.render(u,Ro)}}function Hp(i){const t=[],e=[],n=[];let s=i;const r=i-Ki+1+kl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ki?l=kl[o-i+Ki-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*d),S=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,I=T>2?0:-1,M=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];x.set(M,_*g*T),S.set(f,m*g*T);const y=[T,T,T,T,T,T];v.set(y,p*g*T)}const P=new Se;P.setAttribute("position",new xe(x,_)),P.setAttribute("uv",new xe(S,m)),P.setAttribute("faceIndex",new xe(v,p)),t.push(P),s>Ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wl(i,t,e){const n=new Ci(i,t,e);return n.texture.mapping=jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Wp(i,t,e){const n=new Float32Array(bi),s=new L(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ja(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Xl(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ja(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function ql(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Ja(){return`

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
	`}function Xp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ea||l===na,h=l===rs||l===os;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Hl(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Hl(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function qp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ls("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Yp(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const _=d[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let S=0,v=x.length;S<v;S+=3){const P=x[S+0],T=x[S+1],A=x[S+2];f.push(P,T,T,A,A,P)}}else if(g!==void 0){const x=g.array;_=g.version;for(let S=0,v=x.length/3-1;S<v;S+=3){const P=S+0,T=S+1,A=S+2;f.push(P,T,T,A,A,P)}}else return;const m=new(th(f)?oh:rh)(f,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function jp(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*_[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Zp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $p(i,t,e){const n=new WeakMap,s=new de;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let P=a.attributes.position.count*v,T=1;P>t.maxTextureSize&&(T=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const A=new Float32Array(P*T*4*u),I=new nh(A,P,T,u);I.type=Pn,I.needsUpdate=!0;const M=v*4;for(let R=0;R<u;R++){const N=p[R],D=x[R],B=S[R],q=P*T*4*R;for(let z=0;z<N.count;z++){const Z=z*M;g===!0&&(s.fromBufferAttribute(N,z),A[q+Z+0]=s.x,A[q+Z+1]=s.y,A[q+Z+2]=s.z,A[q+Z+3]=0),_===!0&&(s.fromBufferAttribute(D,z),A[q+Z+4]=s.x,A[q+Z+5]=s.y,A[q+Z+6]=s.z,A[q+Z+7]=0),m===!0&&(s.fromBufferAttribute(B,z),A[q+Z+8]=s.x,A[q+Z+9]=s.y,A[q+Z+10]=s.z,A[q+Z+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new ut(P,T)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Jp(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class fh extends Xe{constructor(t,e,n,s,r,o,a,l,c,h=es){if(h!==es&&h!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===es&&(n=Ri),n===void 0&&h===ls&&(n=as),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const dh=new Xe,Yl=new fh(1,1),ph=new nh,mh=new Fu,gh=new ch,jl=[],Zl=[],$l=new Float32Array(16),Jl=new Float32Array(9),Kl=new Float32Array(4);function gs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=jl[s];if(r===void 0&&(r=new Float32Array(s),jl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $r(i,t){let e=Zl[t];e===void 0&&(e=new Int32Array(t),Zl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function t0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function e0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function n0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Kl.set(n),i.uniformMatrix2fv(this.addr,!1,Kl),Ie(e,n)}}function i0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Jl.set(n),i.uniformMatrix3fv(this.addr,!1,Jl),Ie(e,n)}}function s0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;$l.set(n),i.uniformMatrix4fv(this.addr,!1,$l),Ie(e,n)}}function r0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function o0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function a0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function l0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function c0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function u0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function f0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function d0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yl.compareFunction=Qc,r=Yl):r=dh,e.setTexture2D(t||r,s)}function p0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mh,s)}function m0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gh,s)}function g0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ph,s)}function _0(i){switch(i){case 5126:return Kp;case 35664:return Qp;case 35665:return t0;case 35666:return e0;case 35674:return n0;case 35675:return i0;case 35676:return s0;case 5124:case 35670:return r0;case 35667:case 35671:return o0;case 35668:case 35672:return a0;case 35669:case 35673:return l0;case 5125:return c0;case 36294:return h0;case 36295:return u0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}function x0(i,t){i.uniform1fv(this.addr,t)}function v0(i,t){const e=gs(t,this.size,2);i.uniform2fv(this.addr,e)}function M0(i,t){const e=gs(t,this.size,3);i.uniform3fv(this.addr,e)}function y0(i,t){const e=gs(t,this.size,4);i.uniform4fv(this.addr,e)}function S0(i,t){const e=gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function b0(i,t){const e=gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function E0(i,t){const e=gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w0(i,t){i.uniform1iv(this.addr,t)}function T0(i,t){i.uniform2iv(this.addr,t)}function A0(i,t){i.uniform3iv(this.addr,t)}function R0(i,t){i.uniform4iv(this.addr,t)}function C0(i,t){i.uniform1uiv(this.addr,t)}function P0(i,t){i.uniform2uiv(this.addr,t)}function L0(i,t){i.uniform3uiv(this.addr,t)}function I0(i,t){i.uniform4uiv(this.addr,t)}function D0(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||dh,r[o])}function U0(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mh,r[o])}function N0(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||gh,r[o])}function F0(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ph,r[o])}function O0(i){switch(i){case 5126:return x0;case 35664:return v0;case 35665:return M0;case 35666:return y0;case 35674:return S0;case 35675:return b0;case 35676:return E0;case 5124:case 35670:return w0;case 35667:case 35671:return T0;case 35668:case 35672:return A0;case 35669:case 35673:return R0;case 5125:return C0;case 36294:return P0;case 36295:return L0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return F0}}class B0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_0(e.type)}}class z0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O0(e.type)}}class k0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function Ql(i,t){i.seq.push(t),i.map[t.id]=t}function G0(i,t,e){const n=i.name,s=n.length;for(Do.lastIndex=0;;){const r=Do.exec(n),o=Do.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ql(e,c===void 0?new B0(a,i,t):new z0(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new k0(a),Ql(e,u)),e=u}}}class Cr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);G0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function tc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const V0=37297;let H0=0;function W0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ec=new Yt;function X0(i){oe._getMatrix(ec,oe.workingColorSpace,i);const t=`mat3( ${ec.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Zr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+W0(i.getShaderSource(t),o)}else return s}function q0(i,t){const e=X0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Y0(i,t){let e;switch(t){case cu:e="Linear";break;case hu:e="Reinhard";break;case uu:e="Cineon";break;case fu:e="ACESFilmic";break;case pu:e="AgX";break;case mu:e="Neutral";break;case du:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const mr=new L;function j0(){oe.getLuminanceCoefficients(mr);const i=mr.x.toFixed(4),t=mr.y.toFixed(4),e=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function $0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function J0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Is(i){return i!==""}function ic(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const K0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ia(i){return i.replace(K0,tm)}const Q0=new Map;function tm(i,t){let e=$t[t];if(e===void 0){const n=Q0.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ia(e)}const em=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(i){return i.replace(em,nm)}function nm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function oc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function im(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function sm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rs:case os:t="ENVMAP_TYPE_CUBE";break;case jr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case os:t="ENVMAP_MODE_REFRACTION";break}return t}function om(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ka:t="ENVMAP_BLENDING_MULTIPLY";break;case au:t="ENVMAP_BLENDING_MIX";break;case lu:t="ENVMAP_BLENDING_ADD";break}return t}function am(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lm(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=im(e),c=sm(e),h=rm(e),u=om(e),f=am(e),d=Z0(e),g=$0(r),_=s.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(m=[oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?$t.tonemapping_pars_fragment:"",e.toneMapping!==oi?Y0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,q0("linearToOutputTexel",e.outputColorSpace),j0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),o=Ia(o),o=ic(o,e),o=sc(o,e),a=Ia(a),a=ic(a,e),a=sc(a,e),o=rc(o),a=rc(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=x+m+o,v=x+p+a,P=tc(s,s.VERTEX_SHADER,S),T=tc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,P),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(R){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(_).trim(),D=s.getShaderInfoLog(P).trim(),B=s.getShaderInfoLog(T).trim();let q=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,T);else{const Z=nc(s,P,"vertex"),H=nc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+Z+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||B==="")&&(z=!1);z&&(R.diagnostics={runnable:q,programLog:N,vertexShader:{log:D,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(P),s.deleteShader(T),I=new Cr(s,_),M=J0(s,_)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,V0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=T,this}let cm=0;class hm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new um(t),e.set(t,n)),n}}class um{constructor(t){this.id=cm++,this.code=t,this.usedTimes=0}}function fm(i,t,e,n,s,r,o){const a=new ih,l=new hm,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,R,N,D){const B=N.fog,q=D.geometry,z=M.isMeshStandardMaterial?N.environment:null,Z=(M.isMeshStandardMaterial?e:t).get(M.envMap||z),H=Z&&Z.mapping===jr?Z.image.height:null,ht=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const tt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,pt=tt!==void 0?tt.length:0;let Ot=0;q.morphAttributes.position!==void 0&&(Ot=1),q.morphAttributes.normal!==void 0&&(Ot=2),q.morphAttributes.color!==void 0&&(Ot=3);let Kt,J,lt,Pt;if(ht){const he=Rn[ht];Kt=he.vertexShader,J=he.fragmentShader}else Kt=M.vertexShader,J=M.fragmentShader,l.update(M),lt=l.getVertexShaderID(M),Pt=l.getFragmentShaderID(M);const ft=i.getRenderTarget(),Bt=i.state.buffers.depth.getReversed(),Ht=D.isInstancedMesh===!0,Gt=D.isBatchedMesh===!0,ie=!!M.map,Q=!!M.matcap,at=!!Z,C=!!M.aoMap,Nt=!!M.lightMap,st=!!M.bumpMap,wt=!!M.normalMap,mt=!!M.displacementMap,zt=!!M.emissiveMap,bt=!!M.metalnessMap,w=!!M.roughnessMap,b=M.anisotropy>0,k=M.clearcoat>0,j=M.dispersion>0,nt=M.iridescence>0,$=M.sheen>0,Lt=M.transmission>0,xt=b&&!!M.anisotropyMap,Et=k&&!!M.clearcoatMap,Qt=k&&!!M.clearcoatNormalMap,rt=k&&!!M.clearcoatRoughnessMap,Tt=nt&&!!M.iridescenceMap,kt=nt&&!!M.iridescenceThicknessMap,Vt=$&&!!M.sheenColorMap,At=$&&!!M.sheenRoughnessMap,ee=!!M.specularMap,Zt=!!M.specularColorMap,me=!!M.specularIntensityMap,U=Lt&&!!M.transmissionMap,vt=Lt&&!!M.thicknessMap,Y=!!M.gradientMap,K=!!M.alphaMap,St=M.alphaTest>0,Mt=!!M.alphaHash,Xt=!!M.extensions;let we=oi;M.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(we=i.toneMapping);const Oe={shaderID:ht,shaderType:M.type,shaderName:M.name,vertexShader:Kt,fragmentShader:J,defines:M.defines,customVertexShaderID:lt,customFragmentShaderID:Pt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Gt,batchingColor:Gt&&D._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&D.instanceColor!==null,instancingMorph:Ht&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:fs,alphaToCoverage:!!M.alphaToCoverage,map:ie,matcap:Q,envMap:at,envMapMode:at&&Z.mapping,envMapCubeUVHeight:H,aoMap:C,lightMap:Nt,bumpMap:st,normalMap:wt,displacementMap:f&&mt,emissiveMap:zt,normalMapObjectSpace:wt&&M.normalMapType===vu,normalMapTangentSpace:wt&&M.normalMapType===ja,metalnessMap:bt,roughnessMap:w,anisotropy:b,anisotropyMap:xt,clearcoat:k,clearcoatMap:Et,clearcoatNormalMap:Qt,clearcoatRoughnessMap:rt,dispersion:j,iridescence:nt,iridescenceMap:Tt,iridescenceThicknessMap:kt,sheen:$,sheenColorMap:Vt,sheenRoughnessMap:At,specularMap:ee,specularColorMap:Zt,specularIntensityMap:me,transmission:Lt,transmissionMap:U,thicknessMap:vt,gradientMap:Y,opaque:M.transparent===!1&&M.blending===ts&&M.alphaToCoverage===!1,alphaMap:K,alphaTest:St,alphaHash:Mt,combine:M.combine,mapUv:ie&&_(M.map.channel),aoMapUv:C&&_(M.aoMap.channel),lightMapUv:Nt&&_(M.lightMap.channel),bumpMapUv:st&&_(M.bumpMap.channel),normalMapUv:wt&&_(M.normalMap.channel),displacementMapUv:mt&&_(M.displacementMap.channel),emissiveMapUv:zt&&_(M.emissiveMap.channel),metalnessMapUv:bt&&_(M.metalnessMap.channel),roughnessMapUv:w&&_(M.roughnessMap.channel),anisotropyMapUv:xt&&_(M.anisotropyMap.channel),clearcoatMapUv:Et&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(M.sheenRoughnessMap.channel),specularMapUv:ee&&_(M.specularMap.channel),specularColorMapUv:Zt&&_(M.specularColorMap.channel),specularIntensityMapUv:me&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:vt&&_(M.thicknessMap.channel),alphaMapUv:K&&_(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(wt||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!q.attributes.uv&&(ie||K),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Bt,skinning:D.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ot,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:ie&&M.map.isVideoTexture===!0&&oe.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:zt&&M.emissiveMap.isVideoTexture===!0&&oe.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===fn,flipSided:M.side===Je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Xt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&M.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)y.push(R),y.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(x(y,M),S(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function x(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function S(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const y=g[M.type];let R;if(y){const N=Rn[y];R=ju.clone(N.uniforms)}else R=M.uniforms;return R}function P(M,y){let R;for(let N=0,D=h.length;N<D;N++){const B=h[N];if(B.cacheKey===y){R=B,++R.usedTimes;break}}return R===void 0&&(R=new lm(i,y,M,r),h.push(R)),R}function T(M){if(--M.usedTimes===0){const y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:I}}function dm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function pm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ac(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||pm),n.length>1&&n.sort(f||ac),s.length>1&&s.sort(f||ac)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function mm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new lc,i.set(n,[o])):s>=r.length?(o=new lc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function gm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Jt};break;case"SpotLight":e={position:new L,direction:new L,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function _m(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let xm=0;function vm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mm(i){const t=new gm,e=_m(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new ne,o=new ne;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,x=0,S=0,v=0,P=0,T=0,A=0;c.sort(vm);for(let M=0,y=c.length;M<y;M++){const R=c[M],N=R.color,D=R.intensity,B=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*D,u+=N.g*D,f+=N.b*D;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],D);A++}else if(R.isDirectionalLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,H=e.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=R.shadow.matrix,x++}n.directional[d]=z,d++}else if(R.isSpotLight){const z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(N).multiplyScalar(D),z.distance=B,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[_]=z;const Z=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,Z.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[_]=Z.matrix,R.castShadow){const H=e.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=q,v++}_++}else if(R.isRectAreaLight){const z=t.get(R);z.color.copy(N).multiplyScalar(D),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const Z=R.shadow,H=e.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=z,g++}else if(R.isHemisphereLight){const z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(D),z.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==x||I.numPointShadows!==S||I.numSpotShadows!==v||I.numSpotMaps!==P||I.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,I.directionalLength=d,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=x,I.numPointShadows=S,I.numSpotShadows=v,I.numSpotMaps=P,I.numLightProbes=A,n.version=xm++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const S=c[p];if(S.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(S.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function cc(i){const t=new Mm(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ym(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new cc(i),t.set(s,[a])):r>=o.length?(a=new cc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Sm extends ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bm extends ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Em=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wm=`uniform sampler2D shadow_pass;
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
}`;function Tm(i,t,e){let n=new $a;const s=new ut,r=new ut,o=new de,a=new Sm({depthPacking:xu}),l=new bm,c={},h=e.maxTextureSize,u={[Dn]:Je,[Je]:Dn,[fn]:fn},f=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Em,fragmentShader:wm}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Se;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new se(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vc;let p=this.type;this.render=function(T,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ri),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const D=p!==Vn&&this.type===Vn,B=p===Vn&&this.type!==Vn;for(let q=0,z=T.length;q<z;q++){const Z=T[q],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ht=H.getFrameExtents();if(s.multiply(ht),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,H.mapSize.y=r.y)),H.map===null||D===!0||B===!0){const pt=this.type!==Vn?{minFilter:on,magFilter:on}:{};H.map!==null&&H.map.dispose(),H.map=new Ci(s.x,s.y,pt),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const tt=H.getViewportCount();for(let pt=0;pt<tt;pt++){const Ot=H.getViewport(pt);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),N.viewport(o),H.updateMatrices(Z,pt),n=H.getFrustum(),v(A,I,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===Vn&&x(H,I),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,R)};function x(T,A){const I=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ci(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,I,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,I,d,_,null)}function S(T,A,I,M){let y=null;const R=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=I.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const N=y.uuid,D=A.uuid;let B=c[N];B===void 0&&(B={},c[N]=B);let q=B[D];q===void 0&&(q=y.clone(),B[D]=q,A.addEventListener("dispose",P)),y=q}if(y.visible=A.visible,y.wireframe=A.wireframe,M===Vn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=i.properties.get(y);N.light=I}return y}function v(T,A,I,M,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Vn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const D=t.update(T),B=T.material;if(Array.isArray(B)){const q=D.groups;for(let z=0,Z=q.length;z<Z;z++){const H=q[z],ht=B[H.materialIndex];if(ht&&ht.visible){const tt=S(T,ht,M,y);T.onBeforeShadow(i,T,A,I,D,tt,H),i.renderBufferDirect(I,null,D,tt,T,H),T.onAfterShadow(i,T,A,I,D,tt,H)}}}else if(B.visible){const q=S(T,B,M,y);T.onBeforeShadow(i,T,A,I,D,q,null),i.renderBufferDirect(I,null,D,q,T,null),T.onAfterShadow(i,T,A,I,D,q,null)}}const N=T.children;for(let D=0,B=N.length;D<B;D++)v(N[D],A,I,M,y)}function P(T){T.target.removeEventListener("dispose",P);for(const I in c){const M=c[I],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const Am={[jo]:Zo,[$o]:Qo,[Jo]:ta,[ss]:Ko,[Zo]:jo,[Qo]:$o,[ta]:Jo,[Ko]:ss};function Rm(i,t){function e(){let U=!1;const vt=new de;let Y=null;const K=new de(0,0,0,0);return{setMask:function(St){Y!==St&&!U&&(i.colorMask(St,St,St,St),Y=St)},setLocked:function(St){U=St},setClear:function(St,Mt,Xt,we,Oe){Oe===!0&&(St*=we,Mt*=we,Xt*=we),vt.set(St,Mt,Xt,we),K.equals(vt)===!1&&(i.clearColor(St,Mt,Xt,we),K.copy(vt))},reset:function(){U=!1,Y=null,K.set(-1,0,0,0)}}}function n(){let U=!1,vt=!1,Y=null,K=null,St=null;return{setReversed:function(Mt){if(vt!==Mt){const Xt=t.get("EXT_clip_control");vt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const we=St;St=null,this.setClear(we)}vt=Mt},getReversed:function(){return vt},setTest:function(Mt){Mt?ft(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(Mt){Y!==Mt&&!U&&(i.depthMask(Mt),Y=Mt)},setFunc:function(Mt){if(vt&&(Mt=Am[Mt]),K!==Mt){switch(Mt){case jo:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case $o:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=Mt}},setLocked:function(Mt){U=Mt},setClear:function(Mt){St!==Mt&&(vt&&(Mt=1-Mt),i.clearDepth(Mt),St=Mt)},reset:function(){U=!1,Y=null,K=null,St=null,vt=!1}}}function s(){let U=!1,vt=null,Y=null,K=null,St=null,Mt=null,Xt=null,we=null,Oe=null;return{setTest:function(he){U||(he?ft(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(he){vt!==he&&!U&&(i.stencilMask(he),vt=he)},setFunc:function(he,mn,Nn){(Y!==he||K!==mn||St!==Nn)&&(i.stencilFunc(he,mn,Nn),Y=he,K=mn,St=Nn)},setOp:function(he,mn,Nn){(Mt!==he||Xt!==mn||we!==Nn)&&(i.stencilOp(he,mn,Nn),Mt=he,Xt=mn,we=Nn)},setLocked:function(he){U=he},setClear:function(he){Oe!==he&&(i.clearStencil(he),Oe=he)},reset:function(){U=!1,vt=null,Y=null,K=null,St=null,Mt=null,Xt=null,we=null,Oe=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,x=null,S=null,v=null,P=null,T=null,A=new Jt(0,0,0),I=0,M=!1,y=null,R=null,N=null,D=null,B=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Z=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=Z>=2);let ht=null,tt={};const pt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Kt=new de().fromArray(pt),J=new de().fromArray(Ot);function lt(U,vt,Y,K){const St=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(U,Mt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<Y;Xt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(vt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return Mt}const Pt={};Pt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(i.DEPTH_TEST),o.setFunc(ss),st(!1),wt(pl),ft(i.CULL_FACE),C(ri);function ft(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Bt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ht(U,vt){return u[U]!==vt?(i.bindFramebuffer(U,vt),u[U]=vt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=vt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Gt(U,vt){let Y=d,K=!1;if(U){Y=f.get(vt),Y===void 0&&(Y=[],f.set(vt,Y));const St=U.textures;if(Y.length!==St.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Xt=St.length;Mt<Xt;Mt++)Y[Mt]=i.COLOR_ATTACHMENT0+Mt;Y.length=St.length,K=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,K=!0);K&&i.drawBuffers(Y)}function ie(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const Q={[Si]:i.FUNC_ADD,[Wh]:i.FUNC_SUBTRACT,[Xh]:i.FUNC_REVERSE_SUBTRACT};Q[qh]=i.MIN,Q[Yh]=i.MAX;const at={[jh]:i.ZERO,[Zh]:i.ONE,[$h]:i.SRC_COLOR,[qo]:i.SRC_ALPHA,[nu]:i.SRC_ALPHA_SATURATE,[tu]:i.DST_COLOR,[Kh]:i.DST_ALPHA,[Jh]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[eu]:i.ONE_MINUS_DST_COLOR,[Qh]:i.ONE_MINUS_DST_ALPHA,[iu]:i.CONSTANT_COLOR,[su]:i.ONE_MINUS_CONSTANT_COLOR,[ru]:i.CONSTANT_ALPHA,[ou]:i.ONE_MINUS_CONSTANT_ALPHA};function C(U,vt,Y,K,St,Mt,Xt,we,Oe,he){if(U===ri){_===!0&&(Bt(i.BLEND),_=!1);return}if(_===!1&&(ft(i.BLEND),_=!0),U!==Hh){if(U!==m||he!==M){if((p!==Si||v!==Si)&&(i.blendEquation(i.FUNC_ADD),p=Si,v=Si),he)switch(U){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cn:i.blendFunc(i.ONE,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,S=null,P=null,T=null,A.set(0,0,0),I=0,m=U,M=he}return}St=St||vt,Mt=Mt||Y,Xt=Xt||K,(vt!==p||St!==v)&&(i.blendEquationSeparate(Q[vt],Q[St]),p=vt,v=St),(Y!==x||K!==S||Mt!==P||Xt!==T)&&(i.blendFuncSeparate(at[Y],at[K],at[Mt],at[Xt]),x=Y,S=K,P=Mt,T=Xt),(we.equals(A)===!1||Oe!==I)&&(i.blendColor(we.r,we.g,we.b,Oe),A.copy(we),I=Oe),m=U,M=!1}function Nt(U,vt){U.side===fn?Bt(i.CULL_FACE):ft(i.CULL_FACE);let Y=U.side===Je;vt&&(Y=!Y),st(Y),U.blending===ts&&U.transparent===!1?C(ri):C(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const K=U.stencilWrite;a.setTest(K),K&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),zt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function wt(U){U!==kh?(ft(i.CULL_FACE),U!==R&&(U===pl?i.cullFace(i.BACK):U===Gh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),R=U}function mt(U){U!==N&&(z&&i.lineWidth(U),N=U)}function zt(U,vt,Y){U?(ft(i.POLYGON_OFFSET_FILL),(D!==vt||B!==Y)&&(i.polygonOffset(vt,Y),D=vt,B=Y)):Bt(i.POLYGON_OFFSET_FILL)}function bt(U){U?ft(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function w(U){U===void 0&&(U=i.TEXTURE0+q-1),ht!==U&&(i.activeTexture(U),ht=U)}function b(U,vt,Y){Y===void 0&&(ht===null?Y=i.TEXTURE0+q-1:Y=ht);let K=tt[Y];K===void 0&&(K={type:void 0,texture:void 0},tt[Y]=K),(K.type!==U||K.texture!==vt)&&(ht!==Y&&(i.activeTexture(Y),ht=Y),i.bindTexture(U,vt||Pt[U]),K.type=U,K.texture=vt)}function k(){const U=tt[ht];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Vt(U){Kt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Kt.copy(U))}function At(U){J.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),J.copy(U))}function ee(U,vt){let Y=c.get(vt);Y===void 0&&(Y=new WeakMap,c.set(vt,Y));let K=Y.get(U);K===void 0&&(K=i.getUniformBlockIndex(vt,U.name),Y.set(U,K))}function Zt(U,vt){const K=c.get(vt).get(U);l.get(vt)!==K&&(i.uniformBlockBinding(vt,K,U.__bindingPointIndex),l.set(vt,K))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ht=null,tt={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,x=null,S=null,v=null,P=null,T=null,A=new Jt(0,0,0),I=0,M=!1,y=null,R=null,N=null,D=null,B=null,Kt.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:Bt,bindFramebuffer:Ht,drawBuffers:Gt,useProgram:ie,setBlending:C,setMaterial:Nt,setFlipSided:st,setCullFace:wt,setLineWidth:mt,setPolygonOffset:zt,setScissorTest:bt,activeTexture:w,bindTexture:b,unbindTexture:k,compressedTexImage2D:j,compressedTexImage3D:nt,texImage2D:Tt,texImage3D:kt,updateUBOMapping:ee,uniformBlockBinding:Zt,texStorage2D:Qt,texStorage3D:rt,texSubImage2D:$,texSubImage3D:Lt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Et,scissor:Vt,viewport:At,reset:me}}function hc(i,t,e,n){const s=Cm(n);switch(e){case Yc:return i*t;case Zc:return i*t;case $c:return i*t*2;case Wa:return i*t/s.components*s.byteLength;case Xa:return i*t/s.components*s.byteLength;case Jc:return i*t*2/s.components*s.byteLength;case qa:return i*t*2/s.components*s.byteLength;case jc:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case Ya:return i*t*4/s.components*s.byteLength;case Er:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oa:case la:return Math.max(i,16)*Math.max(t,8)/4;case ra:case aa:return Math.max(i,8)*Math.max(t,8)/2;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rr:case Ta:case Aa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kc:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ca:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cm(i){switch(i){case Zn:case Wc:return{byteLength:1,components:1};case Bs:case Xc:case Ws:return{byteLength:2,components:1};case Va:case Ha:return{byteLength:2,components:4};case Ri:case Ga:case Pn:return{byteLength:4,components:1};case qc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Pm(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,b){return d?new OffscreenCanvas(w,b):Nr("canvas")}function _(w,b,k){let j=1;const nt=bt(w);if((nt.width>k||nt.height>k)&&(j=k/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const $=Math.floor(j*nt.width),Lt=Math.floor(j*nt.height);u===void 0&&(u=g($,Lt));const xt=b?g($,Lt):u;return xt.width=$,xt.height=Lt,xt.getContext("2d").drawImage(w,0,0,$,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+$+"x"+Lt+")."),xt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,b,k,j,nt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let $=b;if(b===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),b===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),b===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),b===i.RGBA){const Lt=nt?Zr:oe.getTransfer(j);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=Lt===ue?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(w,b){let k;return w?b===null||b===Ri||b===as?k=i.DEPTH24_STENCIL8:b===Pn?k=i.DEPTH32F_STENCIL8:b===Bs&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ri||b===as?k=i.DEPTH_COMPONENT24:b===Pn?k=i.DEPTH_COMPONENT32F:b===Bs&&(k=i.DEPTH_COMPONENT16),k}function P(w,b){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==on&&w.minFilter!==Cn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function T(w){const b=w.target;b.removeEventListener("dispose",T),I(b),b.isVideoTexture&&h.delete(b)}function A(w){const b=w.target;b.removeEventListener("dispose",A),y(b)}function I(w){const b=n.get(w);if(b.__webglInit===void 0)return;const k=w.source,j=f.get(k);if(j){const nt=j[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&M(w),Object.keys(j).length===0&&f.delete(k)}n.remove(w)}function M(w){const b=n.get(w);i.deleteTexture(b.__webglTexture);const k=w.source,j=f.get(k);delete j[b.__cacheKey],o.memory.textures--}function y(w){const b=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let nt=0;nt<b.__webglFramebuffer[j].length;nt++)i.deleteFramebuffer(b.__webglFramebuffer[j][nt]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const k=w.textures;for(let j=0,nt=k.length;j<nt;j++){const $=n.get(k[j]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(k[j])}n.remove(w)}let R=0;function N(){R=0}function D(){const w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function B(w){const b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function q(w,b){const k=n.get(w);if(w.isVideoTexture&&mt(w),w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){const j=w.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,w,b);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function z(w,b){const k=n.get(w);if(w.version>0&&k.__version!==w.version){J(k,w,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function Z(w,b){const k=n.get(w);if(w.version>0&&k.__version!==w.version){J(k,w,b);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function H(w,b){const k=n.get(w);if(w.version>0&&k.__version!==w.version){lt(k,w,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}const ht={[ia]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[sa]:i.MIRRORED_REPEAT},tt={[on]:i.NEAREST,[gu]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[io]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},pt={[Mu]:i.NEVER,[Tu]:i.ALWAYS,[yu]:i.LESS,[Qc]:i.LEQUAL,[Su]:i.EQUAL,[wu]:i.GEQUAL,[bu]:i.GREATER,[Eu]:i.NOTEQUAL};function Ot(w,b){if(b.type===Pn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Cn||b.magFilter===io||b.magFilter===Zs||b.magFilter===Ti||b.minFilter===Cn||b.minFilter===io||b.minFilter===Zs||b.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ht[b.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ht[b.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ht[b.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,tt[b.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,tt[b.minFilter]),b.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===on||b.minFilter!==Zs&&b.minFilter!==Ti||b.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Kt(w,b){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",T));const j=b.source;let nt=f.get(j);nt===void 0&&(nt={},f.set(j,nt));const $=B(b);if($!==w.__cacheKey){nt[$]===void 0&&(nt[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),nt[$].usedTimes++;const Lt=nt[w.__cacheKey];Lt!==void 0&&(nt[w.__cacheKey].usedTimes--,Lt.usedTimes===0&&M(b)),w.__cacheKey=$,w.__webglTexture=nt[$].texture}return k}function J(w,b,k){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);const nt=Kt(w,b),$=b.source;e.bindTexture(j,w.__webglTexture,i.TEXTURE0+k);const Lt=n.get($);if($.version!==Lt.__version||nt===!0){e.activeTexture(i.TEXTURE0+k);const xt=oe.getPrimaries(oe.workingColorSpace),Et=b.colorSpace===si?null:oe.getPrimaries(b.colorSpace),Qt=b.colorSpace===si||xt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let rt=_(b.image,!1,s.maxTextureSize);rt=zt(b,rt);const Tt=r.convert(b.format,b.colorSpace),kt=r.convert(b.type);let Vt=S(b.internalFormat,Tt,kt,b.colorSpace,b.isVideoTexture);Ot(j,b);let At;const ee=b.mipmaps,Zt=b.isVideoTexture!==!0,me=Lt.__version===void 0||nt===!0,U=$.dataReady,vt=P(b,rt);if(b.isDepthTexture)Vt=v(b.format===ls,b.type),me&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Vt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Vt,rt.width,rt.height,0,Tt,kt,null));else if(b.isDataTexture)if(ee.length>0){Zt&&me&&e.texStorage2D(i.TEXTURE_2D,vt,Vt,ee[0].width,ee[0].height);for(let Y=0,K=ee.length;Y<K;Y++)At=ee[Y],Zt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,At.width,At.height,Tt,kt,At.data):e.texImage2D(i.TEXTURE_2D,Y,Vt,At.width,At.height,0,Tt,kt,At.data);b.generateMipmaps=!1}else Zt?(me&&e.texStorage2D(i.TEXTURE_2D,vt,Vt,rt.width,rt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,Tt,kt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,rt.width,rt.height,0,Tt,kt,rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Zt&&me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Vt,ee[0].width,ee[0].height,rt.depth);for(let Y=0,K=ee.length;Y<K;Y++)if(At=ee[Y],b.format!==bn)if(Tt!==null)if(Zt){if(U)if(b.layerUpdates.size>0){const St=hc(At.width,At.height,b.format,b.type);for(const Mt of b.layerUpdates){const Xt=At.data.subarray(Mt*St/At.data.BYTES_PER_ELEMENT,(Mt+1)*St/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,Mt,At.width,At.height,1,Tt,Xt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,At.width,At.height,rt.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Vt,At.width,At.height,rt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,At.width,At.height,rt.depth,Tt,kt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Vt,At.width,At.height,rt.depth,0,Tt,kt,At.data)}else{Zt&&me&&e.texStorage2D(i.TEXTURE_2D,vt,Vt,ee[0].width,ee[0].height);for(let Y=0,K=ee.length;Y<K;Y++)At=ee[Y],b.format!==bn?Tt!==null?Zt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Vt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,At.width,At.height,Tt,kt,At.data):e.texImage2D(i.TEXTURE_2D,Y,Vt,At.width,At.height,0,Tt,kt,At.data)}else if(b.isDataArrayTexture)if(Zt){if(me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Vt,rt.width,rt.height,rt.depth),U)if(b.layerUpdates.size>0){const Y=hc(rt.width,rt.height,b.format,b.type);for(const K of b.layerUpdates){const St=rt.data.subarray(K*Y/rt.data.BYTES_PER_ELEMENT,(K+1)*Y/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,rt.width,rt.height,1,Tt,kt,St)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Tt,kt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,rt.width,rt.height,rt.depth,0,Tt,kt,rt.data);else if(b.isData3DTexture)Zt?(me&&e.texStorage3D(i.TEXTURE_3D,vt,Vt,rt.width,rt.height,rt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Tt,kt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,rt.width,rt.height,rt.depth,0,Tt,kt,rt.data);else if(b.isFramebufferTexture){if(me)if(Zt)e.texStorage2D(i.TEXTURE_2D,vt,Vt,rt.width,rt.height);else{let Y=rt.width,K=rt.height;for(let St=0;St<vt;St++)e.texImage2D(i.TEXTURE_2D,St,Vt,Y,K,0,Tt,kt,null),Y>>=1,K>>=1}}else if(ee.length>0){if(Zt&&me){const Y=bt(ee[0]);e.texStorage2D(i.TEXTURE_2D,vt,Vt,Y.width,Y.height)}for(let Y=0,K=ee.length;Y<K;Y++)At=ee[Y],Zt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Tt,kt,At):e.texImage2D(i.TEXTURE_2D,Y,Vt,Tt,kt,At);b.generateMipmaps=!1}else if(Zt){if(me){const Y=bt(rt);e.texStorage2D(i.TEXTURE_2D,vt,Vt,Y.width,Y.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,kt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Tt,kt,rt);m(b)&&p(j),Lt.__version=$.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function lt(w,b,k){if(b.image.length!==6)return;const j=Kt(w,b),nt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);const $=n.get(nt);if(nt.version!==$.__version||j===!0){e.activeTexture(i.TEXTURE0+k);const Lt=oe.getPrimaries(oe.workingColorSpace),xt=b.colorSpace===si?null:oe.getPrimaries(b.colorSpace),Et=b.colorSpace===si||Lt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const Qt=b.isCompressedTexture||b.image[0].isCompressedTexture,rt=b.image[0]&&b.image[0].isDataTexture,Tt=[];for(let K=0;K<6;K++)!Qt&&!rt?Tt[K]=_(b.image[K],!0,s.maxCubemapSize):Tt[K]=rt?b.image[K].image:b.image[K],Tt[K]=zt(b,Tt[K]);const kt=Tt[0],Vt=r.convert(b.format,b.colorSpace),At=r.convert(b.type),ee=S(b.internalFormat,Vt,At,b.colorSpace),Zt=b.isVideoTexture!==!0,me=$.__version===void 0||j===!0,U=nt.dataReady;let vt=P(b,kt);Ot(i.TEXTURE_CUBE_MAP,b);let Y;if(Qt){Zt&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ee,kt.width,kt.height);for(let K=0;K<6;K++){Y=Tt[K].mipmaps;for(let St=0;St<Y.length;St++){const Mt=Y[St];b.format!==bn?Vt!==null?Zt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,St,0,0,Mt.width,Mt.height,Vt,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,St,ee,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,St,0,0,Mt.width,Mt.height,Vt,At,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,St,ee,Mt.width,Mt.height,0,Vt,At,Mt.data)}}}else{if(Y=b.mipmaps,Zt&&me){Y.length>0&&vt++;const K=bt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ee,K.width,K.height)}for(let K=0;K<6;K++)if(rt){Zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Tt[K].width,Tt[K].height,Vt,At,Tt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ee,Tt[K].width,Tt[K].height,0,Vt,At,Tt[K].data);for(let St=0;St<Y.length;St++){const Xt=Y[St].image[K].image;Zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,St+1,0,0,Xt.width,Xt.height,Vt,At,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,St+1,ee,Xt.width,Xt.height,0,Vt,At,Xt.data)}}else{Zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Vt,At,Tt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ee,Vt,At,Tt[K]);for(let St=0;St<Y.length;St++){const Mt=Y[St];Zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,St+1,0,0,Vt,At,Mt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,St+1,ee,Vt,At,Mt.image[K])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),$.__version=nt.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function Pt(w,b,k,j,nt,$){const Lt=r.convert(k.format,k.colorSpace),xt=r.convert(k.type),Et=S(k.internalFormat,Lt,xt,k.colorSpace),Qt=n.get(b),rt=n.get(k);if(rt.__renderTarget=b,!Qt.__hasExternalTextures){const Tt=Math.max(1,b.width>>$),kt=Math.max(1,b.height>>$);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,$,Et,Tt,kt,b.depth,0,Lt,xt,null):e.texImage2D(nt,$,Et,Tt,kt,0,Lt,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,nt,rt.__webglTexture,0,st(b)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,nt,rt.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(w,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),b.depthBuffer){const j=b.depthTexture,nt=j&&j.isDepthTexture?j.type:null,$=v(b.stencilBuffer,nt),Lt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=st(b);wt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,$,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,w)}else{const j=b.textures;for(let nt=0;nt<j.length;nt++){const $=j[nt],Lt=r.convert($.format,$.colorSpace),xt=r.convert($.type),Et=S($.internalFormat,Lt,xt,$.colorSpace),Qt=st(b);k&&wt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,Et,b.width,b.height):wt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,Et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Et,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const nt=j.__webglTexture,$=st(b);if(b.depthTexture.format===es)wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(b.depthTexture.format===ls)wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Ht(w){const b=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){const j=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=j}if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Bt(b.__webglFramebuffer,w)}else if(k){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),ft(b.__webglDepthbuffer[j],w,!1);else{const nt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ft(b.__webglDepthbuffer,w,!1);else{const j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(w,b,k){const j=n.get(w);b!==void 0&&Pt(j.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ht(w)}function ie(w){const b=w.texture,k=n.get(w),j=n.get(b);w.addEventListener("dispose",A);const nt=w.textures,$=w.isWebGLCubeRenderTarget===!0,Lt=nt.length>1;if(Lt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,o.memory.textures++),$){k.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[xt]=[];for(let Et=0;Et<b.mipmaps.length;Et++)k.__webglFramebuffer[xt][Et]=i.createFramebuffer()}else k.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let xt=0;xt<b.mipmaps.length;xt++)k.__webglFramebuffer[xt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let xt=0,Et=nt.length;xt<Et;xt++){const Qt=n.get(nt[xt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&wt(w)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let xt=0;xt<nt.length;xt++){const Et=nt[xt];k.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[xt]);const Qt=r.convert(Et.format,Et.colorSpace),rt=r.convert(Et.type),Tt=S(Et.internalFormat,Qt,rt,Et.colorSpace,w.isXRRenderTarget===!0),kt=st(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Tt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,k.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(k.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,b);for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)Pt(k.__webglFramebuffer[xt][Et],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else Pt(k.__webglFramebuffer[xt],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let xt=0,Et=nt.length;xt<Et;xt++){const Qt=nt[xt],rt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Ot(i.TEXTURE_2D,Qt),Pt(k.__webglFramebuffer,w,Qt,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),m(Qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(xt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,j.__webglTexture),Ot(xt,b),b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)Pt(k.__webglFramebuffer[Et],w,b,i.COLOR_ATTACHMENT0,xt,Et);else Pt(k.__webglFramebuffer,w,b,i.COLOR_ATTACHMENT0,xt,0);m(b)&&p(xt),e.unbindTexture()}w.depthBuffer&&Ht(w)}function Q(w){const b=w.textures;for(let k=0,j=b.length;k<j;k++){const nt=b[k];if(m(nt)){const $=x(w),Lt=n.get(nt).__webglTexture;e.bindTexture($,Lt),p($),e.unbindTexture()}}}const at=[],C=[];function Nt(w){if(w.samples>0){if(wt(w)===!1){const b=w.textures,k=w.width,j=w.height;let nt=i.COLOR_BUFFER_BIT;const $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(w),xt=b.length>1;if(xt)for(let Et=0;Et<b.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Et=0;Et<b.length;Et++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Et]);const Qt=n.get(b[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,k,j,0,0,k,j,nt,i.NEAREST),l===!0&&(at.length=0,C.length=0,at.push(i.COLOR_ATTACHMENT0+Et),w.depthBuffer&&w.resolveDepthBuffer===!1&&(at.push($),C.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<b.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Et]);const Qt=n.get(b[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function st(w){return Math.min(s.maxSamples,w.samples)}function wt(w){const b=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function mt(w){const b=o.render.frame;h.get(w)!==b&&(h.set(w,b),w.update())}function zt(w,b){const k=w.colorSpace,j=w.format,nt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==fs&&k!==si&&(oe.getTransfer(k)===ue?(j!==bn||nt!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function bt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=z,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=Gt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=wt}function Lm(i,t){function e(n,s=si){let r;const o=oe.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.BYTE;if(n===Xc)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===Ga)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Ws)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===jc)return i.RGB;if(n===bn)return i.RGBA;if(n===Zc)return i.LUMINANCE;if(n===$c)return i.LUMINANCE_ALPHA;if(n===es)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===Wa)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===Jc)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===Er||n===wr||n===Tr||n===Ar)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ra||n===oa||n===aa||n===la)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ca||n===ha||n===ua)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ca||n===ha)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ua)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fa||n===da||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===Ma||n===ya||n===Sa||n===ba||n===Ea||n===wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===da)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ma)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ga)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_a)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===va)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ma)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ya)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ba)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ea)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rr||n===Ta||n===Aa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rr)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===Ra||n===Ca||n===Pa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Im extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class it extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dm={type:"move"};class Uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new it;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Um=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nm=`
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

}`;class Fm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Xe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new li({vertexShader:Um,fragmentShader:Nm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Om extends ds{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const _=new Fm,m=e.getContextAttributes();let p=null,x=null;const S=[],v=[],P=new ut;let T=null;const A=new sn;A.viewport=new de;const I=new sn;I.viewport=new de;const M=[A,I],y=new Im;let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let lt=S[J];return lt===void 0&&(lt=new Uo,S[J]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(J){let lt=S[J];return lt===void 0&&(lt=new Uo,S[J]=lt),lt.getGripSpace()},this.getHand=function(J){let lt=S[J];return lt===void 0&&(lt=new Uo,S[J]=lt),lt.getHandSpace()};function D(J){const lt=v.indexOf(J.inputSource);if(lt===-1)return;const Pt=S[lt];Pt!==void 0&&(Pt.update(J.inputSource,J.frame,c||o),Pt.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let J=0;J<S.length;J++){const lt=v[J];lt!==null&&(v[J]=null,S[J].disconnect(lt))}R=null,N=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,x=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ci(d.framebufferWidth,d.framebufferHeight,{format:bn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let lt=null,Pt=null,ft=null;m.depth&&(ft=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?ls:es,Pt=m.stencil?as:Ri);const Bt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Ci(f.textureWidth,f.textureHeight,{format:bn,type:Zn,depthTexture:new fh(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(J){for(let lt=0;lt<J.removed.length;lt++){const Pt=J.removed[lt],ft=v.indexOf(Pt);ft>=0&&(v[ft]=null,S[ft].disconnect(Pt))}for(let lt=0;lt<J.added.length;lt++){const Pt=J.added[lt];let ft=v.indexOf(Pt);if(ft===-1){for(let Ht=0;Ht<S.length;Ht++)if(Ht>=v.length){v.push(Pt),ft=Ht;break}else if(v[Ht]===null){v[Ht]=Pt,ft=Ht;break}if(ft===-1)break}const Bt=S[ft];Bt&&Bt.connect(Pt)}}const z=new L,Z=new L;function H(J,lt,Pt){z.setFromMatrixPosition(lt.matrixWorld),Z.setFromMatrixPosition(Pt.matrixWorld);const ft=z.distanceTo(Z),Bt=lt.projectionMatrix.elements,Ht=Pt.projectionMatrix.elements,Gt=Bt[14]/(Bt[10]-1),ie=Bt[14]/(Bt[10]+1),Q=(Bt[9]+1)/Bt[5],at=(Bt[9]-1)/Bt[5],C=(Bt[8]-1)/Bt[0],Nt=(Ht[8]+1)/Ht[0],st=Gt*C,wt=Gt*Nt,mt=ft/(-C+Nt),zt=mt*-C;if(lt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(zt),J.translateZ(mt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Bt[10]===-1)J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const bt=Gt+mt,w=ie+mt,b=st-zt,k=wt+(ft-zt),j=Q*ie/w*bt,nt=at*ie/w*bt;J.projectionMatrix.makePerspective(b,k,j,nt,bt,w),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ht(J,lt){lt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(lt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let lt=J.near,Pt=J.far;_.texture!==null&&(_.depthNear>0&&(lt=_.depthNear),_.depthFar>0&&(Pt=_.depthFar)),y.near=I.near=A.near=lt,y.far=I.far=A.far=Pt,(R!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,N=y.far),A.layers.mask=J.layers.mask|2,I.layers.mask=J.layers.mask|4,y.layers.mask=A.layers.mask|I.layers.mask;const ft=J.parent,Bt=y.cameras;ht(y,ft);for(let Ht=0;Ht<Bt.length;Ht++)ht(Bt[Ht],ft);Bt.length===2?H(y,A,I):y.projectionMatrix.copy(A.projectionMatrix),tt(J,y,ft)};function tt(J,lt,Pt){Pt===null?J.matrix.copy(lt.matrixWorld):(J.matrix.copy(Pt.matrixWorld),J.matrix.invert(),J.matrix.multiply(lt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=La*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let pt=null;function Ot(J,lt){if(h=lt.getViewerPose(c||o),g=lt,h!==null){const Pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let ft=!1;Pt.length!==y.cameras.length&&(y.cameras.length=0,ft=!0);for(let Ht=0;Ht<Pt.length;Ht++){const Gt=Pt[Ht];let ie=null;if(d!==null)ie=d.getViewport(Gt);else{const at=u.getViewSubImage(f,Gt);ie=at.viewport,Ht===0&&(t.setRenderTargetTextures(x,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(x))}let Q=M[Ht];Q===void 0&&(Q=new sn,Q.layers.enable(Ht),Q.viewport=new de,M[Ht]=Q),Q.matrix.fromArray(Gt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Gt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ie.x,ie.y,ie.width,ie.height),Ht===0&&(y.matrix.copy(Q.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ft===!0&&y.cameras.push(Q)}const Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")){const Ht=u.getDepthInformation(Pt[0]);Ht&&Ht.isValid&&Ht.texture&&_.init(t,Ht,s.renderState)}}for(let Pt=0;Pt<S.length;Pt++){const ft=v[Pt],Bt=S[Pt];ft!==null&&Bt!==void 0&&Bt.update(ft,lt,c||o)}pt&&pt(J,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const Kt=new hh;Kt.setAnimationLoop(Ot),this.setAnimationLoop=function(J){pt=J},this.dispose=function(){}}}const gi=new Ge,Bm=new ne;function zm(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ah(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),S=x.envMap,v=x.envMapRotation;S&&(m.envMap.value=S,gi.copy(v),gi.x*=-1,gi.y*=-1,gi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),m.envMapRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(gi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function km(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){const v=S.program;n.uniformBlockBinding(x,v)}function c(x,S){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));const P=S.program;n.updateUBOMapping(x,P);const T=t.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function h(x){const S=u();x.__bindingPointIndex=S;const v=i.createBuffer(),P=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const S=s[x.id],v=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,A=v.length;T<A;T++){const I=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,y=I.length;M<y;M++){const R=I[M];if(d(R,T,M,P)===!0){const N=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let B=0;for(let q=0;q<D.length;q++){const z=D[q],Z=_(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,N+B,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,B),B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,S,v,P){const T=x.value,A=S+"_"+v;if(P[A]===void 0)return typeof T=="number"||typeof T=="boolean"?P[A]=T:P[A]=T.clone(),!0;{const I=P[A];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return P[A]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(x){const S=x.uniforms;let v=0;const P=16;for(let A=0,I=S.length;A<I;A++){const M=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,R=M.length;y<R;y++){const N=M[y],D=Array.isArray(N.value)?N.value:[N.value];for(let B=0,q=D.length;B<q;B++){const z=D[B],Z=_(z),H=v%P,ht=H%Z.boundary,tt=H+ht;v+=ht,tt!==0&&P-tt<Z.storage&&(v+=P-tt),N.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=Z.storage}}}const T=v%P;return T>0&&(v+=P-T),x.__size=v,x.__cache={},this}function _(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function m(x){const S=x.target;S.removeEventListener("dispose",m);const v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Gm{constructor(t={}){const{canvas:e=Ru(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=oi,this.toneMappingExposure=1;const v=this;let P=!1,T=0,A=0,I=null,M=-1,y=null;const R=new de,N=new de;let D=null;const B=new Jt(0);let q=0,z=e.width,Z=e.height,H=1,ht=null,tt=null;const pt=new de(0,0,z,Z),Ot=new de(0,0,z,Z);let Kt=!1;const J=new $a;let lt=!1,Pt=!1;const ft=new ne,Bt=new ne,Ht=new L,Gt=new de,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function at(){return I===null?H:1}let C=n;function Nt(E,F){return e.getContext(E,F)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${za}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),C===null){const F="webgl2";if(C=Nt(F,E),C===null)throw Nt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let st,wt,mt,zt,bt,w,b,k,j,nt,$,Lt,xt,Et,Qt,rt,Tt,kt,Vt,At,ee,Zt,me,U;function vt(){st=new qp(C),st.init(),Zt=new Lm(C,st),wt=new kp(C,st,t,Zt),mt=new Rm(C,st),wt.reverseDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),zt=new Zp(C),bt=new dm,w=new Pm(C,st,mt,bt,wt,Zt,zt),b=new Vp(v),k=new Xp(v),j=new ef(C),me=new Bp(C,j),nt=new Yp(C,j,zt,me),$=new Jp(C,nt,j,zt),Vt=new $p(C,wt,w),rt=new Gp(bt),Lt=new fm(v,b,k,st,wt,me,rt),xt=new zm(v,bt),Et=new mm,Qt=new ym(st),kt=new Op(v,b,k,mt,$,d,l),Tt=new Tm(v,$,wt),U=new km(C,zt,wt,mt),At=new zp(C,st,zt),ee=new jp(C,st,zt),zt.programs=Lt.programs,v.capabilities=wt,v.extensions=st,v.properties=bt,v.renderLists=Et,v.shadowMap=Tt,v.state=mt,v.info=zt}vt();const Y=new Om(v,C);this.xr=Y,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const E=st.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=st.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(z,Z,!1))},this.getSize=function(E){return E.set(z,Z)},this.setSize=function(E,F,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,Z=F,e.width=Math.floor(E*H),e.height=Math.floor(F*H),W===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(z*H,Z*H).floor()},this.setDrawingBufferSize=function(E,F,W){z=E,Z=F,H=W,e.width=Math.floor(E*W),e.height=Math.floor(F*W),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(pt)},this.setViewport=function(E,F,W,X){E.isVector4?pt.set(E.x,E.y,E.z,E.w):pt.set(E,F,W,X),mt.viewport(R.copy(pt).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Ot)},this.setScissor=function(E,F,W,X){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,F,W,X),mt.scissor(N.copy(Ot).multiplyScalar(H).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(E){mt.setScissorTest(Kt=E)},this.setOpaqueSort=function(E){ht=E},this.setTransparentSort=function(E){tt=E},this.getClearColor=function(E){return E.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(E=!0,F=!0,W=!0){let X=0;if(E){let O=!1;if(I!==null){const ct=I.texture.format;O=ct===Ya||ct===qa||ct===Xa}if(O){const ct=I.texture.type,yt=ct===Zn||ct===Ri||ct===Bs||ct===as||ct===Va||ct===Ha,It=kt.getClearColor(),Dt=kt.getClearAlpha(),Wt=It.r,qt=It.g,Ut=It.b;yt?(g[0]=Wt,g[1]=qt,g[2]=Ut,g[3]=Dt,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Wt,_[1]=qt,_[2]=Ut,_[3]=Dt,C.clearBufferiv(C.COLOR,0,_))}else X|=C.COLOR_BUFFER_BIT}F&&(X|=C.DEPTH_BUFFER_BIT),W&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Et.dispose(),Qt.dispose(),bt.dispose(),b.dispose(),k.dispose(),$.dispose(),me.dispose(),U.dispose(),Lt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ol),Y.removeEventListener("sessionend",al),hi.stop()};function K(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const E=zt.autoReset,F=Tt.enabled,W=Tt.autoUpdate,X=Tt.needsUpdate,O=Tt.type;vt(),zt.autoReset=E,Tt.enabled=F,Tt.autoUpdate=W,Tt.needsUpdate=X,Tt.type=O}function Mt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xt(E){const F=E.target;F.removeEventListener("dispose",Xt),we(F)}function we(E){Oe(E),bt.remove(E)}function Oe(E){const F=bt.get(E).programs;F!==void 0&&(F.forEach(function(W){Lt.releaseProgram(W)}),E.isShaderMaterial&&Lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,W,X,O,ct){F===null&&(F=ie);const yt=O.isMesh&&O.matrixWorld.determinant()<0,It=Nh(E,F,W,X,O);mt.setMaterial(X,yt);let Dt=W.index,Wt=1;if(X.wireframe===!0){if(Dt=nt.getWireframeAttribute(W),Dt===void 0)return;Wt=2}const qt=W.drawRange,Ut=W.attributes.position;let ae=qt.start*Wt,ge=(qt.start+qt.count)*Wt;ct!==null&&(ae=Math.max(ae,ct.start*Wt),ge=Math.min(ge,(ct.start+ct.count)*Wt)),Dt!==null?(ae=Math.max(ae,0),ge=Math.min(ge,Dt.count)):Ut!=null&&(ae=Math.max(ae,0),ge=Math.min(ge,Ut.count));const ve=ge-ae;if(ve<0||ve===1/0)return;me.setup(O,X,It,W,Dt);let qe,le=At;if(Dt!==null&&(qe=j.get(Dt),le=ee,le.setIndex(qe)),O.isMesh)X.wireframe===!0?(mt.setLineWidth(X.wireframeLinewidth*at()),le.setMode(C.LINES)):le.setMode(C.TRIANGLES);else if(O.isLine){let Ft=X.linewidth;Ft===void 0&&(Ft=1),mt.setLineWidth(Ft*at()),O.isLineSegments?le.setMode(C.LINES):O.isLineLoop?le.setMode(C.LINE_LOOP):le.setMode(C.LINE_STRIP)}else O.isPoints?le.setMode(C.POINTS):O.isSprite&&le.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)le.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))le.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ft=O._multiDrawStarts,Fn=O._multiDrawCounts,ce=O._multiDrawCount,gn=Dt?j.get(Dt).bytesPerElement:1,Ui=bt.get(X).currentProgram.getUniforms();for(let Qe=0;Qe<ce;Qe++)Ui.setValue(C,"_gl_DrawID",Qe),le.render(Ft[Qe]/gn,Fn[Qe])}else if(O.isInstancedMesh)le.renderInstances(ae,ve,O.count);else if(W.isInstancedBufferGeometry){const Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Fn=Math.min(W.instanceCount,Ft);le.renderInstances(ae,ve,Fn)}else le.render(ae,ve)};function he(E,F,W){E.transparent===!0&&E.side===fn&&E.forceSinglePass===!1?(E.side=Je,E.needsUpdate=!0,Ys(E,F,W),E.side=Dn,E.needsUpdate=!0,Ys(E,F,W),E.side=fn):Ys(E,F,W)}this.compile=function(E,F,W=null){W===null&&(W=E),p=Qt.get(W),p.init(F),S.push(p),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==W&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const X=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ct=O.material;if(ct)if(Array.isArray(ct))for(let yt=0;yt<ct.length;yt++){const It=ct[yt];he(It,W,O),X.add(It)}else he(ct,W,O),X.add(ct)}),S.pop(),p=null,X},this.compileAsync=function(E,F,W=null){const X=this.compile(E,F,W);return new Promise(O=>{function ct(){if(X.forEach(function(yt){bt.get(yt).currentProgram.isReady()&&X.delete(yt)}),X.size===0){O(E);return}setTimeout(ct,10)}st.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let mn=null;function Nn(E){mn&&mn(E)}function ol(){hi.stop()}function al(){hi.start()}const hi=new hh;hi.setAnimationLoop(Nn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(E){mn=E,Y.setAnimationLoop(E),E===null?hi.stop():hi.start()},Y.addEventListener("sessionstart",ol),Y.addEventListener("sessionend",al),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,F,I),p=Qt.get(E,S.length),p.init(F),S.push(p),Bt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),J.setFromProjectionMatrix(Bt),Pt=this.localClippingEnabled,lt=rt.init(this.clippingPlanes,Pt),m=Et.get(E,x.length),m.init(),x.push(m),Y.enabled===!0&&Y.isPresenting===!0){const ct=v.xr.getDepthSensingMesh();ct!==null&&no(ct,F,-1/0,v.sortObjects)}no(E,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ht,tt),Q=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Q&&kt.addToRenderList(m,E),this.info.render.frame++,lt===!0&&rt.beginShadows();const W=p.state.shadowsArray;Tt.render(W,E,F),lt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const ct=F.cameras;if(O.length>0)for(let yt=0,It=ct.length;yt<It;yt++){const Dt=ct[yt];cl(X,O,E,Dt)}Q&&kt.render(E);for(let yt=0,It=ct.length;yt<It;yt++){const Dt=ct[yt];ll(m,E,Dt,Dt.viewport)}}else O.length>0&&cl(X,O,E,F),Q&&kt.render(E),ll(m,E,F);I!==null&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(v,E,F),me.resetDefaultState(),M=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],lt===!0&&rt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function no(E,F,W,X){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){X&&Gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Bt);const yt=$.update(E),It=E.material;It.visible&&m.push(E,yt,It,W,Gt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){const yt=$.update(E),It=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Gt.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Gt.copy(yt.boundingSphere.center)),Gt.applyMatrix4(E.matrixWorld).applyMatrix4(Bt)),Array.isArray(It)){const Dt=yt.groups;for(let Wt=0,qt=Dt.length;Wt<qt;Wt++){const Ut=Dt[Wt],ae=It[Ut.materialIndex];ae&&ae.visible&&m.push(E,yt,ae,W,Gt.z,Ut)}}else It.visible&&m.push(E,yt,It,W,Gt.z,null)}}const ct=E.children;for(let yt=0,It=ct.length;yt<It;yt++)no(ct[yt],F,W,X)}function ll(E,F,W,X){const O=E.opaque,ct=E.transmissive,yt=E.transparent;p.setupLightsView(W),lt===!0&&rt.setGlobalState(v.clippingPlanes,W),X&&mt.viewport(R.copy(X)),O.length>0&&qs(O,F,W),ct.length>0&&qs(ct,F,W),yt.length>0&&qs(yt,F,W),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function cl(E,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Ci(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Ws:Zn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const ct=p.state.transmissionRenderTarget[X.id],yt=X.viewport||R;ct.setSize(yt.z,yt.w);const It=v.getRenderTarget();v.setRenderTarget(ct),v.getClearColor(B),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),Q&&kt.render(W);const Dt=v.toneMapping;v.toneMapping=oi;const Wt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),lt===!0&&rt.setGlobalState(v.clippingPlanes,X),qs(E,W,X),w.updateMultisampleRenderTarget(ct),w.updateRenderTargetMipmap(ct),st.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Ut=0,ae=F.length;Ut<ae;Ut++){const ge=F[Ut],ve=ge.object,qe=ge.geometry,le=ge.material,Ft=ge.group;if(le.side===fn&&ve.layers.test(X.layers)){const Fn=le.side;le.side=Je,le.needsUpdate=!0,hl(ve,W,X,qe,le,Ft),le.side=Fn,le.needsUpdate=!0,qt=!0}}qt===!0&&(w.updateMultisampleRenderTarget(ct),w.updateRenderTargetMipmap(ct))}v.setRenderTarget(It),v.setClearColor(B,q),Wt!==void 0&&(X.viewport=Wt),v.toneMapping=Dt}function qs(E,F,W){const X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ct=E.length;O<ct;O++){const yt=E[O],It=yt.object,Dt=yt.geometry,Wt=X===null?yt.material:X,qt=yt.group;It.layers.test(W.layers)&&hl(It,F,W,Dt,Wt,qt)}}function hl(E,F,W,X,O,ct){E.onBeforeRender(v,F,W,X,O,ct),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(v,F,W,X,E,ct),O.transparent===!0&&O.side===fn&&O.forceSinglePass===!1?(O.side=Je,O.needsUpdate=!0,v.renderBufferDirect(W,F,X,O,E,ct),O.side=Dn,O.needsUpdate=!0,v.renderBufferDirect(W,F,X,O,E,ct),O.side=fn):v.renderBufferDirect(W,F,X,O,E,ct),E.onAfterRender(v,F,W,X,O,ct)}function Ys(E,F,W){F.isScene!==!0&&(F=ie);const X=bt.get(E),O=p.state.lights,ct=p.state.shadowsArray,yt=O.state.version,It=Lt.getParameters(E,O.state,ct,F,W),Dt=Lt.getProgramCacheKey(It);let Wt=X.programs;X.environment=E.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(E.isMeshStandardMaterial?k:b).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",Xt),Wt=new Map,X.programs=Wt);let qt=Wt.get(Dt);if(qt!==void 0){if(X.currentProgram===qt&&X.lightsStateVersion===yt)return fl(E,It),qt}else It.uniforms=Lt.getUniforms(E),E.onBeforeCompile(It,v),qt=Lt.acquireProgram(It,Dt),Wt.set(Dt,qt),X.uniforms=It.uniforms;const Ut=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=rt.uniform),fl(E,It),X.needsLights=Oh(E),X.lightsStateVersion=yt,X.needsLights&&(Ut.ambientLightColor.value=O.state.ambient,Ut.lightProbe.value=O.state.probe,Ut.directionalLights.value=O.state.directional,Ut.directionalLightShadows.value=O.state.directionalShadow,Ut.spotLights.value=O.state.spot,Ut.spotLightShadows.value=O.state.spotShadow,Ut.rectAreaLights.value=O.state.rectArea,Ut.ltc_1.value=O.state.rectAreaLTC1,Ut.ltc_2.value=O.state.rectAreaLTC2,Ut.pointLights.value=O.state.point,Ut.pointLightShadows.value=O.state.pointShadow,Ut.hemisphereLights.value=O.state.hemi,Ut.directionalShadowMap.value=O.state.directionalShadowMap,Ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ut.spotShadowMap.value=O.state.spotShadowMap,Ut.spotLightMatrix.value=O.state.spotLightMatrix,Ut.spotLightMap.value=O.state.spotLightMap,Ut.pointShadowMap.value=O.state.pointShadowMap,Ut.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=qt,X.uniformsList=null,qt}function ul(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Cr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function fl(E,F){const W=bt.get(E);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Nh(E,F,W,X,O){F.isScene!==!0&&(F=ie),w.resetTextureUnits();const ct=F.fog,yt=X.isMeshStandardMaterial?F.environment:null,It=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:fs,Dt=(X.isMeshStandardMaterial?k:b).get(X.envMap||yt),Wt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!W.morphAttributes.position,ae=!!W.morphAttributes.normal,ge=!!W.morphAttributes.color;let ve=oi;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ve=v.toneMapping);const qe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,le=qe!==void 0?qe.length:0,Ft=bt.get(X),Fn=p.state.lights;if(lt===!0&&(Pt===!0||E!==y)){const an=E===y&&X.id===M;rt.setState(X,E,an)}let ce=!1;X.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Fn.state.version||Ft.outputColorSpace!==It||O.isBatchedMesh&&Ft.batching===!1||!O.isBatchedMesh&&Ft.batching===!0||O.isBatchedMesh&&Ft.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ft.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ft.instancing===!1||!O.isInstancedMesh&&Ft.instancing===!0||O.isSkinnedMesh&&Ft.skinning===!1||!O.isSkinnedMesh&&Ft.skinning===!0||O.isInstancedMesh&&Ft.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ft.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ft.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ft.instancingMorph===!1&&O.morphTexture!==null||Ft.envMap!==Dt||X.fog===!0&&Ft.fog!==ct||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==rt.numPlanes||Ft.numIntersection!==rt.numIntersection)||Ft.vertexAlphas!==Wt||Ft.vertexTangents!==qt||Ft.morphTargets!==Ut||Ft.morphNormals!==ae||Ft.morphColors!==ge||Ft.toneMapping!==ve||Ft.morphTargetsCount!==le)&&(ce=!0):(ce=!0,Ft.__version=X.version);let gn=Ft.currentProgram;ce===!0&&(gn=Ys(X,F,O));let Ui=!1,Qe=!1,_s=!1;const Me=gn.getUniforms(),Tn=Ft.uniforms;if(mt.useProgram(gn.program)&&(Ui=!0,Qe=!0,_s=!0),X.id!==M&&(M=X.id,Qe=!0),Ui||y!==E){mt.buffers.depth.getReversed()?(ft.copy(E.projectionMatrix),Pu(ft),Lu(ft),Me.setValue(C,"projectionMatrix",ft)):Me.setValue(C,"projectionMatrix",E.projectionMatrix),Me.setValue(C,"viewMatrix",E.matrixWorldInverse);const $n=Me.map.cameraPosition;$n!==void 0&&$n.setValue(C,Ht.setFromMatrixPosition(E.matrixWorld)),wt.logarithmicDepthBuffer&&Me.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Me.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Qe=!0,_s=!0)}if(O.isSkinnedMesh){Me.setOptional(C,O,"bindMatrix"),Me.setOptional(C,O,"bindMatrixInverse");const an=O.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Me.setValue(C,"boneTexture",an.boneTexture,w))}O.isBatchedMesh&&(Me.setOptional(C,O,"batchingTexture"),Me.setValue(C,"batchingTexture",O._matricesTexture,w),Me.setOptional(C,O,"batchingIdTexture"),Me.setValue(C,"batchingIdTexture",O._indirectTexture,w),Me.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&Me.setValue(C,"batchingColorTexture",O._colorsTexture,w));const xs=W.morphAttributes;if((xs.position!==void 0||xs.normal!==void 0||xs.color!==void 0)&&Vt.update(O,W,gn),(Qe||Ft.receiveShadow!==O.receiveShadow)&&(Ft.receiveShadow=O.receiveShadow,Me.setValue(C,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Tn.envMap.value=Dt,Tn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Tn.envMapIntensity.value=F.environmentIntensity),Qe&&(Me.setValue(C,"toneMappingExposure",v.toneMappingExposure),Ft.needsLights&&Fh(Tn,_s),ct&&X.fog===!0&&xt.refreshFogUniforms(Tn,ct),xt.refreshMaterialUniforms(Tn,X,H,Z,p.state.transmissionRenderTarget[E.id]),Cr.upload(C,ul(Ft),Tn,w)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Cr.upload(C,ul(Ft),Tn,w),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Me.setValue(C,"center",O.center),Me.setValue(C,"modelViewMatrix",O.modelViewMatrix),Me.setValue(C,"normalMatrix",O.normalMatrix),Me.setValue(C,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const an=X.uniformsGroups;for(let $n=0,Jn=an.length;$n<Jn;$n++){const dl=an[$n];U.update(dl,gn),U.bind(dl,gn)}}return gn}function Fh(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Oh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,F,W){bt.get(E.texture).__webglTexture=F,bt.get(E.depthTexture).__webglTexture=W;const X=bt.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const W=bt.get(E);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,W=0){I=E,T=F,A=W;let X=!0,O=null,ct=!1,yt=!1;if(E){const Dt=bt.get(E);if(Dt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(C.FRAMEBUFFER,null),X=!1;else if(Dt.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Dt.__hasExternalTextures)w.rebindTextures(E,bt.get(E.texture).__webglTexture,bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ut=E.depthTexture;if(Dt.__boundDepthTexture!==Ut){if(Ut!==null&&bt.has(Ut)&&(E.width!==Ut.image.width||E.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}const Wt=E.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(yt=!0);const qt=bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[F])?O=qt[F][W]:O=qt[F],ct=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?O=bt.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?O=qt[W]:O=qt,R.copy(E.viewport),N.copy(E.scissor),D=E.scissorTest}else R.copy(pt).multiplyScalar(H).floor(),N.copy(Ot).multiplyScalar(H).floor(),D=Kt;if(mt.bindFramebuffer(C.FRAMEBUFFER,O)&&X&&mt.drawBuffers(E,O),mt.viewport(R),mt.scissor(N),mt.setScissorTest(D),ct){const Dt=bt.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Dt.__webglTexture,W)}else if(yt){const Dt=bt.get(E.texture),Wt=F||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Dt.__webglTexture,W||0,Wt)}M=-1},this.readRenderTargetPixels=function(E,F,W,X,O,ct,yt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(It=It[yt]),It){mt.bindFramebuffer(C.FRAMEBUFFER,It);try{const Dt=E.texture,Wt=Dt.format,qt=Dt.type;if(!wt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-X&&W>=0&&W<=E.height-O&&C.readPixels(F,W,X,O,Zt.convert(Wt),Zt.convert(qt),ct)}finally{const Dt=I!==null?bt.get(I).__webglFramebuffer:null;mt.bindFramebuffer(C.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,F,W,X,O,ct,yt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(It=It[yt]),It){const Dt=E.texture,Wt=Dt.format,qt=Dt.type;if(!wt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-X&&W>=0&&W<=E.height-O){mt.bindFramebuffer(C.FRAMEBUFFER,It);const Ut=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ut),C.bufferData(C.PIXEL_PACK_BUFFER,ct.byteLength,C.STREAM_READ),C.readPixels(F,W,X,O,Zt.convert(Wt),Zt.convert(qt),0);const ae=I!==null?bt.get(I).__webglFramebuffer:null;mt.bindFramebuffer(C.FRAMEBUFFER,ae);const ge=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Cu(C,ge,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ut),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ct),C.deleteBuffer(Ut),C.deleteSync(ge),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,W=0){E.isTexture!==!0&&(Ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-W),O=Math.floor(E.image.width*X),ct=Math.floor(E.image.height*X),yt=F!==null?F.x:0,It=F!==null?F.y:0;w.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,yt,It,O,ct),mt.unbindTexture()},this.copyTextureToTexture=function(E,F,W=null,X=null,O=0){E.isTexture!==!0&&(Ls("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],F=arguments[2],O=arguments[3]||0,W=null);let ct,yt,It,Dt,Wt,qt,Ut,ae,ge;const ve=E.isCompressedTexture?E.mipmaps[O]:E.image;W!==null?(ct=W.max.x-W.min.x,yt=W.max.y-W.min.y,It=W.isBox3?W.max.z-W.min.z:1,Dt=W.min.x,Wt=W.min.y,qt=W.isBox3?W.min.z:0):(ct=ve.width,yt=ve.height,It=ve.depth||1,Dt=0,Wt=0,qt=0),X!==null?(Ut=X.x,ae=X.y,ge=X.z):(Ut=0,ae=0,ge=0);const qe=Zt.convert(F.format),le=Zt.convert(F.type);let Ft;F.isData3DTexture?(w.setTexture3D(F,0),Ft=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(w.setTexture2DArray(F,0),Ft=C.TEXTURE_2D_ARRAY):(w.setTexture2D(F,0),Ft=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);const Fn=C.getParameter(C.UNPACK_ROW_LENGTH),ce=C.getParameter(C.UNPACK_IMAGE_HEIGHT),gn=C.getParameter(C.UNPACK_SKIP_PIXELS),Ui=C.getParameter(C.UNPACK_SKIP_ROWS),Qe=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ve.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ve.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Dt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Wt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,qt);const _s=E.isDataArrayTexture||E.isData3DTexture,Me=F.isDataArrayTexture||F.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Tn=bt.get(E),xs=bt.get(F),an=bt.get(Tn.__renderTarget),$n=bt.get(xs.__renderTarget);mt.bindFramebuffer(C.READ_FRAMEBUFFER,an.__webglFramebuffer),mt.bindFramebuffer(C.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let Jn=0;Jn<It;Jn++)_s&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.get(E).__webglTexture,O,qt+Jn),E.isDepthTexture?(Me&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.get(F).__webglTexture,O,ge+Jn),C.blitFramebuffer(Dt,Wt,ct,yt,Ut,ae,ct,yt,C.DEPTH_BUFFER_BIT,C.NEAREST)):Me?C.copyTexSubImage3D(Ft,O,Ut,ae,ge+Jn,Dt,Wt,ct,yt):C.copyTexSubImage2D(Ft,O,Ut,ae,ge+Jn,Dt,Wt,ct,yt);mt.bindFramebuffer(C.READ_FRAMEBUFFER,null),mt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Me?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(Ft,O,Ut,ae,ge,ct,yt,It,qe,le,ve.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(Ft,O,Ut,ae,ge,ct,yt,It,qe,ve.data):C.texSubImage3D(Ft,O,Ut,ae,ge,ct,yt,It,qe,le,ve):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,O,Ut,ae,ct,yt,qe,le,ve.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,O,Ut,ae,ve.width,ve.height,qe,ve.data):C.texSubImage2D(C.TEXTURE_2D,O,Ut,ae,ct,yt,qe,le,ve);C.pixelStorei(C.UNPACK_ROW_LENGTH,Fn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ce),C.pixelStorei(C.UNPACK_SKIP_PIXELS,gn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ui),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Qe),O===0&&F.generateMipmaps&&C.generateMipmap(Ft),mt.unbindTexture()},this.copyTextureToTexture3D=function(E,F,W=null,X=null,O=0){return E.isTexture!==!0&&(Ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),Ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,W,X,O)},this.initRenderTarget=function(E){bt.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),mt.unbindTexture()},this.resetState=function(){T=0,A=0,I=null,mt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}class Ka{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new Ka(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Vm extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hm extends Xe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=on,h=on,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class uc extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zi=new ne,fc=new ne,gr=[],dc=new Li,Wm=new ne,ws=new se,Ts=new Ii;class pc extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new uc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),dc.copy(t.boundingBox).applyMatrix4(Zi),this.boundingBox.union(dc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),Ts.copy(t.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Ts)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),t.ray.intersectsSphere(Ts)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),fc.multiplyMatrices(n,Zi),ws.matrixWorld=fc,ws.raycast(t,gr);for(let o=0,a=gr.length;o<a;o++){const l=gr[o];l.instanceId=r,l.object=this,e.push(l)}gr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new uc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hm(new Float32Array(s*this.count),s,this.count,Wa,Pn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class _h extends ci{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fr=new L,Or=new L,mc=new ne,As=new Za,_r=new Ii,No=new L,gc=new L;class Xm extends Pe{constructor(t=new Se,e=new _h){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fr.fromBufferAttribute(e,s-1),Or.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fr.distanceTo(Or);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(s),_r.radius+=r,t.ray.intersectsSphere(_r)===!1)return;mc.copy(s).invert(),As.copy(t.ray).applyMatrix4(mc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){const p=h.getX(_),x=h.getX(_+1),S=xr(this,t,As,l,p,x);S&&e.push(S)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(d),p=xr(this,t,As,l,_,m);p&&e.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){const p=xr(this,t,As,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=xr(this,t,As,l,g-1,d);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function xr(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Fr.fromBufferAttribute(o,s),Or.fromBufferAttribute(o,r),e.distanceSqToSegment(Fr,Or,No,gc)>n)return;No.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(No);if(!(l<t.near||l>t.far))return{distance:l,point:gc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const _c=new L,xc=new L;class qm extends Xm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)_c.fromBufferAttribute(e,s),xc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_c.distanceTo(xc);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Da extends ci{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const vc=new ne,Ua=new Za,vr=new Ii,Mr=new L;class Mc extends Pe{constructor(t=new Se,e=new Da){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,t.ray.intersectsSphere(vr)===!1)return;vc.copy(s).invert(),Ua.copy(t.ray).applyMatrix4(vc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){const m=c.getX(g);Mr.fromBufferAttribute(u,m),yc(Mr,m,l,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)Mr.fromBufferAttribute(u,g),yc(Mr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function yc(i,t,e,n,s,r,o){const a=Ua.distanceSqToPoint(i);if(a<e){const l=new L;Ua.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ut:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],r=[],o=[],a=new L,l=new ne;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ke(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ke(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Qa extends Un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ym extends Qa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function tl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const yr=new L,Fo=new tl,Oo=new tl,Bo=new tl;class xh extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(yr.subVectors(s[0],s[1]).add(s[0]),c=yr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Fo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),Oo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),Bo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Fo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Oo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Bo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Fo.calc(l),Oo.calc(l),Bo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Sc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function jm(i,t){const e=1-i;return e*e*t}function Zm(i,t){return 2*(1-i)*i*t}function $m(i,t){return i*i*t}function Ds(i,t,e,n){return jm(i,t)+Zm(i,e)+$m(i,n)}function Jm(i,t){const e=1-i;return e*e*e*t}function Km(i,t){const e=1-i;return 3*e*e*i*t}function Qm(i,t){return 3*(1-i)*i*i*t}function tg(i,t){return i*i*i*t}function Us(i,t,e,n,s){return Jm(i,t)+Km(i,e)+Qm(i,n)+tg(i,s)}class vh extends Un{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(t,s.x,r.x,o.x,a.x),Us(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class eg extends Un{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(t,s.x,r.x,o.x,a.x),Us(t,s.y,r.y,o.y,a.y),Us(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Mh extends Un{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ng extends Un{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yh extends Un{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ds(t,s.x,r.x,o.x),Ds(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ig extends Un{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ds(t,s.x,r.x,o.x),Ds(t,s.y,r.y,o.y),Ds(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sh extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Sc(a,l.x,c.x,h.x,u.x),Sc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var Na=Object.freeze({__proto__:null,ArcCurve:Ym,CatmullRomCurve3:xh,CubicBezierCurve:vh,CubicBezierCurve3:eg,EllipseCurve:Qa,LineCurve:Mh,LineCurve3:ng,QuadraticBezierCurve:yh,QuadraticBezierCurve3:ig,SplineCurve:Sh});class sg extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Na[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Na[s.type]().fromJSON(s))}return this}}class bc extends sg{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Mh(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new yh(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new vh(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Sh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Qa(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class pn extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new L,h=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class je extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=n/2;let p=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function x(){const v=new L,P=new L;let T=0;const A=(e-t)/n;for(let I=0;I<=r;I++){const M=[],y=I/r,R=y*(e-t)+t;for(let N=0;N<=s;N++){const D=N/s,B=D*l+a,q=Math.sin(B),z=Math.cos(B);P.x=R*q,P.y=-y*n+m,P.z=R*z,u.push(P.x,P.y,P.z),v.set(q,A,z).normalize(),f.push(v.x,v.y,v.z),d.push(D,1-y),M.push(g++)}_.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){const y=_[M][I],R=_[M+1][I],N=_[M+1][I+1],D=_[M][I+1];(t>0||M!==0)&&(h.push(y,R,D),T+=3),(e>0||M!==r-1)&&(h.push(R,N,D),T+=3)}c.addGroup(p,T,0),p+=T}function S(v){const P=g,T=new ut,A=new L;let I=0;const M=v===!0?t:e,y=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const R=g;for(let N=0;N<=s;N++){const B=N/s*l+a,q=Math.cos(B),z=Math.sin(B);A.x=M*z,A.y=m*y,A.z=M*q,u.push(A.x,A.y,A.z),f.push(0,y,0),T.x=q*.5+.5,T.y=z*.5*y+.5,d.push(T.x,T.y),g++}for(let N=0;N<s;N++){const D=P+N,B=R+N;v===!0?h.push(B,B+1,D):h.push(B+1,B,D),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xn extends je{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Xn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Jr extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const S=new L,v=new L,P=new L;for(let T=0;T<e.length;T+=3)d(e[T+0],S),d(e[T+1],v),d(e[T+2],P),l(S,v,P,x)}function l(x,S,v,P){const T=P+1,A=[];for(let I=0;I<=T;I++){A[I]=[];const M=x.clone().lerp(v,I/T),y=S.clone().lerp(v,I/T),R=T-I;for(let N=0;N<=R;N++)N===0&&I===T?A[I][N]=M:A[I][N]=M.clone().lerp(y,N/R)}for(let I=0;I<T;I++)for(let M=0;M<2*(T-I)-1;M++){const y=Math.floor(M/2);M%2===0?(f(A[I][y+1]),f(A[I+1][y]),f(A[I][y])):(f(A[I][y+1]),f(A[I+1][y+1]),f(A[I+1][y]))}}function c(x){const S=new L;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(x),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){const x=new L;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];const v=m(x)/2/Math.PI+.5,P=p(x)/Math.PI+.5;o.push(v,1-P)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){const S=o[x+0],v=o[x+2],P=o[x+4],T=Math.max(S,v,P),A=Math.min(S,v,P);T>.9&&A<.1&&(S<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),P<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,S){const v=x*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function g(){const x=new L,S=new L,v=new L,P=new L,T=new ut,A=new ut,I=new ut;for(let M=0,y=0;M<r.length;M+=9,y+=6){x.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),T.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),P.copy(x).add(S).add(v).divideScalar(3);const R=m(P);_(T,y+0,x,R),_(A,y+2,S,R),_(I,y+4,v,R)}}function _(x,S,v,P){P<0&&x.x===1&&(o[S]=x.x-1),v.x===0&&v.z===0&&(o[S]=P/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jr(t.vertices,t.indices,t.radius,t.details)}}class zs extends bc{constructor(t){super(t),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new bc().fromJSON(s))}return this}}const rg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=bh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=hg(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return ks(r,o,e,a,l,d,0),o}};function bh(i,t,e,n,s){let r,o;if(s===yg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Ec(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ec(r,i[r],i[r+1],o);return o&&Kr(o,o.next)&&(Vs(o),o=o.next),o}function Pi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Kr(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ks(i,t,e,n,s,r,o){if(!i)return;!o&&r&&mg(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?ag(i,n,s,r):og(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Vs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=lg(Pi(i),t,e),ks(i,t,e,n,s,r,2)):o===2&&cg(i,t,e,n,s,r):ks(Pi(i),t,e,n,s,r,1);break}}}function og(i){const t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Qi(s,a,r,l,o,c,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ag(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=Fa(d,g,t,e,n),x=Fa(_,m,t,e,n);let S=i.prevZ,v=i.nextZ;for(;S&&S.z>=p&&v&&v.z<=x;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Qi(a,h,l,u,c,f,S.x,S.y)&&Ee(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Qi(a,h,l,u,c,f,v.x,v.y)&&Ee(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Qi(a,h,l,u,c,f,S.x,S.y)&&Ee(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Qi(a,h,l,u,c,f,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function lg(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Kr(s,r)&&Eh(s,n,n.next,r)&&Gs(s,r)&&Gs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Vs(n),Vs(n.next),n=i=r),n=n.next}while(n!==i);return Pi(n)}function cg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xg(o,a)){let l=wh(o,a);o=Pi(o,o.next),l=Pi(l,l.next),ks(o,t,e,n,s,r,0),ks(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hg(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=bh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(_g(c));for(s.sort(ug),r=0;r<s.length;r++)e=fg(s[r],e);return e}function ug(i,t){return i.x-t.x}function fg(i,t){const e=dg(i,t);if(!e)return t;const n=wh(e,i);return Pi(n,n.next),Pi(e,e.next)}function dg(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Qi(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Gs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&pg(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function pg(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function mg(i,t,e,n){let s=i;do s.z===0&&(s.z=Fa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gg(s)}function gg(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Fa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _g(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function xg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vg(i,t)&&(Gs(i,t)&&Gs(t,i)&&Mg(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||Kr(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Kr(i,t){return i.x===t.x&&i.y===t.y}function Eh(i,t,e,n){const s=br(Ee(i,t,e)),r=br(Ee(i,t,n)),o=br(Ee(e,n,i)),a=br(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&Sr(i,e,t)||r===0&&Sr(i,n,t)||o===0&&Sr(e,i,n)||a===0&&Sr(e,t,n))}function Sr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function br(i){return i>0?1:i<0?-1:0}function vg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Eh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gs(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function Mg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wh(i,t){const e=new Oa(i.i,i.x,i.y),n=new Oa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ec(i,t,e,n){const s=new Oa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oa(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class ai{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ai.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];wc(t),Tc(n,t);let o=t.length;e.forEach(wc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Tc(n,e[l]);const a=rg.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function wc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Tc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Qr extends Se{constructor(t=new zs([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Sg;let S,v=!1,P,T,A,I;p&&(S=p.getSpacedPoints(h),v=!0,f=!1,P=p.computeFrenetFrames(h,!1),T=new L,A=new L,I=new L),f||(m=0,d=0,g=0,_=0);const M=a.extractPoints(c);let y=M.shape;const R=M.holes;if(!ai.isClockWise(y)){y=y.reverse();for(let Q=0,at=R.length;Q<at;Q++){const C=R[Q];ai.isClockWise(C)&&(R[Q]=C.reverse())}}const D=ai.triangulateShape(y,R),B=y;for(let Q=0,at=R.length;Q<at;Q++){const C=R[Q];y=y.concat(C)}function q(Q,at,C){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(at,C)}const z=y.length,Z=D.length;function H(Q,at,C){let Nt,st,wt;const mt=Q.x-at.x,zt=Q.y-at.y,bt=C.x-Q.x,w=C.y-Q.y,b=mt*mt+zt*zt,k=mt*w-zt*bt;if(Math.abs(k)>Number.EPSILON){const j=Math.sqrt(b),nt=Math.sqrt(bt*bt+w*w),$=at.x-zt/j,Lt=at.y+mt/j,xt=C.x-w/nt,Et=C.y+bt/nt,Qt=((xt-$)*w-(Et-Lt)*bt)/(mt*w-zt*bt);Nt=$+mt*Qt-Q.x,st=Lt+zt*Qt-Q.y;const rt=Nt*Nt+st*st;if(rt<=2)return new ut(Nt,st);wt=Math.sqrt(rt/2)}else{let j=!1;mt>Number.EPSILON?bt>Number.EPSILON&&(j=!0):mt<-Number.EPSILON?bt<-Number.EPSILON&&(j=!0):Math.sign(zt)===Math.sign(w)&&(j=!0),j?(Nt=-zt,st=mt,wt=Math.sqrt(b)):(Nt=mt,st=zt,wt=Math.sqrt(b/2))}return new ut(Nt/wt,st/wt)}const ht=[];for(let Q=0,at=B.length,C=at-1,Nt=Q+1;Q<at;Q++,C++,Nt++)C===at&&(C=0),Nt===at&&(Nt=0),ht[Q]=H(B[Q],B[C],B[Nt]);const tt=[];let pt,Ot=ht.concat();for(let Q=0,at=R.length;Q<at;Q++){const C=R[Q];pt=[];for(let Nt=0,st=C.length,wt=st-1,mt=Nt+1;Nt<st;Nt++,wt++,mt++)wt===st&&(wt=0),mt===st&&(mt=0),pt[Nt]=H(C[Nt],C[wt],C[mt]);tt.push(pt),Ot=Ot.concat(pt)}for(let Q=0;Q<m;Q++){const at=Q/m,C=d*Math.cos(at*Math.PI/2),Nt=g*Math.sin(at*Math.PI/2)+_;for(let st=0,wt=B.length;st<wt;st++){const mt=q(B[st],ht[st],Nt);ft(mt.x,mt.y,-C)}for(let st=0,wt=R.length;st<wt;st++){const mt=R[st];pt=tt[st];for(let zt=0,bt=mt.length;zt<bt;zt++){const w=q(mt[zt],pt[zt],Nt);ft(w.x,w.y,-C)}}}const Kt=g+_;for(let Q=0;Q<z;Q++){const at=f?q(y[Q],Ot[Q],Kt):y[Q];v?(A.copy(P.normals[0]).multiplyScalar(at.x),T.copy(P.binormals[0]).multiplyScalar(at.y),I.copy(S[0]).add(A).add(T),ft(I.x,I.y,I.z)):ft(at.x,at.y,0)}for(let Q=1;Q<=h;Q++)for(let at=0;at<z;at++){const C=f?q(y[at],Ot[at],Kt):y[at];v?(A.copy(P.normals[Q]).multiplyScalar(C.x),T.copy(P.binormals[Q]).multiplyScalar(C.y),I.copy(S[Q]).add(A).add(T),ft(I.x,I.y,I.z)):ft(C.x,C.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){const at=Q/m,C=d*Math.cos(at*Math.PI/2),Nt=g*Math.sin(at*Math.PI/2)+_;for(let st=0,wt=B.length;st<wt;st++){const mt=q(B[st],ht[st],Nt);ft(mt.x,mt.y,u+C)}for(let st=0,wt=R.length;st<wt;st++){const mt=R[st];pt=tt[st];for(let zt=0,bt=mt.length;zt<bt;zt++){const w=q(mt[zt],pt[zt],Nt);v?ft(w.x,w.y+S[h-1].y,S[h-1].x+C):ft(w.x,w.y,u+C)}}}J(),lt();function J(){const Q=s.length/3;if(f){let at=0,C=z*at;for(let Nt=0;Nt<Z;Nt++){const st=D[Nt];Bt(st[2]+C,st[1]+C,st[0]+C)}at=h+m*2,C=z*at;for(let Nt=0;Nt<Z;Nt++){const st=D[Nt];Bt(st[0]+C,st[1]+C,st[2]+C)}}else{for(let at=0;at<Z;at++){const C=D[at];Bt(C[2],C[1],C[0])}for(let at=0;at<Z;at++){const C=D[at];Bt(C[0]+z*h,C[1]+z*h,C[2]+z*h)}}n.addGroup(Q,s.length/3-Q,0)}function lt(){const Q=s.length/3;let at=0;Pt(B,at),at+=B.length;for(let C=0,Nt=R.length;C<Nt;C++){const st=R[C];Pt(st,at),at+=st.length}n.addGroup(Q,s.length/3-Q,1)}function Pt(Q,at){let C=Q.length;for(;--C>=0;){const Nt=C;let st=C-1;st<0&&(st=Q.length-1);for(let wt=0,mt=h+m*2;wt<mt;wt++){const zt=z*wt,bt=z*(wt+1),w=at+Nt+zt,b=at+st+zt,k=at+st+bt,j=at+Nt+bt;Ht(w,b,k,j)}}}function ft(Q,at,C){l.push(Q),l.push(at),l.push(C)}function Bt(Q,at,C){Gt(Q),Gt(at),Gt(C);const Nt=s.length/3,st=x.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);ie(st[0]),ie(st[1]),ie(st[2])}function Ht(Q,at,C,Nt){Gt(Q),Gt(at),Gt(Nt),Gt(at),Gt(C),Gt(Nt);const st=s.length/3,wt=x.generateSideWallUV(n,s,st-6,st-3,st-2,st-1);ie(wt[0]),ie(wt[1]),ie(wt[3]),ie(wt[1]),ie(wt[2]),ie(wt[3])}function Gt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function ie(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Na[s.type]().fromJSON(s)),new Qr(n,t.options)}}const Sg={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-u),new ut(f,1-g),new ut(_,1-p)]:[new ut(a,1-l),new ut(h,1-u),new ut(d,1-g),new ut(m,1-p)]}};function bg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ei extends Jr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ei(t.radius,t.detail)}}class Ce extends Jr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ce(t.radius,t.detail)}}class Ns extends Se{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,d=new L,g=new ut;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const x=p+m,S=x,v=x+n+1,P=x+n+2,T=x+1;a.push(S,v,T),a.push(v,P,T)}}this.setIndex(a),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ns(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class el extends Se{constructor(t=new zs([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(o,2));function c(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;ai.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const x=g[m];ai.isClockWise(x)===!0&&(g[m]=x.reverse())}const _=ai.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const x=g[m];d=d.concat(x)}for(let m=0,p=d.length;m<p;m++){const x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,p=_.length;m<p;m++){const x=_[m],S=x[0]+u,v=x[1]+u,P=x[2]+u;n.push(S,v,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Eg(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new el(n,t.curveSegments)}}function Eg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Ze extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new L,f=new L,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],S=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){const T=P/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(T+v,1-S),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const S=h[p][x+1],v=h[p][x],P=h[p+1][x],T=h[p+1][x+1];(p!==0||o>0)&&d.push(S,v,T),(p!==n-1||l<Math.PI)&&d.push(v,P,T)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Te extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const _=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,x=(s+1)*d+g;o.push(_,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class wg extends ci{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Tg extends ci{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nl extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ag extends nl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const zo=new ne,Ac=new L,Rc=new L;class Th{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $a,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ac.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ac),Rc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rc),e.updateMatrixWorld(),zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Cc=new ne,Rs=new L,ko=new L;class Rg extends Th{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Rs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Rs),ko.copy(n.position),ko.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ko),n.updateMatrixWorld(),s.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Cc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc)}}class Pc extends nl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Cg extends Th{constructor(){super(new uh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lc extends nl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Cg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=za);const Mn=Math.PI/180,Br=80,zr=45,Pg=new L(0,0,1),Lg=new rn(-Math.SQRT1_2,0,0,Math.SQRT1_2);class Ig{constructor(){this.enabled=!1,this.supported=typeof window<"u"&&"DeviceOrientationEvent"in window,this.hasReading=!1,this.targetYaw=0,this.targetPitch=0,this.yaw=0,this.pitch=0,this._baseQuatInv=null,this._euler=new Ge,this._q0=new rn,this._qCurrent=new rn,this._qRel=new rn,this._relEuler=new Ge(0,0,0,"YXZ"),this._onOrientation=t=>this.handleOrientation(t)}getScreenOrientationRad(){return window.screen&&window.screen.orientation&&typeof window.screen.orientation.angle=="number"?window.screen.orientation.angle*Mn:typeof window.orientation=="number"?window.orientation*Mn:0}async enable(){if(!this.supported)return{ok:!1,reason:"この端末・ブラウザはジャイロセンサーに対応していません（タッチドラッグで操作できます）"};try{if(typeof DeviceOrientationEvent.requestPermission=="function"&&await DeviceOrientationEvent.requestPermission()!=="granted")return{ok:!1,reason:"ジャイロセンサーの許可が拒否されました"}}catch{return{ok:!1,reason:"ジャイロ権限のリクエストに失敗しました（HTTPS環境が必要な場合があります）"}}return this.enabled||(window.addEventListener("deviceorientation",this._onOrientation,!0),this.enabled=!0),this.recenter(),{ok:!0}}disable(){this.enabled&&(window.removeEventListener("deviceorientation",this._onOrientation,!0),this.enabled=!1),this.hasReading=!1,this._baseQuatInv=null}recenter(){this._baseQuatInv=null,this.targetYaw=0,this.targetPitch=0}addManualDelta(t,e){const n=Br*Mn,s=zr*Mn;this.targetYaw=Math.max(-n,Math.min(n,this.targetYaw+t)),this.targetPitch=Math.max(-s,Math.min(s,this.targetPitch+e))}handleOrientation(t){if(t.alpha==null||t.beta==null||t.gamma==null)return;const e=t.alpha*Mn,n=t.beta*Mn,s=t.gamma*Mn,r=this.getScreenOrientationRad();this._euler.set(n,e,-s,"YXZ"),this._qCurrent.setFromEuler(this._euler),this._qCurrent.multiply(Lg),this._qCurrent.multiply(this._q0.setFromAxisAngle(Pg,-r)),this._baseQuatInv||(this._baseQuatInv=this._qCurrent.clone().invert(),this.hasReading=!0),this._qRel.copy(this._baseQuatInv).multiply(this._qCurrent),this._relEuler.setFromQuaternion(this._qRel,"YXZ");const o=Br*Mn,a=zr*Mn;this.targetYaw=Math.max(-o,Math.min(o,this._relEuler.y)),this.targetPitch=Math.max(-a,Math.min(a,this._relEuler.x)),this.hasReading=!0}update(t){const e=Math.min(1,t*16);this.yaw+=(this.targetYaw-this.yaw)*e,this.pitch+=(this.targetPitch-this.pitch)*e}getYawDeg(){return Math.round(this.yaw/Mn)}getPitchDeg(){return Math.round(this.pitch/Mn)}}function Dg(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Se;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Ic(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const g=Ic(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ic(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new xe(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Go=new Map;function et(i,t={}){const e=[i,t.emissive??0,t.emissiveIntensity??0,t.metalness??.35,t.roughness??.5,t.opacity??1,t.doubleSide?1:0].join("|");return Go.has(e)||Go.set(e,new wg({color:i,flatShading:!0,metalness:t.metalness??.35,roughness:t.roughness??.5,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??0,transparent:(t.opacity??1)<1,opacity:t.opacity??1,side:t.doubleSide?fn:Dn})),Go.get(e)}const Rt=(i,t=1.6)=>et(i,{emissive:i,emissiveIntensity:t,metalness:0,roughness:.4});function Ln(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Ug(i,t,e,n=.08){const s=Math.min(n,i/2.01,t/2.01,e/2.01),r=new zs,o=-i/2+s,a=-t/2+s,l=i-2*s,c=t-2*s;r.moveTo(o,a),r.lineTo(o+l,a),r.lineTo(o+l,a+c),r.lineTo(o,a+c),r.closePath();const h=new Qr(r,{depth:Math.max(e-2*s,.01),bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:1,steps:1});return h.translate(0,0,-e/2+s),h}function _i(i,t,e,n=.15){const s=e*n,r=[-i/2,0,e/2],o=[i/2,0,e/2],a=[i/2,0,-e/2],l=[-i/2,0,-e/2],c=[-i/2,t,-e/2+s],h=[i/2,t,-e/2+s];return Ah([[r,o,a,l],[l,a,h,c],[o,r,c,h],[r,l,c],[a,o,h]].map(u=>u.length===3?[u[0],u[1],u[2],u[2]]:u))}function Ah(i){const t=[];for(const[n,s,r,o]of i)t.push(...n,...s,...r,...n,...r,...o);const e=new Se;return e.setAttribute("position",new te(t,3)),e.setAttribute("uv",new te(new Float32Array(t.length/3*2),2)),e.computeVertexNormals(),e}function is(i,t=8){const e=o=>{const a=[],l=o.w/2,c=o.h/2,h=.38,u=[[-l*(1-h),c],[l*(1-h),c],[l,c*(1-h)],[l,-c*(1-h)],[l*(1-h),-c],[-l*(1-h),-c],[-l,-c*(1-h)],[-l,c*(1-h)]];for(const[f,d]of u)a.push([f,d+(o.y||0),o.z]);return a},n=i.map(e),s=[];for(let o=0;o<n.length-1;o++)for(let a=0;a<t;a++){const l=(a+1)%t;s.push([n[o][a],n[o+1][a],n[o+1][l],n[o][l]])}const r=(o,a)=>{const l=[0,o.reduce((c,h)=>c+h[1],0)/o.length,o[0][2]];for(let c=0;c<t;c++){const h=(c+1)%t;s.push(a?[l,o[h],o[c],o[c]]:[l,o[c],o[h],o[h]])}};return r(n[0],!1),r(n[n.length-1],!0),Ah(s)}function dt(i,t,e,n=0,s=0,r=0,o=0,a=0,l=0){const c=new se(t,e);return c.position.set(n,s,r),c.rotation.set(o,a,l),i.add(c),c}const V=(i,t,e,n,s,r,o,a,l=0,c=0,h=0)=>dt(i,new ms(t,e,n),s,r,o,a,l,c,h),wn=(i,t,e,n,s,r,o,a,l=0,c=0,h=0,u)=>dt(i,Ug(t,e,n,u??Math.min(t,e,n)*.18),s,r,o,a,l,c,h),ye=(i,t,e,n,s,r,o,a,l,c=0,h=0,u=0)=>dt(i,new je(t,e,n,s),r,o,a,l,c,h,u),Re=(i,t,e,n,s,r,o,a,l=0,c=0,h=0)=>dt(i,new Xn(t,e,n),s,r,o,a,l,c,h);function In(i,t,e,n,s,r,o,a){const l=new it;l.position.set(r,o,a),i.add(l),ye(l,t*.72,t,e,12,n,0,0,0,Math.PI/2),ye(l,t*.98,t*.8,e*.35,12,et(1711396,{metalness:.6,roughness:.35}),0,0,-e*.32,Math.PI/2);const c=dt(l,new pn(t*.78,14),s,0,0,-e*.46,0,Math.PI,0);c.material=s,Re(l,t*.34,e*.7,10,et(2830136,{metalness:.7,roughness:.3}),0,0,-e*.2,-Math.PI/2);for(let h=0;h<6;h++){const u=h/6*Math.PI*2;V(l,t*.1,t*.42,e*.8,n,Math.cos(u)*t*.92,Math.sin(u)*t*.92,0,0,0,u+Math.PI/2)}return l}function hs(i,t,e,n,s,r,o,a,l={}){const c=l.barrels??2,h=new it;h.name="turret",h.position.set(r,o,a),h.rotation.y=l.ry??0,i.add(h),ye(h,t*1.15,t*1.35,t*.5,10,n,0,t*.25,0);const u=new it;u.position.y=t*.5,h.add(u),wn(u,t*1.9,t*.95,t*2.5,e,0,t*.45,-t*.15),wn(u,t*1.5,t*.5,t*1.1,n,0,t*1.05,-t*.7);const f=new it;f.position.set(0,t*.55,t*.9),u.add(f),f.rotation.x=-(l.elevation??.12);for(let d=0;d<c;d++){const g=c===1?0:(d-(c-1)/2)*t*.62;ye(f,t*.16,t*.2,t*3.4,8,n,g,0,t*1.7,Math.PI/2),ye(f,t*.24,t*.24,t*.5,8,e,g,0,t*3.15,Math.PI/2),dt(f,new pn(t*.13,8),s,g,0,t*3.41)}return V(u,t*.5,t*.22,t*.1,s,0,t*.72,t*1.12),h.userData.head=u,h.userData.pitch=f,h}function Ng(i,t,e,n,s,r,o,a,l,c=0,h=0){const u=Ln(h||12345),f=new it;f.position.set(o,a,l),f.rotation.y=c,i.add(f);const d=new En(n,s);for(let g=0;g<t;g++){if(u()<.18)continue;const _=new se(d,r);_.position.set((g-(t-1)/2)*e,0,0),f.add(_)}return f}function Fg(i,t,e,n,s,r={}){const o=Ln(s),a=new it;i.add(a);const l=r.maxSize??1;for(let c=0;c<e;c++){const h=n[Math.floor(o()*n.length)],u=(.3+o()*1.4)*l,f=(.25+o()*.9)*l,d=(.3+o()*1.8)*l,g=t.x[0]+o()*(t.x[1]-t.x[0]),_=t.y[0]+o()*(t.y[1]-t.y[0]),m=t.z[0]+o()*(t.z[1]-t.z[0]);if(o()<.22){const p=d*2.2;ye(a,u*.22,u*.22,p,8,h,g,_,m,Math.PI/2,0,0)}else V(a,u,f,d,h,g,_,m,0,r.alignY?0:(o()-.5)*.12,0)}return a}function kr(i,t,e,n,s,r,o){const a=new it;return a.position.set(s,r,o),i.add(a),ye(a,.05,.12,t,6,e,0,t/2,0),V(a,t*.55,.07,.07,e,0,t*.78,0),V(a,t*.38,.07,.07,e,0,t*.92,0),dt(a,new Ze(.16,7,5),n,0,t+.1,0),a}function Vo(i){let t=0,e=0;return i.traverse(n=>{if(n.isMesh){e++;const s=n.geometry;t+=(s.index?s.index.count:s.attributes.position.count)/3}}),{tris:Math.round(t),meshes:e}}function yn(i,t=new Set){i.updateMatrixWorld(!0);const e=new Map,n=(r,o)=>{const a=o||t.has(r);if(r.isMesh&&!a){const l=r.geometry.clone().applyMatrix4(r.matrixWorld),c=l.index?l.toNonIndexed():l;for(const h of Object.keys(c.attributes))["position","normal","uv","color"].includes(h)||c.deleteAttribute(h);e.has(r.material)||e.set(r.material,[]),e.get(r.material).push(c)}for(const l of r.children)n(l,a)};n(i,!1);const s=new it;s.name=i.name+"-merged";for(const[r,o]of e){const a=Dg(o,!1);a&&s.add(new se(a,r))}for(const r of t){const o=r.clone(!0);o.matrixAutoUpdate=!1,o.matrix.copy(r.matrixWorld),s.add(o)}return s}const G={light:et(12896462,{metalness:.35,roughness:.45}),hull:et(11120310,{metalness:.4,roughness:.45}),hull2:et(9278364,{metalness:.42,roughness:.46}),armor:et(7633797,{metalness:.45,roughness:.44}),dark:et(3817287,{metalness:.55,roughness:.38}),dark2:et(5660006,{metalness:.5,roughness:.42})},ot={glowO:Rt(16742938,1.9),glowR:Rt(16722458,2),glowY:Rt(16761405,1.5),window:Rt(16757596,1.2),accent:et(10238506,{metalness:.35,roughness:.5})},pe={light:et(11125474,{metalness:.35,roughness:.45}),hull:et(8232132,{metalness:.4,roughness:.45}),hull2:et(6258603,{metalness:.42,roughness:.46}),armor:et(4613263,{metalness:.45,roughness:.44}),dark:et(2569805,{metalness:.55,roughness:.38}),dark2:et(3821939,{metalness:.5,roughness:.42})},re={glowC:Rt(3531007,1.8),glowB:Rt(2788095,1.6),window:Rt(12577535,1.15),accent:et(2779804,{metalness:.35,roughness:.5}),glass:et(936550,{emissive:1744856,emissiveIntensity:.85,metalness:.2,roughness:.25})},dn=(i,t,e,n,s,r,o=14,a=10)=>dt(i,new Ze(t,o,a),e,n,s,r),fe=(i,t,e,n,s,r,o,a=0,l=0,c=0,h=36)=>dt(i,new Te(t,e,8,h),n,s,r,o,a,l,c);function Ne(i,t,e,n,s,r=0,o={}){const a=Ln(o.seed??99);for(let l=0;l<e;l++){if(o.skip&&o.skip(l))continue;const c=l/e*Math.PI*2+(o.phase??0),h=Array.isArray(s)?s[Math.floor(a()*s.length)]:s,u=n*(o.jitter?.75+a()*.6:1),f=o.bevel?wn(i,u,n*(o.hRatio??1),n*(o.dRatio??1),h,Math.cos(c)*t,Math.sin(c)*t,r,0,0,c+Math.PI/2,n*.16):V(i,u,n*(o.hRatio??1),n*(o.dRatio??1),h,Math.cos(c)*t,Math.sin(c)*t,r,0,0,c+Math.PI/2);o.tilt&&(f.rotation.x=(a()-.5)*o.tilt)}}function Ji(i,t,e,n,s,r,o,a,l={}){const c=new it;return c.position.set(s,r,o),c.rotation.z=a-Math.PI/2,i.add(c),hs(c,t,e[0],e[1],n,0,0,0,l)}function Dc(){const i=new it;i.name="playerShip";const t=[];dt(i,is([{z:1.65,w:.35,h:.4,y:0},{z:1.25,w:.95,h:.85,y:.02},{z:.5,w:1.25,h:1.1,y:.05},{z:-.5,w:1.35,h:1.15,y:.05},{z:-1.25,w:1.1,h:.95,y:.02}]),G.hull),dn(i,.33,re.glass,0,.4,.92,12,8),fe(i,.35,.06,G.dark,0,.4,.92,.5,0,0,18),wn(i,.9,.3,1.1,G.dark2,0,.52,.35,-.08,0,0,.08),dn(i,.14,re.glowC,0,-.05,1.62,10,8);for(const s of[-1,1])ye(i,.07,.09,.85,8,G.dark,s*.42,-.32,1.35,Math.PI/2),dt(i,new pn(.055,8),re.glowC,s*.42,-.32,1.78),V(i,.1,.1,1.5,re.glowC,s*.64,.18,.15),V(i,.34,.12,.7,re.accent,s*.58,.5,-.55);for(let s=0;s<3;s++)wn(i,.85-s*.07,.13,.6,s%2?G.armor:G.light,0,.62,-.15-s*.5,.04,0,0,.04);for(const s of[-1,1]){const r=new it;r.position.set(s*1.35,-.05,-.15),i.add(r),V(i,.85,.22,.5,G.dark2,s*.85,.05,-.15,0,0,s*.1),ye(i,.09,.09,.9,8,G.dark,s*.85,-.28,-.15,0,0,Math.PI/2),dt(r,is([{z:1,w:.3,h:.35,y:0},{z:.55,w:.72,h:.72,y:0},{z:-.3,w:.8,h:.8,y:0},{z:-.95,w:.62,h:.62,y:0}]),G.hull2),dn(r,.23,re.glass,0,.36,.42,11,8),fe(r,.25,.05,G.dark,0,.36,.42,.5,0,0,16);for(const o of[-.16,.16])ye(r,.06,.075,.8,8,G.dark,s*.18,o-.05,1.15,Math.PI/2),dt(r,new pn(.045,8),re.glowC,s*.18,o-.05,1.56);In(r,.34,.55,G.dark,re.glowC,0,0,-1.15),V(r,.08,.08,1.3,re.glowC,s*.42,.1,-.1)}t.push(hs(i,.34,G.hull2,G.dark,re.glowC,0,.62,-.85,{barrels:2,elevation:.15}));const e=hs(i,.3,G.dark2,G.dark,re.glowC,0,-.62,-.5,{barrels:2,elevation:.2});e.rotation.x=Math.PI,t.push(e);const n=new it;n.position.set(0,.02,-1.45),i.add(n),fe(n,.85,.13,G.armor,0,0,0,0,0,0,28),Ne(n,.85,10,.2,[G.dark2,G.light],0,{hRatio:.8,dRatio:1.4});for(let s=0;s<5;s++){const r=s/5*Math.PI*2;V(n,.14,.14,.3,re.glowC,Math.cos(r)*.85,Math.sin(r)*.85,-.12)}In(i,.42,.7,G.dark,re.glowC,0,.02,-1.55);for(let s=0;s<3;s++){const r=s/3*Math.PI*2+.5;V(i,.12,.75,.12,G.dark2,Math.cos(r)*.45,Math.sin(r)*.45,-1.35,0,0,r+Math.PI/2)}return kr(i,.65,G.dark,re.glowC,.35,.6,-.3),i.userData={turrets:t,spinners:[{obj:n,axis:"z",speed:.8}]},i}const Gr=[{id:"fang",label:"ファング"},{id:"scythe",label:"サイス"},{id:"lance",label:"ランス"},{id:"claw",label:"クロウ"},{id:"halberd",label:"ハルバード"}],Fs=[{id:"gray",label:"灰色"},{id:"red",label:"赤色"},{id:"black",label:"黒＋蛍光ミドリ"}],Vr={gray:{...G,glow1:ot.glowR,glow2:ot.glowO,glow3:ot.glowY},red:{light:et(14711378,{metalness:.35,roughness:.45}),hull:et(12729128,{metalness:.4,roughness:.45}),hull2:et(10497056,{metalness:.42,roughness:.46}),armor:et(8134938,{metalness:.45,roughness:.44}),dark:et(3674639,{metalness:.55,roughness:.38}),dark2:et(5905686,{metalness:.5,roughness:.42}),glow1:Rt(16765501,2),glow2:Rt(16747050,1.9),glow3:Rt(16773836,1.5)},black:{light:et(4542297,{metalness:.45,roughness:.4}),hull:et(2567476,{metalness:.5,roughness:.42}),hull2:et(1777702,{metalness:.5,roughness:.44}),armor:et(3357508,{metalness:.52,roughness:.4}),dark:et(724497,{metalness:.6,roughness:.36}),dark2:et(1316893,{metalness:.55,roughness:.4}),glow1:Rt(54838,1.35),glow2:Rt(2883358,1.25),glow3:Rt(5504814,1.1)}},Ke=(i,t,e,n,s,r,o=1,a=1,l=1)=>{const c=dt(i,new Ce(t,0),e,n,s,r);return c.scale.set(o,a,l),c};function Og(i,t,e,n=1,s=.9,r=0){const o=e/2,a=[0,o,t/2],l=[0,o,-t/2],c=[n*i,o+r,-t*s],h=[0,-o,t/2],u=[0,-o,-t/2],f=[n*i,-o+r,-t*s],d=[a,l,c,h,f,u,a,c,f,a,f,h,l,u,f,l,f,c,a,h,u,a,u,l],g=[];for(const m of d)g.push(...m);const _=new Se;return _.setAttribute("position",new te(g,3)),_.setAttribute("uv",new te(new Float32Array(g.length/3*2),2)),_.computeVertexNormals(),_}const We=(i,t,e,n,s,r,o,a,l=1,c=.9,h=0,u=0,f=0,d=0)=>dt(i,Og(t,e,n,l,c,h),s,r,o,a,u,f,d);function Xs(i,t,e,n,s,r=.34){Ke(t,r,i.glow1,e,n,s,1.7,.42,.55);const o=V(t,r*2.3,.09,.34,i.dark,e,n+r*.52,s+.02);o.rotation.x=.5}function Bg(i){const t=new it;Ke(t,1,i.hull,0,0,.1,.9,.72,1.9),Ke(t,.8,i.hull2,0,.12,-.85,1,.62,1),Re(t,.34,1.5,4,i.armor,0,0,2.05,Math.PI/2,0,Math.PI/4);for(const e of[-1,1])We(t,2.3,1.9,.22,i.hull2,e*.45,.12,.35,e,1.05,-.72),We(t,1.5,1.15,.17,i.armor,e*.5,-.22,-.55,e,1.2,-.35),Re(t,.2,2,4,i.dark,e*.66,-.34,1.8,Math.PI/2-.22,0,e*.14),dt(t,new En(.14,1.5),i.glow2,e*.78,.16,.1,0,e*Math.PI/2,Math.PI/2);return We(t,1.35,1.2,.18,i.armor,0,.32,-.7,1,1.15,0,0,0,Math.PI/2),Xs(i,t,0,.3,1.55),Ke(t,.34,i.glow2,0,0,-1.78,1,.7,.6),t}function zg(i){const t=new it,e=Ke(t,1,i.hull,-.25,0,0,.75,.95,1.85);return e.rotation.z=.12,Re(t,.3,1.6,4,i.armor,-.25,.05,2,Math.PI/2,0,Math.PI/4),We(t,2.9,1.55,.22,i.hull2,.1,.35,.55,1,-.55,.25,0,0,-.18),We(t,2,1.05,.17,i.armor,.05,-.05,.1,1,-.2,.1,0,0,-.3),We(t,1.15,1.3,.18,i.armor,-.6,-.1,-.35,-1,1.25,-.35),Re(t,.16,2,4,i.dark,-.25,-.3,-1.85,-Math.PI/2+.22,0,0),We(t,1.2,.95,.11,i.dark2,-.25,.45,-.95,1,1.3,0,0,0,Math.PI/2-.25),Re(t,.14,1.3,4,i.dark,-.55,-.45,1.15,Math.PI/2-.35,0,.3),We(t,1,.75,.1,i.dark2,-.3,-.5,-.75,-1,1.4,-.3),Xs(i,t,-.25,.38,1.35,.3),dt(t,new En(.13,1.6),i.glow2,.42,.05,.15,0,Math.PI/2,Math.PI/2),Ke(t,.3,i.glow2,-.25,0,-1.85,.8,.8,.6),t}function kg(i){const t=new it;Re(t,.26,3.1,4,i.armor,0,0,1.55,Math.PI/2,0,Math.PI/4),Ke(t,.85,i.hull,0,0,-.55,.7,.88,1.5),Ke(t,.7,i.hull2,0,0,-1.55,.85,.95,.85);for(let e=0;e<4;e++){const n=new it;n.rotation.z=e/4*Math.PI*2+Math.PI/4,t.add(n),We(n,1.3,.95,.17,e%2?i.armor:i.hull2,.18,0,-1.15,1,1.35,0)}for(const e of[-1,1])Re(t,.13,1,4,i.dark,e*.62,-.28,.15,Math.PI/2-.5,0,e*.7);return Xs(i,t,0,.34,.62,.28),dt(t,new En(.12,1.9),i.glow2,0,-.52,-.35,Math.PI/2,0,0),Ke(t,.36,i.glow2,0,0,-2.25,.9,.9,.55),t}function Gg(i){const t=new it,e=Ke(t,1,i.hull,0,.25,-.25,.95,1,1.6);e.rotation.x=.28,Ke(t,.72,i.hull2,0,.02,.95,.85,.7,.9);for(const[n,s]of[[-.82,2.2],[0,2.6],[.82,2.2]]){const r=Re(t,.3,s,4,i.armor,n,-.42,1.3,Math.PI/2+.34,0,n*-.2);r.scale.x=.48;const o=Re(t,.17,.95,4,i.dark,n*1.18,-.95,2.25,Math.PI/2+.85,0,n*-.35);o.scale.x=.48}for(let n=0;n<3;n++)Re(t,.3-n*.06,1.4-n*.3,4,i.dark,0,.95-n*.12,.45-n*.75,-.55,0,Math.PI/4);for(const n of[-1,1])We(t,1.25,1.05,.17,i.hull2,n*.55,.42,-.5,n,1.3,.3);return Xs(i,t,0,.32,1.62,.36),Ke(t,.32,i.glow2,0,.42,-1.85,.9,.75,.55),t}function Vg(i){const t=new it;Ke(t,.95,i.hull,0,-.15,-.2,.72,.95,1.8),Re(t,.24,2.1,4,i.armor,0,-.05,1.95,Math.PI/2,0,Math.PI/4),We(t,2.15,1.95,.2,i.hull2,0,.35,.55,1,1,0,0,0,Math.PI/2),We(t,1.45,1.3,.17,i.armor,0,.3,-.85,1,1.25,0,0,0,Math.PI/2-.18),We(t,1.5,1.15,.18,i.armor,0,-.55,.75,1,-.85,0,0,0,-Math.PI/2);for(const e of[-1,1])We(t,1.05,.95,.1,i.dark2,e*.35,-.3,-.9,e,1.35,-.3),dt(t,new En(.12,1.4),i.glow2,e*.52,-.1,-.15,0,e*Math.PI/2,Math.PI/2);return Re(t,.15,1.15,4,i.dark,0,.62,-1.35,-.7,0,Math.PI/4),We(t,.95,.7,.1,i.dark2,0,-.5,-1.15,1,1.4,0,0,0,-Math.PI/2+.3),Xs(i,t,0,.18,1.28,.29),Ke(t,.3,i.glow2,0,-.15,-1.95,.75,.9,.55),t}const Hg=[Bg,zg,kg,Gg,Vg],Wg=[.82,.9,.88,.92,.9];function il(i=0,t="gray"){const n=((typeof i=="number"?i:Gr.findIndex(a=>a.id===i))%5+5)%5,s=Vr[t]||Vr.gray,r=Hg[n](s);r.scale.setScalar(Wg[n]);const o=new it;return o.add(r),o.name=`zako_${Gr[n].id}_${t}`,o.userData.zakoType=n,o.userData.zakoColor=t,o.userData.spinners=r.userData.spinners||[],o}function Xg(i="gray"){const t=Vr[i]||Vr.gray,e=new it;e.name="defenseDrone",dt(e,new Ce(.62,0),t.hull2),dt(e,new Ce(.24,0),t.glow1,0,0,.52);const n=new it;n.rotation.set(1.1,.2,0),e.add(n),dt(n,new Te(.85,.08,3,8),t.dark2);for(let s=0;s<4;s++){const r=s/4*Math.PI*2+.4;Re(e,.16,.8,4,t.armor,Math.cos(r)*.66,Math.sin(r)*.66,-.3,.5,0,r-Math.PI/2)}return dt(e,new pn(.2,6),t.glow2,0,0,-.64,0,Math.PI,0),e.userData={spinners:[{obj:n,axis:"z",speed:2.4}]},e}function qg(){const i=new it;i.name="allyFighter",dt(i,new Ce(.95,0),pe.hull).scale.set(.85,.85,1.8),dt(i,new Ce(.3,0),re.glowC,0,.12,1.55);const t=new it;t.position.z=-.55,i.add(t),dt(t,new Te(1.22,.11,3,10),pe.armor);for(const e of[-1,1])Re(i,.36,1.7,4,pe.hull2,e*1.12,-.1,-.45,Math.PI/2,0,0),V(i,.12,.12,1.5,re.glowC,e*.72,.28,.1);return dt(i,new Ce(.34,0),re.glowB,0,0,-1.78),i.userData={spinners:[{obj:t,axis:"z",speed:1.2}]},i}function Uc(){const i=new it;i.name="enemyCruiser";const t=[],e=[],n=Ln(90210),s=[[34,2.2],[26,3.4],[16,4.6],[4,5.4],[-8,5],[-20,4.2],[-30,3.2],[-37,2]];for(let l=0;l<s.length-1;l++){const[c,h]=s[l],[u,f]=s[l+1];ye(i,h,f,c-u,10,l%2?G.hull2:G.hull,0,(c+u)/2,0),fe(i,Math.max(h,f)+.35,.42,G.dark,0,u,0,Math.PI/2,0,0,24)}dn(i,3.1,G.armor,0,36.5,0,16,12),dn(i,1.15,ot.glowR,0,36.5,2.75,12,9),fe(i,1.45,.3,G.dark,0,36.5,2.6,0,0,0,20),Re(i,.5,7,8,G.dark2,0,42.5,0),dn(i,.55,ot.glowR,0,46.4,0,9,7),kr(i,6,G.dark,ot.glowO,2.2,38.5,-1.5),[{y:20,R:13.5,turrets:4},{y:2,R:17,turrets:6},{y:-17,R:14.5,turrets:4}].forEach((l,c)=>{const h=new it;h.position.y=l.y,i.add(h),fe(h,l.R,1.7,G.hull2,0,0,0,Math.PI/2,0,0,44),fe(h,l.R,.55,G.dark,0,1.9,0,Math.PI/2,0,0,44);for(const f of[1.55,-1.55]){const d=new it;d.position.y=f,d.rotation.x=Math.PI/2,h.add(d),Ne(d,l.R,30,2.5,[G.armor,G.hull,G.light,G.hull2],0,{hRatio:.55,dRatio:1.15,bevel:!0,seed:100+c*10+f,jitter:!0})}const u=new it;u.rotation.x=Math.PI/2,h.add(u),Ne(u,l.R+1.72,44,.85,ot.window,0,{hRatio:.62,dRatio:.25,seed:200+c,skip:f=>f%5===3}),fe(h,l.R-1.85,.28,ot.glowO,0,0,0,Math.PI/2,0,0,44);for(let f=0;f<6;f++){const d=f/6*Math.PI*2+c*.35,g=l.R-3;V(h,g,1.15,1.7,G.dark2,Math.cos(d)*(3+g/2),0,-Math.sin(d)*(3+g/2),0,d,0),V(h,g*.8,.4,.4,ot.glowO,Math.cos(d)*(3+g/2),.85,-Math.sin(d)*(3+g/2),0,d,0)}for(let f=0;f<l.turrets;f++){const d=f/l.turrets*Math.PI*2+c*.6,g=hs(h,1.05,G.hull2,G.dark,ot.glowO,Math.cos(d)*l.R,2.1,-Math.sin(d)*l.R,{barrels:2,ry:-d+Math.PI/2,elevation:.35});t.push(g)}e.push({obj:h,axis:"y",speed:(c%2?-1:1)*.05})});for(let l=0;l<6;l++){const c=l/7*Math.PI*2+.4,h=26-l*9.5+(n()-.5)*4,u=21+n()*6,f=Math.cos(c)*u,d=Math.sin(c)*u,g=new it;g.position.set(f,h,d),g.rotation.y=-c,i.add(g);const _=4.5+n()*3,m=6+n()*7,p=4.5+n()*3;wn(g,_,m,p,l%2?G.hull:G.hull2,0,0,0,0,0,(n()-.5)*.2,.5),wn(g,_*.7,m*.4,p*.7,G.armor,0,m*.55,0,0,.4,0,.4),V(g,_+.25,.5,p+.25,ot.glowO,0,-m*.28,0),Ng(g,4,1.05,.62,.48,ot.window,0,m*.12,p/2+.06,0,300+l),l%2===0&&t.push(hs(g,.8,G.dark2,G.dark,ot.glowY,0,m/2+.4,0,{barrels:2,ry:n()*3,elevation:.4})),In(g,1.15,2.2,G.dark,ot.glowO,0,-m/2-.8,0),g.children[g.children.length-1].rotation.x=Math.PI/2;const x=new L(Math.cos(c)*6,h,Math.sin(c)*6),S=new L(f,h,d),v=new L().subVectors(S,x),P=new se(new je(.22,.22,v.length(),6),et(16742938,{emissive:16742938,emissiveIntensity:1.1,opacity:.75}));P.position.copy(x).addScaledVector(v,.5),P.quaternion.setFromUnitVectors(new L(0,1,0),v.normalize()),i.add(P),dn(i,.65,ot.glowY,x.x,x.y,x.z,9,7)}const o=new it;o.position.y=-38,i.add(o),dn(o,4.4,G.armor,0,0,0,16,12),fe(o,4.6,.6,G.dark,0,-1.2,0,Math.PI/2,0,0,28);const a=In(o,2.9,5,G.dark,ot.glowO,0,-5.2,0);a.rotation.x=Math.PI/2;for(let l=0;l<4;l++){const c=l/4*Math.PI*2+.4,h=new it;h.position.set(Math.cos(c)*5.2,-2.6,Math.sin(c)*5.2),h.rotation.set(Math.sin(c)*.55,0,-Math.cos(c)*.55),o.add(h);const u=In(h,1.5,3.2,G.dark,ot.glowY,0,-1.6,0);u.rotation.x=Math.PI/2,V(o,4.6,.9,1.3,G.dark2,Math.cos(c)*3.4,-1.4,Math.sin(c)*3.4,0,-c,0)}for(let l=0;l<9;l++){const c=28-l*7.5;Yg(i,c,5.9-Math.abs(c)*.045,12,ot.window,.7)}return Fg(i,{x:[-5.5,5.5],y:[-30,30],z:[-5.5,5.5]},70,[G.dark2,G.armor,G.dark],777,{maxSize:1.5}),i.userData={turrets:t,spinners:e},i}function Yg(i,t,e,n,s,r){const o=new it;o.position.y=t,o.rotation.x=Math.PI/2,i.add(o),Ne(o,e,n,r,s,0,{hRatio:.65,dRatio:.3,skip:a=>a%4===2,seed:t*10})}function Ho(){const i=new it;i.name="enemyDreadnought";const t=[],e=[],n=Ln(13579),s=126,r=new it;i.add(r),fe(r,s,15,G.hull,0,0,0,0,0,0,72),fe(r,s,9,G.hull2,0,0,10,0,0,0,72),fe(r,s,9,G.armor,0,0,-10,0,0,0,72),Ne(r,s+13.5,76,8.6,[G.armor,G.hull2,G.light,G.hull],0,{hRatio:.62,dRatio:1.5,bevel:!0,seed:11,jitter:!0}),Ne(r,s-13.5,64,7.6,[G.dark2,G.armor,G.hull2],0,{hRatio:.6,dRatio:1.4,bevel:!0,seed:12,jitter:!0}),Ne(r,s,84,6.4,[G.light,G.hull,G.hull2],16.5,{hRatio:.72,dRatio:.55,bevel:!0,seed:13,jitter:!0}),Ne(r,s,84,6.4,[G.hull2,G.armor],-16.5,{hRatio:.72,dRatio:.55,bevel:!0,seed:14,jitter:!0}),Ne(r,s+7,140,1.05,ot.window,17.2,{hRatio:.62,dRatio:.3,seed:21,skip:_=>_%6===4}),Ne(r,s-7.5,128,1.05,ot.window,17.2,{hRatio:.62,dRatio:.3,seed:22,skip:_=>_%5===3}),Ne(r,s+19.5,104,1.2,ot.window,0,{hRatio:.6,dRatio:1.6,seed:23,skip:_=>_%4===2}),fe(r,s-15.5,.9,ot.glowO,0,0,6,0,0,0,72),fe(r,s+15.5,.9,ot.glowO,0,0,-6,0,0,0,72);for(let _=0;_<16;_++){const m=_/16*Math.PI*2+.12;t.push(Ji(r,3.4,[G.hull2,G.dark],ot.glowO,Math.cos(m)*(s+16),Math.sin(m)*(s+16),4,m,{barrels:3,elevation:.25}))}for(let _=0;_<12;_++){const m=_/12*Math.PI*2+.3;t.push(Ji(r,2.4,[G.dark2,G.dark],ot.glowY,Math.cos(m)*(s-16),Math.sin(m)*(s-16),6,m+Math.PI,{barrels:2,elevation:.4}))}for(let _=0;_<10;_++){const m=_/10*Math.PI*2+.31;In(r,6.5,13,G.dark,ot.glowO,Math.cos(m)*s,Math.sin(m)*s,-24)}for(let _=0;_<18;_++){const m=_/18*Math.PI*2+.17,p=s+30+_%3*5,x=new it;x.position.set(Math.cos(m)*p,Math.sin(m)*p,(n()-.5)*14),x.rotation.z=m+Math.PI/2,x.rotation.x=(n()-.5)*.35,r.add(x),Re(x,5.2,21,4,_%3?G.armor:G.light,0,0,0,0,Math.PI/4,-Math.PI/2).scale.set(1,1,.24),Re(x,3.6,14,4,G.dark2,-8.5,0,0,0,Math.PI/4,Math.PI/2).scale.set(1,1,.24),V(x,13,1,1,ot.glowO,0,0,1.4)}e.push({obj:r,axis:"z",speed:.016});const o=new it;i.add(o);const a=new Ze(46,28,20,0,Math.PI*2,.72,Math.PI-.72);dt(o,a,G.hull,0,0,-4,Math.PI/2,0,0);const l=new Ze(47.5,24,16,0,Math.PI*2,.72,Math.PI-.72);dt(o,l,G.hull2,0,0,-10,Math.PI/2,0,0);for(let _=0;_<110;_++){const m=n()*Math.PI*2,p=Math.acos(2*n()-1),x=new L(Math.sin(p)*Math.cos(m),Math.cos(p),Math.sin(p)*Math.sin(m));if(x.z>.55&&Math.hypot(x.x,x.y)<.62||x.z<-.25)continue;const S=wn(o,5.5+n()*4.5,1.2,5.5+n()*4.5,[G.armor,G.light,G.hull2,G.dark2][_%4],x.x*46.5,x.y*46.5,-4+x.z*46.5,0,0,0,.8);S.lookAt(S.position.clone().add(x)),S.rotateX(Math.PI/2)}for(const[_,m,p]of[[.55,39,14],[0,46.8,-4],[-.55,39,-22]])Ne(o,m,84,1,ot.window,p,{hRatio:.62,dRatio:.35,seed:30+_*10,skip:x=>x%6===5});fe(o,46.8,1.1,ot.glowO,0,0,-4,0,0,0,64);for(let _=0;_<10;_++){const m=_/10*Math.PI*2+.2;t.push(Ji(o,2.7,[G.hull2,G.dark],ot.glowO,Math.cos(m)*47,Math.sin(m)*47,-6,m,{barrels:2,elevation:.3}))}for(let _=0;_<6;_++){const m=_/6*Math.PI*2;In(o,5.5,12,G.dark,ot.glowY,Math.cos(m)*30,Math.sin(m)*30,-44)}for(let _=0;_<4;_++){const m=_/4*Math.PI*2+Math.PI/4,p=s-44,x=44+p/2;V(i,p,9,13,G.hull2,Math.cos(m)*x,Math.sin(m)*x,-4,0,0,m),V(i,p*.92,2.2,2.2,ot.glowO,Math.cos(m)*x,Math.sin(m)*x,3.4,0,0,m);for(let S=0;S<7;S++){const v=56+S*(p-16)/6;wn(i,6,8.5,10,S%2?G.armor:G.light,Math.cos(m)*v,Math.sin(m)*v,-4,0,0,m,1)}t.push(Ji(i,2.5,[G.dark2,G.dark],ot.glowY,Math.cos(m)*(s-34),Math.sin(m)*(s-34),4,m,{barrels:2,elevation:.45}))}const c=new it;c.position.set(0,0,30),i.add(c);const h=24;fe(c,h+2.5,3.6,G.armor,0,0,5,0,0,0,48),fe(c,h+6.5,2.2,G.hull2,0,0,1.5,0,0,0,48),fe(c,h-.5,.85,ot.glowR,0,0,7.6,0,0,0,48),fe(c,h+5.2,.7,ot.glowO,0,0,4.2,0,0,0,48);for(let _=0;_<16;_++){const m=_/16*Math.PI*2,p=Re(c,4.6,17,4,_%2?G.armor:G.light,Math.cos(m)*(h+10),Math.sin(m)*(h+10),-1.5,0,Math.PI/4,m-Math.PI/2);p.scale.set(1,1,.3),p.rotation.x=Math.sin(m)*.22,p.rotation.y=-Math.cos(m)*.22,V(c,5.5,.9,.9,ot.glowO,Math.cos(m)*(h+7.5),Math.sin(m)*(h+7.5),3.2,0,0,m)}Ne(c,h-2.2,28,1.5,ot.glowY,5.5,{hRatio:.7,dRatio:.4,seed:41,skip:_=>_%3===2});const u=et(2896186,{metalness:.5,roughness:.55,doubleSide:!0}),f=new se(new je(h,h*.62,52,28,1,!0),u);f.rotation.x=Math.PI/2,f.position.z=-20,c.add(f);for(let _=0;_<5;_++){const m=h-_*1.9;fe(c,m,.8,_%2?G.dark:G.armor,0,0,2-_*11,0,0,0,36),fe(c,m-1.2,.45,_%2?ot.glowY:ot.glowO,0,0,-3-_*11,0,0,0,36)}V(c,34,1.5,50,u,0,-h*.62,-18);for(const _ of[-10,0,10]){V(c,.8,.45,48,ot.glowO,_-1.9,-h*.62+1,-18),V(c,.8,.45,48,ot.glowO,_+1.9,-h*.62+1,-18);for(let m=0;m<7;m++)V(c,4.6,.45,1,G.dark,_,-h*.62+.9,4-m*7)}for(let _=0;_<5;_++)V(c,9,.6,1.2,_%2?ot.glowY:ot.glowO,0,h*.72-_*.8,2-_*10);fe(c,13.5,.9,ot.glowO,0,0,-44.6,0,0,0,32),[[-13,-8],[13,-8],[-13,-26],[13,-26]].forEach(([_,m],p)=>{const x=il(p%5,Fs[p%3].id);x.scale.setScalar(.85),x.position.set(_,-h*.62+2.6,m),c.add(x)});for(const _ of[-1,1])t.push(Ji(i,2.2,[G.dark2,G.dark],ot.glowY,_*40,-30,36,Math.atan2(-30,_*40),{barrels:2,elevation:.5}));const d=[],g=[];for(const _ of[-1,1]){const m=new it;m.position.set(0,_*(s+4),0),_<0&&(m.rotation.z=Math.PI),i.add(m),ye(m,15,18,9,20,G.dark2,0,2,0),ye(m,12,14.5,6,20,G.hull2,0,8.5,0);const p=dn(m,10.5,Rt(16731410,1.35),0,12,0,20,14),x=new it;x.position.y=15,m.add(x),fe(x,14,1.15,G.dark,0,0,0,Math.PI/2,0,0,36);const S=new it;S.rotation.x=Math.PI/2,x.add(S),Ne(S,14,10,3,ot.glowR,0,{hRatio:.8,dRatio:.8,seed:51});const v=new it;v.position.y=19.5,v.rotation.z=.45,m.add(v),fe(v,11.5,.85,G.armor,0,0,0,Math.PI/2,0,0,32);const P=new it;P.rotation.x=Math.PI/2,v.add(P),Ne(P,11.5,8,2.4,ot.glowY,0,{hRatio:.8,dRatio:.8,seed:52});for(let T=0;T<4;T++){const A=T/4*Math.PI*2+.4;V(m,2.2,15,2.2,G.dark,Math.cos(A)*15.5,6,Math.sin(A)*15.5,Math.sin(A)*.2,0,-Math.cos(A)*.2)}m.name="shieldGen",p.name="shieldDome",x.name="shieldRingA",v.name="shieldRingB",g.push({group:m,dome:p,ring:x,ring2:v}),e.push({obj:x,axis:"y",speed:.9},{obj:v,axis:"y",speed:-1.4})}return i.userData={turrets:t,shieldGens:g,spinners:e,hangar:{group:c,iris:d},setHatchOpen(_){c.position.z=30}},i.userData.setHatchOpen(0),i}function jg(i=0){const t=new it;t.name="enemyMediumCarrier";const e=[],n=[],s=[],r=et(1053464,{metalness:.2,roughness:.95}),o=(M,y,R,N,D,B,q,z=0)=>dt(M,new En(y,R),N,D,B,q,0,z,0),a=(M,y,R,N,D,B,q)=>(M.name=`destructible_${y}`,s.push({obj:M,kind:y,hp:R,score:N,radius:D,canFire:B,explodeScale:q}),M),l=(M,y,R,N,D)=>{const B=new it;B.position.set(M,y,R),B.scale.setScalar(N),t.add(B),V(B,6.4,1.6,6.4,G.dark2,0,.8,0),V(B,5.2,2.6,6.2,G.hull2,0,2.9,-.4);for(const q of[-1.5,1.5])V(B,.75,.75,7.5,G.dark,q,3.6,4.6),o(B,.8,.8,ot.glowO,q,3.6,8.4);return o(B,2.6,.9,ot.glowR,0,3.4,2.75),e.push(B),a(B,"aaTurret",42,600,8,D,1.7)},c=(M,y,R,N)=>{const D=new it;D.position.set(M,y,R),D.scale.setScalar(N),t.add(D),ye(D,3.4,4.1,1.8,6,G.dark2,0,.9,0),V(D,6.6,3.2,7.2,G.armor,0,3.4,-.5);for(const B of[-2.1,0,2.1])V(D,.85,.85,8.6,G.dark,B,4.2,5.2),o(D,.9,.9,ot.glowY,B,4.2,9.55);return o(D,3.4,1,ot.glowR,0,3.9,3.15),e.push(D),a(D,"defenseCannon",65,900,9.5,!0,2)},h=(M,y,R,N,D=0)=>{const B=new it;B.position.set(M,y,R),B.rotation.y=D,B.scale.setScalar(N),t.add(B),V(B,7.4,8.2,5.4,G.hull2,0,0,0),V(B,8.2,1.4,6,G.dark2,0,4.6,0);for(const q of[-1.9,1.9])for(const z of[-2,1.6])o(B,2.5,2.5,r,q,z,2.76),o(B,1.1,1.1,ot.glowO,q,z,2.82);return o(B,7.4,.8,ot.glowR,0,-3.4,2.76),a(B,"missilePod",55,800,8.5,!1,2.1)},u=(M,y,R,N)=>{const D=new it;return D.position.set(M,y,R),D.scale.setScalar(N),t.add(D),V(D,4.6,2.2,4.6,G.dark2,0,1.1,0),ye(D,.55,.95,10.5,5,G.dark,0,7.2,0),V(D,8.6,.7,.7,G.dark,0,10.6,0),dt(D,new Xn(3.1,1.7,6),G.armor,0,12.6,1.2,Math.PI/2.6,0,0),dt(D,new Ce(1.15,0),ot.glowR,0,13.4,0),o(D,2.2,.8,ot.glowO,0,1.4,2.36),a(D,"sensorTower",36,700,7.5,!1,1.6)},f=(M,y,R,N)=>{const D=new it;return D.position.set(M,y,R),D.scale.setScalar(N),t.add(D),ye(D,3.3,3.3,12.5,8,G.armor,0,0,0),V(D,3.4,1.5,3.4,G.dark2,0,6.9,0),o(D,4.6,1,ot.glowO,0,2.2,3.32),o(D,4.6,1,ot.glowR,0,-3.4,3.32),a(D,"fuelTank",30,650,8,!1,2.4)},d=[[-17,66],[17,66],[29,52],[31,40],[24,14],[17,-22],[9,-52],[0,-84],[-9,-52],[-17,-22],[-24,14],[-31,40],[-29,52]],g=new zs;d.forEach(([M,y],R)=>R?g.lineTo(M,y):g.moveTo(M,y)),g.closePath();const _=new Qr(g,{depth:27,bevelEnabled:!0,bevelThickness:3.2,bevelSize:2.7,bevelSegments:1,steps:1});_.translate(0,0,-13.5),dt(t,_,G.hull);for(const[M,y,R,N]of[[-19,50,11,9],[19,50,11,9],[-20,-2,9,14],[20,-2,9,14],[-11,-38,8,13],[11,-38,8,13]])V(t,R,N,2.2,G.hull2,M,y,17.2);const m=dt(t,_i(7,5.5,58,.06),G.light,0,-34,18.5,Math.PI/2,0,0);m.rotation.z=Math.PI,o(t,1.1,58,ot.glowO,0,-40,21.6),dt(t,new Ce(2.2,0),ot.glowR,0,-79,10);for(const M of[-1,1])dt(t,_i(3.2,28,16,.1),G.armor,M*12,-34,0,0,0,Math.PI+M*.42),o(t,.9,14,ot.glowO,M*15.5,-50,5).rotation.z=M*.42;const p=new it;p.position.set(0,64,0),t.add(p),dt(p,is([{z:17,w:9,h:5,y:2.5},{z:7,w:29,h:21,y:10.5},{z:-5,w:34,h:28,y:14},{z:-20,w:10,h:8,y:4}]),G.light);const x=o(p,17,1.1,ot.glowR,0,16.5,12.4);x.rotation.x=-.62;const S=o(p,11,.8,ot.window,0,20.5,10.6);S.rotation.x=-.62;for(const M of[-1,1])dt(p,_i(4.5,17,26,.12),G.armor,M*19,0,-3,0,0,M*.38),o(p,15,.9,ot.window,M*17.8,10,0,M*Math.PI/2),o(p,.9,11,ot.glowO,M*24.5,7,6).rotation.z=M*.38;dt(p,_i(3.2,19,34,.08),G.hull2,0,20,-7),o(p,.8,12,ot.glowO,1.7,27,-16,Math.PI/2).rotation.z=.5,o(p,.8,12,ot.glowO,-1.7,27,-16,-Math.PI/2).rotation.z=-.5;const v=new it;v.position.set(0,36,-13),p.add(v),dt(v,_i(15,3.4,2.2,.1),G.dark2,0,-1.7,0),dt(v,new Ce(1.4,0),ot.glowR,0,1.2,0),n.push({obj:v,axis:"y",speed:.7});for(const M of[-1,1]){V(t,16,6,14,G.dark2,M*28,44,0),o(t,14,1.1,ot.glowO,M*28,47.6,7.1);const y=new it;y.position.set(M*38,42,0),t.add(y),dt(y,is([{z:15,w:4,h:5,y:0},{z:4,w:14,h:18,y:0},{z:-13,w:11,h:14,y:0}]),G.hull2),o(y,17,1.8,ot.glowO,M*6.4,2.5,0,M*Math.PI/2),o(y,9,.8,ot.glowR,0,-3.4,8.7),o(y,6,.7,ot.glowO,0,-6.8,8.2)}const P=M=>{const y=[[66,17],[52,29],[40,31],[14,24],[-22,17],[-52,9],[-84,0]];for(let R=0;R<y.length-1;R++){const[N,D]=y[R],[B,q]=y[R+1];if(M<=N&&M>=B)return D+(q-D)*(N-M)/(N-B)}return 0};for(const M of[-1,1]){const y=M*Math.PI/2,R=[[47,15,17,2,G.armor],[30,18,22,-3,G.hull2],[11,19,18,3,G.dark2],[-9,18,21,-2,G.armor],[-29,17,16,2,G.hull2],[-47,14,13,0,G.dark2]];for(const[z,Z,H,ht,tt]of R){const pt=M*(P(z)+.8),Ot=-M*.2;V(t,4.2,Z,H,tt,pt,z,ht,0,0,Ot),o(t,H*.62,.9,ot.glowO,M*(P(z)+3.05),z+Z*.22,ht,y)}for(const[z,Z,H]of[[33,42,11],[-19,70,10]]){const ht=M*(P(z)+1.6);V(t,3.4,Z,3.6,G.dark2,ht,z,H,0,0,-M*.2),o(t,.8,Z*.82,ot.glowR,M*(P(z)+3.4),z,H,y).rotation.z=-M*.2}const N=new it;N.position.set(M*25.5,-6,0),t.add(N),dt(N,is([{z:13,w:5,h:6,y:0},{z:3,w:13,h:15,y:0},{z:-12,w:10,h:12,y:0}]),G.hull2),V(N,14,2.4,19,G.dark2,0,8.2,0),o(N,16,1.6,ot.glowO,M*6.2,1.5,0,y),o(N,8,.8,ot.glowR,0,-4.2,10.2);const D=new it;D.position.set(M*28.5,33,-7),t.add(D),ye(D,4.4,5.6,17,7,G.armor,0,0,0,Math.PI/2),ye(D,5.9,5.9,2.2,7,G.dark2,0,0,4,Math.PI/2),dt(D,new pn(3.6,7),ot.glowO,0,0,-8.6,0,Math.PI,0),o(D,13,.9,ot.glowR,M*5.2,1.8,0,y),dt(t,_i(19,3,21,.12),G.armor,M*33,57,-3,0,0,-M*.42),o(t,15,.8,ot.glowO,M*39,61.5,-3,y).rotation.z=-M*.42;const B=new it;B.position.set(M*36,-16,0),t.add(B),V(B,34,2.2,27,G.dark2,0,0,0),V(B,34,3.2,2,G.armor,0,-2.4,12.5),V(B,34,3.2,2,G.armor,0,-2.4,-12.5);for(const z of[-8,0,8])dt(B,new En(31,.9),ot.glowO,0,1.16,z,-Math.PI/2,0,0);o(B,26,1,ot.glowR,M*17.1,.4,0,y);for(const z of[-9,9])V(B,20,2.4,2.4,G.dark,-M*8,-7.5,z,0,0,M*.62);dt(B,_i(3,7,24,.15),G.armor,-M*15.5,1.1,0,0,0,M*.5);let q=i*7+(M>0?3:0);for(const z of[32,44])for(const Z of[-8,0,8]){const H=il(q%5,Fs[(q*2+i)%3].id);q++,H.position.set(M*z,-11.6,Z),H.rotation.y=M*Math.PI/2,H.scale.setScalar(1.75),t.add(H),a(H,"parkedFighter",22,450,7,!1,1.3)}for(let z=0;z<4;z++){const Z=42-z*20;o(t,2.4,1.1,ot.window,M*(P(Z)+3.1),Z,-6+z%2*9,y)}}const T=new it;T.position.set(0,24,15.8),t.add(T);const A=(M,y,R)=>{const N=new zs;return M.forEach(([D,B],q)=>q?N.lineTo(D,B):N.moveTo(D,B)),N.closePath(),dt(T,new el(N),y,0,0,R)};A([[-13,23],[13,23],[17.5,8],[13.5,-17],[0,-27],[-13.5,-17],[-17.5,8]],G.hull2,1.2),A([[-9.5,18],[9.5,18],[13,6],[9.5,-13],[0,-21],[-9.5,-13],[-13,6]],G.light,2.6),V(T,5.2,44,2.6,G.armor,0,0,5.2),o(T,1.1,40,ot.glowO,0,0,6.6);for(const M of[-1,1])o(T,.7,26,G.dark,M*8.6,1,2.8).rotation.z=M*.22,o(T,.8,15,ot.glowR,M*11.8,9,2.9).rotation.z=M*.22,o(T,7,.7,ot.glowO,M*7.5,-15.5,2.9).rotation.z=-M*.35;o(T,13,.8,ot.glowY,0,19.5,2.9);for(const M of[-1,1]){for(let y=0;y<6;y++){const R=52-y*15,N=R>14?28-(52-R)*.16:22-(14-R)*.18;o(t,1.8,1.2,ot.window,M*(N-3),R,18.4)}o(t,.9,32,ot.glowO,M*24.5,30,15.5).rotation.z=M*.12}for(const[M,y,R]of[[0,50,6.5],[-13,42,3.8],[13,42,3.8]])dt(t,new Xn(R,10,7),G.dark,M,y,-19,-Math.PI/2,0,0),dt(t,new pn(R*.72,7),ot.glowO,M,y,-23.6,0,Math.PI,0);for(const M of[-1,1])l(M*24,53,15,1.3,!0),l(M*25.5,3.2,0,1.15,!0),l(M*13.5,-44,15,1.1,!1),l(M*38,51.5,2,1.25,!0),c(M*19.5,42,19,1.25),h(M*38,40,13.5,1.25),h(M*17.5,-30,0,1.15,M*Math.PI/2),u(M*26,60,13,1.2),f(M*26,16,15,1.25),f(M*9.5,-60,11,1.1),f(M*27.5,21,-7,1.15),l(M*15.5,-40,5,1.05,!0).rotation.y=M*Math.PI/2;const I=new it;for(;t.children.length;)I.add(t.children[0]);return I.scale.setScalar(.85),I.position.y=-8.5,t.add(I),t.userData={turrets:e,spinners:n,destructibles:s},t}function Nc(){const i=new it;i.name="allyBattleship";const t=[],e=[],n=Ln(24680);dt(i,is([{z:104,w:2,h:3,y:0},{z:84,w:13,h:15,y:0},{z:52,w:21,h:24,y:0},{z:12,w:25,h:28,y:0},{z:-34,w:23,h:26,y:0},{z:-72,w:16,h:19,y:0},{z:-100,w:5,h:7,y:0}]),pe.hull),dn(i,4.2,pe.light,0,0,100,16,12),dn(i,1.7,re.glowC,0,0,103.6,12,9);for(const r of[-1,1])V(i,.8,.8,130,re.glowC,r*11.6,5.5,2,0,r*.035,0),V(i,.8,.8,110,re.glowC,r*10.8,-7,-4,0,r*.04,0);fe(i,13.5,1,re.glowC,0,0,62,0,0,0,40),fe(i,12.2,1,pe.dark,0,0,-58,0,0,0,40);for(let r=0;r<44;r++){const o=78-n()*156,a=13.5-Math.abs(o)*.055,l=n()*Math.PI*2,c=wn(i,8+n()*7,1.8,9+n()*8,[pe.armor,pe.light,pe.hull2,pe.dark2][r%4],Math.cos(l)*a,Math.sin(l)*a,o,0,0,0,.7);c.lookAt(Math.cos(l)*a*2,Math.sin(l)*a*2,o),c.rotateX(Math.PI/2)}for(const r of[44,18,-10,-38])Ne(i,14.2-Math.abs(r)*.04,40,1.8,re.window,r,{hRatio:.62,dRatio:.35,seed:60+r,skip:o=>o%6===4});for(const[r,o,a]of[[14.5,34,0],[15.5,2,0],[14.5,-30,0],[-14.5,20,1],[-15,-14,1]]){const l=hs(i,2.6,pe.hull2,pe.dark,re.glowC,0,r,o,{barrels:3,ry:(n()-.5)*.7,elevation:.22});a&&(l.rotation.x=Math.PI),t.push(l)}const s=[];for(const[r,o]of[[38,47],[-40,52]]){const a=new it;a.position.z=r,i.add(a),fe(a,o,4.6,pe.hull2,0,0,0,0,0,0,56),fe(a,o,1.6,re.glowC,0,0,4.8,0,0,0,56),Ne(a,o+4.2,36,6.5,[pe.armor,pe.light,pe.hull],0,{hRatio:.6,dRatio:1.25,bevel:!0,seed:70+r,jitter:!0}),Ne(a,o,48,1.9,re.window,5.2,{hRatio:.62,dRatio:.3,seed:71+r,skip:l=>l%5===3});for(let l=0;l<4;l++){const c=l/4*Math.PI*2+.4,h=Math.cos(c)*o,u=Math.sin(c)*o;dn(a,6.2,pe.armor,h,u,0,14,10),t.push(Ji(a,2,[pe.hull2,pe.dark],re.glowC,h*1.06,u*1.06,3,c,{barrels:2,elevation:.35})),In(a,3.4,7,pe.dark,re.glowC,h,u,-8)}for(let l=0;l<4;l++){const c=l/4*Math.PI*2,h=o-12;V(a,h,3.6,5,pe.dark2,Math.cos(c)*(12+h/2),Math.sin(c)*(12+h/2),0,0,0,c),V(a,h*.9,1.1,1.1,re.glowC,Math.cos(c)*(12+h/2),Math.sin(c)*(12+h/2),2.8,0,0,c)}s.push(a),e.push({obj:a,axis:"z",speed:r>0?.12:-.09})}In(i,8.5,15,pe.dark,re.glowC,0,0,-106);for(let r=0;r<4;r++){const o=r/4*Math.PI*2+.4;In(i,3.6,9,pe.dark,re.glowB,Math.cos(o)*11,Math.sin(o)*11,-96)}for(let r=0;r<10;r++){const o=r/10*Math.PI*2+.3,a=60-r*13,l=30+r%2*7,c=wn(i,11,6,1.6,r%3?pe.armor:pe.light,Math.cos(o)*l,Math.sin(o)*l,a,0,0,o+Math.PI/2,.6);c.rotation.y=(n()-.5)*.4,V(i,7.5,.9,.9,re.glowC,Math.cos(o)*l,Math.sin(o)*l,a+1.4,0,0,o+Math.PI/2)}return kr(i,13,pe.dark,re.glowC,5,13,-52),kr(i,10,pe.dark,re.glowC,-6,12,48),i.userData={turrets:t,spinners:e,warpRings:s},i}const He=[{id:1,dur:14,en:"CUT 01 // LAUNCH",jp:"味方母艦カタパルトから発進",bgm:"launch",cue:"slice_launch"},{id:2,dur:16,en:"CUT 02 // ALLIED FLEET",jp:"味方艦隊に見送られて — 艦隊戦の中へ",bgm:"space",cue:"slice_fleet"},{id:3,dur:14,en:"CUT 03 // BANDITS INBOUND",jp:"敵編隊 第1波",bgm:"space",cue:"slice_bandits"},{id:4,dur:22,en:"CUT 04 // CARRIER FLEET BREAKTHROUGH",jp:"中型敵母艦の艦隊を通り抜けろ",bgm:"space",cue:"slice_carrier_fleet"},{id:5,dur:20,en:"CUT 05 // MOTHERSHIP",jp:"敵母船 — 発進口シールド発生器を破壊せよ",bgm:"boss_ship",cue:"slice_shield"},{id:6,dur:10,en:"CUT 06 // LAUNCH BAY BREACH",jp:"離発着口へ逆流突入",bgm:"boss_ship",cue:"slice_bay"},{id:7,dur:16,en:"CUT 07 // HANGAR DECK",jp:"格納庫デッキ — 駐機中の敵機を叩け",bgm:"reentry",cue:"slice_hangar_deck"},{id:8,dur:12,en:"CUT 08 // INNER HATCH",jp:"内部ハッチを撃って破壊せよ",bgm:"reentry",cue:"slice_inner_hatch"},{id:9,dur:20,en:"CUT 09 // FACTORY DECK",jp:"船内工場 — 生産ラインを破壊せよ",bgm:"reentry",cue:"slice_factory"},{id:10,dur:18,en:"CUT 10 // REACTOR CORE",jp:"エネルギーコア・弱点",bgm:"boss_final",cue:"slice_core"},{id:11,dur:10,en:"CUT 11 // ESCAPE",jp:"爆発から脱出",bgm:"boss_final",cue:"slice_escape"},{id:12,dur:8,en:"CUT 12 // TARGET DESTROYED",jp:"母船大爆発・帰還",bgm:"victory",cue:"slice_victory"}],Pr=He.reduce((i,t)=>i+t.dur,0),_t=(i,t,e)=>new L(i,t,e),An=(i,t,e)=>Math.max(t,Math.min(e,i)),Ue=(i,t,e)=>i+(t-i)*e,Hn=(i,t,e)=>{const n=An((e-i)/(t-i),0,1);return n*n*(3-2*n)},Zg=(i,t,e=2.4)=>Hn(0,e,i)*(1-Hn(t-e,t,i)),$g=[[0,0,300],[0,0,120],[0,3,-80],[-55,14,-300],[-150,30,-520],[-80,16,-740],[45,4,-905],[25,2,-1030],[-30,8,-1160],[-104,22,-1348],[107,-64,-1472],[-111,-54,-1592],[126,40,-1698],[150,105,-1835],[1050,460,-1380],[460,1080,-1320],[-980,580,-1380],[-700,-860,-1340],[600,-920,-1300],[90,-60,-1780],[0,0,-1900],[0,0,-2040],[6,3,-2210],[-7,-2,-2370],[0,0,-2480],[4,2,-2520],[0,0,-2620],[8,4,-2780],[-8,-4,-2930],[0,0,-3040],[58,26,-3120],[66,-12,-3220],[8,-26,-3290],[-14,10,-3460],[16,-12,-3620],[0,0,-3780],[130,55,-3960],[300,95,-4140]],Jg=[0,2,6,8,13,18,21,24,26,29,32,35],xi=_t(0,0,-2171),Cs=[{pos:_t(-186,46,-1348),rotY:.28,scale:1.28},{pos:_t(190,-40,-1472),rotY:-.32,scale:1.42},{pos:_t(-194,-30,-1592),rotY:.16,scale:1.32},{pos:_t(208,66,-1698),rotY:-.48,scale:1.16},{pos:_t(-545,235,-1760),rotY:.55,scale:1.02}],be=_t(0,0,-3180),Wo=_t(0,0,-1950),vi=-2560,Ps=6;class Kg{constructor(t,e={}){this.canvas=t,this.hooks=e,this.mode="attract",this.time=0,this.cutIndex=-1,this.score=0,this.hull=100,this.plasma=0,this.kills=0,this.shots=0,this.hits=0,this.crewScores=[0,0,0,0,0,0],this.input={aimYaw:0,aimPitch:0,firing:!1,plasmaHeld:!1,steerX:0,steerY:0},this.autoplay=!1,this.speedMul=1,this.shake=0,this.fireTimer=0,this.gunSide=1,this.plasmaCharging=!1,this.targets=[],this.bullets=[],this.spawnQueue=[],this.rand=Ln(20261224),this.renderer=new Gm({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.scene=new Vm,this.scene.background=new Jt(263692),this.scene.fog=new Ka(263692,1700,10500),this.camera=new sn(64,16/9,.1,22e3),this.rig=new it,this.rig.add(this.camera),this.scene.add(this.rig),this._buildLights(),this._buildRail(),this._buildEnvironment(),this._buildShips(),this._buildSwarm(),this._buildInterior(),this._buildEffects(),this._buildPlayerAndWingmen(),this._last=performance.now(),this._raf=requestAnimationFrame(n=>this._loop(n)),this.resize()}_buildLights(){this.scene.add(new Ag(12440575,1712176,.85));const t=new Lc(16777215,2.4);t.position.set(600,900,400),this.scene.add(t);const e=new Lc(8956671,.5);e.position.set(-700,-300,-500),this.scene.add(e),this.interiorLight=new Pc(16752720,0,420,1.2),this.scene.add(this.interiorLight),this.coreLight=new Pc(16734746,0,520,1.1),this.coreLight.position.copy(be),this.scene.add(this.coreLight)}_buildRail(){const t=$g.map(o=>_t(...o));this.curve=new xh(t,!1,"centripetal",.5),this.curve.arcLengthDivisions=1200;const e=this.curve.getLength(),n=this.curve.getSpacedPoints(2400);this.cutU=Jg.map(o=>{const a=t[o];let l=0,c=1e18;return n.forEach((h,u)=>{const f=h.distanceToSquared(a);f<c&&(c=f,l=u)}),l/2400}),this.cutU.push(1),this.railLength=e,this.cutStartTime=[];let s=0;for(const o of He)this.cutStartTime.push(s),s+=o.dur;this.cutStartTime.push(s);const r=He.map((o,a)=>(this.cutU[a+1]-this.cutU[a])/o.dur);this.cutSlope=r.map((o,a)=>{if(a===0)return o;const l=r[a-1],c=He[a-1].dur,h=He[a].dur,u=2*h+c,f=h+2*c;return(u+f)/(u/l+f/o)}),this.cutSlope.push(r[r.length-1])}_uAtTime(t){let e=He.length-1;for(let f=0;f<He.length;f++)if(t<this.cutStartTime[f]+He[f].dur){e=f;break}const n=He[e].dur,s=An((t-this.cutStartTime[e])/n,0,1),r=this.cutU[e],o=this.cutU[e+1],a=this.cutSlope[e]*n,l=this.cutSlope[e+1]*n,c=s*s,h=c*s,u=(2*h-3*c+1)*r+(h-2*c+s)*a+(-2*h+3*c)*o+(h-c)*l;return{u:An(u,0,1),cut:e,local:s}}_buildEnvironment(){const t=new Se,e=2600,n=new Float32Array(e*3),s=new Float32Array(e*3),r=Ln(777);for(let d=0;d<e;d++){const g=r()*Math.PI*2,_=Math.acos(2*r()-1),m=3800;n[d*3]=m*Math.sin(_)*Math.cos(g),n[d*3+1]=m*Math.cos(_),n[d*3+2]=-2e3+m*Math.sin(_)*Math.sin(g);const p=.55+r()*.45,x=r()<.25;s[d*3]=p,s[d*3+1]=p*(x?.85:.95),s[d*3+2]=p*(x?.7:1)}t.setAttribute("position",new xe(n,3)),t.setAttribute("color",new xe(s,3)),this.stars=new Mc(t,new Da({size:1.7,sizeAttenuation:!1,vertexColors:!0,fog:!1,depthWrite:!1})),this.scene.add(this.stars);const o=new it;o.position.set(-2700,-1350,-4600),dt(o,new Ze(620,28,20),et(4020856,{metalness:.05,roughness:.95})),dt(o,new Ze(636,28,20),et(7321599,{emissive:2779903,emissiveIntensity:.35,opacity:.16}));const a=dt(o,new Ns(760,1150,48),et(10336460,{opacity:.28,doubleSide:!0,metalness:0,roughness:1}));a.rotation.x=Math.PI/2.35,this.scene.add(o);const l=new Ei(1,0),c=new pc(l,et(6975608,{roughness:.9}),150),h=new ne,u=new rn,f=new Ge;for(let d=0;d<150;d++){const g=r()<.5?-1:1,_=_t(g*(480+r()*900),(r()-.5)*800,-300-r()*2400);f.set(r()*3,r()*3,r()*3),u.setFromEuler(f);const m=4+r()*18;h.compose(_,u,_t(m,m*(.6+r()*.7),m)),c.setMatrixAt(d,h)}this.scene.add(c),this.dock=this._buildDock(),this.scene.add(this.dock)}_buildDock(){const t=new it,e=et(4348284,{metalness:.45,roughness:.55,doubleSide:!0}),n=et(2569805,{metalness:.5,roughness:.5}),s=et(6258603,{metalness:.5,roughness:.45}),r=132,o=68,a=80,l=520;V(t,r,2.4,l,et(3031129,{metalness:.55,roughness:.5}),0,-o/2,a),V(t,r,2,l,e,0,o/2,a),V(t,2,o,l,e,-r/2,0,a),V(t,2,o,l,e,r/2,0,a);for(const c of[-1,1])V(t,.8,.8,l,Rt(3520255,1.6),c*(r/2-1.4),14,a),V(t,.8,.8,l,Rt(3531007,1.4),c*(r/2-1.4),-16,a),V(t,.8,.8,l,Rt(12577535,1.2),c*(r/2-1.4),28,a);for(let c=0;c<11;c++){const h=320-c*48;for(const u of[-1,1])V(t,3.6,o,3.6,c%2?n:s,u*(r/2-1.8),0,h),V(t,1.3,9,1.3,Rt(3531007,1.7),u*(r/2-4.2),8,h-16),V(t,1.3,9,1.3,Rt(16761405,1.4),u*(r/2-4.2),-14,h-16);V(t,r,3.6,3.6,c%2?s:n,0,o/2-1.8,h),V(t,26,1.1,1.8,Rt(c%2?3531007:12577535,1.8),0,o/2-4.4,h-10)}for(const c of[-42,-21,0,21,42]){V(t,3,.9,500,et(1845048,{metalness:.6,roughness:.4}),c,-o/2+1.6,a);for(const h of[-1,1])V(t,.6,.5,500,Rt(c===0?16761405:3520255,1.7),c+h*3.6,-o/2+1.7,a);for(let h=0;h<14;h++)V(t,8.6,.55,2,et(3821939,{metalness:.5,roughness:.45}),c,-o/2+1.5,310-h*37);V(t,11,15,1.3,s,c,-o/2+8.5,330,-.5,0,0),V(t,11,1.2,1.2,Rt(3531007,1.6),c,-o/2+15.2,326.4)}for(const c of[-1,1])V(t,5,o+8,6,s,c*(r/2+1),0,-178);V(t,r+10,5,6,s,0,o/2+2.5,-178),V(t,r+10,5,6,n,0,-o/2-2.5,-178),V(t,r+4,1.2,1.2,Rt(3531007,1.9),0,o/2-.6,-174),V(t,r+4,1.2,1.2,Rt(16761405,1.6),0,-o/2+.6,-174),dt(t,new Te(88,14,7,26),et(6258603,{metalness:.45,roughness:.46}),0,0,-196),dt(t,new Te(104,1.8,5,36),Rt(3520255,1.7),0,0,-188);for(let c=0;c<16;c++){const h=c/16*Math.PI*2;V(t,20,9,8,et(c%2?4613263:11125474,{metalness:.45,roughness:.45}),Math.cos(h)*106,Math.sin(h)*106,-192,0,0,h+Math.PI/2),V(t,3.6,1.8,1.8,Rt(12577535,1.5),Math.cos(h+.19)*90,Math.sin(h+.19)*90,-182,0,0,h)}return yn(t)}_prepareShip(t,e){t.updateMatrixWorld(!0);const n=new Set,s=[];t.traverse(o=>{o!==t&&e(o)&&(o.name=`excl_${s.length}_${o.name||"part"}`,n.add(o),s.push(o))});const r=yn(t,n);return r.userData.excluded=s.map((o,a)=>{const l=r.children.find(c=>c.name===o.name);return{orig:o,clone:l}}),r}_buildShips(){this.fleetGroup=new it,this.scene.add(this.fleetGroup),this.bgShips=[];const t=(x,S,v,P,T)=>{const A=this._coloredMerge(Nc());return A.position.set(x,S,v),A.rotation.y=P,A.scale.setScalar(T),A},e=t(-385,115,-700,.38,1.45),n=t(435,-85,-880,-.34,1.3),s=t(-520,-120,-1120,.58,1.65),r=t(560,175,-1240,-.62,1.2),o=t(430,-60,-4200,-.35,1.3),a=this._coloredMerge(Uc());a.position.set(520,110,-1080),a.rotation.z=.12,a.scale.setScalar(1.15);const l=this._coloredMerge(Ho());l.position.set(2300,720,-3600),l.scale.setScalar(2.6),l.rotation.y=-.4;const c=this._coloredMerge(Uc());c.position.set(-720,250,-1620),c.rotation.z=-.2;for(const[x,S,v]of[[e,"ally","allyStart"],[n,"ally","allyStart"],[s,"ally","allyStart"],[r,"ally","allyStart"],[o,"ally","allyReturn"],[a,"enemy","enemyBg"],[l,"enemy","enemyBg"],[c,"enemy","enemyBg"]])this.fleetGroup.add(x),this.bgShips.push({obj:x,side:S,role:v,basePos:x.position.clone(),phase:this.rand()*10,tilt:0});this.allyReturn=o,this.fleetTimer=0,this.mediumCarrierGroup=new it,this.scene.add(this.mediumCarrierGroup),this.mediumCarrierParts=[],Cs.forEach((x,S)=>{const v=jg(S);this.mediumCarrierTris=Vo(v).tris,v.updateMatrixWorld(!0);const P=new Set(v.userData.destructibles.map(M=>M.obj)),T=this._prepareShip(v,M=>P.has(M));for(const{clone:M}of T.userData.excluded)M.removeFromParent();T.position.copy(x.pos),T.rotation.y=x.rotY,T.scale.setScalar(x.scale),this.mediumCarrierGroup.add(T);const A=Math.cos(x.rotY),I=Math.sin(x.rotY);for(const M of v.userData.destructibles){const y=M.obj.getWorldPosition(new L),R=this._coloredMerge(M.obj);R.children[0].geometry.translate(-y.x,-y.y,-y.z),R.scale.setScalar(x.scale),R.rotation.y=x.rotY,R.position.set(x.pos.x+(y.x*A+y.z*I)*x.scale,x.pos.y+y.y*x.scale,x.pos.z+(-y.x*I+y.z*A)*x.scale),this.mediumCarrierGroup.add(R),this.mediumCarrierParts.push({node:R,meta:M,scale:x.scale})}}),this.allyPatrolGroup=new it,this.scene.add(this.allyPatrolGroup),this.allyPatrol=[];const h=this._coloredMerge(Nc());[{center:_t(-680,190,-560),radius:210,speed:.11,scale:.5},{center:_t(720,-160,-860),radius:230,speed:-.09,scale:.55},{center:_t(-780,-80,-1220),radius:240,speed:.08,scale:.48},{center:_t(820,260,-1460),radius:260,speed:-.07,scale:.6},{center:_t(-900,160,-1720),radius:280,speed:.06,scale:.66},{center:_t(960,-260,-1820),radius:300,speed:-.055,scale:.7},{center:_t(240,130,-4300),radius:260,speed:.07,scale:.8}].forEach((x,S)=>{const v=h.clone();v.scale.setScalar(x.scale),this.allyPatrolGroup.add(v),this.allyPatrol.push({ship:v,...x,phase:S*1.93,tilt:.24+S%3*.14})});const f=Ho();f.updateMatrixWorld(!0);const d=new Set(f.userData.shieldGens.map(x=>x.group)),g=[...f.userData.turrets].map(x=>({t:x,p:x.getWorldPosition(new L)})).sort((x,S)=>S.p.z-x.p.z),_=new Set(g.slice(0,10).map(x=>x.t));this.dreadnought=this._prepareShip(f,x=>d.has(x)||_.has(x)),this.dreadnought.position.copy(xi),this.dreadnought.scale.setScalar(Ps),this.scene.add(this.dreadnought),this.shieldGenObjs=[],this.dreadTurretObjs=[];for(const{orig:x,clone:S}of this.dreadnought.userData.excluded)if(d.has(x))this.shieldGenObjs.push(S);else{const v=this._coloredMerge(S),P=new L().setFromMatrixPosition(S.matrix);v.children[0].geometry.translate(-P.x,-P.y,-P.z),v.position.copy(P),S.removeFromParent(),this.dreadnought.add(v),this.dreadTurretObjs.push(v)}this.shieldBubble=new se(new Ze(196*Ps,24,16),new hn({color:16731410,transparent:!0,opacity:.05,blending:cn,depthWrite:!1,side:Dn,fog:!1})),this.shieldBubble.position.copy(xi),this.scene.add(this.shieldBubble),this.bayBarrier=new it,this.bayBarrier.position.copy(Wo);const m=new hn({color:16731410,transparent:!0,opacity:.16,blending:cn,depthWrite:!1,side:fn,fog:!1});this.bayBarrier.add(new se(new pn(141,40),m));for(const[x,S]of[[141,2.2],[104,1.4],[66,1.1]]){const v=new se(new Te(x,S,5,48),new hn({color:16742938,transparent:!0,opacity:.4,blending:cn,depthWrite:!1,fog:!1}));this.bayBarrier.add(v)}this.scene.add(this.bayBarrier),this.finaleDread=this._coloredMerge(Ho()),this.finaleDread.position.set(-1650,430,-6600),this.finaleDread.scale.setScalar(Ps),this.finaleDread.rotation.set(.15,.5,.1),this.scene.add(this.finaleDread),this.zakoTemplates=[];for(let x=0;x<Gr.length;x++)for(const S of Fs)this.zakoTemplates.push(this._coloredMerge(il(x,S.id)));this.zakoTris=this.zakoTemplates.map(x=>Vo(x).tris),this.fighterTemplate=this.zakoTemplates[0],this.droneTemplates=Fs.map(x=>this._coloredMerge(Xg(x.id))),this.droneTemplate=this.droneTemplates[0],this.fighterTris=this.zakoTris[0],this.droneTris=Vo(this.droneTemplate).tris,this._zakoSeq=0,this.allyFighterTemplate=this._coloredMerge(qg()),this.catapultGroup=new it,this.scene.add(this.catapultGroup),this.catapultCraft=[];const p=[-42,-21,21,42];for(let x=0;x<16;x++){const S=p[x%p.length],v=this.allyFighterTemplate.clone();v.scale.setScalar(2.3);const P=new se(new Xn(.85,6.5,8),new hn({color:3520255,transparent:!0,opacity:.5,blending:cn,depthWrite:!1,fog:!1}));P.position.set(0,0,-3.4),P.rotation.x=-Math.PI/2,v.add(P),this.catapultGroup.add(v),this.catapultCraft.push({ship:v,flame:P,laneX:S,laneY:-11+x%3*7.5,phase:x/16,cycle:3.1+x%4*.3,veer:(x%2?1:-1)*(.7+x%3*.35)})}}_swarmGeometry(t){const e=[],n=(u,f,d)=>{const g=u.index?u.toNonIndexed():u;d&&g.applyMatrix4(d);const _=g.attributes.position.count,m=new Float32Array(_*3),p=new Jt(f);for(let x=0;x<_;x++)m.set([p.r,p.g,p.b],x*3);g.setAttribute("color",new xe(m,3));for(const x of Object.keys(g.attributes))["position","normal","color"].includes(x)||g.deleteAttribute(x);e.push(g)},s=(u,f,d,g=0,_=0,m=0,p=1,x=1,S=1)=>new ne().compose(_t(u,f,d),new rn().setFromEuler(new Ge(g,_,m)),_t(p,x,S));if(t==="enemy"){n(new Ce(1,0),8686485,s(0,0,0,0,0,0,1,1,1.35)),n(new Ce(.36,0),16725284,s(0,.05,1.15)),n(new Ns(1.32,1.58,10),5660006,s(0,0,-.1,.85,.25,0));for(let u=0;u<3;u++){const f=u/3*Math.PI*2+Math.PI/2;n(new Xn(.3,1.7,4),7633797,s(Math.cos(f)*1.25,Math.sin(f)*1.25,-.75,-Math.PI/2.6,0,f-Math.PI/2))}n(new Ce(.3,0),16742938,s(0,0,-1.35))}else{n(new Ce(1,0),6259640,s(0,0,0,0,0,0,.85,.85,1.7)),n(new Ce(.3,0),3531007,s(0,.1,1.45)),n(new Ns(1.15,1.38,10),4022166,s(0,0,-.55));for(const u of[-1,1])n(new Xn(.34,1.5,4),4878245,s(u*1.05,-.1,-.5,Math.PI/2,0,0));n(new Ce(.32,0),3531007,s(0,0,-1.7))}let r=0;for(const u of e)r+=u.attributes.position.count;const o=new Float32Array(r*3),a=new Float32Array(r*3),l=new Float32Array(r*3);let c=0;for(const u of e)o.set(u.attributes.position.array,c*3),a.set(u.attributes.normal.array,c*3),l.set(u.attributes.color.array,c*3),c+=u.attributes.position.count;const h=new Se;return h.setAttribute("position",new xe(o,3)),h.setAttribute("normal",new xe(a,3)),h.setAttribute("color",new xe(l,3)),h}_buildSwarm(){const t=Ln(424242),e=[[-640,240,-720,270],[740,-220,-960,300],[-840,-190,-1220,290],[670,390,-1480,310],[-1040,550,-1740,350],[1100,-470,-1840,340],[0,780,-1350,390],[-500,-640,-860,260],[1240,630,-1150,330],[-1320,-430,-1540,370],[-780,430,-4420,390]],n=[];for(let l=0;l<12;l++){const c=Math.floor((l+1)/2),h=l===0?0:l%2?1:-1;n.push(_t(h*c*17,(l%3-1)*5,-c*19))}this.squads={enemy:[],ally:[]};for(const[l,c,h,u]of e)for(let f=0;f<2;f++){const d=_t(t()-.5,t()-.5,t()-.5).normalize(),g=_t(0,1,0).cross(d).normalize();g.lengthSq()<.01&&g.set(1,0,0);const _=d.clone().cross(g).normalize(),m=f===0?1:-1,p=m*(.16+t()*.13),x=t()*Math.PI*2,S=_t(l+(t()-.5)*120,c+(t()-.5)*90,h+(t()-.5)*120),v=f===0?"enemy":"ally",P=f===0?"ally":"enemy";this.squads[v].push({center:S,u:g,v:_,radius:u*(.6+t()*.24),speed:p,phase:x,count:v==="enemy"?10:9}),this.squads[P].push({center:S,u:g,v:_,radius:u*(.66+t()*.24),speed:p,phase:x-m*.42,count:P==="enemy"?10:9})}this.streams={enemy:[],ally:[]};const s=[["enemy",_t(-1650,580,-1080),_t(1,-.05,-.1)],["ally",_t(1650,-540,-850),_t(-1,.06,-.08)],["enemy",_t(1600,740,-1630),_t(-1,-.08,.04)],["ally",_t(-1630,-700,-1430),_t(1,.09,-.04)],["enemy",_t(-1450,-780,-680),_t(1,.1,-.16)],["ally",_t(1550,840,-1930),_t(-1,-.1,.06)]];for(const[l,c,h]of s)this.streams[l].push({start:c,dir:h.normalize(),length:3300,speed:105+t()*42,count:16,phase:t()*3300});this.launchCount=72,this.catapultLaunchCount=48;const r=l=>this.squads[l].reduce((c,h)=>c+h.count,0)+this.streams[l].reduce((c,h)=>c+h.count,0)+(l==="enemy"?this.launchCount+this.catapultLaunchCount:0);this.swarm={};for(const l of["enemy","ally"]){const c=r(l),h=new it;this.scene.add(h);const u=new hn({vertexColors:!0,side:fn}),f=S=>l==="ally"?0:S%5*3+(S*2+Math.floor(S/5))%3,d=l==="ally"?1:15,g=new Array(d).fill(0);for(let S=0;S<c;S++)g[f(S)]++;const _=[];let m=0;for(let S=0;S<d;S++){const v=l==="ally"?this._swarmGeometry(l):this.zakoTemplates[S].children[0].geometry;m+=v.attributes.position.count/3*g[S];const P=new pc(v,u,Math.max(1,g[S]));P.count=g[S],P.frustumCulled=!1,P.instanceMatrix.setUsage(so),h.add(P),_.push(P)}const p=new Array(c),x=new Array(d).fill(0);for(let S=0;S<c;S++){const v=f(S);p[S]={mesh:_[v],local:x[v]++}}this.swarm[l]={group:h,meshes:_,buckets:p,count:c,tris:Math.round(m/c),pos:Array.from({length:c},()=>new L(0,0,99999)),deadUntil:new Float32Array(c),scale:l==="enemy"?2.85:2.95}}this.stats={bgEnemy:this.swarm.enemy.count,bgAlly:this.swarm.ally.count,bgLaunch:this.launchCount,bgEnemyTris:this.swarm.enemy.tris,bgAllyTris:this.swarm.ally.tris,fighterTris:this.fighterTris,droneTris:this.droneTris,zakoTypes:Gr.length,zakoColors:Fs.length,zakoTris:this.zakoTris,swarmMeshes:this.swarm.enemy.meshes.length+this.swarm.ally.meshes.length,dreadDiameter:Math.round(338.6*Ps),dreadRatio:Math.round(338.6*Ps/3.7),mediumCarriers:Cs.length,allyPatrol:this.allyPatrol.length,mediumCarrierTris:this.mediumCarrierTris,mediumCarrierParts:this.mediumCarrierParts.length,allyMotherships:this.bgShips.filter(l=>l.role==="allyStart").length,catapultCraft:this.catapultCraft.length};const o=240;this.bgBeamMax=o,this.bgBeamHead=0,this.bgBeamPos=new Float32Array(o*6),this.bgBeamCol=new Float32Array(o*6),this.bgBeamBase=new Float32Array(o*3),this.bgBeamLife=new Float32Array(o),this.bgBeamMaxLife=new Float32Array(o);const a=new Se;a.setAttribute("position",new xe(this.bgBeamPos,3).setUsage(so)),a.setAttribute("color",new xe(this.bgBeamCol,3).setUsage(so)),this.bgBeams=new qm(a,new _h({vertexColors:!0,transparent:!0,opacity:.95,blending:cn,depthWrite:!1,fog:!1})),this.bgBeams.frustumCulled=!1,this.scene.add(this.bgBeams),this._beamBudget=0,this._boomBudget=0,this._swarmTick=0,this._updateSwarm(0,0,!1)}_updateSwarm(t,e,n){if(this.speedMul>2&&++this._swarmTick%10!==0)return;const s=new ne,r=new rn,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L,f=[];for(let d=0;d<16;d++){const g=Math.floor((d+1)/2),_=d===0?0:d%2?1:-1;f.push([_*g*24,(d%3-1)*8,-g*27])}for(const d of["enemy","ally"]){const g=this.swarm[d];let _=0;const m=(p,x,S,v=1)=>{g.pos[_].copy(p);const P=e<g.deadUntil[_];l.set(0,1,0),Math.abs(x.y)>.92&&l.set(1,0,0),s.lookAt(h.copy(p).add(x),p,l),r.setFromRotationMatrix(s),r.multiply(new rn().setFromAxisAngle(_t(0,0,1),S));const T=P?0:g.scale*v;s.compose(p,r,u.set(T,T,T));const A=g.buckets[_];A.mesh.setMatrixAt(A.local,s),_++};for(const p of this.squads[d]){const x=p.phase+e*p.speed,S=Math.cos(x),v=Math.sin(x);o.copy(p.center).addScaledVector(p.u,S*p.radius).addScaledVector(p.v,v*p.radius),a.copy(p.u).multiplyScalar(-v).addScaledVector(p.v,S).multiplyScalar(Math.sign(p.speed)).normalize(),c.crossVectors(l.set(0,1,0),a).normalize();const P=-Math.sign(p.speed)*.85;for(let T=0;T<p.count;T++){const[A,I,M]=f[T];h.copy(o).addScaledVector(c,A).addScaledVector(a,M),h.y+=I+Math.sin(e*1.7+T*1.3+p.phase)*2.2,m(h,a,P+Math.sin(e*2.1+T)*.18)}}for(const p of this.streams[d]){c.crossVectors(l.set(0,1,0),p.dir).normalize();for(let x=0;x<p.count;x++){const S=(p.phase+e*p.speed+x*4)%p.length,[v,P,T]=f[x%12];h.copy(p.start).addScaledVector(p.dir,S).addScaledVector(c,v*1.25).addScaledVector(p.dir,T),h.y+=P*1.6+Math.sin(e*1.4+x*2)*3,m(h,p.dir,Math.sin(e*.9+x*1.1)*.4)}}if(d==="enemy")for(let p=0;p<this.catapultLaunchCount;p++){const x=Cs[p%4],S=x.pos.x<0?1:-1,v=(Math.floor(p/4)%3-1)*8*.85*x.scale,T=(e/7+p/this.catapultLaunchCount)%1,A=T*T*(.55+.45*T),I=S*50*.85*x.scale,M=v,y=Math.cos(x.rotY),R=Math.sin(x.rotY),N=x.pos.x+I*y+M*R,D=x.pos.y+(-25*.85-8.5)*x.scale,B=x.pos.z+(-I*R+M*y);h.set(N+S*A*300+Math.sin(T*4+p)*5*T,D+A*A*(p%2?190:-165),B-A*A*560),a.set(S*(1-A*.75),(p%2?.42:-.36)*A,-A*1.15).normalize();const q=Math.min(1,T/.05)*(T>.93?Math.max(0,(1-T)/.07):1);m(h,a,S*A*.8,q*.55)}if(d==="enemy")for(let p=0;p<this.launchCount;p++){const x=(p%3-1)*42,v=(e/8.5+p/this.launchCount)%1,P=v*v*(.55+.45*v),T=x===0?p%2?1:-1:Math.sign(x);h.set(x+T*P*P*980+Math.sin(v*5+p)*6*v,Math.sin(p*2.39)*26+P*P*(p%2?560:-520),-1985+P*820),a.set(T*P*1.5,(p%2?.75:-.68)*P,1).normalize();const A=Math.min(1,v/.04)*(v>.94?Math.max(0,(1-v)/.06):1);m(h,a,T*P*.9,A*.6)}for(const p of g.meshes)p.instanceMatrix.needsUpdate=!0}if(n){for(this._beamBudget+=t*48;this._beamBudget>=1;){this._beamBudget-=1;const d=this.rand()<.5?"enemy":"ally",g=d==="enemy"?"ally":"enemy",_=this.swarm[d],m=this.swarm[g];let p=!1;for(let x=0;x<6&&!p;x++){const S=Math.floor(this.rand()*_.count),v=Math.floor(this.rand()*m.count);if(e<_.deadUntil[S]||e<m.deadUntil[v])continue;const P=_.pos[S],T=m.pos[v],A=P.distanceTo(T);if(A<40||A>1500)continue;const I=this.bgBeamHead;this.bgBeamHead=(this.bgBeamHead+1)%this.bgBeamMax;const M=this.rand()<.45;this.bgBeamPos.set([P.x,P.y,P.z,T.x+(M?(this.rand()-.5)*60:0),T.y+(M?(this.rand()-.5)*44:0),T.z+(M?(this.rand()-.5)*60:0)],I*6);const y=d==="enemy"?[1.7,.42,.16]:[.25,1.25,1.7];this.bgBeamBase.set(y,I*3),this.bgBeamLife[I]=this.bgBeamMaxLife[I]=.13+this.rand()*.18,p=!0}}for(this._boomBudget+=t*3.4;this._boomBudget>=1;){this._boomBudget-=1;const d=this.rand()<.52?"enemy":"ally",g=this.swarm[d],_=Math.floor(this.rand()*g.count);e<g.deadUntil[_]||(this.explosion(g.pos[_],2.4+this.rand()*1.6,16752701),this.rand()<.65&&(g.deadUntil[_]=e+2.5+this.rand()*3.5))}for(let d=0;d<this.bgBeamMax;d++){if(this.bgBeamLife[d]<=0)continue;this.bgBeamLife[d]-=t;const g=Math.max(0,this.bgBeamLife[d]/this.bgBeamMaxLife[d]);this.bgBeamCol.set([this.bgBeamBase[d*3]*g,this.bgBeamBase[d*3+1]*g,this.bgBeamBase[d*3+2]*g,this.bgBeamBase[d*3]*g*.35,this.bgBeamBase[d*3+1]*g*.35,this.bgBeamBase[d*3+2]*g*.35],d*6),this.bgBeamLife[d]<=0&&(this.bgBeamPos[d*6+2]=99999,this.bgBeamPos[d*6+5]=99999)}this.bgBeams.geometry.attributes.position.needsUpdate=!0,this.bgBeams.geometry.attributes.color.needsUpdate=!0}}_coloredMerge(t){t.updateMatrixWorld(!0);const e=[];t.traverse(u=>{if(!u.isMesh)return;const f=u.geometry.clone().applyMatrix4(u.matrixWorld),d=f.index?f.toNonIndexed():f,g=d.attributes.position.count,_=new Float32Array(g*3),m=u.material.color.clone();u.material.emissiveIntensity>.5&&m.multiplyScalar(1.5);for(let p=0;p<g;p++)_.set([m.r,m.g,m.b],p*3);d.setAttribute("color",new xe(_,3));for(const p of Object.keys(d.attributes))["position","normal","color"].includes(p)||d.deleteAttribute(p);e.push(d)});let n=0;for(const u of e)n+=u.attributes.position.count;const s=new Float32Array(n*3),r=new Float32Array(n*3),o=new Float32Array(n*3);let a=0;for(const u of e)s.set(u.attributes.position.array,a*3),r.set(u.attributes.normal.array,a*3),o.set(u.attributes.color.array,a*3),a+=u.attributes.position.count;const l=new Se;l.setAttribute("position",new xe(s,3)),l.setAttribute("normal",new xe(r,3)),l.setAttribute("color",new xe(o,3));const c=new se(l,new Tg({vertexColors:!0,flatShading:!0})),h=new it;return h.add(c),h}_tunnelSet(t,e,n,s={}){const r=new it,o=Math.abs(e-t),a=(t+e)/2,l=et(4146511,{metalness:.45,roughness:.6,doubleSide:!0}),c=new se(new je(n,n,o,14,1,!0),l);c.rotation.x=Math.PI/2,c.position.z=a,r.add(c);const h=et(2303791,{metalness:.5,roughness:.5}),u=et(6975867,{metalness:.5,roughness:.45}),f=Math.floor(o/42);for(let d=0;d<=f;d++){const g=t+(e-t)*d/f;dt(r,new Te(n-.6,1.1,5,18),d%2?h:u,0,0,g);for(let _=0;_<6;_++){const m=_/6*Math.PI*2+.26;V(r,1.1,1.1,7,Rt(d%2?16742938:16761405,1.5),Math.cos(m)*(n-1.6),Math.sin(m)*(n-1.6),g-14)}}for(let d=0;d<5;d++){const g=d/5*Math.PI*2+.7;ye(r,1.3,1.3,o,7,h,Math.cos(g)*(n-2.6),Math.sin(g)*(n-2.6),a,Math.PI/2)}if(s.alarm)for(let d=0;d<f;d++){const g=t+(e-t)*(d+.5)/f;V(r,6,1.2,1.2,Rt(16722458,1.9),0,n-2.2,g)}return yn(r)}_hallSet(t,e,n,s,r={}){const o=new it,a=Math.abs(e-t),l=(t+e)/2,c=et(r.wall??3817545,{metalness:.45,roughness:.6,doubleSide:!0});V(o,n,1.6,a,c,0,s/2,l),V(o,n,1.6,a,c,0,-s/2,l),V(o,1.6,s,a,c,-n/2,0,l),V(o,1.6,s,a,c,n/2,0,l);const h=et(2303791,{metalness:.5,roughness:.5}),u=et(6975867,{metalness:.5,roughness:.45});V(o,n-4,1.2,a,et(2896186,{metalness:.55,roughness:.5}),0,-s/2+.6,l);for(const d of[-1,1])V(o,1.1,.5,a,Rt(r.guide??16761405,1.4),d*(n/2-7),-s/2+1.4,l),V(o,.9,.9,a,Rt(16742938,1.2),d*(n/2-1.2),s/2-6,l);const f=Math.floor(a/46);for(let d=0;d<=f;d++){const g=t+(e-t)*d/f;for(const _ of[-1,1])V(o,3.2,s,3.2,d%2?h:u,_*(n/2-1.6),0,g);V(o,n,3.2,3.2,d%2?u:h,0,s/2-1.6,g),V(o,16,1.1,1.6,Rt(d%2?16761405:16773836,1.6),0,s/2-3.6,g);for(const _ of[-1,1])V(o,1.2,7,1.2,Rt(r.alarm?16722458:16742938,1.5),_*(n/2-3.4),8,g-12)}return yn(o)}_zone(t){return t}_buildHullSpine(){const t=new it,e=et(7173246,{metalness:.5,roughness:.48,doubleSide:!0}),n=et(4541268,{metalness:.5,roughness:.52,doubleSide:!0}),s=et(9278364,{metalness:.52,roughness:.42}),r=(c,h,u,f)=>{const d=Math.abs(f-u),g=(u+f)/2;V(t,c,3,d,e,0,h/2,g),V(t,c,3,d,n,0,-h/2,g),V(t,3,h,d,e,-c/2,0,g),V(t,3,h,d,e,c/2,0,g);const _=Math.floor(d/92);for(let m=0;m<=_;m++){const p=u+(f-u)*m/_;for(const x of[-1,1])V(t,4.5,h+7,5,m%2?n:s,x*(c/2+1),0,p);V(t,c+7,4.5,5,m%2?s:n,0,h/2+1,p),V(t,c+7,4.5,5,m%2?n:s,0,-h/2-1,p)}for(const m of[-1,1]){V(t,1.1,1.1,d,Rt(16742938,1.25),m*(c/2+1.8),h*.22,g),V(t,1.1,1.1,d,Rt(16761405,1),m*(c/2+1.8),-h*.26,g);const p=Math.floor(d/64);for(let x=0;x<p;x++)V(t,1.2,2.6,7,Rt(16773836,1.15),m*(c/2+1.8),h*.36,u-40-x*64)}V(t,7,13,d*.92,n,0,h/2+8,g),V(t,1.4,1.4,d*.92,Rt(16722458,1.5),0,h/2+15,g)},o=new se(new je(143,72,230,28,1,!0),et(3554373,{metalness:.45,roughness:.6,doubleSide:!0}));o.rotation.x=Math.PI/2,o.position.z=-2065,t.add(o);for(let c=0;c<4;c++){const h=143-c*23;dt(t,new Te(h,2.2,5,36),c%2?n:s,0,0,-1962-c*62),dt(t,new Te(h-3,1.1,4,36),Rt(c%2?16761405:16742938,1.3),0,0,-1992-c*62)}r(130,82,-1952,-2548),r(150,96,-2612,-3092);const a=(c,h,u,f)=>{const d=Math.abs(f-u),g=new se(new je(h,c,d,18,1,!0),e);g.rotation.x=Math.PI/2,g.position.z=(u+f)/2,t.add(g);for(const _ of[u,f])dt(t,new Te((_===u?c:h)+1.5,2.6,5,24),s,0,0,_)};a(46,58,-2528,-2640),a(66,96,-3060,-3160),dt(t,new Te(114,5,6,36),s,be.x,be.y,be.z),dt(t,new Te(114,3,5,36),n,be.x,be.y,be.z).rotation.x=Math.PI/2,a(58,34,-3260,-3360),a(34,30,-3340,-3820);const l=new se(new je(44,30,70,18,1,!0),n);return l.rotation.x=Math.PI/2,l.position.z=-3855,t.add(l),dt(t,new Te(44,3.4,5,24),Rt(16742938,1.4),0,0,-3890),yn(t)}_buildInterior(){this.interiorGroup=new it,this.scene.add(this.interiorGroup),this.interiorGroup.add(this._zone(this._hallSet(-1980,-2520,112,64,{guide:16761405}))),this.interiorGroup.add(this._zone(this._tunnelSet(-2520,-2640,34))),this.interiorGroup.add(this._zone(this._hallSet(-2640,-3060,132,78,{wall:3356995,guide:3520255}))),this.interiorGroup.add(this._zone(this._tunnelSet(-3310,-3800,23,{alarm:!0}))),this.interiorGroup.add(this._buildHullSpine());const t=new it;for(const l of[-25,0,25]){for(const c of[-1,1])V(t,1,.6,500,Rt(16742938,1.5),l+c*3.4,-30.4,-2250);for(let c=0;c<16;c++)V(t,8.5,.5,1.6,et(2303791,{metalness:.5,roughness:.5}),l,-30.5,-2020-c*31)}for(let l=0;l<6;l++){const c=-2080-l*84;V(t,104,3.4,4.5,et(5660006,{metalness:.5,roughness:.45}),0,27,c),V(t,7,5,6,et(3817287,{metalness:.5,roughness:.45}),l%2?-18:18,23.5,c),V(t,2.2,2.2,2.2,Rt(16761405,1.6),l%2?-18:18,20.4,c)}this.interiorGroup.add(this._zone(yn(t))),this.parkedFighters=[];for(const l of[-1,1])for(let c=0;c<6;c++){const h=this._pickZako(c+(l>0?6:0)).clone();h.scale.setScalar(3.9),h.position.set(l*40,-23,-2075-c*82),h.rotation.y=l*.16,this.interiorGroup.add(this._zone(h)),this.parkedFighters.push(h)}this.fuelTanks=[];for(const[l,c]of[[-48,-2140],[48,-2300],[-48,-2440]]){const h=new it,u=dt(h,new je(6.5,6.5,17,12),et(9278364,{metalness:.5,roughness:.4}));u.rotation.x=Math.PI/2,dt(h,new Te(6.6,.9,5,16),Rt(16722458,1.5),0,0,4),dt(h,new Te(6.6,.9,5,16),et(3817287,{metalness:.5,roughness:.45}),0,0,-4),V(h,9,2.4,12,et(3817287,{metalness:.5,roughness:.45}),0,-7.6,0);const f=this._coloredMerge(h);f.position.set(l,-21,c),this.interiorGroup.add(this._zone(f)),this.fuelTanks.push(f)}this.innerDoor={z:vi,broken:!1,plates:[]};const e=new it;e.position.set(0,0,vi);const n=et(5660006,{metalness:.5,roughness:.45});V(e,150,26,5,n,0,43,0),V(e,150,26,5,n,0,-43,0),V(e,42,62,5,n,-54,0,0),V(e,42,62,5,n,54,0,0),V(e,70,3.4,6,et(2303791,{metalness:.5,roughness:.5}),0,31.5,0),V(e,70,3.4,6,et(2303791,{metalness:.5,roughness:.5}),0,-31.5,0);for(const l of[-1,1])V(e,3.4,62,6,et(2303791,{metalness:.5,roughness:.5}),l*34.5,0,0),V(e,1.4,58,1.4,Rt(16722458,1.8),l*32.6,0,3.4);V(e,66,1.4,1.4,Rt(16722458,1.8),0,29.6,3.4),V(e,66,1.4,1.4,Rt(16722458,1.8),0,-29.6,3.4);for(const[l,c]of[[-16.5,15],[16.5,15],[-16.5,-15],[16.5,-15]]){const h=new it;V(h,32,29,3.6,et(7633797,{metalness:.5,roughness:.42}),0,0,0),V(h,26,3.2,1.4,et(3817287,{metalness:.5,roughness:.45}),0,8,2.2),V(h,26,3.2,1.4,et(3817287,{metalness:.5,roughness:.45}),0,-8,2.2),V(h,3.2,22,1.4,Rt(16761405,1.4),l>0?-13:13,0,2.2),dt(h,new je(4.6,4.6,2.2,10),et(5660006,{metalness:.55,roughness:.4}),l>0?-9:9,c>0?-8:8,2.4).rotation.x=Math.PI/2,dt(h,new pn(2.6,10),Rt(16722458,1.9),l>0?-9:9,c>0?-8:8,3.6);const u=this._coloredMerge(h);u.position.set(l,c,0),e.add(u),this.innerDoor.plates.push({plate:u,home:u.position.clone()})}this.innerDoor.group=e,this.interiorGroup.add(this._zone(e));const s=new it;for(const l of[-1,1]){V(s,17,2.2,380,et(2303791,{metalness:.5,roughness:.55}),l*44,-26,-2850),V(s,15,.8,380,et(3817287,{metalness:.4,roughness:.7}),l*44,-24.6,-2850);for(const c of[-1,1])V(s,1,1,380,Rt(3520255,1.3),l*44+c*8.2,-24.2,-2850);for(let c=0;c<12;c++)V(s,15,.5,2.2,et(5660006,{metalness:.5,roughness:.45}),l*44,-24.1,-2670-c*33);ye(s,2,2,380,8,et(5660006,{metalness:.5,roughness:.45}),l*62,14,-2850,Math.PI/2),ye(s,1.3,1.3,380,8,Rt(16742938,.9),l*62,9,-2850,Math.PI/2)}for(let l=0;l<6;l++){const c=-2690-l*68;V(s,124,3.6,4.5,et(5660006,{metalness:.5,roughness:.45}),0,33,c),V(s,8,5.5,6.5,et(3817287,{metalness:.5,roughness:.45}),l%2?-30:30,29,c),V(s,2.4,2.4,2.4,Rt(3531007,1.6),l%2?-30:30,25.8,c)}this.interiorGroup.add(this._zone(yn(s))),this.factoryMovers=[];for(const l of[-1,1])for(let c=0;c<6;c++){const h=new it,u=this._pickZako(c*2+(l>0?7:0)).clone();u.scale.setScalar(2.7),u.position.y=3.2,h.add(u);for(const[d,g]of[[-6,-6],[6,-6],[-6,6],[6,6]])V(h,.7,11,.7,et(16761405,{metalness:.4,roughness:.5}),d,0,g);V(h,13,.7,.7,et(16761405,{metalness:.4,roughness:.5}),0,5.4,-6),V(h,13,.7,.7,et(16761405,{metalness:.4,roughness:.5}),0,5.4,6),V(h,10,1.6,10,et(3817287,{metalness:.5,roughness:.45}),0,-5.2,0);const f=yn(h);f.position.set(l*44,-18.5,-2680-c*63),this.interiorGroup.add(this._zone(f)),this.factoryMovers.push({unit:f,side:l,offset:c*63+(l>0?31:0)})}this.robotArms=[];for(const l of[-1,1])for(let c=0;c<3;c++){const h=new it;h.position.set(l*58,-30,-2730-c*120),ye(h,5.5,7,7,10,et(5660006,{metalness:.5,roughness:.45}),0,3.5,0),dt(h,new Te(6.2,.8,5,16),Rt(16761405,1.4),0,7.2,0).rotation.x=Math.PI/2;const u=new it;u.position.y=7.5,h.add(u),V(u,4.6,17,4.6,et(9278364,{metalness:.5,roughness:.42}),0,8.5,0),V(u,1.2,13,1.2,Rt(16742938,1.3),-l*2.6,8.5,0);const f=new it;f.position.y=17,u.add(f),dt(f,new Ze(3.1,10,8),et(3817287,{metalness:.55,roughness:.4})),V(f,3.4,15,3.4,et(7633797,{metalness:.5,roughness:.42}),0,7.5,0);const d=new it;d.position.y=15.5,f.add(d),Re(d,1.5,4.2,8,et(2303791,{metalness:.55,roughness:.4}),0,1.6,0),dt(d,new Ce(.85,0),Rt(10217727,2.2),0,4.1,0),u.rotation.z=l*.55,f.rotation.z=-l*1.15,this.interiorGroup.add(this._zone(h)),this.robotArms.push({base:h,shoulder:u,elbow:f,tip:d,side:l,phase:c*1.7+(l>0?.8:0)})}this.hangingHulls=[];for(let l=0;l<3;l++){const c=new it,h=this._pickZako(l*4+2).clone();h.scale.setScalar(3.1),c.add(h),V(c,.6,15,.6,et(2303791,{metalness:.5,roughness:.5}),-4,11,0),V(c,.6,15,.6,et(2303791,{metalness:.5,roughness:.5}),4,11,0),V(c,11,2.2,7,et(5660006,{metalness:.5,roughness:.45}),0,19,0);const u=yn(c);u.position.set(l%2?20:-20,12,-2740-l*110),this.interiorGroup.add(this._zone(u)),this.hangingHulls.push({unit:u,offset:l*110})}this.factoryNodes=[];for(const[l,c,h]of[[-60,2,-2760],[60,2,-2880],[-60,2,-2980]]){const u=new it;u.position.set(l,c,h),ye(u,5,6,13,10,et(9278364,{metalness:.5,roughness:.4}),0,0,0),dt(u,new Te(5.4,.9,5,16),Rt(3531007,1.7),0,3,0).rotation.x=Math.PI/2,dt(u,new Ce(2.4,0),Rt(3531007,2),0,8.6,0),this.interiorGroup.add(this._zone(u)),this.factoryNodes.push(u)}const r=new it,o=new se(new Ze(112,22,16),et(3554373,{metalness:.45,roughness:.6,doubleSide:!0}));o.position.copy(be),r.add(o);const a=Ln(31337);for(let l=0;l<26;l++){const c=a()*Math.PI*2,h=.5+a()*2.1,u=_t(Math.sin(h)*Math.cos(c),Math.cos(h),Math.sin(h)*Math.sin(c));if(Math.abs(u.z)>.82)continue;const f=be.clone().addScaledVector(u,100);V(r,7,7,34,et(5660006,{metalness:.5,roughness:.45}),f.x,f.y,f.z).lookAt(be),V(r,1.4,1.4,30,Rt(16742938,1.4),f.x*.97,f.y*.97,be.z+(f.z-be.z)*.97).lookAt(be)}for(let l=0;l<3;l++)dt(r,new Te(104-l*6,1.6,5,36),et(2303791,{metalness:.5,roughness:.5}),be.x,be.y,be.z).rotation.set(l*.7,l*1.1,0);this.interiorGroup.add(this._zone(yn(r))),this.coreGroup=new it,this.coreGroup.position.copy(be),this.coreMesh=dt(this.coreGroup,new Ei(15,1),Rt(16738842,2.1)),dt(this.coreGroup,new Ei(9.5,1),Rt(16765501,2.4)),this.coreRings=[];for(let l=0;l<3;l++){const c=new it;c.rotation.set(l*1.05,l*.7,0),dt(c,new Te(24+l*4,2.6,6,28),et(7633797,{metalness:.55,roughness:.35}));for(let h=0;h<6;h++){const u=h/6*Math.PI*2;V(c,5,8.5,3.4,et(3817287,{metalness:.55,roughness:.4}),Math.cos(u)*(24+l*4),Math.sin(u)*(24+l*4),0,0,0,u+Math.PI/2),V(c,2,2,2,Rt(16722458,1.8),Math.cos(u+.5)*(24+l*4),Math.sin(u+.5)*(24+l*4),0)}this.coreGroup.add(c),this.coreRings.push({ring:c,speed:(l%2?-1:1)*(.55+l*.22),axis:l})}ye(this.coreGroup,3.4,5.5,78,8,et(3817287,{metalness:.55,roughness:.4}),0,62,0),ye(this.coreGroup,5.5,3.4,78,8,et(3817287,{metalness:.55,roughness:.4}),0,-62,0),this.interiorGroup.add(this._zone(this.coreGroup)),this.coolingUnits=[];for(let l=0;l<4;l++){const c=l/4*Math.PI*2+.4,h=new it,u=dt(h,new je(8,10,26,10),et(9278364,{metalness:.5,roughness:.4}));u.rotation.x=Math.PI/2,dt(h,new Te(9.5,1.4,5,16),Rt(3520255,1.6),0,0,8),dt(h,new pn(6.4,12),Rt(3531007,1.9),0,0,13.2);for(let d=0;d<5;d++)V(h,1.6,15,18,et(5660006,{metalness:.5,roughness:.45}),Math.cos(d/5*6.28)*11,Math.sin(d/5*6.28)*11,0,0,0,d/5*6.28);const f=this._coloredMerge(h);f.position.set(Math.cos(c)*78,Math.sin(c)*62,be.z+(l%2?34:-34)),f.lookAt(be.x,be.y,f.position.z+100),this.interiorGroup.add(this._zone(f)),this.coolingUnits.push(f)}}_buildEffects(){this.pMax=2600,this.pHead=0,this.pPos=new Float32Array(2600*3),this.pCol=new Float32Array(2600*3),this.pVel=new Float32Array(2600*3),this.pLife=new Float32Array(2600),this.pMaxLife=new Float32Array(2600),this.pBaseCol=new Float32Array(2600*3);const e=new Se;e.setAttribute("position",new xe(this.pPos,3)),e.setAttribute("color",new xe(this.pCol,3)),this.particles=new Mc(e,new Da({size:2.6,vertexColors:!0,transparent:!0,opacity:.95,blending:cn,depthWrite:!1})),this.particles.frustumCulled=!1,this.scene.add(this.particles);for(let s=0;s<2600;s++)this.pPos[s*3+2]=99999;this.beams=[];const n=new je(1,1,1,6,1,!0);n.translate(0,.5,0);for(let s=0;s<56;s++){const r=new se(n,new hn({color:16777215,transparent:!0,opacity:0,blending:cn,depthWrite:!1,fog:!1}));r.visible=!1,r.frustumCulled=!1,this.scene.add(r),this.beams.push({mesh:r,life:0,maxLife:1})}this.flashes=[];for(let s=0;s<24;s++){const r=new se(new Ze(1,14,10),new hn({color:16761405,transparent:!0,opacity:0,blending:cn,depthWrite:!1,fog:!1}));r.visible=!1,this.scene.add(r),this.flashes.push({mesh:r,life:0,maxLife:1,scale:1})}this.bulletPool=[];for(let s=0;s<70;s++){const r=new se(new Ze(.85,8,6),new hn({color:16734762,fog:!1}));r.visible=!1,this.scene.add(r);const o=new se(new Ze(1.7,8,6),new hn({color:16722458,transparent:!0,opacity:.3,blending:cn,depthWrite:!1,fog:!1}));r.add(o),this.bulletPool.push(r)}}_buildPlayerAndWingmen(){const t=yn(Dc());this.playerShip=t,this.playerShip.visible=!1,this.rig.add(this.playerShip),this.engineFlames=[];for(const n of[-1.35,0,1.35]){const s=new se(new Xn(.2,1.7,8),new hn({color:3531007,transparent:!0,opacity:.4,blending:cn,depthWrite:!1,fog:!1}));s.position.set(n*.9,-3.3,-6.6),s.rotation.x=Math.PI/2,s.visible=!1,this.rig.add(s),this.engineFlames.push(s)}this.wingmen=[];const e=[[-16,3,-26],[16,3,-26],[-30,8,-48],[30,8,-48],[0,13,-62]];for(const[n,s,r]of e){const o=this._coloredMerge(Dc());o.scale.setScalar(1.6),o.userData.offset=_t(n,s,r),this.scene.add(o),this.wingmen.push(o)}}explosion(t,e=1,n=16752701){const s=new Jt(n),r=Math.round(26*e);for(let a=0;a<r;a++){const l=this.pHead;this.pHead=(this.pHead+1)%this.pMax;const c=this.rand()*Math.PI*2,h=Math.acos(2*this.rand()-1),u=(9+this.rand()*30)*e;this.pPos.set([t.x,t.y,t.z],l*3),this.pVel.set([u*Math.sin(h)*Math.cos(c),u*Math.cos(h),u*Math.sin(h)*Math.sin(c)],l*3);const f=this.rand();this.pBaseCol.set([Ue(1,s.r,f),Ue(.92,s.g,f),Ue(.75,s.b,f)],l*3),this.pLife[l]=this.pMaxLife[l]=.5+this.rand()*.9}const o=this.flashes.find(a=>a.life<=0)||this.flashes[0];o.mesh.position.copy(t),o.mesh.material.color.set(n),o.life=o.maxLife=.34,o.scale=7*e,o.mesh.visible=!0}beam(t,e,n=3531007,s=.32,r=.12){const o=this.beams.find(c=>c.life<=0)||this.beams[0],a=e.clone().sub(t),l=a.length();o.mesh.position.copy(t),o.mesh.quaternion.setFromUnitVectors(_t(0,1,0),a.normalize()),o.mesh.scale.set(s,l,s),o.mesh.material.color.set(n),o.mesh.material.opacity=.9,o.life=o.maxLife=r,o.mesh.visible=!0}_updateEffects(t){for(let e=0;e<this.pMax;e++){if(this.pLife[e]<=0)continue;if(this.pLife[e]-=t,this.pLife[e]<=0){this.pPos[e*3+2]=99999,this.pCol.set([0,0,0],e*3);continue}const n=Math.max(0,1-t*1.6);this.pVel[e*3]*=n,this.pVel[e*3+1]*=n,this.pVel[e*3+2]*=n,this.pPos[e*3]+=this.pVel[e*3]*t,this.pPos[e*3+1]+=this.pVel[e*3+1]*t,this.pPos[e*3+2]+=this.pVel[e*3+2]*t;const s=this.pLife[e]/this.pMaxLife[e];this.pCol.set([this.pBaseCol[e*3]*s,this.pBaseCol[e*3+1]*s,this.pBaseCol[e*3+2]*s],e*3)}this.particles.geometry.attributes.position.needsUpdate=!0,this.particles.geometry.attributes.color.needsUpdate=!0;for(const e of this.beams)e.life<=0||(e.life-=t,e.mesh.material.opacity=.9*Math.max(0,e.life/e.maxLife),e.life<=0&&(e.mesh.visible=!1));for(const e of this.flashes){if(e.life<=0)continue;e.life-=t;const n=1-Math.max(0,e.life/e.maxLife),s=e.scale*(.35+n*1.15);e.mesh.scale.setScalar(s),e.mesh.material.opacity=.75*(1-n),e.life<=0&&(e.mesh.visible=!1)}}addTarget(t){const e=Object.assign({obj:null,radius:4,hp:30,maxHp:30,score:300,kind:"enemy",alive:!0,fireTimer:2+this.rand()*3,canFire:!1,update:null,onDestroy:null,fixedPos:null,invulnerable:!1},t);return e.maxHp=e.hp,this.targets.push(e),e}targetPos(t,e=new L){return t.fixedPos?e.copy(t.fixedPos):t.obj.getWorldPosition(e)}damageTarget(t,e,n=!0){var r,o,a,l,c,h,u;if(!t.alive||t.invulnerable)return!1;t.hp-=e;const s=this.targetPos(t);return this.explosion(s,.35,16765501),n&&((o=(r=this.hooks).sfx)==null||o.call(r,"hit")),t.hp<=0?(t.alive=!1,this.kills++,this.score+=t.score,n&&(this.crewScores[0]+=t.score),this.explosion(s,t.explodeScale||1.4,16742938),(l=(a=this.hooks).sfx)==null||l.call(a,"explosion",t.explodeScale||1),(h=(c=this.hooks).onPopup)==null||h.call(c,`+${t.score}`,s,"#ffd166"),t.obj&&t.hideOnDestroy!==!1&&(t.obj.visible=!1,t.obj.userData.destroyed=!0),(u=t.onDestroy)==null||u.call(t,t),!0):!1}_pickZako(t){const e=t??this._zakoSeq++,n=(e%5+5)%5,s=((e*2+Math.floor(e/5))%3+3)%3;return this.zakoTemplates[n*3+s]}spawnFormation(t,e={}){const n=e.mode||"approach",s=new it;this.scene.add(s),(this.spawned||(this.spawned=[])).push(s);const r=[],o=n==="cross"?[[0,0,66],[15,6,33],[-15,6,33],[30,12,0],[-30,12,0],[45,18,-33],[-45,18,-33],[8,-13,50],[-8,-13,50]]:[[0,0,0],[-30,8,-24],[30,8,-24],[-60,16,-48],[60,16,-48],[0,-18,-36],[-90,24,-72],[90,24,-72],[0,26,-60]];for(let l=0;l<t;l++){const c=this._pickZako().clone();c.scale.setScalar(e.scale||5.2),s.add(c);const h=this.addTarget({obj:c,radius:14.5,hp:e.hp||26,score:400,kind:"fighter",canFire:!0,explodeScale:1.1});r.push({ship:c,target:h,offset:_t(...o[l%o.length])})}const a={group:s,members:r,age:0,dur:e.dur||26,mode:n,lateral:e.lateral??(this.rand()-.5)*70,vertical:e.vertical??(this.rand()-.5)*36,phase:this.rand()*10,dir:e.dir??(this.rand()<.5?-1:1)};return a.update=l=>{a.age+=l;const c=a.age;let h,u,f;if(n==="cross"){const _=An(c/15,0,1),m=a.dir*Ue(-235,235,_),p=178+Math.sin(_*Math.PI)*-32;if(h=this.playerPos.clone().addScaledVector(this.forward,p).addScaledVector(this.right,m).addScaledVector(this.up,a.vertical+Math.sin(c*.5+a.phase)*9),u=this.right.clone().multiplyScalar(a.dir).addScaledVector(this.forward,-.12).normalize(),f=a.dir*.32+Math.sin(c*.8+a.phase)*.12,c>15+1.5){for(const x of r)x.target.alive&&(x.target.alive=!1);return s.visible=!1,!1}}else{const _=c%19,m=Math.floor(c/19);let p;if(_<9){const v=_/9;p=Ue(m===0?640:430,128,1-Math.pow(1-v,1.7))}else _<15?p=Ue(128,92,(_-9)/6):p=Ue(92,-190,(_-15)/4);c>a.dur&&(p+=(c-a.dur)*150);const x=Math.sin(c*.42+a.phase)*22,S=_>=15?a.dir*Hn(15,17.5,_)*85:0;if(h=this.playerPos.clone().addScaledVector(this.forward,p).addScaledVector(this.right,a.lateral+x+S).addScaledVector(this.up,a.vertical+Math.cos(c*.34+a.phase)*10),u=this.forward.clone().negate().addScaledVector(this.right,Math.cos(c*.42+a.phase)*.16).normalize(),f=An(-Math.cos(c*.42+a.phase)*.55,-.7,.7),c>a.dur+3.5){for(const v of r)v.target.alive&&(v.target.alive=!1);return s.visible=!1,!1}}s.position.clone(),a.snapped?s.position.lerp(h,Math.min(1,l*2.6)):(s.position.copy(h),a.snapped=!0);const d=s.position.clone().add(u);s.lookAt(d),s.rotateZ(f);for(const g of r)g.ship.position.copy(g.offset),g.ship.rotation.z=Math.sin(c*1.4+g.offset.x)*.22,g.ship.rotation.y=0;return!0},this.updaters.push(a.update),a}spawnDrones(t,e=[8]){const n=[];for(let s=0;s<t;s++){const r=this.droneTemplates[(s+this._zakoSeq)%3].clone();r.scale.setScalar(3.4),this.scene.add(r),(this.spawned||(this.spawned=[])).push(r);const o=this.addTarget({obj:r,radius:5.6,hp:20,score:300,kind:"drone",canFire:!0,explodeScale:.8}),a={ship:r,target:o,age:-s*.55,lat:(this.rand()-.5)*46,ver:(this.rand()-.5)*30,phase:this.rand()*10};a.update=l=>{if(!o.alive)return!1;if(a.age+=l,a.age<0)return r.visible=!1,!0;r.visible=!0,r.userData.destroyed=!1;const c=a.age%11/11,h=a.age<11?420:230;let u=c<.6?Ue(h,-40,c/.6):Ue(-40,230,(c-.6)/.4);a.age>40&&(u+=(a.age-40)*160),r.scale.setScalar(3.4*Math.min(1,a.age/1.2));const f=this.playerPos.clone().addScaledVector(this.forward,u).addScaledVector(this.right,a.lat+Math.sin(a.age*1.6+a.phase)*12).addScaledVector(this.up,a.ver+Math.cos(a.age*1.3+a.phase)*8);return a.snapped?r.position.lerp(f,Math.min(1,l*3)):(r.position.copy(f),a.snapped=!0),r.lookAt(this.playerPos),r.rotateZ(Math.sin(a.age*2.2+a.phase)*.7),a.age<43},n.push(a),this.updaters.push(a.update)}return n}spawnTunnelObstacles(t,e={}){for(const n of t){const r=(this.rand()<.5?-1:1)*(7+this.rand()*8),o=(this.rand()-.5)*16,a=new it;a.position.set(r,o,n);const l=6+this.rand()*4;V(a,l,l*.8,l*1.3,et(7633797,{metalness:.5,roughness:.45}),0,0,0),V(a,l+.4,1.1,l*1.3+.4,Rt(16742938,1.3),0,l*.28,0),V(a,l*.6,l*.5,1.2,et(3817287,{metalness:.5,roughness:.45}),0,0,l*.68),this.scene.add(a),(this.spawned||(this.spawned=[])).push(a);const c=this.addTarget({obj:a,radius:l*.85,hp:36,score:350,kind:"obstacle",explodeScale:1.2});c.collide={lat:r,ver:o,z:n,r:l*.75,hit:!1},this.colliders.push(c)}}spawnDebris(t){for(const e of t){const n=(this.rand()-.5)*26,s=(this.rand()-.5)*22,r=new se(new Ei(3.4+this.rand()*2.6,0),et(6975608,{roughness:.9}));r.position.set(n,s,e),r.rotation.set(this.rand()*3,this.rand()*3,0),this.scene.add(r),(this.spawned||(this.spawned=[])).push(r);const o=this.addTarget({obj:r,radius:5.4,hp:26,score:300,kind:"debris",explodeScale:1});o.collide={lat:n,ver:s,z:e,r:4.6,hit:!1},this.colliders.push(o);const a=(this.rand()-.5)*1.6;this.updaters.push(l=>o.alive?(r.rotation.x+=a*l,r.rotation.y+=a*.7*l,!0):!1)}}start(t=0,e=0){this.mode="playing",this.time=this.cutStartTime[t]+e,this.cutIndex=-1,this.score=0,this.hull=100,this.plasma=0,this.kills=0,this.shots=0,this.hits=0,this.crewScores=[0,0,0,0,0,0];for(const n of this.spawned||[])this.scene.remove(n);for(const n of this.bullets||[])n.mesh.visible=!1;this.spawned=[],this.targets=[],this.bullets=[],this.updaters=[],this.colliders=[],this.spawnQueue=[],this.shieldGensAlive=2,this.coreHp=900,this.coolingAlive=4,this.finaleStarted=!1,this.finaleDread.visible=!0,this._smoothLook=null,this._smoothLookDir=null,this._frameRight=null,this._shakeOff={x:0,y:0},this._wingSnap=!0,this._setupStaticTargets(),this._enterCut(this._uAtTime(this.time).cut,!0)}_setupStaticTargets(){this.mediumCarrierParts.forEach(({node:t,meta:e,scale:n})=>{t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:e.radius*n,hp:e.hp,score:e.score,kind:e.kind,canFire:e.canFire,explodeScale:e.explodeScale,cutGate:3,onDestroy:s=>{const r=this.targetPos(s);setTimeout(()=>this.explosion(r,e.explodeScale*.8,5593955),130)}})}),this.dreadTurretObjs.forEach(t=>{t.visible=!0,this.addTarget({obj:t,radius:44,hp:60,score:700,kind:"turret",canFire:!0,explodeScale:2.2,cutGate:4})}),this.shieldGenObjs.forEach(t=>{t.visible=!0,this.addTarget({obj:t,radius:96,hp:320,score:3e3,kind:"shieldGen",explodeScale:4.2,cutGate:4,hideOnDestroy:!1,onDestroy:()=>{var e,n,s,r;this.shieldGensAlive--,t.visible=!1,this.shieldGensAlive<=0&&(this.shieldBubble.visible=!1,this.bayBarrier.visible=!1,this.explosion(Wo,9,16742938),(n=(e=this.hooks).onCue)==null||n.call(e,"slice_shield_down"),(r=(s=this.hooks).onBanner)==null||r.call(s,"LAUNCH BAY EXPOSED","発進口シールド消滅 — 発進の流れに逆らって突入せよ"),this.score+=2e3)}})}),this.shieldBubble.visible=!0,this.bayBarrier.visible=!0;for(const t of this.parkedFighters)t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:8,hp:30,score:450,kind:"parked",explodeScale:1.3,cutGate:6});for(const t of this.fuelTanks)t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:8.5,hp:45,score:900,kind:"fuelTank",explodeScale:2.6,cutGate:6,onDestroy:()=>{this.shake=Math.max(this.shake,.5)}});this.innerDoor.broken=!1,this._doorRescue=!1;for(const{plate:t,home:e}of this.innerDoor.plates)t.visible=!0,t.position.copy(e),t.rotation.set(0,0,0);this.doorTarget=this.addTarget({obj:this.innerDoor.group,fixedPos:_t(0,0,vi),radius:30,hp:300,score:2500,kind:"innerDoor",explodeScale:3.4,cutGate:6,hideOnDestroy:!1,onDestroy:()=>this._breakInnerDoor()});for(const{unit:t}of this.factoryMovers)t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:8.5,hp:42,score:600,kind:"factoryUnit",explodeScale:1.4,cutGate:8});for(const t of this.robotArms)t.base.visible=!0,t.base.userData.destroyed=!1,this.addTarget({obj:t.base,radius:8,hp:75,score:800,kind:"robotArm",explodeScale:1.7,cutGate:8});for(const t of this.factoryNodes)t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:8,hp:55,score:1e3,kind:"factoryNode",explodeScale:2,cutGate:8});this.coolingUnits.forEach(t=>{t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:10,hp:85,score:1200,kind:"cooling",explodeScale:1.8,cutGate:9,onDestroy:()=>{this.coolingAlive--}})}),this.coreTarget=this.addTarget({obj:this.coreGroup,fixedPos:be.clone(),radius:17,hp:900,score:1e4,kind:"core",explodeScale:4,cutGate:9,hideOnDestroy:!1,onDestroy:()=>{var t,e;this.coreHp=0,this.explosion(be,6,16765501),this.shake=Math.max(this.shake,1.2),(e=(t=this.hooks).sfx)==null||e.call(t,"explosion",3)}})}_breakInnerDoor(){var e,n,s,r,o,a;if(this.innerDoor.broken)return;this.innerDoor.broken=!0;const t=_t(0,0,vi);this.explosion(t,4.5,16765501),this.explosion(t.clone().add(_t(-18,12,4)),2.6,16742938),this.explosion(t.clone().add(_t(18,-12,4)),2.6,16742938),this.shake=Math.max(this.shake,.85),(n=(e=this.hooks).sfx)==null||n.call(e,"explosion",2.6),(r=(s=this.hooks).onCue)==null||r.call(s,"slice_hatch_down"),(a=(o=this.hooks).onBanner)==null||a.call(o,"HATCH BREACHED",this._doorRescue?"味方の集中砲火でハッチ破壊 — 工場へ進め":"内部ハッチ破壊 — 船内工場へ進め");for(const{plate:l,home:c}of this.innerDoor.plates){const h=_t(Math.sign(c.x)*(16+this.rand()*12),Math.sign(c.y)*(10+this.rand()*10),-26-this.rand()*18),u=_t((this.rand()-.5)*3.2,(this.rand()-.5)*3.2,(this.rand()-.5)*2);let f=0;this.updaters.push(d=>(f+=d,l.position.addScaledVector(h,d),l.rotation.x+=u.x*d,l.rotation.y+=u.y*d,l.rotation.z+=u.z*d,f>1.6?(l.visible=!1,!1):!0))}}_schedule(t,e){this.spawnQueue.push({at:t,fn:e,done:!1})}_enterCut(t,e=!1){var o,a,l,c,h,u;this.cutIndex=t;const n=He[t];(a=(o=this.hooks).onBanner)==null||a.call(o,n.en,n.jp),(c=(l=this.hooks).onCue)==null||c.call(l,n.cue),(u=(h=this.hooks).onBgm)==null||u.call(h,n.bgm);const s=this.cutStartTime[t],r=(f,d)=>this._schedule(s+f,d);if(t===1&&r(6,()=>this.spawnFormation(6,{mode:"cross",vertical:16})),t===2&&(r(.5,()=>this.spawnFormation(7,{mode:"approach",dur:24})),r(6.5,()=>this.spawnFormation(6,{mode:"cross",vertical:-12}))),t===3&&(r(1.5,()=>this.spawnFormation(6,{mode:"cross",vertical:20})),r(9,()=>this.spawnFormation(6,{mode:"approach",dur:16,lateral:36,scale:3}))),t===4&&(r(1,()=>this.spawnFormation(7,{mode:"approach",dur:22})),r(10,()=>this.spawnFormation(5,{mode:"cross",vertical:30}))),t===5&&(r(.5,()=>this.spawnFormation(5,{mode:"approach",dur:10,lateral:30,vertical:14})),this.shieldGensAlive>0&&r(.9,()=>{for(const f of this.targets.filter(d=>d.kind==="shieldGen"&&d.alive)){const d=this.targetPos(f);this.beam(d.clone().add(_t(-420,190,320)),d,3531007,2.2,.5),this.damageTarget(f,9999,!1)}})),t===6&&r(1.5,()=>this.spawnDrones(6,[6,7])),t===8&&(r(1,()=>this.spawnDrones(8,[8,9])),this.spawnTunnelObstacles([-2760,-2900],{factory:!0})),t===10&&(this.spawnDebris([-3400,-3500,-3580,-3660,-3730]),this.spawnTunnelObstacles([-3440,-3620])),t===11&&!this.finaleStarted&&(this.finaleStarted=!0,this._finaleExplosion()),e)for(const f of this.spawnQueue)!f.done&&f.at<=this.time+.01&&(f.done=!0,f.fn())}_finaleExplosion(){const t=this.finaleDread.position.clone();let e=0;const n=setInterval(()=>{var r,o;if(this.mode!=="playing"){clearInterval(n);return}const s=t.clone().add(_t((this.rand()-.5)*1900,(this.rand()-.5)*1900,(this.rand()-.5)*420));if(this.explosion(s,9+this.rand()*9,this.rand()<.4?16765501:16742938),e%3===0&&((o=(r=this.hooks).sfx)==null||o.call(r,"explosion",2.4)),++e>26){clearInterval(n),this.explosion(t,46,16773836),this.shake=Math.max(this.shake,.9),this.finaleDread.visible=!1;for(let a=0;a<40;a++){const l=new se(new Ei(2+this.rand()*7,0),et(5660006,{roughness:.8}));l.position.copy(t).add(_t((this.rand()-.5)*1700,(this.rand()-.5)*1700,(this.rand()-.5)*520)),l.userData.vel=_t((this.rand()-.5)*14,(this.rand()-.5)*14,(this.rand()-.5)*8),this.scene.add(l),(this.spawned||(this.spawned=[])).push(l),this.updaters.push(c=>(l.position.addScaledVector(l.userData.vel,c),l.rotation.x+=c*.4,l.rotation.y+=c*.3,this.mode==="playing"))}}},260)}resize(){const t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}_loop(t){this._raf=requestAnimationFrame(n=>this._loop(n));let e=Math.max(0,Math.min(.05,(t-this._last)/1e3));if(this._last=t,this.mode==="playing"){const n=Math.max(1,Math.round(this.speedMul));for(let s=0;s<n&&this.mode==="playing";s++)this._update(e*this.speedMul/n)}else this.mode==="attract"?(this._updateAttract(e),this._updateEffects(e),this._updateFleetBattle(e,!0)):this._updateEffects(e);this.renderer.render(this.scene,this.camera)}_updateAttract(t){const e=performance.now()/1e3,n=e*.07;this.rig.position.set(Math.sin(n)*2100,520+Math.sin(e*.11)*180,xi.z+Math.cos(n)*2100);const s=new ne().lookAt(this.rig.position,_t(xi.x,xi.y+20,xi.z),_t(0,1,0));this.rig.quaternion.setFromRotationMatrix(s),this.camera.rotation.set(0,0,0),this.playerPos=this.rig.position.clone(),this.forward=_t(0,0,-1),this.right=_t(1,0,0),this.up=_t(0,1,0),this._animateShips(t,e),this._updateSwarm(t,e,!0)}_animateShips(t,e){if(this.catapultGroup.visible){const s=this.playerPos?this.playerPos.z:300;for(const r of this.catapultCraft){const o=(e/r.cycle+r.phase)%1,a=o*o*(.35+.65*o),l=Math.min(322,s+78-a*430),c=Math.max(0,(o-.62)/.38),h=r.laneX+Math.sign(r.laneX)*c*c*190,u=r.laneY+c*c*85*r.veer+Math.sin(o*9+r.phase*20)*.7;r.ship.position.set(h,u,l),r.ship.rotation.set(-c*.35*r.veer,Math.PI+Math.sign(r.laneX)*c*.55,Math.sign(r.laneX)*c*.8);const f=2.3*Math.min(1,o/.03)*(o>.96?Math.max(0,(1-o)/.04):1);r.ship.scale.setScalar(Math.max(.001,f)),r.flame.scale.set(1,.5+a*1.5,1),r.flame.material.opacity=.28+a*.4}}if(this.allyPatrolGroup.visible)for(const s of this.allyPatrol){const r=s.phase+e*s.speed,o=_t(s.center.x+Math.cos(r)*s.radius,s.center.y+Math.sin(r*1.7+s.phase)*42,s.center.z+Math.sin(r)*s.radius*.72),a=_t(s.center.x+Math.cos(r+.05*Math.sign(s.speed))*s.radius,o.y,s.center.z+Math.sin(r+.05*Math.sign(s.speed))*s.radius*.72);s.ship.position.copy(o),s.ship.lookAt(a),s.ship.rotateZ(s.tilt*Math.sign(s.speed))}for(const s of this.shieldGenObjs)s.visible&&s.traverse(r=>{r.name.includes("shieldRingA")&&(r.rotation.y+=t*.9),r.name.includes("shieldRingB")&&(r.rotation.y-=t*1.4)});const n=1+Math.sin(e*4.2)*.05;this.coreMesh.scale.setScalar(n);for(const{ring:s,speed:r,axis:o}of this.coreRings)o===0?s.rotation.z+=r*t:o===1?s.rotation.x+=r*t:s.rotation.y+=r*t;if(this.shieldBubble.visible&&(this.shieldBubble.material.opacity=.02+Math.sin(e*2.6)*.008,this.shieldBubble.rotation.y+=t*.05),this.bayBarrier.visible&&(this.bayBarrier.children[0].material.opacity=.13+Math.sin(e*5.2)*.05,this.bayBarrier.children[1].material.opacity=.32+Math.sin(e*5.2+1)*.14),this.interiorGroup.visible){for(const{unit:s,offset:r}of this.factoryMovers){const o=(r+e*13)%378;s.position.z=-2662-o;const a=Math.min(1,o/26,(378-o)/26);s.scale.setScalar(Math.max(.001,a))}for(const s of this.robotArms)s.shoulder.rotation.z=s.side*(.55+Math.sin(e*.7+s.phase)*.22),s.shoulder.rotation.y=Math.sin(e*.45+s.phase*1.3)*.5,s.elbow.rotation.z=-s.side*(1.15+Math.sin(e*.9+s.phase)*.3);for(const{unit:s,offset:r}of this.hangingHulls){const o=(r+e*9)%330;s.position.z=-2680-o;const a=Math.min(1,o/24,(330-o)/24);s.scale.setScalar(Math.max(.001,a)),s.rotation.z=Math.sin(e*.8+r)*.05}}}_update(t){var Z,H,ht;this.time+=t;const e=this.time;if(e>=Pr||this.hull<=0){this._finish();return}const{u:n,cut:s,local:r}=this._uAtTime(e);s!==this.cutIndex&&this._enterCut(s);for(const tt of this.spawnQueue)!tt.done&&tt.at<=e&&(tt.done=!0,tt.fn());const o=this.curve.getPointAt(n),a=this.curve.getPointAt(Math.min(1,n+.004)),l=a.clone().sub(o).normalize(),h=this.curve.getPointAt(Math.min(1,n+.012)).clone().sub(a).normalize(),u=new L().crossVectors(l,h).y,f=Hn(-1780,-2080,o.z)*(1-Hn(-3720,-3920,o.z)),d=Ue(95,26,f),g=An(u*d,-.38,.38);this.bank=Ue(this.bank||0,g,1-Math.exp(-t*2.1));const _=this.input;this.steerPos=this.steerPos||{x:0,y:0},this.steerPos.x=Ue(this.steerPos.x,_.steerX*10.5,Math.min(1,t*5)),this.steerPos.y=Ue(this.steerPos.y,_.steerY*6.5,Math.min(1,t*5));const m=_t(0,1,0),p=new L().crossVectors(l,m);this._frameRight?p.lengthSq()>.04&&(p.normalize(),p.dot(this._frameRight)<0&&p.negate(),this._frameRight.lerp(p,1-Math.exp(-t*3.5))):this._frameRight=p.lengthSq()>.01?p.clone().normalize():_t(1,0,0);const x=this._frameRight.clone().addScaledVector(l,-this._frameRight.dot(l));x.lengthSq()<.001&&x.set(1,0,0),x.normalize(),this._frameRight.copy(x);const S=new L().crossVectors(x,l).normalize();this.forward=l,this.right=x,this.up=S,this.playerPos=o.clone().addScaledVector(x,this.steerPos.x).addScaledVector(S,this.steerPos.y),this.rig.position.copy(this.playerPos);let v=o.clone().addScaledVector(l,120);const P=r*He[s].dur,T=Zg(P,He[s].dur,3.2),A=(tt,pt)=>{v.lerp(tt,pt*T)};if(s===3){const tt=An(r*4,0,3.999),pt=Math.floor(tt),Ot=Cs[pt].pos.clone().lerp(Cs[Math.min(3,pt+1)].pos,Hn(.55,1,tt-pt));A(Ot,.34)}s===1&&A(_t(-200,25,-950),.1),s===4&&A(xi,.55),s===5&&A(Wo,.55),s===7&&A(_t(0,0,vi),.55),s===9&&A(be,.7),s===11&&A(this.finaleDread.position,.55);const I=v.sub(this.playerPos).normalize();this._smoothLookDir||(this._smoothLookDir=I.clone()),this._smoothLookDir.lerp(I,1-Math.exp(-t*3)).normalize(),this._smoothLook=this.playerPos.clone().addScaledVector(this._smoothLookDir,160);const M=new ne().lookAt(this.playerPos,this._smoothLook,S);this.rig.quaternion.setFromRotationMatrix(M),this.rig.rotateZ(this.bank+this.steerPos.x*-.012),this.rig.updateMatrixWorld(!0),this.shake=Math.max(0,this.shake-t*1.8);const y=.2*Math.max(s===5?T:0,s===10?T:0),R=Math.max(this.shake,y);this._shakeOff=this._shakeOff||{x:0,y:0};const N=1-Math.exp(-t*18);this._shakeOff.x=Ue(this._shakeOff.x,(this.rand()-.5)*R*.035,N),this._shakeOff.y=Ue(this._shakeOff.y,(this.rand()-.5)*R*.035,N),this.camera.rotation.set(this.input.aimPitch+this._shakeOff.y,-this.input.aimYaw+this._shakeOff.x,0,"YXZ");const D=Math.max(s===0?Hn(.45,.85,r):0,s===5?T:0,s===10?T:0);this.camera.fov=Ue(this.camera.fov,64+8*D,1-Math.exp(-t*1.6)),this.camera.updateProjectionMatrix(),this.playerShip.visible=!1;for(const tt of this.engineFlames)tt.visible=!1;this.interiorLight.position.copy(this.playerPos).addScaledVector(l,60);const B=1-Hn(-120,-420,o.z);this.interiorLight.intensity=250*Math.max(B,f);const q=this.playerPos.distanceTo(be);this.coreLight.intensity=(520+Math.sin(e*5)*110)*Hn(900,420,q);const z=Ue(1,.42,f);if(this.wingmen.forEach((tt,pt)=>{const Ot=tt.userData.offset,Kt=this.playerPos.clone().addScaledVector(x,Ot.x*z).addScaledVector(S,Ot.y*z).addScaledVector(l,Ot.z*Ue(1,.7,f));Kt.y+=Math.sin(e*1.3+pt*1.7)*1.6,this._wingSnap?tt.position.copy(Kt):tt.position.lerp(Kt,Math.min(1,t*3.2)),tt.lookAt(tt.position.clone().add(l)),tt.rotateZ(this.bank*.8+Math.sin(e+pt)*.08)}),this._wingSnap=!1,(Z=this.doorTarget)!=null&&Z.alive&&s>=6&&s<=7){const tt=1-this.doorTarget.hp/this.doorTarget.maxHp;if(tt>0&&(this.innerDoor.group.position.x=(this.rand()-.5)*tt*1.6,this.innerDoor.group.position.y=(this.rand()-.5)*tt*1.6,this.rand()<tt*.5&&this.explosion(_t((this.rand()-.5)*44,(this.rand()-.5)*40,vi+5),.9,16752701)),s===7&&r>.36){if(this._doorRescue=!0,this.rand()<.85){const pt=this.playerPos.clone().add(_t((this.rand()-.5)*36,6+this.rand()*10,-14)),Ot=_t((this.rand()-.5)*46,(this.rand()-.5)*42,vi+4);this.beam(pt,Ot,16758830,.34,.11)}this.damageTarget(this.doorTarget,(r>.52?900:150)*t,!1)}}if(s===8&&this.rand()<.55){const tt=this.robotArms[Math.floor(this.rand()*this.robotArms.length)];if(tt.base.visible){const pt=tt.tip.getWorldPosition(new L);this.explosion(pt,.4,10217727)}}if(s===9&&this.coreTarget.alive){const pt=e%6.5/6.5,Ot=.38+(4-this.coolingAlive)*.13,Kt=pt<Ot;this.coreTarget.invulnerable=!Kt,this.coreMesh.material=Rt(Kt?16738842:9058836,Kt?2.2:.8),this.coreHp=Math.max(0,this.coreTarget.hp),r>.86&&this.coreTarget.alive&&this.damageTarget(this.coreTarget,400*t,!1)}if(this.updaters=(this.updaters||[]).filter(tt=>tt(t)!==!1),this._updateFleetBattle(t,!0),this._updateSwarm(t,e,!0),this._updateEnemyFire(t,s),this._updateBullets(t),this._updateShooting(t),this._updateAiGunners(t),this._updateCollisions(),this._animateShips(t,e),this._updateEffects(t),s===10&&this.rand()<.75){const tt=this.playerPos.clone().addScaledVector(l,-46).add(_t((this.rand()-.5)*26,(this.rand()-.5)*26,0));this.explosion(tt,2.6,16734746)}(ht=(H=this.hooks).onHud)==null||ht.call(H,this._hudState(s))}_hudState(t){var n,s;let e=null;if(t===4||t===5)e={name:"MOTHERSHIP // 発進口シールド発生器",frac:this.targets.filter(a=>a.kind==="shieldGen").reduce((a,l)=>a+Math.max(0,l.hp),0)/(320*2),parts:`SHIELD GEN: ${this.shieldGensAlive} / 2`};else if(t===7)e={name:"INNER HATCH // 内部ハッチ",frac:Math.max(0,this.doorTarget.hp)/this.doorTarget.maxHp,parts:this.innerDoor.broken?"HATCH BREACHED!":"撃って破壊せよ"};else if(t===8){const r=this.targets.filter(o=>["factoryUnit","robotArm","factoryNode"].includes(o.kind));e={name:"FACTORY DECK // 船内工場",frac:r.filter(o=>o.alive).length/Math.max(1,r.length),parts:`生産設備: ${r.filter(o=>o.alive).length} / ${r.length}`}}else if(t===9)e={name:"ENERGY CORE // 弱点コア",frac:Math.max(0,this.coreTarget.hp)/900,parts:this.coreTarget.invulnerable?"CORE SHIELDED — 冷却装置を撃て":"CORE EXPOSED!"};else if(t===3){const r=this.targets.filter(o=>o.cutGate===3);e={name:"CARRIER FLEET // 中型敵母艦艦隊",frac:r.filter(o=>o.alive).length/Math.max(1,r.length),parts:`破壊可能部位: ${r.filter(o=>o.alive).length} / ${r.length} — 艦隊を通り抜けろ`}}return{cut:He[t],timeLeft:Math.max(0,Pr-this.time),score:this.score,hull:Math.max(0,Math.round(this.hull)),plasma:this.plasma,boss:e,crewScores:this.crewScores,aimYaw:this.input.aimYaw,aimPitch:this.input.aimPitch,steerX:((n=this.steerPos)==null?void 0:n.x)/10.5||0,steerY:((s=this.steerPos)==null?void 0:s.y)/6.5||0,bank:this.bank||0}}_updateFleetBattle(t,e){const n=performance.now()/1e3;for(const f of this.bgShips)f.obj.position.y=f.basePos.y+Math.sin(n*.14+f.phase)*7,f.obj.rotation.z+=Math.sin(n*.05+f.phase)*t*.004;if(!e||(this.fleetTimer-=t,this.fleetTimer>0))return;this.fleetTimer=.24+this.rand()*.5;const s=this.bgShips.filter(f=>f.side==="ally"&&f.obj.visible&&f.obj!==this.allyReturn),r=this.bgShips.filter(f=>f.side==="enemy"&&f.obj.visible),o=this.rand()<.5,a=(o?s:r)[Math.floor(this.rand()*(o?s:r).length)],l=(o?r:s)[Math.floor(this.rand()*(o?r:s).length)];if(!a||!l)return;const c=a.obj.position.clone().add(_t((this.rand()-.5)*90,(this.rand()-.5)*60,(this.rand()-.5)*90)),h=l.obj.position.clone().add(_t((this.rand()-.5)*120,(this.rand()-.5)*90,(this.rand()-.5)*80));this.beam(c,h,o?3531007:16734762,1.35,.4),this.rand()<.72&&setTimeout(()=>this.explosion(h,2.6+this.rand()*2.2,16752701),90);const u=r[2];u&&u.tilt<.5&&(u.tilt+=.0016,u.obj.rotation.z=-.2-u.tilt,u.obj.position.y-=.05,this.rand()<.3&&this.explosion(u.obj.position.clone().add(_t((this.rand()-.5)*80,(this.rand()-.5)*80,0)),2.2,16742938))}_aimDirection(){const t=_t(0,0,-1);return t.applyEuler(new Ge(this.input.aimPitch,-this.input.aimYaw,0,"YXZ")),t.applyQuaternion(this.rig.quaternion),t.normalize()}_gunWorldPos(){return this.gunSide*=-1,this.rig.localToWorld(_t(this.gunSide*1.5,-2.7,-8))}_rayHit(t,e,n=1400){let s=null,r=n;const o=new L;for(const a of this.targets){if(!a.alive||a.cutGate!==void 0&&this.cutIndex<a.cutGate)continue;this.targetPos(a,o);const l=o.clone().sub(t),c=l.dot(e);if(c<4||c>r)continue;l.addScaledVector(e,-c).length()<a.radius+1.6&&(s=a,r=c)}return s?{target:s,dist:r}:null}_updateShooting(t){var n,s;if(this.autoplay){const r=new L;let o=null,a=1e18;const l=c=>["shieldGen","innerDoor","core"].includes(c)?0:["cooling","factoryNode","fuelTank"].includes(c)?1:c==="turret"?2:3;for(const c of this.targets){if(!c.alive||c.cutGate!==void 0&&this.cutIndex<c.cutGate||c.kind==="bullet")continue;this.targetPos(c,r);const h=r.distanceTo(this.playerPos);if(h>(l(c.kind)===0?1500:900))continue;const u=r.clone().sub(this.playerPos).normalize().dot(this.forward),f=l(c.kind)*1e4+h;u>(l(c.kind)===0?.35:.72)&&f<a&&(a=f,o=c)}if(o){this.targetPos(o,r);const c=this.rig.worldToLocal(r.clone());this.input.aimYaw=An(Math.atan2(c.x,-c.z),-.62,.62),this.input.aimPitch=An(Math.atan2(c.y,Math.hypot(c.x,c.z)),-.45,.45),this.input.firing=!0}else this.input.firing=!1;this.input.steerX=Math.sin(this.time*.7)*.5,this.input.steerY=Math.cos(this.time*.55)*.4}if(this.input.plasmaHeld?(this.plasma=An(this.plasma+t/1.15,0,1),this.plasmaCharging=!0):this.plasmaCharging&&(this.plasmaCharging=!1,this.plasma>.25&&this._firePlasma(this.plasma),this.plasma=0),this.fireTimer-=t,this.input.firing&&this.fireTimer<=0){this.fireTimer=.115,this.shots++;const r=this.playerPos.clone(),o=this._aimDirection(),a=this._rayHit(r,o),l=this._gunWorldPos();if(a){this.hits++;const c=r.clone().addScaledVector(o,a.dist);this.beam(l,c,3531007,.3,.1),this.damageTarget(a.target,13,!0)}else this.beam(l,r.clone().addScaledVector(o,520),3531007,.26,.09);(s=(n=this.hooks).sfx)==null||s.call(n,"laser")}}_firePlasma(t){var a,l;const e=this.playerPos.clone(),n=this._aimDirection(),s=this._rayHit(e,n),r=s?e.clone().addScaledVector(n,s.dist):e.clone().addScaledVector(n,380);this.beam(this._gunWorldPos(),r,10217727,1.5+t*2.2,.3),this.explosion(r,2.2+t*3,10217727),this.shake=Math.max(this.shake,.35),(l=(a=this.hooks).sfx)==null||l.call(a,"plasma");const o=new L;for(const c of[...this.targets])c.alive&&(this.targetPos(c,o),o.distanceTo(r)<30+t*26&&this.damageTarget(c,90+t*170,!0))}_updateAiGunners(t){if(this.aiTimer=(this.aiTimer||0)-t,this.aiTimer>0)return;this.aiTimer=.55+this.rand()*.7;const e=this.targets.filter(a=>a.alive&&(a.cutGate===void 0||this.cutIndex>=a.cutGate)&&["fighter","drone","turret","parked","factoryUnit","aaTurret","defenseCannon","missilePod","sensorTower","fuelTank"].includes(a.kind));if(!e.length)return;const n=e[Math.floor(this.rand()*e.length)],s=this.targetPos(n);if(s.distanceTo(this.playerPos)>700)return;const r=1+Math.floor(this.rand()*5),o=this.rig.localToWorld(_t((this.rand()-.5)*3.4,-2.4,-8));if(this.rand()<.38){this.beam(o,s,[16758830,3468169,16735324,6333946,14285131][r-1],.24,.1);const a=this.score;this.damageTarget(n,9,!1),this.crewScores[r]+=Math.max(0,this.score-a)}else{const a=s.clone().add(_t((this.rand()-.5)*46,(this.rand()-.5)*36,(this.rand()-.5)*30));this.beam(o,a,10475775,.2,.09)}}_updateEnemyFire(t,e){const n=new L;for(const s of this.targets){if(!s.alive||!s.canFire||s.cutGate!==void 0&&e<s.cutGate||(s.fireTimer-=t,s.fireTimer>0))continue;s.fireTimer=2.4+this.rand()*2.6,this.targetPos(s,n);const r=n.distanceTo(this.playerPos);if(r>640||r<26||n.clone().sub(this.playerPos).normalize().dot(this.forward)<.25)continue;const a=this.playerPos.clone().addScaledVector(this.forward,r*.32).add(_t((this.rand()-.5)*17,(this.rand()-.5)*13,(this.rand()-.5)*10)),l=this.bulletPool.find(u=>!u.visible);if(!l)continue;l.position.copy(n),l.visible=!0;const c=a.sub(n).normalize().multiplyScalar(105),h={mesh:l,vel:c,life:7,target:null};h.target=this.addTarget({obj:l,radius:3.4,hp:1,score:100,kind:"bullet",explodeScale:.5,onDestroy:()=>{l.visible=!1,h.life=0}}),this.bullets.push(h)}}_updateBullets(t){for(const e of this.bullets)if(!(e.life<=0)){if(e.life-=t,e.mesh.position.addScaledVector(e.vel,t),e.life<=0){e.mesh.visible=!1,e.target&&(e.target.alive=!1);continue}e.mesh.position.distanceTo(this.playerPos)<4.6&&(e.life=0,e.mesh.visible=!1,e.target&&(e.target.alive=!1),this._damagePlayer(4.5))}this.bullets=this.bullets.filter(e=>e.life>0)}_damagePlayer(t){var n,s,r,o,a,l;if(this.mode!=="playing")return;typeof location>"u"||new URLSearchParams(location.search).get("god")!=="0"||(this.hull-=t),this.shake=Math.max(this.shake,.65),(s=(n=this.hooks).sfx)==null||s.call(n,"damage"),(o=(r=this.hooks).onDamage)==null||o.call(r),this.hull<=25&&!this._hullWarned&&(this._hullWarned=!0,(l=(a=this.hooks).onCue)==null||l.call(a,"hull_critical"))}_updateCollisions(){var t,e;for(const n of this.colliders||[]){if(!n.alive||!n.collide||n.collide.hit)continue;const s=n.collide;if(Math.abs(this.playerPos.z-s.z)<7){const r=this.playerPos.x-s.lat,o=this.playerPos.y-s.ver;Math.hypot(r,o)<s.r&&(s.hit=!0,this._damagePlayer(9),this.explosion(this.playerPos.clone().addScaledVector(this.forward,14),1.6,16742938),(e=(t=this.hooks).onBanner)==null||e.call(t,"COLLISION!","障害物に接触 — 操舵で回避せよ"))}}}_finish(){var n,s;if(this.mode==="done")return;this.mode="done";const t=this.hull>0,e=t?Math.round(this.hull)*60:0;this.score+=e,this.crewScores[0]+=e,(s=(n=this.hooks).onFinish)==null||s.call(n,{cleared:t,score:this.score,hull:Math.max(0,Math.round(this.hull)),time:Math.min(Pr,this.time),kills:this.kills,accuracy:this.shots?Math.round(this.hits/this.shots*100):0,crewScores:this.crewScores,hullBonus:e})}skipToCut(t,e=0){const n=this.mode==="playing";return this.start(t,e),n}}const Ct=i=>document.getElementById(i),us=(i,t,e)=>Math.max(t,Math.min(e,i)),$i=new URLSearchParams(location.search),Fe=new zh(i=>Qg(i)),$e=new Ig;let Hs=!0,Yn=!0,jn=!0,Fc=null;function sl(i,t){i==="GYRO OFF"&&(Ct("event-banner-title").textContent=i,Ct("event-banner-sub").textContent=t||"",Ct("event-banner").classList.remove("hidden"),clearTimeout(Fc),Fc=setTimeout(()=>Ct("event-banner").classList.add("hidden"),3400))}let Oc=null;function Qg(i){i&&(Ct("comms-speaker").textContent=i.speaker,Ct("comms-en").textContent=i.en,Ct("comms-jp").textContent=i.jp,Ct("comms-bar").classList.remove("hidden"),clearTimeout(Oc),Oc=setTimeout(()=>Ct("comms-bar").classList.add("hidden"),4600))}const Xo=[];function t_(){}const jt=new Kg(Ct("gl-canvas"),{onBanner:sl,onCue:i=>Fe.speakCue(i),onBgm:i=>Fe.setBgmMode(i),onPopup:t_,onDamage:()=>{const i=Ct("damage-flash");i.style.opacity="1",setTimeout(()=>{i.style.opacity="0"},90)},sfx:(i,t)=>{i==="laser"?Fe.playLaser(1,!1):i==="plasma"?Fe.playLaser(1,!0):i==="hit"?Fe.playHit(!1):i==="explosion"?Fe.playExplosion(t||1):i==="damage"&&Fe.playDamage()},onHud:n_,onFinish:r_});window.__sd6={game:jt,CUTS:He,TOTAL_TIME:Pr};for(const i of["gesturestart","gesturechange","gestureend"])document.addEventListener(i,t=>t.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>{i.touches.length>1&&i.preventDefault()},{passive:!1});document.addEventListener("dblclick",i=>i.preventDefault(),{passive:!1});let Bc=0;document.addEventListener("touchend",i=>{if(jt.mode!=="playing")return;const t=performance.now();t-Bc<320&&i.preventDefault(),Bc=t},{passive:!1});const e_=Ct("hud-crew-strip");e_.innerHTML=Ba.map((i,t)=>`
  <div class="crew-chip ${t===0?"is-pilot-chip":""}" style="--seat:${i.color}">
    <span class="crew-label">${t===0?"★":""}${i.label}</span>
    <span class="crew-score" id="crew-score-${t}">0</span>
  </div>`).join("");function Rh(i){const t=Math.floor(i/60),e=Math.floor(i%60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}let Lr=null;function n_(i){Lr=i,Ct("hud-phase-en").textContent=i.cut.en,Ct("hud-phase-jp").textContent=i.cut.jp,Ct("hud-timer").textContent=Rh(i.timeLeft),Ct("hud-team-score").textContent=String(i.score).padStart(6,"0"),Ct("hud-hull-pct").textContent=`${i.hull}%`;const t=Ct("hud-hull-fill");t.style.width=`${i.hull}%`,t.style.background=i.hull>50?"":i.hull>25?"#EEC448":"#FF705D",Ct("plasma-pct-label").textContent=`${Math.round(i.plasma*100)}%`,Ct("btn-plasma-fire").classList.toggle("charged",i.plasma>.25),i.crewScores.forEach((s,r)=>{const o=Ct(`crew-score-${r}`);o&&(o.textContent=s.toLocaleString())});const e=Ct("boss-hud");i.boss?(e.classList.remove("hidden"),Ct("boss-name").textContent=i.boss.name,Ct("boss-parts").textContent=i.boss.parts,Ct("boss-bar-fill").style.width=`${Math.max(0,i.boss.frac*100)}%`):e.classList.add("hidden"),Ct("gyro-angle-readout").textContent=`${Math.round(i.aimYaw*180/Math.PI)}° / ${Math.round(i.aimPitch*180/Math.PI)}°`;const n=Ct("helm-dot");n&&(n.style.left=`${50+i.steerX*42}%`,n.style.top=`${50-i.steerY*42}%`)}const Ai=Ct("hud-canvas"),_e=Ai.getContext("2d");function i_(){Ai.width=innerWidth*devicePixelRatio,Ai.height=innerHeight*devicePixelRatio,Ai.style.width=`${innerWidth}px`,Ai.style.height=`${innerHeight}px`}const s_=Ba.slice(1).map((i,t)=>({color:i.color,phase:t*1.37,x:0,y:0}));function Ch(){requestAnimationFrame(Ch);const i=Ai.width,t=Ai.height;if(_e.clearRect(0,0,i,t),jt.mode!=="playing"||!Lr)return;const e=devicePixelRatio,n=jt.camera.fov*Math.PI/180,s=2*Math.atan(Math.tan(n/2)*jt.camera.aspect),r=i/2+Math.tan(Lr.aimYaw)/Math.tan(s/2)*(i/2),o=t/2-Math.tan(Lr.aimPitch)/Math.tan(n/2)*(t/2);zc(r,o,26*e,"#85D5E9","");const a=performance.now()/1e3;s_.forEach((c,h)=>{const u=r+Math.sin(a*.9+c.phase)*i*.16,f=o+Math.cos(a*.7+c.phase*1.3)*t*.13;c.x+=(u-c.x)*.06,c.y+=(f-c.y)*.06,c.x&&zc(c.x,c.y,12*e,c.color,"",!0)});const l=performance.now();for(let c=Xo.length-1;c>=0;c--){const h=Xo[c],u=(l-h.born)/1e3;if(u>1.15){Xo.splice(c,1);continue}_e.globalAlpha=1-u/1.15,_e.fillStyle=h.color,_e.font=`700 ${17*e}px Orbitron, sans-serif`,_e.textAlign="center",_e.fillText(h.text,h.x*e,(h.y-u*44)*e)}_e.globalAlpha=1}function zc(i,t,e,n,s,r=!1){_e.strokeStyle=n,_e.lineWidth=(r?1.4:2.2)*devicePixelRatio,_e.beginPath(),_e.arc(i,t,e,0,Math.PI*2),_e.stroke();const o=e*.45,a=e*1.35;_e.beginPath(),_e.moveTo(i-a,t),_e.lineTo(i-o,t),_e.moveTo(i+o,t),_e.lineTo(i+a,t),_e.moveTo(i,t-a),_e.lineTo(i,t-o),_e.moveTo(i,t+o),_e.lineTo(i,t+a),_e.stroke(),_e.fillStyle=n,_e.font=`700 ${10*devicePixelRatio}px Orbitron, sans-serif`,_e.textAlign="center",_e.fillText(s,i,t+e+13*devicePixelRatio)}requestAnimationFrame(Ch);function to(i){Ct("lobby-screen").classList.toggle("hidden",i!=="lobby"),Ct("game-hud").classList.toggle("hidden",i!=="game"),Ct("result-screen").classList.toggle("hidden",i!=="result"),Ct("cockpit-frame").classList.toggle("hidden",i!=="game")}async function rl(i=0,t=0){if(Fe.unlock(),Fe.setBgmEnabled(Yn),Fe.setVoiceEnabled(jn),Hs&&$e.supported){const e=await $e.enable();e.ok||sl("GYRO OFF",e.reason)}to("game"),jt.start(i,t)}function r_(i){Fe.setBgmMode(i.cleared?"victory":"lobby"),Ct("result-title").textContent=i.cleared?"MISSION ACCOMPLISHED":"MISSION FAILED",Ct("result-subtitle").textContent=i.cleared?`敵ドレッドノートを撃破！ 船体ボーナス +${i.hullBonus.toLocaleString()}`:"機体が限界に達しました。緊急離脱します。",Ct("res-team-score").textContent=i.score.toLocaleString(),Ct("res-hull").textContent=`${i.hull}%`,Ct("res-time").textContent=Rh(i.time);const t=(Ct("input-callsign").value||"DRAGOON-1").toUpperCase(),e=Ba.map((n,s)=>({label:n.label,name:s===0?t:`${n.callsign} (AI)`,score:i.crewScores[s],color:n.color,pilot:s===0})).sort((n,s)=>s.score-n.score);Ct("ranking-body").innerHTML=e.map((n,s)=>`
    <tr>
      <td>${s+1}</td>
      <td style="color:${n.color}">${n.pilot?"★ ":""}${n.label} ${n.name}</td>
      <td>${n.score.toLocaleString()}</td>
      <td>${n.pilot?i.kills:"-"}</td>
      <td>${n.pilot?i.accuracy+"%":"-"}</td>
      <td>-</td><td>-</td>
    </tr>`).join(""),setTimeout(()=>to("result"),900)}Ct("btn-start-mission").addEventListener("click",()=>rl());Ct("btn-retry").addEventListener("click",()=>rl());Ct("btn-back-lobby").addEventListener("click",()=>{jt.mode="attract",Fe.setBgmMode("lobby"),to("lobby")});function Di(){Ct("btn-lobby-gyro").textContent=`ジャイロ: ${Hs?"発進時ON":"OFF"}`,Ct("btn-lobby-bgm").textContent=`BGM: ${Yn?"ON":"OFF"}`,Ct("btn-lobby-voice").textContent=`英語音声: ${jn?"ON":"OFF"}`,Ct("btn-hud-gyro").classList.toggle("off",!$e.enabled),Ct("btn-hud-bgm").classList.toggle("off",!Yn),Ct("btn-hud-voice").classList.toggle("off",!jn)}Ct("btn-lobby-gyro").addEventListener("click",()=>{Hs=!Hs,Di()});Ct("btn-lobby-bgm").addEventListener("click",()=>{Yn=!Yn,Fe.unlock(),Fe.setBgmEnabled(Yn),Di()});Ct("btn-lobby-voice").addEventListener("click",()=>{jn=!jn,Fe.setVoiceEnabled(jn),Di()});Ct("btn-hud-gyro").addEventListener("click",async()=>{if($e.enabled)$e.disable();else{const i=await $e.enable();i.ok||sl("GYRO OFF",i.reason)}Di()});Ct("btn-hud-recenter").addEventListener("click",()=>$e.recenter());Ct("btn-hud-bgm").addEventListener("click",()=>{Yn=!Yn,Fe.setBgmEnabled(Yn),Di()});Ct("btn-hud-voice").addEventListener("click",()=>{jn=!jn,Fe.setVoiceEnabled(jn),Di()});Di();const nn=new Set,Os=new Set;let eo=!1,Hr=!1;addEventListener("keydown",i=>{nn.add(i.code),i.code==="Space"&&(jt.input.firing=!0,i.preventDefault()),i.code==="KeyF"&&(jt.input.plasmaHeld=!0),i.code==="KeyC"&&$e.recenter()});addEventListener("keyup",i=>{nn.delete(i.code),i.code==="Space"&&(jt.input.firing=eo||Os.size>0),i.code==="KeyF"&&(jt.input.plasmaHeld=Hr)});let Ir=null;addEventListener("mousemove",i=>{if(jt.mode!=="playing"||$e.enabled)return;const t=(i.clientX/innerWidth-.5)*2,e=(i.clientY/innerHeight-.5)*2;Ir={yaw:t*(Br*.62)*Math.PI/180,pitch:-e*(zr*.72)*Math.PI/180}});Ct("gl-canvas").addEventListener("mousedown",i=>{jt.mode==="playing"&&(i.button===2?jt.input.plasmaHeld=!0:(eo=!0,jt.input.firing=!0))});addEventListener("mouseup",i=>{i.button===2?jt.input.plasmaHeld=Hr:(eo=!1,!nn.has("Space")&&Os.size===0&&(jt.input.firing=!1))});addEventListener("contextmenu",i=>i.preventDefault());const kc=(i,t)=>us(i*180/Math.PI,-t,t)*Math.PI/180;let Wr=null,Dr=null;Ct("gl-canvas").addEventListener("pointerdown",i=>{jt.mode!=="playing"||i.pointerType==="mouse"||(Wr=i.pointerId,Dr={x:i.clientX,y:i.clientY})});addEventListener("pointermove",i=>{if(i.pointerId!==Wr||$e.enabled)return;const t=i.clientX-Dr.x,e=i.clientY-Dr.y;Dr={x:i.clientX,y:i.clientY},jt.input.aimYaw=kc(jt.input.aimYaw+t*.0032,Br),jt.input.aimPitch=kc(jt.input.aimPitch-e*.0032,zr)});addEventListener("pointerup",i=>{i.pointerId===Wr&&(Wr=null)});function Ph(i,t,e){const n=r=>{r.preventDefault(),i.classList.add("active"),t()},s=r=>{r.preventDefault(),i.classList.remove("active"),e()};i.addEventListener("pointerdown",n),i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s),i.addEventListener("pointerleave",s)}for(const i of["btn-fire-left","btn-fire-right"])Ph(Ct(i),()=>{Os.add(i),jt.input.firing=!0},()=>{Os.delete(i),Os.size===0&&!eo&&!nn.has("Space")&&(jt.input.firing=!1)});Ph(Ct("btn-plasma-fire"),()=>{Hr=!0,jt.input.plasmaHeld=!0},()=>{Hr=!1,nn.has("KeyF")||(jt.input.plasmaHeld=!1)});const Lh=Ct("pilot-stick-pad"),Xr=Ct("pilot-stick-knob");let qr=null,Yr={x:0,y:0};function Ih(i){const t=Lh.getBoundingClientRect(),e=us((i.clientX-(t.left+t.width/2))/(t.width/2),-1,1),n=us((i.clientY-(t.top+t.height/2))/(t.height/2),-1,1);Yr={x:e,y:-n},Xr.style.left=`${50+e*36}%`,Xr.style.top=`${50+n*36}%`}Lh.addEventListener("pointerdown",i=>{qr=i.pointerId,Ih(i),i.preventDefault()});addEventListener("pointermove",i=>{i.pointerId===qr&&Ih(i)});addEventListener("pointerup",i=>{i.pointerId===qr&&(qr=null,Yr={x:0,y:0},Xr.style.left="50%",Xr.style.top="50%")});let Gc=performance.now();function Dh(i){requestAnimationFrame(Dh);const t=Math.min(.05,(i-Gc)/1e3);Gc=i,$e.enabled?($e.update(t),jt.input.aimYaw=-$e.yaw,jt.input.aimPitch=$e.pitch):Ir&&jt.mode==="playing"&&!jt.autoplay&&(jt.input.aimYaw+=(Ir.yaw-jt.input.aimYaw)*Math.min(1,t*14),jt.input.aimPitch+=(Ir.pitch-jt.input.aimPitch)*Math.min(1,t*14));let e=Yr.x,n=Yr.y;(nn.has("KeyA")||nn.has("ArrowLeft"))&&(e-=1),(nn.has("KeyD")||nn.has("ArrowRight"))&&(e+=1),(nn.has("KeyW")||nn.has("ArrowUp"))&&(n+=1),(nn.has("KeyS")||nn.has("ArrowDown"))&&(n-=1),jt.autoplay||(jt.input.steerX=us(e,-1,1),jt.input.steerY=us(n,-1,1)),Ct("rotate-hint").classList.toggle("hidden",!(innerHeight>innerWidth&&jt.mode==="playing"))}requestAnimationFrame(Dh);function Uh(){jt.resize(),i_()}addEventListener("resize",Uh);Uh();to("lobby");Fe.setBgmMode("lobby");if($i.has("cut")||$i.has("auto")){const i=us(parseInt($i.get("cut")||"1",10)-1,0,He.length-1),t=parseFloat($i.get("t")||"0");jt.autoplay=$i.has("auto"),jt.speedMul=parseFloat($i.get("speed")||"1"),Hs=!1,rl(i,t)}
