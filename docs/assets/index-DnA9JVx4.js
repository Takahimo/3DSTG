(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ho=[{seat:1,label:"P1",callsign:"DRAGOON-1",color:"#22e5ff",hex:2287103},{seat:2,label:"P2",callsign:"DRAGOON-2",color:"#ffb82e",hex:16758830},{seat:3,label:"P3",callsign:"DRAGOON-3",color:"#34eb89",hex:3468169},{seat:4,label:"P4",callsign:"DRAGOON-4",color:"#ff5c5c",hex:16735324},{seat:5,label:"P5",callsign:"DRAGOON-5",color:"#60a5fa",hex:6333946},{seat:6,label:"P6",callsign:"DRAGOON-6",color:"#d9f94b",hex:14285131}],Vh={launch_init:{speaker:"AI",en:"All stations online. Gunship Dragoon Six, catapult sequence engaged.",jp:"全ステーション起動完了。ガンシップ・ドラグーン6、発進シークエンス開始。"},launch_go:{speaker:"COMMANDER",en:"Three, two, one... Launch! Clear the carrier bay and engage hostiles!",jp:"3、2、1……発進！母艦ドックを離脱、敵部隊を迎撃せよ！"},space_scouts:{speaker:"COMMANDER",en:"Enemy fighter squadrons dead ahead! All gunners, weapons free!",jp:"前方より敵戦闘機編隊！全砲手、攻撃開始！"},battleship_warn:{speaker:"AI",en:"Warning! Massive warp signature detected! Enemy dreadnought emerging ahead!",jp:"警告！大規模ワープ反応！敵巨大戦艦が前方に出現！"},battleship_target:{speaker:"COMMANDER",en:"Focus fire on the dreadnought turrets and destroy its main reactor core!",jp:"敵戦艦の砲台を叩き、中央リアクターコアを破壊せよ！"},battleship_down:{speaker:"COMMANDER",en:"Enemy dreadnought destroyed! Outstanding teamwork! Prepare for planetfall!",jp:"敵戦艦を撃破！見事な連携だ！惑星降下に備えろ！"},reentry_start:{speaker:"AI",en:"Entering planetary atmosphere. Thermal shields active. Hull temperature rising.",jp:"大気圏へ突入。耐熱シールド展開。機体表面温度が急上昇中。"},reentry_steer:{speaker:"COMMANDER",en:"Pilot, steer clear of the burning debris! Gunners, shoot down the interceptors!",jp:"パイロット、燃え盛る破片を回避しろ！砲手は迎撃機を落とせ！"},city_enter:{speaker:"COMMANDER",en:"We cleared the cloud layer! Entering metropolis airspace. Defend the skyline!",jp:"雲海を突破！都市圏上空に進入。市街地を防衛せよ！"},city_heavy:{speaker:"AI",en:"Caution. High-rise skyscraper corridor ahead. Heavy assault cruisers closing.",jp:"注意。高層ビル街を通過中。敵重襲撃艇が接近中。"},mountain_enter:{speaker:"COMMANDER",en:"Metropolis secured! Pushing into the mountain range toward the enemy cannon!",jp:"都市圏を突破！山岳地帯を抜け、敵巨大砲台の拠点へ向かう！"},mountain_canyon:{speaker:"AI",en:"Low altitude alert. Anti-air batteries and rock spires detected in the canyon.",jp:"低空飛行警報。渓谷内に岩柱および対空砲台を多数確認。"},cannon_sight:{speaker:"COMMANDER",en:"Target sighted! The enemy Giant Cannon! Stop it before it fires!",jp:"目標を視認！敵の巨大砲台だ！発射前に破壊せよ！"},cannon_weakpoints:{speaker:"AI",en:"Weak points locked. Destroy the cooling vents and strike the central firing core!",jp:"弱点をロックオン。冷却ユニットを破壊し、中央発射コアを撃破せよ！"},cannon_charge:{speaker:"AI",en:"Alert! Giant Cannon energy at eighty percent! Concentrate all firepower on the core!",jp:"緊急警報！巨大砲台の充填率80%！全火力をコアに集中せよ！"},cannon_destroyed:{speaker:"COMMANDER",en:"Direct hit! The Giant Cannon is going critical! Pull up, Dragoon Six!",jp:"直撃！巨大砲台が臨界爆発を起こす！機首を上げろ、ドラグーン6！"},mission_complete:{speaker:"COMMANDER",en:"Giant Cannon neutralized! Mission accomplished! Great job, crew!",jp:"巨大砲台の完全沈黙を確認！作戦完了！よくやった、クルー諸君！"},slice_launch:{speaker:"COMMANDER",en:"Catapult charged... Dragoon squadron, launch!",jp:"カタパルト充填完了……ドラグーン隊、発進！"},slice_fleet:{speaker:"AI",en:"Allied fleet seeing us off. Enemy contacts grow denser ahead — stay in formation.",jp:"味方艦隊が見送っています。前方ほど敵影が濃くなります。隊形を維持してください。"},slice_bandits:{speaker:"COMMANDER",en:"Bandits inbound!",jp:"敵機接近！"},slice_cruiser:{speaker:"AI",en:"Cruiser on our flank. Target its turrets.",jp:"側面に敵巡洋艦。砲塔を狙ってください。"},slice_carrier_fleet:{speaker:"COMMANDER",en:"Enemy carrier fleet ahead! Skim their hulls and thread through them!",jp:"前方に中型敵母艦の艦隊だ！表面スレスレを通り抜けろ！"},slice_warp:{speaker:"AI",en:"Warning! Massive warp signature dead ahead! Something enormous is coming through!",jp:"警告！前方に大規模ワープ反応！何か巨大なものが出現します！"},slice_shield:{speaker:"COMMANDER",en:"That mothership is enormous! Its vent is shielded — take out the shield generators!",jp:"でかい母船だ！通気口はシールドで守られている。発生器を破壊せよ！"},slice_shield_down:{speaker:"COMMANDER",en:"Vent shield down! Shoot out the vent grate and dive in!",jp:"通気口シールド消滅！格子を撃ち壊して突入せよ！"},slice_vent_down:{speaker:"AI",en:"Vent grate breached. Diving into the exhaust duct!",jp:"通気口の格子を破壊。排気ダクトへ突入します！"},slice_bay:{speaker:"AI",en:"Exhaust duct. Hot gas and fan wash — hold your line to the hangar!",jp:"排気ダクト内です。熱気とファンの乱流に注意。格納庫まで進路を維持してください！"},slice_hangar:{speaker:"AI",en:"Hangar open. Going in!",jp:"ハッチ開放。突入します！"},slice_hangar_deck:{speaker:"AI",en:"Hangar deck. Parked fighters and fuel tanks — light them up!",jp:"格納庫デッキです。駐機中の敵機と燃料タンクを叩いてください！"},slice_inner_hatch:{speaker:"COMMANDER",en:"Inner hatch ahead! Shoot it down!",jp:"前方に内部ハッチ！撃ってこじ開けろ！"},slice_hatch_down:{speaker:"AI",en:"Hatch breached. Factory deck ahead.",jp:"ハッチ破壊。先は船内工場です。"},slice_factory:{speaker:"AI",en:"Factory deck. They are building fighters on the line — wreck it!",jp:"船内工場です。生産ラインで敵機を量産中 — 破壊してください！"},slice_interior:{speaker:"AI",en:"Hull interior. Watch the bulkheads!",jp:"艦内です。隔壁に注意してください！"},slice_drones:{speaker:"COMMANDER",en:"Defense drones! Almost to the core!",jp:"防衛ドローンだ！コアはもうすぐだ！"},slice_core:{speaker:"AI",en:"Energy core exposed. All guns, fire!",jp:"エネルギーコア露出。全砲門、撃て！"},slice_escape:{speaker:"COMMANDER",en:"Get out of there, Dragoons!",jp:"そこから脱出しろ、ドラグーン隊！"},slice_victory:{speaker:"COMMANDER",en:"Target destroyed. Well done.",jp:"目標破壊。よくやった。"},hull_critical:{speaker:"AI",en:"Warning! Hull integrity critical! Pilot, take evasive action!",jp:"警告！機体装甲が危険域！パイロット、回避行動を取れ！"},mission_failed:{speaker:"COMMANDER",en:"Hull breach! Dragoon Six cannot hold! Emergency retreat!",jp:"装甲限界！これ以上の戦闘継続は不能！緊急離脱せよ！"}};function Zs(i){return 440*Math.pow(2,(i-69)/12)}const Ss={lobby:{bpm:114,bass:[48,0,55,0,43,0,50,0,45,0,52,0,41,0,48,0],lead:[72,0,76,79,74,0,71,0,72,0,76,81,77,0,76,0],arp:[60,64,67,72,59,62,67,71,57,60,64,69,57,60,65,69],drums:[1,0,3,0,2,0,3,0,1,0,3,0,2,0,3,3]},launch:{bpm:140,bass:[38,38,50,38,45,45,57,45,43,43,55,43,45,45,57,47],lead:[74,0,78,81,76,0,73,76,79,0,74,78,81,0,78,74],arp:[62,66,69,74,61,64,69,73,59,62,67,71,61,64,69,76],drums:[1,3,2,3,1,3,2,3,1,3,2,3,1,3,2,2]},space:{bpm:150,bass:[43,43,55,43,38,38,50,38,48,48,60,48,50,50,62,50],lead:[79,0,74,76,78,0,74,0,76,0,72,76,74,0,79,0],arp:[59,62,67,71,57,62,66,69,60,64,67,72,57,62,66,74],drums:[1,3,2,3,1,3,2,3,1,3,2,3,1,3,2,2]},boss_ship:{bpm:158,bass:[45,45,57,45,43,43,55,43,50,50,62,50,45,45,57,52],lead:[81,0,76,73,79,0,74,71,78,0,74,69,76,0,81,0],arp:[57,61,64,69,55,59,62,67,54,57,62,66,57,61,64,69],drums:[1,3,2,3,1,3,2,3,1,3,2,3,1,3,2,2]},reentry:{bpm:156,bass:[40,40,52,40,45,45,57,45,47,47,59,47,45,45,57,45],lead:[76,0,80,83,81,0,76,80,83,0,78,83,81,0,76,0],arp:[52,56,59,64,57,61,64,69,59,63,66,71,57,61,64,69],drums:[1,3,2,3,1,3,2,3,1,3,2,3,1,3,2,2]},city:{bpm:148,bass:[48,0,55,48,41,0,48,41,43,0,50,43,48,0,55,60],lead:[72,0,76,79,77,0,72,76,79,0,74,79,84,0,79,76],arp:[60,64,67,72,57,60,65,69,59,62,67,71,60,64,67,72],drums:[1,3,2,3,1,3,2,3,1,3,2,3,1,3,2,2]},mountain:{bpm:150,bass:[43,43,55,43,48,48,60,48,43,43,55,43,50,50,62,50],lead:[74,0,79,0,76,0,72,76,74,0,79,0,78,0,74,0],arp:[59,62,67,71,60,64,67,72,59,62,67,71,57,62,66,69],drums:[1,3,2,3,1,3,2,3,1,3,2,3,1,3,2,2]},boss_final:{bpm:166,bass:[38,38,50,38,48,48,60,48,43,43,55,43,38,38,50,45],lead:[74,0,78,81,84,0,79,76,79,0,74,78,81,0,86,81],arp:[50,54,57,62,48,52,55,60,43,50,55,59,50,54,57,62],drums:[1,3,2,3,1,3,2,3,1,3,2,3,1,2,2,2]},victory:{bpm:128,bass:[48,0,48,0,50,0,50,0,52,0,55,0,48,0,0,0],lead:[72,0,76,79,84,0,79,0,81,0,79,76,72,0,0,0],arp:[60,64,67,72,62,65,69,74,64,67,71,76,60,64,67,72],drums:[1,0,3,0,2,0,3,1,1,0,3,0,2,2,1,0]}};class Hh{constructor(t){if(this.ctx=null,this.masterGain=null,this.bgmGain=null,this.sfxGain=null,this.noiseBuffer=null,this.bgmEnabled=!0,this.sfxEnabled=!0,this.voiceEnabled=!0,this.bgmMode="lobby",this.stepIndex=0,this.nextNoteTime=0,this.schedulerId=null,this.onVoiceCaption=t||(()=>{}),this.enVoices=[],typeof window<"u"&&"speechSynthesis"in window){const e=()=>{const n=window.speechSynthesis.getVoices()||[];this.enVoices=n.filter(s=>s.lang&&s.lang.toLowerCase().startsWith("en"))};e(),window.speechSynthesis.onvoiceschanged=e}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.8,this.masterGain.connect(this.ctx.destination),this.bgmGain=this.ctx.createGain(),this.bgmGain.gain.value=this.bgmEnabled?.34:0,this.bgmGain.connect(this.masterGain),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxEnabled?.55:0,this.sfxGain.connect(this.masterGain);const e=this.ctx.sampleRate,n=this.ctx.createBuffer(1,e*1.5,e),s=n.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.noiseBuffer=n,this._startWindLoop(),this.startSequencer()}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}_startWindLoop(){if(!this.ctx||this.windGain)return;const t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer,t.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=420,this.windFilter.Q.value=.7,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,t.connect(this.windFilter).connect(this.windGain).connect(this.sfxGain),t.start(),this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.value=52;const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=240,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc.connect(e).connect(this.engineGain).connect(this.sfxGain),this.engineOsc.start(),this._windLevel=-1}setWind(t,e=0){if(!this.ctx||!this.windGain)return;const n=Math.max(0,Math.min(1,t||0));if(Math.abs(n-this._windLevel)<.015)return;this._windLevel=n;const s=this.ctx.currentTime,r=this.sfxEnabled?Math.pow(n,1.6)*.34*(1-e*.55):0;this.windGain.gain.setTargetAtTime(r,s,.14),this.windFilter.frequency.setTargetAtTime(360+n*1900,s,.16);const a=this.sfxEnabled?.012+n*.075:0;this.engineGain.gain.setTargetAtTime(a,s,.18),this.engineOsc.frequency.setTargetAtTime(48+n*74,s,.2)}playCatapultCharge(){if(!this.sfxEnabled||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(72,t),e.frequency.exponentialRampToValueAtTime(640,t+3.1);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(300,t),s.frequency.exponentialRampToValueAtTime(2600,t+3.1),n.gain.setValueAtTime(.001,t),n.gain.exponentialRampToValueAtTime(.13,t+2.9),n.gain.exponentialRampToValueAtTime(.001,t+3.35),e.connect(s).connect(n).connect(this.sfxGain),e.start(t),e.stop(t+3.4);for(let r=0;r<6;r++){const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.value=880+r*160;const l=t+.4+r*.48;o.gain.setValueAtTime(.07,l),o.gain.exponentialRampToValueAtTime(.001,l+.09),a.connect(o).connect(this.sfxGain),a.start(l),a.stop(l+.1)}}playCatapultLaunch(){if(!this.sfxEnabled||!this.ctx||!this.noiseBuffer)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.Q.value=.8,n.frequency.setValueAtTime(240,t),n.frequency.exponentialRampToValueAtTime(3400,t+1.6),n.frequency.exponentialRampToValueAtTime(900,t+3.2);const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.exponentialRampToValueAtTime(.5,t+.35),s.gain.exponentialRampToValueAtTime(.001,t+3.4),e.connect(n).connect(s).connect(this.sfxGain),e.start(t),e.stop(t+3.5);const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(120,t),r.frequency.exponentialRampToValueAtTime(34,t+1.8),a.gain.setValueAtTime(.42,t),a.gain.exponentialRampToValueAtTime(.001,t+2),r.connect(a).connect(this.sfxGain),r.start(t),r.stop(t+2.1)}playWarp(){if(!this.sfxEnabled||!this.ctx||!this.noiseBuffer)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(38,t),e.frequency.exponentialRampToValueAtTime(96,t+2.6),e.frequency.exponentialRampToValueAtTime(30,t+5.2),n.gain.setValueAtTime(.001,t),n.gain.exponentialRampToValueAtTime(.5,t+2.4),n.gain.exponentialRampToValueAtTime(.001,t+5.6),e.connect(n).connect(this.sfxGain),e.start(t),e.stop(t+5.7);const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer,s.loop=!0;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(180,t),r.frequency.exponentialRampToValueAtTime(2400,t+3),r.frequency.exponentialRampToValueAtTime(160,t+5.4);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,t),a.gain.exponentialRampToValueAtTime(.34,t+2.8),a.gain.exponentialRampToValueAtTime(.001,t+5.6),s.connect(r).connect(a).connect(this.sfxGain),s.start(t),s.stop(t+5.7);const o=t+3.1,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(150,o),l.frequency.exponentialRampToValueAtTime(26,o+1.6),c.gain.setValueAtTime(.55,o),c.gain.exponentialRampToValueAtTime(.001,o+1.8),l.connect(c).connect(this.sfxGain),l.start(o),l.stop(o+1.9),this.playWarning()}setBgmEnabled(t){this.bgmEnabled=t,this.bgmGain&&this.ctx&&this.bgmGain.gain.setTargetAtTime(t?.34:0,this.ctx.currentTime,.04)}setSfxEnabled(t){this.sfxEnabled=t,this.sfxGain&&this.ctx&&this.sfxGain.gain.setTargetAtTime(t?.55:0,this.ctx.currentTime,.04)}setVoiceEnabled(t){this.voiceEnabled=t,!t&&typeof window<"u"&&"speechSynthesis"in window&&window.speechSynthesis.cancel()}setBgmMode(t){Ss[t]&&(this.bgmMode=t)}startSequencer(){this.schedulerId||(this.nextNoteTime=this.ctx.currentTime+.06,this.schedulerId=setInterval(()=>{if(!(!this.ctx||this.ctx.state!=="running"))for(;this.nextNoteTime<this.ctx.currentTime+.14;){this.scheduleStep(this.stepIndex,this.nextNoteTime);const e=60/(Ss[this.bgmMode]||Ss.space).bpm/4;this.nextNoteTime+=e,this.stepIndex=(this.stepIndex+1)%16}},35))}scheduleStep(t,e){if(!this.bgmEnabled||!this.ctx)return;const n=Ss[this.bgmMode]||Ss.space,s=60/n.bpm/4,r=n.bass[t];if(r>0){const c=this.ctx.createOscillator(),h=this.ctx.createBiquadFilter(),u=this.ctx.createGain();c.type="sawtooth",c.frequency.setValueAtTime(Zs(r),e),h.type="lowpass",h.frequency.setValueAtTime(920,e),h.frequency.exponentialRampToValueAtTime(220,e+s*.9),u.gain.setValueAtTime(.32,e),u.gain.exponentialRampToValueAtTime(.001,e+s*.95),c.connect(h).connect(u).connect(this.bgmGain),c.start(e),c.stop(e+s)}const a=n.arp[t];if(a>0){const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="triangle",c.frequency.setValueAtTime(Zs(a),e),h.gain.setValueAtTime(.14,e),h.gain.exponentialRampToValueAtTime(.001,e+s*.85),c.connect(h).connect(this.bgmGain),c.start(e),c.stop(e+s)}if(t%4===0)for(const c of[n.arp[t],n.arp[t+1],n.arp[t+2]]){const h=this.ctx.createOscillator(),u=this.ctx.createGain();h.type="triangle",h.frequency.setValueAtTime(Zs(c),e),u.gain.setValueAtTime(.045,e),u.gain.exponentialRampToValueAtTime(.001,e+s*4.2),h.connect(u).connect(this.bgmGain),h.start(e),h.stop(e+s*4.3)}const o=n.lead[t];if(o>0){const c=this.ctx.createOscillator(),h=this.ctx.createBiquadFilter(),u=this.ctx.createGain();c.type="square",c.frequency.setValueAtTime(Zs(o),e),h.type="lowpass",h.frequency.setValueAtTime(2600,e),u.gain.setValueAtTime(.15,e),u.gain.exponentialRampToValueAtTime(.001,e+s*1.75),c.connect(h).connect(u).connect(this.bgmGain),c.start(e),c.stop(e+s*1.8)}const l=n.drums[t];if(l===1){const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="sine",c.frequency.setValueAtTime(145,e),c.frequency.exponentialRampToValueAtTime(42,e+.11),h.gain.setValueAtTime(.45,e),h.gain.exponentialRampToValueAtTime(.001,e+.13),c.connect(h).connect(this.bgmGain),c.start(e),c.stop(e+.14)}else if(l===2&&this.noiseBuffer){const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="highpass",h.frequency.setValueAtTime(1100,e);const u=this.ctx.createGain();u.gain.setValueAtTime(.24,e),u.gain.exponentialRampToValueAtTime(.001,e+.12),c.connect(h).connect(u).connect(this.bgmGain),c.start(e),c.stop(e+.13)}else if(l===3&&this.noiseBuffer){const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="highpass",h.frequency.setValueAtTime(6500,e);const u=this.ctx.createGain();u.gain.setValueAtTime(.08,e),u.gain.exponentialRampToValueAtTime(.001,e+.045),c.connect(h).connect(u).connect(this.bgmGain),c.start(e),c.stop(e+.05)}}playLaser(t=1,e=!1){if(!this.sfxEnabled||!this.ctx)return;const n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain(),a=1+(t-1)%6*.07;e?(s.type="sawtooth",s.frequency.setValueAtTime(520*a,n),s.frequency.exponentialRampToValueAtTime(95,n+.34),r.gain.setValueAtTime(.38,n),r.gain.exponentialRampToValueAtTime(.001,n+.36),s.connect(r).connect(this.sfxGain),s.start(n),s.stop(n+.38)):(s.type="square",s.frequency.setValueAtTime(980*a,n),s.frequency.exponentialRampToValueAtTime(240*a,n+.085),r.gain.setValueAtTime(.14,n),r.gain.exponentialRampToValueAtTime(.001,n+.09),s.connect(r).connect(this.sfxGain),s.start(n),s.stop(n+.095))}playHit(t=!1){if(!this.sfxEnabled||!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type=t?"sine":"triangle",n.frequency.setValueAtTime(t?620:1240,e),n.frequency.exponentialRampToValueAtTime(t?480:620,e+.055),s.gain.setValueAtTime(.14,e),s.gain.exponentialRampToValueAtTime(.001,e+.06),n.connect(s).connect(this.sfxGain),n.start(e),n.stop(e+.065)}playExplosion(t=1.2){if(!this.sfxEnabled||!this.ctx||!this.noiseBuffer)return;const e=this.ctx.currentTime,n=Math.min(1.2,.25+t*.16),s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(t>2.2?950:1400,e),r.frequency.exponentialRampToValueAtTime(90,e+n);const a=this.ctx.createGain();if(a.gain.setValueAtTime(Math.min(.65,.24+t*.1),e),a.gain.exponentialRampToValueAtTime(.001,e+n),s.connect(r).connect(a).connect(this.sfxGain),s.start(e),s.stop(e+n+.02),t>=2){const o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(110,e),o.frequency.exponentialRampToValueAtTime(28,e+n*.9),l.gain.setValueAtTime(.42,e),l.gain.exponentialRampToValueAtTime(.001,e+n),o.connect(l).connect(this.sfxGain),o.start(e),o.stop(e+n)}}playDamage(){if(!this.sfxEnabled||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(175,t),e.frequency.exponentialRampToValueAtTime(48,t+.26),n.gain.setValueAtTime(.45,t),n.gain.exponentialRampToValueAtTime(.001,t+.28),e.connect(n).connect(this.sfxGain),e.start(t),e.stop(t+.3)}playEvade(){if(!this.sfxEnabled||!this.ctx)return;const t=this.ctx.currentTime;[660,990].forEach((e,n)=>{const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="triangle",s.frequency.setValueAtTime(e,t+n*.055),r.gain.setValueAtTime(.16,t+n*.055),r.gain.exponentialRampToValueAtTime(.001,t+n*.055+.12),s.connect(r).connect(this.sfxGain),s.start(t+n*.055),s.stop(t+n*.055+.13)})}playWarning(){if(!this.sfxEnabled||!this.ctx)return;const t=this.ctx.currentTime;for(let e=0;e<2;e++){const n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(760,t+e*.22),n.frequency.linearRampToValueAtTime(520,t+e*.22+.16),s.gain.setValueAtTime(.22,t+e*.22),s.gain.exponentialRampToValueAtTime(.001,t+e*.22+.18),n.connect(s).connect(this.sfxGain),n.start(t+e*.22),n.stop(t+e*.22+.19)}}playRadioBeep(){if(!this.sfxEnabled||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(1480,t),e.frequency.setValueAtTime(1860,t+.045),n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+.11),e.connect(n).connect(this.sfxGain),e.start(t),e.stop(t+.12)}speakCue(t){const e=Vh[t];if(e&&(this.playRadioBeep(),this.onVoiceCaption(e),!!this.voiceEnabled&&!(typeof window>"u"||!("speechSynthesis"in window))))try{window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(e.en);if(n.lang="en-US",n.volume=1,e.speaker==="AI"?(n.pitch=1.15,n.rate=1.08):(n.pitch=.9,n.rate=1.04),this.enVoices.length>0){const s=e.speaker==="AI"?this.enVoices.find(r=>/google us|samantha|zira|female/i.test(r.name))||this.enVoices[0]:this.enVoices.find(r=>/david|daniel|alex|google uk|male/i.test(r.name))||this.enVoices[0];s&&(n.voice=s)}window.speechSynthesis.speak(n)}catch{}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wo="170",Wh=0,xl=1,Xh=2,qc=1,qh=2,qn=3,On=0,Ke=1,fn=2,ci=0,ss=1,We=2,vl=3,Ml=4,Yh=5,Ei=100,jh=101,$h=102,Zh=103,Jh=104,Kh=200,Qh=201,tu=202,eu=203,$a=204,Za=205,nu=206,iu=207,su=208,ru=209,au=210,ou=211,lu=212,cu=213,hu=214,Ja=0,Ka=1,Qa=2,ls=3,to=4,eo=5,no=6,io=7,Xo=0,uu=1,fu=2,hi=0,du=1,pu=2,mu=3,gu=4,_u=5,xu=6,vu=7,Yc=300,cs=301,hs=302,so=303,ro=304,Kr=306,ao=1e3,Ri=1001,oo=1002,pn=1003,Mu=1004,Js=1005,Un=1006,oa=1007,Ci=1008,Kn=1009,jc=1010,$c=1011,ks=1012,qo=1013,Li=1014,Nn=1015,qs=1016,Yo=1017,jo=1018,us=1020,Zc=35902,Jc=1021,Kc=1022,Rn=1023,Qc=1024,th=1025,rs=1026,fs=1027,$o=1028,Zo=1029,eh=1030,Jo=1031,Ko=1033,Rr=33776,Cr=33777,Pr=33778,Lr=33779,lo=35840,co=35841,ho=35842,uo=35843,fo=36196,po=37492,mo=37496,go=37808,_o=37809,xo=37810,vo=37811,Mo=37812,yo=37813,So=37814,bo=37815,wo=37816,Eo=37817,To=37818,Ao=37819,Ro=37820,Co=37821,Ir=36492,Po=36494,Lo=36495,nh=36283,Io=36284,Do=36285,Uo=36286,yu=3200,Su=3201,Qo=0,bu=1,li="",_n="srgb",gs="srgb-linear",Qr="linear",fe="srgb",zi=7680,yl=519,wu=512,Eu=513,Tu=514,ih=515,Au=516,Ru=517,Cu=518,Pu=519,Sl=35044,Ks=35048,bl="300 es",Yn=2e3,Br=2001;class _s{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],la=Math.PI/180,No=180/Math.PI;function xs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function Lu(i,t){return(i%t+t)%t}function ca(i,t,e){return(1-e)*i+e*t}function bs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,s,r,a,o,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],_=s[1],y=s[4],x=s[7],C=s[2],T=s[5],R=s[8];return r[0]=a*v+o*_+l*C,r[3]=a*m+o*y+l*T,r[6]=a*d+o*x+l*R,r[1]=c*v+h*_+u*C,r[4]=c*m+h*y+u*T,r[7]=c*d+h*x+u*R,r[2]=f*v+p*_+g*C,r[5]=f*m+p*y+g*T,r[8]=f*d+p*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ha.makeScale(t,e)),this}rotate(t){return this.premultiply(ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ha=new jt;function sh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){const i=zr("canvas");return i.style.display="block",i}const wl={};function Ds(i){i in wl||(wl[i]=!0,console.warn(i))}function Du(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Uu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Nu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const oe={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?Qr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const El=[.64,.33,.3,.6,.15,.06],Tl=[.2126,.7152,.0722],Al=[.3127,.329],Rl=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[gs]:{primaries:El,whitePoint:Al,transfer:Qr,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:Tl,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:El,whitePoint:Al,transfer:fe,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:Tl,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}});let ki;class Fu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ki===void 0&&(ki=zr("canvas")),ki.width=t.width,ki.height=t.height;const n=ki.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ou=0;class rh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ua(s[a].image)):r.push(ua(s[a]))}else r=ua(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bu=0;class Qe extends _s{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,n=Ri,s=Ri,r=Un,a=Ci,o=Rn,l=Kn,c=Qe.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=xs(),this.name="",this.source=new rh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ao:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ao:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Yc;Qe.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,s=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(p+1)/2,C=(d+1)/2,T=(h+f)/4,R=(u+v)/4,L=(g+m)/4;return y>x&&y>C?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=R/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=L/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=R/r,s=L/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zu extends _s{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new rh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends zu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ah extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ku extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==p||h!==g){let m=1-o;const d=l*f+c*p+h*g+u*v,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const C=Math.sqrt(y),T=Math.atan2(C,d*_);m=Math.sin(m*T)/C,o=Math.sin(o*T)/C}const x=o*_;if(l=l*m+f*x,c=c*m+p*x,h=h*m+g*x,u=u*m+v*x,m===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-o*p,t[e+2]=c*g+h*p+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fa.copy(this).projectOnVector(t),this.sub(fa)}reflect(t){return this.sub(fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fa=new I,Pl=new dn;class Ui{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),tr.subVectors(this.max,ws),Gi.subVectors(t.a,ws),Vi.subVectors(t.b,ws),Hi.subVectors(t.c,ws),ei.subVectors(Vi,Gi),ni.subVectors(Hi,Vi),mi.subVectors(Gi,Hi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-mi.z,mi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,mi.z,0,-mi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-mi.y,mi.x,0];return!da(e,Gi,Vi,Hi,tr)||(e=[1,0,0,0,1,0,0,0,1],!da(e,Gi,Vi,Hi,tr))?!1:(er.crossVectors(ei,ni),e=[er.x,er.y,er.z],da(e,Gi,Vi,Hi,tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Gn=[new I,new I,new I,new I,new I,new I,new I,new I],yn=new I,Qs=new Ui,Gi=new I,Vi=new I,Hi=new I,ei=new I,ni=new I,mi=new I,ws=new I,tr=new I,er=new I,gi=new I;function da(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gi.fromArray(i,r);const o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),l=t.dot(gi),c=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Gu=new Ui,Es=new I,pa=new I;class Ni{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Gu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Es.subVectors(t,this.center);const e=Es.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Es.copy(t.center).add(pa)),this.expandByPoint(Es.copy(t.center).sub(pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vn=new I,ma=new I,nr=new I,ii=new I,ga=new I,ir=new I,_a=new I;class tl{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ma.copy(t).add(e).multiplyScalar(.5),nr.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(ma);const r=t.distanceTo(e)*.5,a=-this.direction.dot(nr),o=ii.dot(this.direction),l=-ii.dot(nr),c=ii.lengthSq(),h=Math.abs(1-a*a);let u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ma).addScaledVector(nr,f),p}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);const n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,r){ga.subVectors(e,t),ir.subVectors(n,t),_a.crossVectors(ga,ir);let a=this.direction.dot(_a),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ii.subVectors(this.origin,t);const l=o*this.direction.dot(ir.crossVectors(ii,ir));if(l<0)return null;const c=o*this.direction.dot(ga.cross(ii));if(c<0||l+c>a)return null;const h=-o*ii.dot(_a);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,s,r,a,o,l,c,h,u,f,p,g,v,m){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,p,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,p,g,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Wi.setFromMatrixColumn(t,0).length(),r=1/Wi.setFromMatrixColumn(t,1).length(),a=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vu,t,Hu)}lookAt(t,e,n){const s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),si.crossVectors(n,on),si.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),si.crossVectors(n,on)),si.normalize(),sr.crossVectors(on,si),s[0]=si.x,s[4]=sr.x,s[8]=on.x,s[1]=si.y,s[5]=sr.y,s[9]=on.y,s[2]=si.z,s[6]=sr.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],_=n[3],y=n[7],x=n[11],C=n[15],T=s[0],R=s[4],L=s[8],M=s[12],S=s[1],A=s[5],N=s[9],D=s[13],B=s[2],q=s[6],k=s[10],J=s[14],W=s[3],dt=s[7],_t=s[11],Et=s[15];return r[0]=a*T+o*S+l*B+c*W,r[4]=a*R+o*A+l*q+c*dt,r[8]=a*L+o*N+l*k+c*_t,r[12]=a*M+o*D+l*J+c*Et,r[1]=h*T+u*S+f*B+p*W,r[5]=h*R+u*A+f*q+p*dt,r[9]=h*L+u*N+f*k+p*_t,r[13]=h*M+u*D+f*J+p*Et,r[2]=g*T+v*S+m*B+d*W,r[6]=g*R+v*A+m*q+d*dt,r[10]=g*L+v*N+m*k+d*_t,r[14]=g*M+v*D+m*J+d*Et,r[3]=_*T+y*S+x*B+C*W,r[7]=_*R+y*A+x*q+C*dt,r[11]=_*L+y*N+x*k+C*_t,r[15]=_*M+y*D+x*J+C*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*p-n*l*p)+v*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],_=u*m*c-v*f*c+v*l*p-o*m*p-u*l*d+o*f*d,y=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,x=h*v*c-g*u*c+g*o*p-a*v*p-h*o*d+a*u*d,C=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,T=e*_+n*y+s*x+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=_*R,t[1]=(v*f*r-u*m*r-v*s*p+n*m*p+u*s*d-n*f*d)*R,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*d+n*l*d)*R,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*p-n*l*p)*R,t[4]=y*R,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*R,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*R,t[8]=x*R,t[9]=(g*u*r-h*v*r-g*n*p+e*v*p+h*n*d-e*u*d)*R,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*d+e*o*d)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*R,t[12]=C*R,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*R,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,v=a*h,m=a*u,d=o*u,_=l*c,y=l*h,x=l*u,C=n.x,T=n.y,R=n.z;return s[0]=(1-(v+d))*C,s[1]=(p+x)*C,s[2]=(g-y)*C,s[3]=0,s[4]=(p-x)*T,s[5]=(1-(f+d))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+y)*R,s[9]=(m-_)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Wi.set(s[0],s[1],s[2]).length();const a=Wi.set(s[4],s[5],s[6]).length(),o=Wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);const c=1/r,h=1/a,u=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,e.setFromRotationMatrix(Sn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Yn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let p,g;if(o===Yn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Br)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,p=(n+s)*h;let g,v;if(o===Yn)g=(a+r)*u,v=-2*u;else if(o===Br)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Wi=new I,Sn=new ee,Vu=new I(0,0,0),Hu=new I(1,1,1),si=new I,sr=new I,on=new I,Ll=new ee,Il=new dn;class Ye{constructor(t=0,e=0,n=0,s=Ye.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ll,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Il.setFromEuler(this),this.setFromQuaternion(Il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ye.DEFAULT_ORDER="XYZ";class oh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wu=0;const Dl=new I,Xi=new dn,Hn=new ee,rr=new I,Ts=new I,Xu=new I,qu=new dn,Ul=new I(1,0,0),Nl=new I(0,1,0),Fl=new I(0,0,1),Ol={type:"added"},Yu={type:"removed"},qi={type:"childadded",child:null},xa={type:"childremoved",child:null};class De extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new I,e=new Ye,n=new dn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new jt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(Ul,t)}rotateY(t){return this.rotateOnAxis(Nl,t)}rotateZ(t){return this.rotateOnAxis(Fl,t)}translateOnAxis(t,e){return Dl.copy(t).applyQuaternion(this.quaternion),this.position.add(Dl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ul,t)}translateY(t){return this.translateOnAxis(Nl,t)}translateZ(t){return this.translateOnAxis(Fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rr.copy(t):rr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ts,rr,this.up):Hn.lookAt(rr,Ts,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ol),qi.child=t,this.dispatchEvent(qi),qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yu),xa.child=t,this.dispatchEvent(xa),xa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ol),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,t,Xu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,qu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}De.DEFAULT_UP=new I(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new I,Wn=new I,va=new I,Xn=new I,Yi=new I,ji=new I,Bl=new I,Ma=new I,ya=new I,Sa=new I,ba=new de,wa=new de,Ea=new de;class Tn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Wn.subVectors(n,e),va.subVectors(t,e);const a=bn.dot(bn),o=bn.dot(Wn),l=bn.dot(va),c=Wn.dot(Wn),h=Wn.dot(va),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ba.setScalar(0),wa.setScalar(0),Ea.setScalar(0),ba.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,n),Ea.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ba,r.x),a.addScaledVector(wa,r.y),a.addScaledVector(Ea,r.z),a}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Wn.subVectors(t,e),bn.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),bn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Yi.subVectors(s,n),ji.subVectors(r,n),Ma.subVectors(t,n);const l=Yi.dot(Ma),c=ji.dot(Ma);if(l<=0&&c<=0)return e.copy(n);ya.subVectors(t,s);const h=Yi.dot(ya),u=ji.dot(ya);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Yi,a);Sa.subVectors(t,r);const p=Yi.dot(Sa),g=ji.dot(Sa);if(g>=0&&p<=g)return e.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ji,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Bl.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Bl,o);const d=1/(m+v+f);return a=v*d,o=f*d,e.copy(n).addScaledVector(Yi,a).addScaledVector(ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Ta(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Lu(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ta(a,r,t+1/3),this.g=Ta(a,r,t),this.b=Ta(a,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){const n=lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return oe.fromWorkingColorSpace(Ve.copy(this),t),Math.round(qe(Ve.r*255,0,255))*65536+Math.round(qe(Ve.g*255,0,255))*256+Math.round(qe(Ve.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Ve.copy(this),e);const n=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=_n){oe.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,s=Ve.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(ar);const n=ca(ri.h,ar.h,e),s=ca(ri.s,ar.s,e),r=ca(ri.l,ar.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Xt;Xt.NAMES=lh;let ju=0;class di extends _s{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=xs(),this.name="",this.blending=ss,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=Za,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$a&&(n.blendSrc=this.blendSrc),this.blendDst!==Za&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xe extends di{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new I,or=new pt;class ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sl,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)or.fromBufferAttribute(this,e),or.applyMatrix3(t),this.setXY(e,or.x,or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bs(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bs(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bs(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sl&&(t.usage=this.usage),t}}class ch extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class hh extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let $u=0;const gn=new ee,Aa=new De,$i=new I,ln=new Ui,As=new Ui,Fe=new I;class Me extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sh(t)?hh:ch)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return Aa.lookAt(t),Aa.updateMatrix(),this.applyMatrix4(Aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(ln.min,As.min),ln.expandByPoint(Fe),Fe.addVectors(ln.max,As.max),ln.expandByPoint(Fe)):(ln.expandByPoint(As.min),ln.expandByPoint(As.max))}ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fe.fromBufferAttribute(o,c),l&&($i.fromBufferAttribute(t,c),Fe.add($i)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new I,l[L]=new I;const c=new I,h=new I,u=new I,f=new pt,p=new pt,g=new pt,v=new I,m=new I;function d(L,M,S){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),p.sub(f),g.sub(f);const A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(A),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),o[L].add(v),o[M].add(v),o[S].add(v),l[L].add(m),l[M].add(m),l[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,M=_.length;L<M;++L){const S=_[L],A=S.start,N=S.count;for(let D=A,B=A+N;D<B;D+=3)d(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const y=new I,x=new I,C=new I,T=new I;function R(L){C.fromBufferAttribute(s,L),T.copy(C);const M=o[L];y.copy(M),y.sub(C.multiplyScalar(C.dot(M))).normalize(),x.crossVectors(T,M);const A=x.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,A)}for(let L=0,M=_.length;L<M;++L){const S=_[L],A=S.start,N=S.count;for(let D=A,B=A+N;D<B;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new ge(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zl=new ee,_i=new tl,lr=new Ni,kl=new I,cr=new I,hr=new I,ur=new I,Ra=new I,fr=new I,Gl=new I,dr=new I;class Qt extends De{constructor(t=new Me,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Ra.fromBufferAttribute(u,t),a?fr.addScaledVector(Ra,h):fr.addScaledVector(Ra.sub(e),h))}e.add(fr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(lr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(lr,kl)===null||_i.origin.distanceToSquared(kl)>(t.far-t.near)**2))&&(zl.copy(r).invert(),_i.copy(t.ray).applyMatrix4(zl),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=a[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,C=y;x<C;x+=3){const T=o.getX(x),R=o.getX(x+1),L=o.getX(x+2);s=pr(this,d,t,n,c,h,u,T,R,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const _=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=pr(this,a,t,n,c,h,u,_,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=a[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,C=y;x<C;x+=3){const T=x,R=x+1,L=x+2;s=pr(this,d,t,n,c,h,u,T,R,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const _=m,y=m+1,x=m+2;s=pr(this,a,t,n,c,h,u,_,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Zu(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===On,o),l===null)return null;dr.copy(o),dr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(dr);return c<e.near||c>e.far?null:{distance:c,point:dr.clone(),object:i}}function pr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,cr),i.getVertexPosition(l,hr),i.getVertexPosition(c,ur);const h=Zu(i,t,e,n,cr,hr,ur,Gl);if(h){const u=new I;Tn.getBarycoord(Gl,cr,hr,ur,u),s&&(h.uv=Tn.getInterpolatedAttribute(s,o,l,c,u,new pt)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,o,l,c,u,new pt)),a&&(h.normal=Tn.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};Tn.getNormal(cr,hr,ur,f.normal),h.face=f,h.barycoord=u}return h}class Fi extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(v,m,d,_,y,x,C,T,R,L,M){const S=x/R,A=C/L,N=x/2,D=C/2,B=T/2,q=R+1,k=L+1;let J=0,W=0;const dt=new I;for(let _t=0;_t<k;_t++){const Et=_t*A-D;for(let Vt=0;Vt<q;Vt++){const ie=Vt*S-N;dt[v]=ie*_,dt[m]=Et*y,dt[d]=B,c.push(dt.x,dt.y,dt.z),dt[v]=0,dt[m]=0,dt[d]=T>0?1:-1,h.push(dt.x,dt.y,dt.z),u.push(Vt/R),u.push(1-_t/L),J+=1}}for(let _t=0;_t<L;_t++)for(let Et=0;Et<R;Et++){const Vt=f+Et+q*_t,ie=f+Et+q*(_t+1),j=f+(Et+1)+q*(_t+1),ct=f+(Et+1)+q*_t;l.push(Vt,ie,ct),l.push(ie,j,ct),W+=6}o.addGroup(p,W,M),p+=W,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){const t={};for(let e=0;e<i.length;e++){const n=ds(i[e]);for(const s in n)t[s]=n[s]}return t}function Ju(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Ku={clone:ds,merge:je};var Qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends di{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qu,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Ju(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class fh extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new I,Vl=new pt,Hl=new pt;class un extends fh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Vl,Hl),e.subVectors(Hl,Vl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(la*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zi=-90,Ji=1;class ef extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(Zi,Ji,t,e);s.layers=this.layers,this.add(s);const r=new un(Zi,Ji,t,e);r.layers=this.layers,this.add(r);const a=new un(Zi,Ji,t,e);a.layers=this.layers,this.add(a);const o=new un(Zi,Ji,t,e);o.layers=this.layers,this.add(o);const l=new un(Zi,Ji,t,e);l.layers=this.layers,this.add(l);const c=new un(Zi,Ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class dh extends Qe{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:cs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class nf extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new dh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ci});r.uniforms.tEquirect.value=e;const a=new Qt(s,r),o=e.minFilter;return e.minFilter===Ci&&(e.minFilter=Un),new ef(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Ca=new I,sf=new I,rf=new jt;class bi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ca.subVectors(n,e).cross(sf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ca),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rf.getNormalMatrix(t),s=this.coplanarPoint(Ca).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new Ni,mr=new I;class el{constructor(t=new bi,e=new bi,n=new bi,s=new bi,r=new bi,a=new bi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],d=s[12],_=s[13],y=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-p,x-d).normalize(),n[1].setComponents(l+r,f+c,m+p,x+d).normalize(),n[2].setComponents(l+a,f+h,m+g,x+_).normalize(),n[3].setComponents(l-a,f-h,m-g,x-_).normalize(),n[4].setComponents(l-o,f-u,m-v,x-y).normalize(),e===Yn)n[5].setComponents(l+o,f+u,m+v,x+y).normalize();else if(e===Br)n[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(mr.x=s.normal.x>0?t.max.x:t.min.x,mr.y=s.normal.y>0?t.max.y:t.min.y,mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ph(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function af(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Cn extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){const _=d*f-a;for(let y=0;y<c;y++){const x=y*u-r;g.push(x,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<o;_++){const y=_+c*d,x=_+c*(d+1),C=_+1+c*(d+1),T=_+1+c*d;p.push(y,x,T),p.push(x,C,T)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.width,t.height,t.widthSegments,t.heightSegments)}}var of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lf=`#ifdef USE_ALPHAHASH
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
#endif`,cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,df=`#ifdef USE_AOMAP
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
#endif`,pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mf=`#ifdef USE_BATCHING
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
#endif`,gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mf=`#ifdef USE_IRIDESCENCE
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
#endif`,yf=`#ifdef USE_BUMPMAP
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pf=`#define PI 3.141592653589793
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
} // validated`,Lf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,If=`vec3 transformedNormal = objectNormal;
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
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jf=`#ifdef USE_GRADIENTMAP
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
}`,$f=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kf=`uniform bool receiveShadow;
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
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sd=`PhysicalMaterial material;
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
#endif`,rd=`struct PhysicalMaterial {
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
}`,ad=`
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
#endif`,od=`#if defined( RE_IndirectDiffuse )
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
#endif`,ld=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ud=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,md=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gd=`#if defined( USE_POINTS_UV )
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
#endif`,_d=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Md=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sd=`#ifdef USE_MORPHTARGETS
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
#endif`,bd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ed=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Td=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cd=`#ifdef USE_NORMALMAP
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
#endif`,Pd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ld=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Id=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ud=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Od=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xd=`float getShadowMask() {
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
}`,qd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,jd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$d=`#ifdef USE_SKINNING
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
#endif`,Zd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,op=`uniform sampler2D t2D;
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`#include <common>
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
}`,dp=`#if DEPTH_PACKING == 3200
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
}`,pp=`#define DISTANCE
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
}`,mp=`#define DISTANCE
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`uniform float scale;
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
}`,vp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,yp=`uniform vec3 diffuse;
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
}`,Sp=`#define LAMBERT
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
}`,bp=`#define LAMBERT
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
}`,wp=`#define MATCAP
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
}`,Ep=`#define MATCAP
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
}`,Tp=`#define NORMAL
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
}`,Ap=`#define NORMAL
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
}`,Rp=`#define PHONG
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
}`,Cp=`#define PHONG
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
}`,Pp=`#define STANDARD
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
}`,Lp=`#define STANDARD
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
}`,Ip=`#define TOON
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
}`,Dp=`#define TOON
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
}`,Up=`uniform float size;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Op=`uniform vec3 color;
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
}`,Bp=`uniform float rotation;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:of,alphahash_pars_fragment:lf,alphamap_fragment:cf,alphamap_pars_fragment:hf,alphatest_fragment:uf,alphatest_pars_fragment:ff,aomap_fragment:df,aomap_pars_fragment:pf,batching_pars_vertex:mf,batching_vertex:gf,begin_vertex:_f,beginnormal_vertex:xf,bsdfs:vf,iridescence_fragment:Mf,bumpmap_pars_fragment:yf,clipping_planes_fragment:Sf,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:wf,clipping_planes_vertex:Ef,color_fragment:Tf,color_pars_fragment:Af,color_pars_vertex:Rf,color_vertex:Cf,common:Pf,cube_uv_reflection_fragment:Lf,defaultnormal_vertex:If,displacementmap_pars_vertex:Df,displacementmap_vertex:Uf,emissivemap_fragment:Nf,emissivemap_pars_fragment:Ff,colorspace_fragment:Of,colorspace_pars_fragment:Bf,envmap_fragment:zf,envmap_common_pars_fragment:kf,envmap_pars_fragment:Gf,envmap_pars_vertex:Vf,envmap_physical_pars_fragment:Qf,envmap_vertex:Hf,fog_vertex:Wf,fog_pars_vertex:Xf,fog_fragment:qf,fog_pars_fragment:Yf,gradientmap_pars_fragment:jf,lightmap_pars_fragment:$f,lights_lambert_fragment:Zf,lights_lambert_pars_fragment:Jf,lights_pars_begin:Kf,lights_toon_fragment:td,lights_toon_pars_fragment:ed,lights_phong_fragment:nd,lights_phong_pars_fragment:id,lights_physical_fragment:sd,lights_physical_pars_fragment:rd,lights_fragment_begin:ad,lights_fragment_maps:od,lights_fragment_end:ld,logdepthbuf_fragment:cd,logdepthbuf_pars_fragment:hd,logdepthbuf_pars_vertex:ud,logdepthbuf_vertex:fd,map_fragment:dd,map_pars_fragment:pd,map_particle_fragment:md,map_particle_pars_fragment:gd,metalnessmap_fragment:_d,metalnessmap_pars_fragment:xd,morphinstance_vertex:vd,morphcolor_vertex:Md,morphnormal_vertex:yd,morphtarget_pars_vertex:Sd,morphtarget_vertex:bd,normal_fragment_begin:wd,normal_fragment_maps:Ed,normal_pars_fragment:Td,normal_pars_vertex:Ad,normal_vertex:Rd,normalmap_pars_fragment:Cd,clearcoat_normal_fragment_begin:Pd,clearcoat_normal_fragment_maps:Ld,clearcoat_pars_fragment:Id,iridescence_pars_fragment:Dd,opaque_fragment:Ud,packing:Nd,premultiplied_alpha_fragment:Fd,project_vertex:Od,dithering_fragment:Bd,dithering_pars_fragment:zd,roughnessmap_fragment:kd,roughnessmap_pars_fragment:Gd,shadowmap_pars_fragment:Vd,shadowmap_pars_vertex:Hd,shadowmap_vertex:Wd,shadowmask_pars_fragment:Xd,skinbase_vertex:qd,skinning_pars_vertex:Yd,skinning_vertex:jd,skinnormal_vertex:$d,specularmap_fragment:Zd,specularmap_pars_fragment:Jd,tonemapping_fragment:Kd,tonemapping_pars_fragment:Qd,transmission_fragment:tp,transmission_pars_fragment:ep,uv_pars_fragment:np,uv_pars_vertex:ip,uv_vertex:sp,worldpos_vertex:rp,background_vert:ap,background_frag:op,backgroundCube_vert:lp,backgroundCube_frag:cp,cube_vert:hp,cube_frag:up,depth_vert:fp,depth_frag:dp,distanceRGBA_vert:pp,distanceRGBA_frag:mp,equirect_vert:gp,equirect_frag:_p,linedashed_vert:xp,linedashed_frag:vp,meshbasic_vert:Mp,meshbasic_frag:yp,meshlambert_vert:Sp,meshlambert_frag:bp,meshmatcap_vert:wp,meshmatcap_frag:Ep,meshnormal_vert:Tp,meshnormal_frag:Ap,meshphong_vert:Rp,meshphong_frag:Cp,meshphysical_vert:Pp,meshphysical_frag:Lp,meshtoon_vert:Ip,meshtoon_frag:Dp,points_vert:Up,points_frag:Np,shadow_vert:Fp,shadow_frag:Op,sprite_vert:Bp,sprite_frag:zp},gt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Dn={basic:{uniforms:je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:je([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:je([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:je([gt.points,gt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:je([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:je([gt.common,gt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:je([gt.sprite,gt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:je([gt.common,gt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:je([gt.lights,gt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Dn.physical={uniforms:je([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const gr={r:0,b:0,g:0},vi=new Ye,kp=new ee;function Gp(i,t,e,n,s,r,a){const o=new Xt(0);let l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function v(_){let y=!1;const x=g(_);x===null?d(o,l):x&&x.isColor&&(d(x,1),y=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===Kr)?(h===void 0&&(h=new Qt(new Fi(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:ds(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vi.copy(y.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kp.makeRotationFromEuler(vi)),h.material.toneMapped=oe.getTransfer(x.colorSpace)!==fe,(u!==x||f!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Qt(new Cn(2,2),new fi({name:"BackgroundMaterial",uniforms:ds(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=oe.getTransfer(x.colorSpace)!==fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,y){_.getRGB(gr,uh(i)),n.buffers.color.setClear(gr.r,gr.g,gr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(o,l)},render:v,addToRenderList:m}}function Vp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(S,A,N,D,B){let q=!1;const k=u(D,N,A);r!==k&&(r=k,c(r.object)),q=p(S,D,N,B),q&&g(S,D,N,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(S,A,N,D),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,A,N){const D=N.wireframe===!0;let B=n[S.id];B===void 0&&(B={},n[S.id]=B);let q=B[A.id];q===void 0&&(q={},B[A.id]=q);let k=q[D];return k===void 0&&(k=f(l()),q[D]=k),k}function f(S){const A=[],N=[],D=[];for(let B=0;B<e;B++)A[B]=0,N[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:N,attributeDivisors:D,object:S,attributes:{},index:null}}function p(S,A,N,D){const B=r.attributes,q=A.attributes;let k=0;const J=N.getAttributes();for(const W in J)if(J[W].location>=0){const _t=B[W];let Et=q[W];if(Et===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Et=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Et=S.instanceColor)),_t===void 0||_t.attribute!==Et||Et&&_t.data!==Et.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function g(S,A,N,D){const B={},q=A.attributes;let k=0;const J=N.getAttributes();for(const W in J)if(J[W].location>=0){let _t=q[W];_t===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor));const Et={};Et.attribute=_t,_t&&_t.data&&(Et.data=_t.data),B[W]=Et,k++}r.attributes=B,r.attributesNum=k,r.index=D}function v(){const S=r.newAttributes;for(let A=0,N=S.length;A<N;A++)S[A]=0}function m(S){d(S,0)}function d(S,A){const N=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;N[S]=1,D[S]===0&&(i.enableVertexAttribArray(S),D[S]=1),B[S]!==A&&(i.vertexAttribDivisor(S,A),B[S]=A)}function _(){const S=r.newAttributes,A=r.enabledAttributes;for(let N=0,D=A.length;N<D;N++)A[N]!==S[N]&&(i.disableVertexAttribArray(N),A[N]=0)}function y(S,A,N,D,B,q,k){k===!0?i.vertexAttribIPointer(S,A,N,B,q):i.vertexAttribPointer(S,A,N,D,B,q)}function x(S,A,N,D){v();const B=D.attributes,q=N.getAttributes(),k=A.defaultAttributeValues;for(const J in q){const W=q[J];if(W.location>=0){let dt=B[J];if(dt===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor)),dt!==void 0){const _t=dt.normalized,Et=dt.itemSize,Vt=t.get(dt);if(Vt===void 0)continue;const ie=Vt.buffer,j=Vt.type,ct=Vt.bytesPerElement,nt=j===i.INT||j===i.UNSIGNED_INT||dt.gpuType===qo;if(dt.isInterleavedBufferAttribute){const Q=dt.data,wt=Q.stride,Bt=dt.offset;if(Q.isInstancedInterleavedBuffer){for(let zt=0;zt<W.locationSize;zt++)d(W.location+zt,Q.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let zt=0;zt<W.locationSize;zt++)m(W.location+zt);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let zt=0;zt<W.locationSize;zt++)y(W.location+zt,Et/W.locationSize,j,_t,wt*ct,(Bt+Et/W.locationSize*zt)*ct,nt)}else{if(dt.isInstancedBufferAttribute){for(let Q=0;Q<W.locationSize;Q++)d(W.location+Q,dt.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Q=0;Q<W.locationSize;Q++)m(W.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Q=0;Q<W.locationSize;Q++)y(W.location+Q,Et/W.locationSize,j,_t,Et*ct,Et/W.locationSize*Q*ct,nt)}}else if(k!==void 0){const _t=k[J];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(W.location,_t);break;case 3:i.vertexAttrib3fv(W.location,_t);break;case 4:i.vertexAttrib4fv(W.location,_t);break;default:i.vertexAttrib1fv(W.location,_t)}}}}_()}function C(){L();for(const S in n){const A=n[S];for(const N in A){const D=A[N];for(const B in D)h(D[B].object),delete D[B];delete A[N]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const A=n[S.id];for(const N in A){const D=A[N];for(const B in D)h(D[B].object),delete D[B];delete A[N]}delete n[S.id]}function R(S){for(const A in n){const N=n[A];if(N[S.id]===void 0)continue;const D=N[S.id];for(const B in D)h(D[B].object),delete D[B];delete N[S.id]}}function L(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Hp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Rn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const L=R===qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Kn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Nn&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:C,maxSamples:T}}function Xp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new bi,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const _=r?0:n,y=_*4;let x=d.clippingState||null;l.value=x,x=h(g,f,y,p);for(let C=0;C!==y;++C)x[C]=e[C];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const d=p+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,x=p;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function qp(i){let t=new WeakMap;function e(a,o){return o===so?a.mapping=cs:o===ro&&(a.mapping=hs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===so||o===ro)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new nf(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class mh extends fh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ns=4,Wl=[.125,.215,.35,.446,.526,.582],Ti=20,Pa=new mh,Xl=new Xt;let La=null,Ia=0,Da=0,Ua=!1;const wi=(1+Math.sqrt(5))/2,Ki=1/wi,ql=[new I(-wi,Ki,0),new I(wi,Ki,0),new I(-Ki,0,wi),new I(Ki,0,wi),new I(0,wi,-Ki),new I(0,wi,Ki),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Yl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){La=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(La,Ia,Da),this._renderer.xr.enabled=Ua,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cs||t.mapping===hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),La=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:qs,format:Rn,colorSpace:gs,depthBuffer:!1},s=jl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yp(r)),this._blurMaterial=jp(r,t,e)}return s}_compileMaterial(t){const e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,Pa)}_sceneToCubeUV(t,e,n,s){const o=new un(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Xl),h.toneMapping=hi,h.autoClear=!1;const p=new Xe({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new Qt(new Fi,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Xl),v=!0);for(let d=0;d<6;d++){const _=d%3;_===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):_===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const y=this._cubeSize;_r(s,_*y,d>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===cs||t.mapping===hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$l());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;_r(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Pa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ql[(s-r-1)%ql.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Qt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ti-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ti;m>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ti}`);const d=[];let _=0;for(let R=0;R<Ti;++R){const L=R/v,M=Math.exp(-L*L/2);d.push(M),R===0?_+=M:R<m&&(_+=2*M)}for(let R=0;R<d.length;R++)d[R]=d[R]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const x=this._sizeLods[s],C=3*x*(s>y-ns?s-y+ns:0),T=4*(this._cubeSize-x);_r(e,C,T,3*x,2*x),l.setRenderTarget(e),l.render(u,Pa)}}function Yp(i){const t=[],e=[],n=[];let s=i;const r=i-ns+1+Wl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ns?l=Wl[a-i+ns-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,_=new Float32Array(v*g*p),y=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let T=0;T<p;T++){const R=T%3*2/3-1,L=T>2?0:-1,M=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];_.set(M,v*g*T),y.set(f,m*g*T);const S=[T,T,T,T,T,T];x.set(S,d*g*T)}const C=new Me;C.setAttribute("position",new ge(_,v)),C.setAttribute("uv",new ge(y,m)),C.setAttribute("faceIndex",new ge(x,d)),t.push(C),s>ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jl(i,t,e){const n=new Ii(i,t,e);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function jp(i,t,e){const n=new Float32Array(Ti),s=new I(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function $l(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Zl(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function nl(){return`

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
	`}function $p(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===so||l===ro,h=l===cs||l===hs;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Yl(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Yl(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Zp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ds("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Jp(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const v=p[g];for(let m=0,d=v.length;m<d;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){const f=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const _=p.array;v=p.version;for(let y=0,x=_.length;y<x;y+=3){const C=_[y+0],T=_[y+1],R=_[y+2];f.push(C,T,T,R,R,C)}}else if(g!==void 0){const _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const C=y+0,T=y+1,R=y+2;f.push(C,T,T,R,R,C)}}else return;const m=new(sh(f)?hh:ch)(f,1);m.version=v;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Kp(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*v[_];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t0(i,t,e){const n=new WeakMap,s=new de;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let S=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var p=S;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let C=o.attributes.position.count*x,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const R=new Float32Array(C*T*4*u),L=new ah(R,C,T,u);L.type=Nn,L.needsUpdate=!0;const M=x*4;for(let A=0;A<u;A++){const N=d[A],D=_[A],B=y[A],q=C*T*4*A;for(let k=0;k<N.count;k++){const J=k*M;g===!0&&(s.fromBufferAttribute(N,k),R[q+J+0]=s.x,R[q+J+1]=s.y,R[q+J+2]=s.z,R[q+J+3]=0),v===!0&&(s.fromBufferAttribute(D,k),R[q+J+4]=s.x,R[q+J+5]=s.y,R[q+J+6]=s.z,R[q+J+7]=0),m===!0&&(s.fromBufferAttribute(B,k),R[q+J+8]=s.x,R[q+J+9]=s.y,R[q+J+10]=s.z,R[q+J+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new pt(C,T)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function e0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class gh extends Qe{constructor(t,e,n,s,r,a,o,l,c,h=rs){if(h!==rs&&h!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===rs&&(n=Li),n===void 0&&h===fs&&(n=us),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const _h=new Qe,Jl=new gh(1,1),xh=new ah,vh=new ku,Mh=new dh,Kl=[],Ql=[],tc=new Float32Array(16),ec=new Float32Array(9),nc=new Float32Array(4);function vs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Kl[s];if(r===void 0&&(r=new Float32Array(s),Kl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ta(i,t){let e=Ql[t];e===void 0&&(e=new Int32Array(t),Ql[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function s0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function r0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function a0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;nc.set(n),i.uniformMatrix2fv(this.addr,!1,nc),Ne(e,n)}}function o0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;ec.set(n),i.uniformMatrix3fv(this.addr,!1,ec),Ne(e,n)}}function l0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;tc.set(n),i.uniformMatrix4fv(this.addr,!1,tc),Ne(e,n)}}function c0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function u0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function f0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function d0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function m0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function g0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function _0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jl.compareFunction=ih,r=Jl):r=_h,e.setTexture2D(t||r,s)}function x0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vh,s)}function v0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Mh,s)}function M0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xh,s)}function y0(i){switch(i){case 5126:return n0;case 35664:return i0;case 35665:return s0;case 35666:return r0;case 35674:return a0;case 35675:return o0;case 35676:return l0;case 5124:case 35670:return c0;case 35667:case 35671:return h0;case 35668:case 35672:return u0;case 35669:case 35673:return f0;case 5125:return d0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return M0}}function S0(i,t){i.uniform1fv(this.addr,t)}function b0(i,t){const e=vs(t,this.size,2);i.uniform2fv(this.addr,e)}function w0(i,t){const e=vs(t,this.size,3);i.uniform3fv(this.addr,e)}function E0(i,t){const e=vs(t,this.size,4);i.uniform4fv(this.addr,e)}function T0(i,t){const e=vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A0(i,t){const e=vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R0(i,t){const e=vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C0(i,t){i.uniform1iv(this.addr,t)}function P0(i,t){i.uniform2iv(this.addr,t)}function L0(i,t){i.uniform3iv(this.addr,t)}function I0(i,t){i.uniform4iv(this.addr,t)}function D0(i,t){i.uniform1uiv(this.addr,t)}function U0(i,t){i.uniform2uiv(this.addr,t)}function N0(i,t){i.uniform3uiv(this.addr,t)}function F0(i,t){i.uniform4uiv(this.addr,t)}function O0(i,t,e){const n=this.cache,s=t.length,r=ta(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||_h,r[a])}function B0(i,t,e){const n=this.cache,s=t.length,r=ta(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vh,r[a])}function z0(i,t,e){const n=this.cache,s=t.length,r=ta(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Mh,r[a])}function k0(i,t,e){const n=this.cache,s=t.length,r=ta(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xh,r[a])}function G0(i){switch(i){case 5126:return S0;case 35664:return b0;case 35665:return w0;case 35666:return E0;case 35674:return T0;case 35675:return A0;case 35676:return R0;case 5124:case 35670:return C0;case 35667:case 35671:return P0;case 35668:case 35672:return L0;case 35669:case 35673:return I0;case 5125:return D0;case 36294:return U0;case 36295:return N0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return k0}}class V0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=y0(e.type)}}class H0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G0(e.type)}}class W0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Na=/(\w+)(\])?(\[|\.)?/g;function ic(i,t){i.seq.push(t),i.map[t.id]=t}function X0(i,t,e){const n=i.name,s=n.length;for(Na.lastIndex=0;;){const r=Na.exec(n),a=Na.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ic(e,c===void 0?new V0(o,i,t):new H0(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new W0(o),ic(e,u)),e=u}}}class Dr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);X0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function sc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const q0=37297;let Y0=0;function j0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const rc=new jt;function $0(i){oe._getMatrix(rc,oe.workingColorSpace,i);const t=`mat3( ${rc.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Qr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ac(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+j0(i.getShaderSource(t),a)}else return s}function Z0(i,t){const e=$0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function J0(i,t){let e;switch(t){case du:e="Linear";break;case pu:e="Reinhard";break;case mu:e="Cineon";break;case gu:e="ACESFilmic";break;case xu:e="AgX";break;case vu:e="Neutral";break;case _u:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xr=new I;function K0(){oe.getLuminanceCoefficients(xr);const i=xr.x.toFixed(4),t=xr.y.toFixed(4),e=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function tm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function em(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Us(i){return i!==""}function oc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const nm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fo(i){return i.replace(nm,sm)}const im=new Map;function sm(i,t){let e=Jt[t];if(e===void 0){const n=im.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fo(e)}const rm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cc(i){return i.replace(rm,am)}function am(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function om(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function lm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cs:case hs:t="ENVMAP_TYPE_CUBE";break;case Kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case hs:t="ENVMAP_MODE_REFRACTION";break}return t}function hm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xo:t="ENVMAP_BLENDING_MULTIPLY";break;case uu:t="ENVMAP_BLENDING_MIX";break;case fu:t="ENVMAP_BLENDING_ADD";break}return t}function um(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function fm(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=om(e),c=lm(e),h=cm(e),u=hm(e),f=um(e),p=Q0(e),g=tm(r),v=s.createProgram();let m,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),d.length>0&&(d+=`
`)):(m=[hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),d=[hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==hi?J0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Z0("linearToOutputTexel",e.outputColorSpace),K0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Us).join(`
`)),a=Fo(a),a=oc(a,e),a=lc(a,e),o=Fo(o),o=oc(o,e),o=lc(o,e),a=cc(a),o=cc(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=_+m+a,x=_+d+o,C=sc(s,s.VERTEX_SHADER,y),T=sc(s,s.FRAGMENT_SHADER,x);s.attachShader(v,C),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(A){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(C).trim(),B=s.getShaderInfoLog(T).trim();let q=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,T);else{const J=ac(s,C,"vertex"),W=ac(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+J+`
`+W)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||B==="")&&(k=!1);k&&(A.diagnostics={runnable:q,programLog:N,vertexShader:{log:D,prefix:m},fragmentShader:{log:B,prefix:d}})}s.deleteShader(C),s.deleteShader(T),L=new Dr(s,v),M=em(s,v)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,q0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=T,this}let dm=0;class pm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new mm(t),e.set(t,n)),n}}class mm{constructor(t){this.id=dm++,this.code=t,this.usedTimes=0}}function gm(i,t,e,n,s,r,a){const o=new oh,l=new pm,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,A,N,D){const B=N.fog,q=D.geometry,k=M.isMeshStandardMaterial?N.environment:null,J=(M.isMeshStandardMaterial?e:t).get(M.envMap||k),W=J&&J.mapping===Kr?J.image.height:null,dt=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const _t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Et=_t!==void 0?_t.length:0;let Vt=0;q.morphAttributes.position!==void 0&&(Vt=1),q.morphAttributes.normal!==void 0&&(Vt=2),q.morphAttributes.color!==void 0&&(Vt=3);let ie,j,ct,nt;if(dt){const ue=Dn[dt];ie=ue.vertexShader,j=ue.fragmentShader}else ie=M.vertexShader,j=M.fragmentShader,l.update(M),ct=l.getVertexShaderID(M),nt=l.getFragmentShaderID(M);const Q=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Bt=D.isInstancedMesh===!0,zt=D.isBatchedMesh===!0,se=!!M.map,et=!!M.matcap,ht=!!J,P=!!M.aoMap,Ft=!!M.lightMap,rt=!!M.bumpMap,Rt=!!M.normalMap,mt=!!M.displacementMap,kt=!!M.emissiveMap,Tt=!!M.metalnessMap,E=!!M.roughnessMap,b=M.anisotropy>0,G=M.clearcoat>0,$=M.dispersion>0,it=M.iridescence>0,Z=M.sheen>0,It=M.transmission>0,xt=b&&!!M.anisotropyMap,At=G&&!!M.clearcoatMap,Kt=G&&!!M.clearcoatNormalMap,lt=G&&!!M.clearcoatRoughnessMap,Ct=it&&!!M.iridescenceMap,Gt=it&&!!M.iridescenceThicknessMap,Ht=Z&&!!M.sheenColorMap,Pt=Z&&!!M.sheenRoughnessMap,ne=!!M.specularMap,Zt=!!M.specularColorMap,xe=!!M.specularIntensityMap,U=It&&!!M.transmissionMap,vt=It&&!!M.thicknessMap,Y=!!M.gradientMap,tt=!!M.alphaMap,bt=M.alphaTest>0,yt=!!M.alphaHash,qt=!!M.extensions;let Re=hi;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Re=i.toneMapping);const ke={shaderID:dt,shaderType:M.type,shaderName:M.name,vertexShader:ie,fragmentShader:j,defines:M.defines,customVertexShaderID:ct,customFragmentShaderID:nt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:zt,batchingColor:zt&&D._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&D.instanceColor!==null,instancingMorph:Bt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:gs,alphaToCoverage:!!M.alphaToCoverage,map:se,matcap:et,envMap:ht,envMapMode:ht&&J.mapping,envMapCubeUVHeight:W,aoMap:P,lightMap:Ft,bumpMap:rt,normalMap:Rt,displacementMap:f&&mt,emissiveMap:kt,normalMapObjectSpace:Rt&&M.normalMapType===bu,normalMapTangentSpace:Rt&&M.normalMapType===Qo,metalnessMap:Tt,roughnessMap:E,anisotropy:b,anisotropyMap:xt,clearcoat:G,clearcoatMap:At,clearcoatNormalMap:Kt,clearcoatRoughnessMap:lt,dispersion:$,iridescence:it,iridescenceMap:Ct,iridescenceThicknessMap:Gt,sheen:Z,sheenColorMap:Ht,sheenRoughnessMap:Pt,specularMap:ne,specularColorMap:Zt,specularIntensityMap:xe,transmission:It,transmissionMap:U,thicknessMap:vt,gradientMap:Y,opaque:M.transparent===!1&&M.blending===ss&&M.alphaToCoverage===!1,alphaMap:tt,alphaTest:bt,alphaHash:yt,combine:M.combine,mapUv:se&&v(M.map.channel),aoMapUv:P&&v(M.aoMap.channel),lightMapUv:Ft&&v(M.lightMap.channel),bumpMapUv:rt&&v(M.bumpMap.channel),normalMapUv:Rt&&v(M.normalMap.channel),displacementMapUv:mt&&v(M.displacementMap.channel),emissiveMapUv:kt&&v(M.emissiveMap.channel),metalnessMapUv:Tt&&v(M.metalnessMap.channel),roughnessMapUv:E&&v(M.roughnessMap.channel),anisotropyMapUv:xt&&v(M.anisotropyMap.channel),clearcoatMapUv:At&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&v(M.sheenRoughnessMap.channel),specularMapUv:ne&&v(M.specularMap.channel),specularColorMapUv:Zt&&v(M.specularColorMap.channel),specularIntensityMapUv:xe&&v(M.specularIntensityMap.channel),transmissionMapUv:U&&v(M.transmissionMap.channel),thicknessMapUv:vt&&v(M.thicknessMap.channel),alphaMapUv:tt&&v(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Rt||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!q.attributes.uv&&(se||tt),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:D.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Vt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:se&&M.map.isVideoTexture===!0&&oe.getTransfer(M.map.colorSpace)===fe,decodeVideoTextureEmissive:kt&&M.emissiveMap.isVideoTexture===!0&&oe.getTransfer(M.emissiveMap.colorSpace)===fe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===fn,flipSided:M.side===Ke,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:qt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&M.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function d(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)S.push(A),S.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(_(S,M),y(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function _(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){const S=g[M.type];let A;if(S){const N=Dn[S];A=Ku.clone(N.uniforms)}else A=M.uniforms;return A}function C(M,S){let A;for(let N=0,D=h.length;N<D;N++){const B=h[N];if(B.cacheKey===S){A=B,++A.usedTimes;break}}return A===void 0&&(A=new fm(i,S,M,r),h.push(A)),A}function T(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:C,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:L}}function _m(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function uc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,p,g,v,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function o(u,f,p,g,v,m){const d=a(u,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,v,m){const d=a(u,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||xm),n.length>1&&n.sort(f||uc),s.length>1&&s.sort(f||uc)}function h(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function vm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new fc,i.set(n,[a])):s>=r.length?(a=new fc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Mm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Xt};break;case"SpotLight":e={position:new I,direction:new I,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function ym(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Sm=0;function bm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wm(i){const t=new Mm,e=ym(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new ee,a=new ee;function o(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,_=0,y=0,x=0,C=0,T=0,R=0;c.sort(bm);for(let M=0,S=c.length;M<S;M++){const A=c[M],N=A.color,D=A.intensity,B=A.distance,q=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=N.r*D,u+=N.g*D,f+=N.b*D;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],D);R++}else if(A.isDirectionalLight){const k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const J=A.shadow,W=e.get(A);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=A.shadow.matrix,_++}n.directional[p]=k,p++}else if(A.isSpotLight){const k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(N).multiplyScalar(D),k.distance=B,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[v]=k;const J=A.shadow;if(A.map&&(n.spotLightMap[C]=A.map,C++,J.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[v]=J.matrix,A.castShadow){const W=e.get(A);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=q,x++}v++}else if(A.isRectAreaLight){const k=t.get(A);k.color.copy(N).multiplyScalar(D),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=k,m++}else if(A.isPointLight){const k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){const J=A.shadow,W=e.get(A);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=A.shadow.matrix,y++}n.point[g]=k,g++}else if(A.isHemisphereLight){const k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(D),k.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[d]=k,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==_||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==C||L.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=_,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=C,L.numLightProbes=R,n.version=Sm++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){const y=c[d];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function dc(i){const t=new wm(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Em(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new dc(i),t.set(s,[o])):r>=a.length?(o=new dc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Tm extends di{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Am extends di{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Rm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cm=`uniform sampler2D shadow_pass;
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
}`;function Pm(i,t,e){let n=new el;const s=new pt,r=new pt,a=new de,o=new Tm({depthPacking:Su}),l=new Am,c={},h=e.maxTextureSize,u={[On]:Ke,[Ke]:On,[fn]:fn},f=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Rm,fragmentShader:Cm}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Me;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Qt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qc;let d=this.type;this.render=function(T,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),S=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ci),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const D=d!==qn&&this.type===qn,B=d===qn&&this.type!==qn;for(let q=0,k=T.length;q<k;q++){const J=T[q],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const dt=W.getFrameExtents();if(s.multiply(dt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/dt.x),s.x=r.x*dt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/dt.y),s.y=r.y*dt.y,W.mapSize.y=r.y)),W.map===null||D===!0||B===!0){const Et=this.type!==qn?{minFilter:pn,magFilter:pn}:{};W.map!==null&&W.map.dispose(),W.map=new Ii(s.x,s.y,Et),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const _t=W.getViewportCount();for(let Et=0;Et<_t;Et++){const Vt=W.getViewport(Et);a.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),N.viewport(a),W.updateMatrices(J,Et),n=W.getFrustum(),x(R,L,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===qn&&_(W,L),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,A)};function _(T,R){const L=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ii(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,L,f,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,L,p,v,null)}function y(T,R,L,M){let S=null;const A=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)S=A;else if(S=L.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const N=S.uuid,D=R.uuid;let B=c[N];B===void 0&&(B={},c[N]=B);let q=B[D];q===void 0&&(q=S.clone(),B[D]=q,R.addEventListener("dispose",C)),S=q}if(S.visible=R.visible,S.wireframe=R.wireframe,M===qn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=i.properties.get(S);N.light=L}return S}function x(T,R,L,M,S){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===qn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const D=t.update(T),B=T.material;if(Array.isArray(B)){const q=D.groups;for(let k=0,J=q.length;k<J;k++){const W=q[k],dt=B[W.materialIndex];if(dt&&dt.visible){const _t=y(T,dt,M,S);T.onBeforeShadow(i,T,R,L,D,_t,W),i.renderBufferDirect(L,null,D,_t,T,W),T.onAfterShadow(i,T,R,L,D,_t,W)}}}else if(B.visible){const q=y(T,B,M,S);T.onBeforeShadow(i,T,R,L,D,q,null),i.renderBufferDirect(L,null,D,q,T,null),T.onAfterShadow(i,T,R,L,D,q,null)}}const N=T.children;for(let D=0,B=N.length;D<B;D++)x(N[D],R,L,M,S)}function C(T){T.target.removeEventListener("dispose",C);for(const L in c){const M=c[L],S=T.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const Lm={[Ja]:Ka,[Qa]:no,[to]:io,[ls]:eo,[Ka]:Ja,[no]:Qa,[io]:to,[eo]:ls};function Im(i,t){function e(){let U=!1;const vt=new de;let Y=null;const tt=new de(0,0,0,0);return{setMask:function(bt){Y!==bt&&!U&&(i.colorMask(bt,bt,bt,bt),Y=bt)},setLocked:function(bt){U=bt},setClear:function(bt,yt,qt,Re,ke){ke===!0&&(bt*=Re,yt*=Re,qt*=Re),vt.set(bt,yt,qt,Re),tt.equals(vt)===!1&&(i.clearColor(bt,yt,qt,Re),tt.copy(vt))},reset:function(){U=!1,Y=null,tt.set(-1,0,0,0)}}}function n(){let U=!1,vt=!1,Y=null,tt=null,bt=null;return{setReversed:function(yt){if(vt!==yt){const qt=t.get("EXT_clip_control");vt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const Re=bt;bt=null,this.setClear(Re)}vt=yt},getReversed:function(){return vt},setTest:function(yt){yt?Q(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(yt){Y!==yt&&!U&&(i.depthMask(yt),Y=yt)},setFunc:function(yt){if(vt&&(yt=Lm[yt]),tt!==yt){switch(yt){case Ja:i.depthFunc(i.NEVER);break;case Ka:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case eo:i.depthFunc(i.GEQUAL);break;case no:i.depthFunc(i.GREATER);break;case io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=yt}},setLocked:function(yt){U=yt},setClear:function(yt){bt!==yt&&(vt&&(yt=1-yt),i.clearDepth(yt),bt=yt)},reset:function(){U=!1,Y=null,tt=null,bt=null,vt=!1}}}function s(){let U=!1,vt=null,Y=null,tt=null,bt=null,yt=null,qt=null,Re=null,ke=null;return{setTest:function(ue){U||(ue?Q(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(ue){vt!==ue&&!U&&(i.stencilMask(ue),vt=ue)},setFunc:function(ue,vn,zn){(Y!==ue||tt!==vn||bt!==zn)&&(i.stencilFunc(ue,vn,zn),Y=ue,tt=vn,bt=zn)},setOp:function(ue,vn,zn){(yt!==ue||qt!==vn||Re!==zn)&&(i.stencilOp(ue,vn,zn),yt=ue,qt=vn,Re=zn)},setLocked:function(ue){U=ue},setClear:function(ue){ke!==ue&&(i.clearStencil(ue),ke=ue)},reset:function(){U=!1,vt=null,Y=null,tt=null,bt=null,yt=null,qt=null,Re=null,ke=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,_=null,y=null,x=null,C=null,T=null,R=new Xt(0,0,0),L=0,M=!1,S=null,A=null,N=null,D=null,B=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,J=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=J>=2);let dt=null,_t={};const Et=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),ie=new de().fromArray(Et),j=new de().fromArray(Vt);function ct(U,vt,Y,tt){const bt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(U,yt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<Y;qt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(vt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return yt}const nt={};nt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(ls),rt(!1),Rt(xl),Q(i.CULL_FACE),P(ci);function Q(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function wt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Bt(U,vt){return u[U]!==vt?(i.bindFramebuffer(U,vt),u[U]=vt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=vt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function zt(U,vt){let Y=p,tt=!1;if(U){Y=f.get(vt),Y===void 0&&(Y=[],f.set(vt,Y));const bt=U.textures;if(Y.length!==bt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,qt=bt.length;yt<qt;yt++)Y[yt]=i.COLOR_ATTACHMENT0+yt;Y.length=bt.length,tt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,tt=!0);tt&&i.drawBuffers(Y)}function se(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const et={[Ei]:i.FUNC_ADD,[jh]:i.FUNC_SUBTRACT,[$h]:i.FUNC_REVERSE_SUBTRACT};et[Zh]=i.MIN,et[Jh]=i.MAX;const ht={[Kh]:i.ZERO,[Qh]:i.ONE,[tu]:i.SRC_COLOR,[$a]:i.SRC_ALPHA,[au]:i.SRC_ALPHA_SATURATE,[su]:i.DST_COLOR,[nu]:i.DST_ALPHA,[eu]:i.ONE_MINUS_SRC_COLOR,[Za]:i.ONE_MINUS_SRC_ALPHA,[ru]:i.ONE_MINUS_DST_COLOR,[iu]:i.ONE_MINUS_DST_ALPHA,[ou]:i.CONSTANT_COLOR,[lu]:i.ONE_MINUS_CONSTANT_COLOR,[cu]:i.CONSTANT_ALPHA,[hu]:i.ONE_MINUS_CONSTANT_ALPHA};function P(U,vt,Y,tt,bt,yt,qt,Re,ke,ue){if(U===ci){v===!0&&(wt(i.BLEND),v=!1);return}if(v===!1&&(Q(i.BLEND),v=!0),U!==Yh){if(U!==m||ue!==M){if((d!==Ei||x!==Ei)&&(i.blendEquation(i.FUNC_ADD),d=Ei,x=Ei),ue)switch(U){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case We:i.blendFunc(i.ONE,i.ONE);break;case vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case We:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ml:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,y=null,C=null,T=null,R.set(0,0,0),L=0,m=U,M=ue}return}bt=bt||vt,yt=yt||Y,qt=qt||tt,(vt!==d||bt!==x)&&(i.blendEquationSeparate(et[vt],et[bt]),d=vt,x=bt),(Y!==_||tt!==y||yt!==C||qt!==T)&&(i.blendFuncSeparate(ht[Y],ht[tt],ht[yt],ht[qt]),_=Y,y=tt,C=yt,T=qt),(Re.equals(R)===!1||ke!==L)&&(i.blendColor(Re.r,Re.g,Re.b,ke),R.copy(Re),L=ke),m=U,M=!1}function Ft(U,vt){U.side===fn?wt(i.CULL_FACE):Q(i.CULL_FACE);let Y=U.side===Ke;vt&&(Y=!Y),rt(Y),U.blending===ss&&U.transparent===!1?P(ci):P(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const tt=U.stencilWrite;o.setTest(tt),tt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),kt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(U){S!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),S=U)}function Rt(U){U!==Wh?(Q(i.CULL_FACE),U!==A&&(U===xl?i.cullFace(i.BACK):U===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),A=U}function mt(U){U!==N&&(k&&i.lineWidth(U),N=U)}function kt(U,vt,Y){U?(Q(i.POLYGON_OFFSET_FILL),(D!==vt||B!==Y)&&(i.polygonOffset(vt,Y),D=vt,B=Y)):wt(i.POLYGON_OFFSET_FILL)}function Tt(U){U?Q(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function E(U){U===void 0&&(U=i.TEXTURE0+q-1),dt!==U&&(i.activeTexture(U),dt=U)}function b(U,vt,Y){Y===void 0&&(dt===null?Y=i.TEXTURE0+q-1:Y=dt);let tt=_t[Y];tt===void 0&&(tt={type:void 0,texture:void 0},_t[Y]=tt),(tt.type!==U||tt.texture!==vt)&&(dt!==Y&&(i.activeTexture(Y),dt=Y),i.bindTexture(U,vt||nt[U]),tt.type=U,tt.texture=vt)}function G(){const U=_t[dt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){ie.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ie.copy(U))}function Pt(U){j.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),j.copy(U))}function ne(U,vt){let Y=c.get(vt);Y===void 0&&(Y=new WeakMap,c.set(vt,Y));let tt=Y.get(U);tt===void 0&&(tt=i.getUniformBlockIndex(vt,U.name),Y.set(U,tt))}function Zt(U,vt){const tt=c.get(vt).get(U);l.get(vt)!==tt&&(i.uniformBlockBinding(vt,tt,U.__bindingPointIndex),l.set(vt,tt))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},dt=null,_t={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,_=null,y=null,x=null,C=null,T=null,R=new Xt(0,0,0),L=0,M=!1,S=null,A=null,N=null,D=null,B=null,ie.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:wt,bindFramebuffer:Bt,drawBuffers:zt,useProgram:se,setBlending:P,setMaterial:Ft,setFlipSided:rt,setCullFace:Rt,setLineWidth:mt,setPolygonOffset:kt,setScissorTest:Tt,activeTexture:E,bindTexture:b,unbindTexture:G,compressedTexImage2D:$,compressedTexImage3D:it,texImage2D:Ct,texImage3D:Gt,updateUBOMapping:ne,uniformBlockBinding:Zt,texStorage2D:Kt,texStorage3D:lt,texSubImage2D:Z,texSubImage3D:It,compressedTexSubImage2D:xt,compressedTexSubImage3D:At,scissor:Ht,viewport:Pt,reset:xe}}function pc(i,t,e,n){const s=Dm(n);switch(e){case Jc:return i*t;case Qc:return i*t;case th:return i*t*2;case $o:return i*t/s.components*s.byteLength;case Zo:return i*t/s.components*s.byteLength;case eh:return i*t*2/s.components*s.byteLength;case Jo:return i*t*2/s.components*s.byteLength;case Kc:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case Ko:return i*t*4/s.components*s.byteLength;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:case uo:return Math.max(i,16)*Math.max(t,8)/4;case lo:case ho:return Math.max(i,8)*Math.max(t,8)/2;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ir:case Po:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nh:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Do:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dm(i){switch(i){case Kn:case jc:return{byteLength:1,components:1};case ks:case $c:case qs:return{byteLength:2,components:1};case Yo:case jo:return{byteLength:2,components:4};case Li:case qo:case Nn:return{byteLength:4,components:1};case Zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Um(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return p?new OffscreenCanvas(E,b):zr("canvas")}function v(E,b,G){let $=1;const it=Tt(E);if((it.width>G||it.height>G)&&($=G/Math.max(it.width,it.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Z=Math.floor($*it.width),It=Math.floor($*it.height);u===void 0&&(u=g(Z,It));const xt=b?g(Z,It):u;return xt.width=Z,xt.height=It,xt.getContext("2d").drawImage(E,0,0,Z,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+It+")."),xt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,b,G,$,it=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Z=b;if(b===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),b===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),b===i.RGBA){const It=it?Qr:oe.getTransfer($);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=It===fe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(E,b){let G;return E?b===null||b===Li||b===us?G=i.DEPTH24_STENCIL8:b===Nn?G=i.DEPTH32F_STENCIL8:b===ks&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Li||b===us?G=i.DEPTH_COMPONENT24:b===Nn?G=i.DEPTH_COMPONENT32F:b===ks&&(G=i.DEPTH_COMPONENT16),G}function C(E,b){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==pn&&E.minFilter!==Un?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function T(E){const b=E.target;b.removeEventListener("dispose",T),L(b),b.isVideoTexture&&h.delete(b)}function R(E){const b=E.target;b.removeEventListener("dispose",R),S(b)}function L(E){const b=n.get(E);if(b.__webglInit===void 0)return;const G=E.source,$=f.get(G);if($){const it=$[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&M(E),Object.keys($).length===0&&f.delete(G)}n.remove(E)}function M(E){const b=n.get(E);i.deleteTexture(b.__webglTexture);const G=E.source,$=f.get(G);delete $[b.__cacheKey],a.memory.textures--}function S(E){const b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let it=0;it<b.__webglFramebuffer[$].length;it++)i.deleteFramebuffer(b.__webglFramebuffer[$][it]);else i.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)i.deleteFramebuffer(b.__webglFramebuffer[$]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=E.textures;for(let $=0,it=G.length;$<it;$++){const Z=n.get(G[$]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(G[$])}n.remove(E)}let A=0;function N(){A=0}function D(){const E=A;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),A+=1,E}function B(E){const b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function q(E,b){const G=n.get(E);if(E.isVideoTexture&&mt(E),E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){const $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,E,b);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function k(E,b){const G=n.get(E);if(E.version>0&&G.__version!==E.version){j(G,E,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function J(E,b){const G=n.get(E);if(E.version>0&&G.__version!==E.version){j(G,E,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function W(E,b){const G=n.get(E);if(E.version>0&&G.__version!==E.version){ct(G,E,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}const dt={[ao]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},_t={[pn]:i.NEAREST,[Mu]:i.NEAREST_MIPMAP_NEAREST,[Js]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},Et={[wu]:i.NEVER,[Pu]:i.ALWAYS,[Eu]:i.LESS,[ih]:i.LEQUAL,[Tu]:i.EQUAL,[Cu]:i.GEQUAL,[Au]:i.GREATER,[Ru]:i.NOTEQUAL};function Vt(E,b){if(b.type===Nn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Un||b.magFilter===oa||b.magFilter===Js||b.magFilter===Ci||b.minFilter===Un||b.minFilter===oa||b.minFilter===Js||b.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,dt[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,dt[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,dt[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,_t[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,_t[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==Js&&b.minFilter!==Ci||b.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ie(E,b){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",T));const $=b.source;let it=f.get($);it===void 0&&(it={},f.set($,it));const Z=B(b);if(Z!==E.__cacheKey){it[Z]===void 0&&(it[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),it[Z].usedTimes++;const It=it[E.__cacheKey];It!==void 0&&(it[E.__cacheKey].usedTimes--,It.usedTimes===0&&M(b)),E.__cacheKey=Z,E.__webglTexture=it[Z].texture}return G}function j(E,b,G){let $=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=i.TEXTURE_3D);const it=ie(E,b),Z=b.source;e.bindTexture($,E.__webglTexture,i.TEXTURE0+G);const It=n.get(Z);if(Z.version!==It.__version||it===!0){e.activeTexture(i.TEXTURE0+G);const xt=oe.getPrimaries(oe.workingColorSpace),At=b.colorSpace===li?null:oe.getPrimaries(b.colorSpace),Kt=b.colorSpace===li||xt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let lt=v(b.image,!1,s.maxTextureSize);lt=kt(b,lt);const Ct=r.convert(b.format,b.colorSpace),Gt=r.convert(b.type);let Ht=y(b.internalFormat,Ct,Gt,b.colorSpace,b.isVideoTexture);Vt($,b);let Pt;const ne=b.mipmaps,Zt=b.isVideoTexture!==!0,xe=It.__version===void 0||it===!0,U=Z.dataReady,vt=C(b,lt);if(b.isDepthTexture)Ht=x(b.format===fs,b.type),xe&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Ht,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Ht,lt.width,lt.height,0,Ct,Gt,null));else if(b.isDataTexture)if(ne.length>0){Zt&&xe&&e.texStorage2D(i.TEXTURE_2D,vt,Ht,ne[0].width,ne[0].height);for(let Y=0,tt=ne.length;Y<tt;Y++)Pt=ne[Y],Zt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Pt.width,Pt.height,Ct,Gt,Pt.data):e.texImage2D(i.TEXTURE_2D,Y,Ht,Pt.width,Pt.height,0,Ct,Gt,Pt.data);b.generateMipmaps=!1}else Zt?(xe&&e.texStorage2D(i.TEXTURE_2D,vt,Ht,lt.width,lt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Ct,Gt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,lt.width,lt.height,0,Ct,Gt,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Zt&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Ht,ne[0].width,ne[0].height,lt.depth);for(let Y=0,tt=ne.length;Y<tt;Y++)if(Pt=ne[Y],b.format!==Rn)if(Ct!==null)if(Zt){if(U)if(b.layerUpdates.size>0){const bt=pc(Pt.width,Pt.height,b.format,b.type);for(const yt of b.layerUpdates){const qt=Pt.data.subarray(yt*bt/Pt.data.BYTES_PER_ELEMENT,(yt+1)*bt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,yt,Pt.width,Pt.height,1,Ct,qt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Pt.width,Pt.height,lt.depth,Ct,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ht,Pt.width,Pt.height,lt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Pt.width,Pt.height,lt.depth,Ct,Gt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ht,Pt.width,Pt.height,lt.depth,0,Ct,Gt,Pt.data)}else{Zt&&xe&&e.texStorage2D(i.TEXTURE_2D,vt,Ht,ne[0].width,ne[0].height);for(let Y=0,tt=ne.length;Y<tt;Y++)Pt=ne[Y],b.format!==Rn?Ct!==null?Zt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Pt.width,Pt.height,Ct,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Ht,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Pt.width,Pt.height,Ct,Gt,Pt.data):e.texImage2D(i.TEXTURE_2D,Y,Ht,Pt.width,Pt.height,0,Ct,Gt,Pt.data)}else if(b.isDataArrayTexture)if(Zt){if(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Ht,lt.width,lt.height,lt.depth),U)if(b.layerUpdates.size>0){const Y=pc(lt.width,lt.height,b.format,b.type);for(const tt of b.layerUpdates){const bt=lt.data.subarray(tt*Y/lt.data.BYTES_PER_ELEMENT,(tt+1)*Y/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,lt.width,lt.height,1,Ct,Gt,bt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Ct,Gt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,lt.width,lt.height,lt.depth,0,Ct,Gt,lt.data);else if(b.isData3DTexture)Zt?(xe&&e.texStorage3D(i.TEXTURE_3D,vt,Ht,lt.width,lt.height,lt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Ct,Gt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,lt.width,lt.height,lt.depth,0,Ct,Gt,lt.data);else if(b.isFramebufferTexture){if(xe)if(Zt)e.texStorage2D(i.TEXTURE_2D,vt,Ht,lt.width,lt.height);else{let Y=lt.width,tt=lt.height;for(let bt=0;bt<vt;bt++)e.texImage2D(i.TEXTURE_2D,bt,Ht,Y,tt,0,Ct,Gt,null),Y>>=1,tt>>=1}}else if(ne.length>0){if(Zt&&xe){const Y=Tt(ne[0]);e.texStorage2D(i.TEXTURE_2D,vt,Ht,Y.width,Y.height)}for(let Y=0,tt=ne.length;Y<tt;Y++)Pt=ne[Y],Zt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ct,Gt,Pt):e.texImage2D(i.TEXTURE_2D,Y,Ht,Ct,Gt,Pt);b.generateMipmaps=!1}else if(Zt){if(xe){const Y=Tt(lt);e.texStorage2D(i.TEXTURE_2D,vt,Ht,Y.width,Y.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Gt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Ht,Ct,Gt,lt);m(b)&&d($),It.__version=Z.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ct(E,b,G){if(b.image.length!==6)return;const $=ie(E,b),it=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);const Z=n.get(it);if(it.version!==Z.__version||$===!0){e.activeTexture(i.TEXTURE0+G);const It=oe.getPrimaries(oe.workingColorSpace),xt=b.colorSpace===li?null:oe.getPrimaries(b.colorSpace),At=b.colorSpace===li||It===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Kt=b.isCompressedTexture||b.image[0].isCompressedTexture,lt=b.image[0]&&b.image[0].isDataTexture,Ct=[];for(let tt=0;tt<6;tt++)!Kt&&!lt?Ct[tt]=v(b.image[tt],!0,s.maxCubemapSize):Ct[tt]=lt?b.image[tt].image:b.image[tt],Ct[tt]=kt(b,Ct[tt]);const Gt=Ct[0],Ht=r.convert(b.format,b.colorSpace),Pt=r.convert(b.type),ne=y(b.internalFormat,Ht,Pt,b.colorSpace),Zt=b.isVideoTexture!==!0,xe=Z.__version===void 0||$===!0,U=it.dataReady;let vt=C(b,Gt);Vt(i.TEXTURE_CUBE_MAP,b);let Y;if(Kt){Zt&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ne,Gt.width,Gt.height);for(let tt=0;tt<6;tt++){Y=Ct[tt].mipmaps;for(let bt=0;bt<Y.length;bt++){const yt=Y[bt];b.format!==Rn?Ht!==null?Zt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,0,0,yt.width,yt.height,Ht,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,ne,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,0,0,yt.width,yt.height,Ht,Pt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,ne,yt.width,yt.height,0,Ht,Pt,yt.data)}}}else{if(Y=b.mipmaps,Zt&&xe){Y.length>0&&vt++;const tt=Tt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ne,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(lt){Zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ct[tt].width,Ct[tt].height,Ht,Pt,Ct[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,Ct[tt].width,Ct[tt].height,0,Ht,Pt,Ct[tt].data);for(let bt=0;bt<Y.length;bt++){const qt=Y[bt].image[tt].image;Zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,0,0,qt.width,qt.height,Ht,Pt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,ne,qt.width,qt.height,0,Ht,Pt,qt.data)}}else{Zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ht,Pt,Ct[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,Ht,Pt,Ct[tt]);for(let bt=0;bt<Y.length;bt++){const yt=Y[bt];Zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,0,0,Ht,Pt,yt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,ne,Ht,Pt,yt.image[tt])}}}m(b)&&d(i.TEXTURE_CUBE_MAP),Z.__version=it.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function nt(E,b,G,$,it,Z){const It=r.convert(G.format,G.colorSpace),xt=r.convert(G.type),At=y(G.internalFormat,It,xt,G.colorSpace),Kt=n.get(b),lt=n.get(G);if(lt.__renderTarget=b,!Kt.__hasExternalTextures){const Ct=Math.max(1,b.width>>Z),Gt=Math.max(1,b.height>>Z);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,At,Ct,Gt,b.depth,0,It,xt,null):e.texImage2D(it,Z,At,Ct,Gt,0,It,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Rt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,it,lt.__webglTexture,0,rt(b)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,it,lt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(E,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){const $=b.depthTexture,it=$&&$.isDepthTexture?$.type:null,Z=x(b.stencilBuffer,it),It=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=rt(b);Rt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,Z,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,E)}else{const $=b.textures;for(let it=0;it<$.length;it++){const Z=$[it],It=r.convert(Z.format,Z.colorSpace),xt=r.convert(Z.type),At=y(Z.internalFormat,It,xt,Z.colorSpace),Kt=rt(b);G&&Rt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,At,b.width,b.height):Rt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,At,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,At,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const it=$.__webglTexture,Z=rt(b);if(b.depthTexture.format===rs)Rt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(b.depthTexture.format===fs)Rt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Bt(E){const b=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){const $=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){const it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",it)};$.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=$}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");wt(b.__webglFramebuffer,E)}else if(G){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=i.createRenderbuffer(),Q(b.__webglDepthbuffer[$],E,!1);else{const it=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Q(b.__webglDepthbuffer,E,!1);else{const $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(E,b,G){const $=n.get(E);b!==void 0&&nt($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Bt(E)}function se(E){const b=E.texture,G=n.get(E),$=n.get(b);E.addEventListener("dispose",R);const it=E.textures,Z=E.isWebGLCubeRenderTarget===!0,It=it.length>1;if(It||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=b.version,a.memory.textures++),Z){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let At=0;At<b.mipmaps.length;At++)G.__webglFramebuffer[xt][At]=i.createFramebuffer()}else G.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<b.mipmaps.length;xt++)G.__webglFramebuffer[xt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(It)for(let xt=0,At=it.length;xt<At;xt++){const Kt=n.get(it[xt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Rt(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xt=0;xt<it.length;xt++){const At=it[xt];G.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[xt]);const Kt=r.convert(At.format,At.colorSpace),lt=r.convert(At.type),Ct=y(At.internalFormat,Kt,lt,At.colorSpace,E.isXRRenderTarget===!0),Gt=rt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Ct,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,G.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,b);for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)nt(G.__webglFramebuffer[xt][At],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,At);else nt(G.__webglFramebuffer[xt],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(b)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let xt=0,At=it.length;xt<At;xt++){const Kt=it[xt],lt=n.get(Kt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),Vt(i.TEXTURE_2D,Kt),nt(G.__webglFramebuffer,E,Kt,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),m(Kt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(xt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,$.__webglTexture),Vt(xt,b),b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)nt(G.__webglFramebuffer[At],E,b,i.COLOR_ATTACHMENT0,xt,At);else nt(G.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,xt,0);m(b)&&d(xt),e.unbindTexture()}E.depthBuffer&&Bt(E)}function et(E){const b=E.textures;for(let G=0,$=b.length;G<$;G++){const it=b[G];if(m(it)){const Z=_(E),It=n.get(it).__webglTexture;e.bindTexture(Z,It),d(Z),e.unbindTexture()}}}const ht=[],P=[];function Ft(E){if(E.samples>0){if(Rt(E)===!1){const b=E.textures,G=E.width,$=E.height;let it=i.COLOR_BUFFER_BIT;const Z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(E),xt=b.length>1;if(xt)for(let At=0;At<b.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let At=0;At<b.length;At++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[At]);const Kt=n.get(b[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,it,i.NEAREST),l===!0&&(ht.length=0,P.length=0,ht.push(i.COLOR_ATTACHMENT0+At),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ht.push(Z),P.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let At=0;At<b.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,It.__webglColorRenderbuffer[At]);const Kt=n.get(b[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function rt(E){return Math.min(s.maxSamples,E.samples)}function Rt(E){const b=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function mt(E){const b=a.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function kt(E,b){const G=E.colorSpace,$=E.format,it=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==gs&&G!==li&&(oe.getTransfer(G)===fe?($!==Rn||it!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Tt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=k,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=zt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Rt}function Nm(i,t){function e(n,s=li){let r;const a=oe.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return i.BYTE;if(n===$c)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===qo)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===qs)return i.HALF_FLOAT;if(n===Jc)return i.ALPHA;if(n===Kc)return i.RGB;if(n===Rn)return i.RGBA;if(n===Qc)return i.LUMINANCE;if(n===th)return i.LUMINANCE_ALPHA;if(n===rs)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===$o)return i.RED;if(n===Zo)return i.RED_INTEGER;if(n===eh)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===Ko)return i.RGBA_INTEGER;if(n===Rr||n===Cr||n===Pr||n===Lr)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lo||n===co||n===ho||n===uo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fo||n===po||n===mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fo||n===po)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===go||n===_o||n===xo||n===vo||n===Mo||n===yo||n===So||n===bo||n===wo||n===Eo||n===To||n===Ao||n===Ro||n===Co)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===go)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_o)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ao)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Co)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ir||n===Po||n===Lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ir)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===Io||n===Do||n===Uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ir)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Fm extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class st extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Om={type:"move"};class Fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Om)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new st;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Bm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zm=`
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

}`;class km{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new fi({vertexShader:Bm,fragmentShader:zm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gm extends _s{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null;const v=new km,m=e.getContextAttributes();let d=null,_=null;const y=[],x=[],C=new pt;let T=null;const R=new un;R.viewport=new de;const L=new un;L.viewport=new de;const M=[R,L],S=new Fm;let A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ct=y[j];return ct===void 0&&(ct=new Fa,y[j]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(j){let ct=y[j];return ct===void 0&&(ct=new Fa,y[j]=ct),ct.getGripSpace()},this.getHand=function(j){let ct=y[j];return ct===void 0&&(ct=new Fa,y[j]=ct),ct.getHandSpace()};function D(j){const ct=x.indexOf(j.inputSource);if(ct===-1)return;const nt=y[ct];nt!==void 0&&(nt.update(j.inputSource,j.frame,c||a),nt.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let j=0;j<y.length;j++){const ct=x[j];ct!==null&&(x[j]=null,y[j].disconnect(ct))}A=null,N=null,v.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,_=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Ii(p.framebufferWidth,p.framebufferHeight,{format:Rn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ct=null,nt=null,Q=null;m.depth&&(Q=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?fs:rs,nt=m.stencil?us:Li);const wt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ii(f.textureWidth,f.textureHeight,{format:Rn,type:Kn,depthTexture:new gh(f.textureWidth,f.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(j){for(let ct=0;ct<j.removed.length;ct++){const nt=j.removed[ct],Q=x.indexOf(nt);Q>=0&&(x[Q]=null,y[Q].disconnect(nt))}for(let ct=0;ct<j.added.length;ct++){const nt=j.added[ct];let Q=x.indexOf(nt);if(Q===-1){for(let Bt=0;Bt<y.length;Bt++)if(Bt>=x.length){x.push(nt),Q=Bt;break}else if(x[Bt]===null){x[Bt]=nt,Q=Bt;break}if(Q===-1)break}const wt=y[Q];wt&&wt.connect(nt)}}const k=new I,J=new I;function W(j,ct,nt){k.setFromMatrixPosition(ct.matrixWorld),J.setFromMatrixPosition(nt.matrixWorld);const Q=k.distanceTo(J),wt=ct.projectionMatrix.elements,Bt=nt.projectionMatrix.elements,zt=wt[14]/(wt[10]-1),se=wt[14]/(wt[10]+1),et=(wt[9]+1)/wt[5],ht=(wt[9]-1)/wt[5],P=(wt[8]-1)/wt[0],Ft=(Bt[8]+1)/Bt[0],rt=zt*P,Rt=zt*Ft,mt=Q/(-P+Ft),kt=mt*-P;if(ct.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(kt),j.translateZ(mt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),wt[10]===-1)j.projectionMatrix.copy(ct.projectionMatrix),j.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const Tt=zt+mt,E=se+mt,b=rt-kt,G=Rt+(Q-kt),$=et*se/E*Tt,it=ht*se/E*Tt;j.projectionMatrix.makePerspective(b,G,$,it,Tt,E),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function dt(j,ct){ct===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ct.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ct=j.near,nt=j.far;v.texture!==null&&(v.depthNear>0&&(ct=v.depthNear),v.depthFar>0&&(nt=v.depthFar)),S.near=L.near=R.near=ct,S.far=L.far=R.far=nt,(A!==S.near||N!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),A=S.near,N=S.far),R.layers.mask=j.layers.mask|2,L.layers.mask=j.layers.mask|4,S.layers.mask=R.layers.mask|L.layers.mask;const Q=j.parent,wt=S.cameras;dt(S,Q);for(let Bt=0;Bt<wt.length;Bt++)dt(wt[Bt],Q);wt.length===2?W(S,R,L):S.projectionMatrix.copy(R.projectionMatrix),_t(j,S,Q)};function _t(j,ct,nt){nt===null?j.matrix.copy(ct.matrixWorld):(j.matrix.copy(nt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ct.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ct.projectionMatrix),j.projectionMatrixInverse.copy(ct.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=No*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let Et=null;function Vt(j,ct){if(h=ct.getViewerPose(c||a),g=ct,h!==null){const nt=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Q=!1;nt.length!==S.cameras.length&&(S.cameras.length=0,Q=!0);for(let Bt=0;Bt<nt.length;Bt++){const zt=nt[Bt];let se=null;if(p!==null)se=p.getViewport(zt);else{const ht=u.getViewSubImage(f,zt);se=ht.viewport,Bt===0&&(t.setRenderTargetTextures(_,ht.colorTexture,f.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(_))}let et=M[Bt];et===void 0&&(et=new un,et.layers.enable(Bt),et.viewport=new de,M[Bt]=et),et.matrix.fromArray(zt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(zt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(se.x,se.y,se.width,se.height),Bt===0&&(S.matrix.copy(et.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Q===!0&&S.cameras.push(et)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const Bt=u.getDepthInformation(nt[0]);Bt&&Bt.isValid&&Bt.texture&&v.init(t,Bt,s.renderState)}}for(let nt=0;nt<y.length;nt++){const Q=x[nt],wt=y[nt];Q!==null&&wt!==void 0&&wt.update(Q,ct,c||a)}Et&&Et(j,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}const ie=new ph;ie.setAnimationLoop(Vt),this.setAnimationLoop=function(j){Et=j},this.dispose=function(){}}}const Mi=new Ye,Vm=new ee;function Hm(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,uh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,y,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,_,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ke&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ke&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const _=t.get(d),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,Mi.copy(x),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(Mi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ke&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wm(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const x=y.program;n.uniformBlockBinding(_,x)}function c(_,y){let x=s[_.id];x===void 0&&(g(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",m));const C=y.program;n.updateUBOMapping(_,C);const T=t.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function h(_){const y=u();_.__bindingPointIndex=y;const x=i.createBuffer(),C=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=s[_.id],x=_.uniforms,C=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,R=x.length;T<R;T++){const L=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,S=L.length;M<S;M++){const A=L[M];if(p(A,T,M,C)===!0){const N=A.__offset,D=Array.isArray(A.value)?A.value:[A.value];let B=0;for(let q=0;q<D.length;q++){const k=D[q],J=v(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,N+B,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,y,x,C){const T=_.value,R=y+"_"+x;if(C[R]===void 0)return typeof T=="number"||typeof T=="boolean"?C[R]=T:C[R]=T.clone(),!0;{const L=C[R];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return C[R]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(_){const y=_.uniforms;let x=0;const C=16;for(let R=0,L=y.length;R<L;R++){const M=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,A=M.length;S<A;S++){const N=M[S],D=Array.isArray(N.value)?N.value:[N.value];for(let B=0,q=D.length;B<q;B++){const k=D[B],J=v(k),W=x%C,dt=W%J.boundary,_t=W+dt;x+=dt,_t!==0&&C-_t<J.storage&&(x+=C-_t),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=J.storage}}}const T=x%C;return T>0&&(x+=C-T),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Xm{constructor(t={}){const{canvas:e=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_n,this.toneMapping=hi,this.toneMappingExposure=1;const x=this;let C=!1,T=0,R=0,L=null,M=-1,S=null;const A=new de,N=new de;let D=null;const B=new Xt(0);let q=0,k=e.width,J=e.height,W=1,dt=null,_t=null;const Et=new de(0,0,k,J),Vt=new de(0,0,k,J);let ie=!1;const j=new el;let ct=!1,nt=!1;const Q=new ee,wt=new ee,Bt=new I,zt=new de,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function ht(){return L===null?W:1}let P=n;function Ft(w,F){return e.getContext(w,F)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wo}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),P===null){const F="webgl2";if(P=Ft(F,w),P===null)throw Ft(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let rt,Rt,mt,kt,Tt,E,b,G,$,it,Z,It,xt,At,Kt,lt,Ct,Gt,Ht,Pt,ne,Zt,xe,U;function vt(){rt=new Zp(P),rt.init(),Zt=new Nm(P,rt),Rt=new Wp(P,rt,t,Zt),mt=new Im(P,rt),Rt.reverseDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),kt=new Qp(P),Tt=new _m,E=new Um(P,rt,mt,Tt,Rt,Zt,kt),b=new qp(x),G=new $p(x),$=new af(P),xe=new Vp(P,$),it=new Jp(P,$,kt,xe),Z=new e0(P,it,$,kt),Ht=new t0(P,Rt,E),lt=new Xp(Tt),It=new gm(x,b,G,rt,Rt,xe,lt),xt=new Hm(x,Tt),At=new vm,Kt=new Em(rt),Gt=new Gp(x,b,G,mt,Z,p,l),Ct=new Pm(x,Z,Rt),U=new Wm(P,kt,Rt,mt),Pt=new Hp(P,rt,kt),ne=new Kp(P,rt,kt),kt.programs=It.programs,x.capabilities=Rt,x.extensions=rt,x.properties=Tt,x.renderLists=At,x.shadowMap=Ct,x.state=mt,x.info=kt}vt();const Y=new Gm(x,P);this.xr=Y,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const w=rt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=rt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(k,J,!1))},this.getSize=function(w){return w.set(k,J)},this.setSize=function(w,F,H=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,J=F,e.width=Math.floor(w*W),e.height=Math.floor(F*W),H===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(k*W,J*W).floor()},this.setDrawingBufferSize=function(w,F,H){k=w,J=F,W=H,e.width=Math.floor(w*H),e.height=Math.floor(F*H),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(A)},this.getViewport=function(w){return w.copy(Et)},this.setViewport=function(w,F,H,X){w.isVector4?Et.set(w.x,w.y,w.z,w.w):Et.set(w,F,H,X),mt.viewport(A.copy(Et).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Vt)},this.setScissor=function(w,F,H,X){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,F,H,X),mt.scissor(N.copy(Vt).multiplyScalar(W).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(w){mt.setScissorTest(ie=w)},this.setOpaqueSort=function(w){dt=w},this.setTransparentSort=function(w){_t=w},this.getClearColor=function(w){return w.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(w=!0,F=!0,H=!0){let X=0;if(w){let O=!1;if(L!==null){const ft=L.texture.format;O=ft===Ko||ft===Jo||ft===Zo}if(O){const ft=L.texture.type,St=ft===Kn||ft===Li||ft===ks||ft===us||ft===Yo||ft===jo,Dt=Gt.getClearColor(),Ut=Gt.getClearAlpha(),Wt=Dt.r,Yt=Dt.g,Nt=Dt.b;St?(g[0]=Wt,g[1]=Yt,g[2]=Nt,g[3]=Ut,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=Wt,v[1]=Yt,v[2]=Nt,v[3]=Ut,P.clearBufferiv(P.COLOR,0,v))}else X|=P.COLOR_BUFFER_BIT}F&&(X|=P.DEPTH_BUFFER_BIT),H&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),At.dispose(),Kt.dispose(),Tt.dispose(),b.dispose(),G.dispose(),Z.dispose(),xe.dispose(),U.dispose(),It.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",hl),Y.removeEventListener("sessionend",ul),pi.stop()};function tt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const w=kt.autoReset,F=Ct.enabled,H=Ct.autoUpdate,X=Ct.needsUpdate,O=Ct.type;vt(),kt.autoReset=w,Ct.enabled=F,Ct.autoUpdate=H,Ct.needsUpdate=X,Ct.type=O}function yt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qt(w){const F=w.target;F.removeEventListener("dispose",qt),Re(F)}function Re(w){ke(w),Tt.remove(w)}function ke(w){const F=Tt.get(w).programs;F!==void 0&&(F.forEach(function(H){It.releaseProgram(H)}),w.isShaderMaterial&&It.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,H,X,O,ft){F===null&&(F=se);const St=O.isMesh&&O.matrixWorld.determinant()<0,Dt=zh(w,F,H,X,O);mt.setMaterial(X,St);let Ut=H.index,Wt=1;if(X.wireframe===!0){if(Ut=it.getWireframeAttribute(H),Ut===void 0)return;Wt=2}const Yt=H.drawRange,Nt=H.attributes.position;let le=Yt.start*Wt,ve=(Yt.start+Yt.count)*Wt;ft!==null&&(le=Math.max(le,ft.start*Wt),ve=Math.min(ve,(ft.start+ft.count)*Wt)),Ut!==null?(le=Math.max(le,0),ve=Math.min(ve,Ut.count)):Nt!=null&&(le=Math.max(le,0),ve=Math.min(ve,Nt.count));const ye=ve-le;if(ye<0||ye===1/0)return;xe.setup(O,X,Dt,H,Ut);let tn,ce=Pt;if(Ut!==null&&(tn=$.get(Ut),ce=ne,ce.setIndex(tn)),O.isMesh)X.wireframe===!0?(mt.setLineWidth(X.wireframeLinewidth*ht()),ce.setMode(P.LINES)):ce.setMode(P.TRIANGLES);else if(O.isLine){let Ot=X.linewidth;Ot===void 0&&(Ot=1),mt.setLineWidth(Ot*ht()),O.isLineSegments?ce.setMode(P.LINES):O.isLineLoop?ce.setMode(P.LINE_LOOP):ce.setMode(P.LINE_STRIP)}else O.isPoints?ce.setMode(P.POINTS):O.isSprite&&ce.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ce.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))ce.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ot=O._multiDrawStarts,kn=O._multiDrawCounts,he=O._multiDrawCount,Mn=Ut?$.get(Ut).bytesPerElement:1,Bi=Tt.get(X).currentProgram.getUniforms();for(let an=0;an<he;an++)Bi.setValue(P,"_gl_DrawID",an),ce.render(Ot[an]/Mn,kn[an])}else if(O.isInstancedMesh)ce.renderInstances(le,ye,O.count);else if(H.isInstancedBufferGeometry){const Ot=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,kn=Math.min(H.instanceCount,Ot);ce.renderInstances(le,ye,kn)}else ce.render(le,ye)};function ue(w,F,H){w.transparent===!0&&w.side===fn&&w.forceSinglePass===!1?(w.side=Ke,w.needsUpdate=!0,$s(w,F,H),w.side=On,w.needsUpdate=!0,$s(w,F,H),w.side=fn):$s(w,F,H)}this.compile=function(w,F,H=null){H===null&&(H=w),d=Kt.get(H),d.init(F),y.push(d),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),w!==H&&w.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();const X=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ft=O.material;if(ft)if(Array.isArray(ft))for(let St=0;St<ft.length;St++){const Dt=ft[St];ue(Dt,H,O),X.add(Dt)}else ue(ft,H,O),X.add(ft)}),y.pop(),d=null,X},this.compileAsync=function(w,F,H=null){const X=this.compile(w,F,H);return new Promise(O=>{function ft(){if(X.forEach(function(St){Tt.get(St).currentProgram.isReady()&&X.delete(St)}),X.size===0){O(w);return}setTimeout(ft,10)}rt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let vn=null;function zn(w){vn&&vn(w)}function hl(){pi.stop()}function ul(){pi.start()}const pi=new ph;pi.setAnimationLoop(zn),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(w){vn=w,Y.setAnimationLoop(w),w===null?pi.stop():pi.start()},Y.addEventListener("sessionstart",hl),Y.addEventListener("sessionend",ul),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,F,L),d=Kt.get(w,y.length),d.init(F),y.push(d),wt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),j.setFromProjectionMatrix(wt),nt=this.localClippingEnabled,ct=lt.init(this.clippingPlanes,nt),m=At.get(w,_.length),m.init(),_.push(m),Y.enabled===!0&&Y.isPresenting===!0){const ft=x.xr.getDepthSensingMesh();ft!==null&&aa(ft,F,-1/0,x.sortObjects)}aa(w,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(dt,_t),et=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,et&&Gt.addToRenderList(m,w),this.info.render.frame++,ct===!0&&lt.beginShadows();const H=d.state.shadowsArray;Ct.render(H,w,F),ct===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,O=m.transmissive;if(d.setupLights(),F.isArrayCamera){const ft=F.cameras;if(O.length>0)for(let St=0,Dt=ft.length;St<Dt;St++){const Ut=ft[St];dl(X,O,w,Ut)}et&&Gt.render(w);for(let St=0,Dt=ft.length;St<Dt;St++){const Ut=ft[St];fl(m,w,Ut,Ut.viewport)}}else O.length>0&&dl(X,O,w,F),et&&Gt.render(w),fl(m,w,F);L!==null&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(x,w,F),xe.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(d=y[y.length-1],ct===!0&&lt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function aa(w,F,H,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||j.intersectsSprite(w)){X&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(wt);const St=Z.update(w),Dt=w.material;Dt.visible&&m.push(w,St,Dt,H,zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||j.intersectsObject(w))){const St=Z.update(w),Dt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),zt.copy(St.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(wt)),Array.isArray(Dt)){const Ut=St.groups;for(let Wt=0,Yt=Ut.length;Wt<Yt;Wt++){const Nt=Ut[Wt],le=Dt[Nt.materialIndex];le&&le.visible&&m.push(w,St,le,H,zt.z,Nt)}}else Dt.visible&&m.push(w,St,Dt,H,zt.z,null)}}const ft=w.children;for(let St=0,Dt=ft.length;St<Dt;St++)aa(ft[St],F,H,X)}function fl(w,F,H,X){const O=w.opaque,ft=w.transmissive,St=w.transparent;d.setupLightsView(H),ct===!0&&lt.setGlobalState(x.clippingPlanes,H),X&&mt.viewport(A.copy(X)),O.length>0&&js(O,F,H),ft.length>0&&js(ft,F,H),St.length>0&&js(St,F,H),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function dl(w,F,H,X){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new Ii(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?qs:Kn,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const ft=d.state.transmissionRenderTarget[X.id],St=X.viewport||A;ft.setSize(St.z,St.w);const Dt=x.getRenderTarget();x.setRenderTarget(ft),x.getClearColor(B),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),et&&Gt.render(H);const Ut=x.toneMapping;x.toneMapping=hi;const Wt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),ct===!0&&lt.setGlobalState(x.clippingPlanes,X),js(w,H,X),E.updateMultisampleRenderTarget(ft),E.updateRenderTargetMipmap(ft),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Nt=0,le=F.length;Nt<le;Nt++){const ve=F[Nt],ye=ve.object,tn=ve.geometry,ce=ve.material,Ot=ve.group;if(ce.side===fn&&ye.layers.test(X.layers)){const kn=ce.side;ce.side=Ke,ce.needsUpdate=!0,pl(ye,H,X,tn,ce,Ot),ce.side=kn,ce.needsUpdate=!0,Yt=!0}}Yt===!0&&(E.updateMultisampleRenderTarget(ft),E.updateRenderTargetMipmap(ft))}x.setRenderTarget(Dt),x.setClearColor(B,q),Wt!==void 0&&(X.viewport=Wt),x.toneMapping=Ut}function js(w,F,H){const X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ft=w.length;O<ft;O++){const St=w[O],Dt=St.object,Ut=St.geometry,Wt=X===null?St.material:X,Yt=St.group;Dt.layers.test(H.layers)&&pl(Dt,F,H,Ut,Wt,Yt)}}function pl(w,F,H,X,O,ft){w.onBeforeRender(x,F,H,X,O,ft),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(x,F,H,X,w,ft),O.transparent===!0&&O.side===fn&&O.forceSinglePass===!1?(O.side=Ke,O.needsUpdate=!0,x.renderBufferDirect(H,F,X,O,w,ft),O.side=On,O.needsUpdate=!0,x.renderBufferDirect(H,F,X,O,w,ft),O.side=fn):x.renderBufferDirect(H,F,X,O,w,ft),w.onAfterRender(x,F,H,X,O,ft)}function $s(w,F,H){F.isScene!==!0&&(F=se);const X=Tt.get(w),O=d.state.lights,ft=d.state.shadowsArray,St=O.state.version,Dt=It.getParameters(w,O.state,ft,F,H),Ut=It.getProgramCacheKey(Dt);let Wt=X.programs;X.environment=w.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(w.isMeshStandardMaterial?G:b).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Wt===void 0&&(w.addEventListener("dispose",qt),Wt=new Map,X.programs=Wt);let Yt=Wt.get(Ut);if(Yt!==void 0){if(X.currentProgram===Yt&&X.lightsStateVersion===St)return gl(w,Dt),Yt}else Dt.uniforms=It.getUniforms(w),w.onBeforeCompile(Dt,x),Yt=It.acquireProgram(Dt,Ut),Wt.set(Ut,Yt),X.uniforms=Dt.uniforms;const Nt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=lt.uniform),gl(w,Dt),X.needsLights=Gh(w),X.lightsStateVersion=St,X.needsLights&&(Nt.ambientLightColor.value=O.state.ambient,Nt.lightProbe.value=O.state.probe,Nt.directionalLights.value=O.state.directional,Nt.directionalLightShadows.value=O.state.directionalShadow,Nt.spotLights.value=O.state.spot,Nt.spotLightShadows.value=O.state.spotShadow,Nt.rectAreaLights.value=O.state.rectArea,Nt.ltc_1.value=O.state.rectAreaLTC1,Nt.ltc_2.value=O.state.rectAreaLTC2,Nt.pointLights.value=O.state.point,Nt.pointLightShadows.value=O.state.pointShadow,Nt.hemisphereLights.value=O.state.hemi,Nt.directionalShadowMap.value=O.state.directionalShadowMap,Nt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Nt.spotShadowMap.value=O.state.spotShadowMap,Nt.spotLightMatrix.value=O.state.spotLightMatrix,Nt.spotLightMap.value=O.state.spotLightMap,Nt.pointShadowMap.value=O.state.pointShadowMap,Nt.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Yt,X.uniformsList=null,Yt}function ml(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=Dr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function gl(w,F){const H=Tt.get(w);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function zh(w,F,H,X,O){F.isScene!==!0&&(F=se),E.resetTextureUnits();const ft=F.fog,St=X.isMeshStandardMaterial?F.environment:null,Dt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:gs,Ut=(X.isMeshStandardMaterial?G:b).get(X.envMap||St),Wt=X.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Yt=!!H.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Nt=!!H.morphAttributes.position,le=!!H.morphAttributes.normal,ve=!!H.morphAttributes.color;let ye=hi;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ye=x.toneMapping);const tn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ce=tn!==void 0?tn.length:0,Ot=Tt.get(X),kn=d.state.lights;if(ct===!0&&(nt===!0||w!==S)){const mn=w===S&&X.id===M;lt.setState(X,w,mn)}let he=!1;X.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==kn.state.version||Ot.outputColorSpace!==Dt||O.isBatchedMesh&&Ot.batching===!1||!O.isBatchedMesh&&Ot.batching===!0||O.isBatchedMesh&&Ot.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ot.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ot.instancing===!1||!O.isInstancedMesh&&Ot.instancing===!0||O.isSkinnedMesh&&Ot.skinning===!1||!O.isSkinnedMesh&&Ot.skinning===!0||O.isInstancedMesh&&Ot.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ot.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ot.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ot.instancingMorph===!1&&O.morphTexture!==null||Ot.envMap!==Ut||X.fog===!0&&Ot.fog!==ft||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==lt.numPlanes||Ot.numIntersection!==lt.numIntersection)||Ot.vertexAlphas!==Wt||Ot.vertexTangents!==Yt||Ot.morphTargets!==Nt||Ot.morphNormals!==le||Ot.morphColors!==ve||Ot.toneMapping!==ye||Ot.morphTargetsCount!==ce)&&(he=!0):(he=!0,Ot.__version=X.version);let Mn=Ot.currentProgram;he===!0&&(Mn=$s(X,F,O));let Bi=!1,an=!1,Ms=!1;const Se=Mn.getUniforms(),Ln=Ot.uniforms;if(mt.useProgram(Mn.program)&&(Bi=!0,an=!0,Ms=!0),X.id!==M&&(M=X.id,an=!0),Bi||S!==w){mt.buffers.depth.getReversed()?(Q.copy(w.projectionMatrix),Uu(Q),Nu(Q),Se.setValue(P,"projectionMatrix",Q)):Se.setValue(P,"projectionMatrix",w.projectionMatrix),Se.setValue(P,"viewMatrix",w.matrixWorldInverse);const Qn=Se.map.cameraPosition;Qn!==void 0&&Qn.setValue(P,Bt.setFromMatrixPosition(w.matrixWorld)),Rt.logarithmicDepthBuffer&&Se.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Se.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,an=!0,Ms=!0)}if(O.isSkinnedMesh){Se.setOptional(P,O,"bindMatrix"),Se.setOptional(P,O,"bindMatrixInverse");const mn=O.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Se.setValue(P,"boneTexture",mn.boneTexture,E))}O.isBatchedMesh&&(Se.setOptional(P,O,"batchingTexture"),Se.setValue(P,"batchingTexture",O._matricesTexture,E),Se.setOptional(P,O,"batchingIdTexture"),Se.setValue(P,"batchingIdTexture",O._indirectTexture,E),Se.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&Se.setValue(P,"batchingColorTexture",O._colorsTexture,E));const ys=H.morphAttributes;if((ys.position!==void 0||ys.normal!==void 0||ys.color!==void 0)&&Ht.update(O,H,Mn),(an||Ot.receiveShadow!==O.receiveShadow)&&(Ot.receiveShadow=O.receiveShadow,Se.setValue(P,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ln.envMap.value=Ut,Ln.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Ln.envMapIntensity.value=F.environmentIntensity),an&&(Se.setValue(P,"toneMappingExposure",x.toneMappingExposure),Ot.needsLights&&kh(Ln,Ms),ft&&X.fog===!0&&xt.refreshFogUniforms(Ln,ft),xt.refreshMaterialUniforms(Ln,X,W,J,d.state.transmissionRenderTarget[w.id]),Dr.upload(P,ml(Ot),Ln,E)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Dr.upload(P,ml(Ot),Ln,E),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Se.setValue(P,"center",O.center),Se.setValue(P,"modelViewMatrix",O.modelViewMatrix),Se.setValue(P,"normalMatrix",O.normalMatrix),Se.setValue(P,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const mn=X.uniformsGroups;for(let Qn=0,ti=mn.length;Qn<ti;Qn++){const _l=mn[Qn];U.update(_l,Mn),U.bind(_l,Mn)}}return Mn}function kh(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Gh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,F,H){Tt.get(w.texture).__webglTexture=F,Tt.get(w.depthTexture).__webglTexture=H;const X=Tt.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=H===void 0,X.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){const H=Tt.get(w);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,H=0){L=w,T=F,R=H;let X=!0,O=null,ft=!1,St=!1;if(w){const Ut=Tt.get(w);if(Ut.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(Ut.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(Ut.__hasExternalTextures)E.rebindTextures(w,Tt.get(w.texture).__webglTexture,Tt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Nt=w.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&Tt.has(Nt)&&(w.width!==Nt.image.width||w.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}const Wt=w.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(St=!0);const Yt=Tt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Yt[F])?O=Yt[F][H]:O=Yt[F],ft=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?O=Tt.get(w).__webglMultisampledFramebuffer:Array.isArray(Yt)?O=Yt[H]:O=Yt,A.copy(w.viewport),N.copy(w.scissor),D=w.scissorTest}else A.copy(Et).multiplyScalar(W).floor(),N.copy(Vt).multiplyScalar(W).floor(),D=ie;if(mt.bindFramebuffer(P.FRAMEBUFFER,O)&&X&&mt.drawBuffers(w,O),mt.viewport(A),mt.scissor(N),mt.setScissorTest(D),ft){const Ut=Tt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ut.__webglTexture,H)}else if(St){const Ut=Tt.get(w.texture),Wt=F||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.__webglTexture,H||0,Wt)}M=-1},this.readRenderTargetPixels=function(w,F,H,X,O,ft,St){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Dt=Dt[St]),Dt){mt.bindFramebuffer(P.FRAMEBUFFER,Dt);try{const Ut=w.texture,Wt=Ut.format,Yt=Ut.type;if(!Rt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&H>=0&&H<=w.height-O&&P.readPixels(F,H,X,O,Zt.convert(Wt),Zt.convert(Yt),ft)}finally{const Ut=L!==null?Tt.get(L).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(w,F,H,X,O,ft,St){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Dt=Dt[St]),Dt){const Ut=w.texture,Wt=Ut.format,Yt=Ut.type;if(!Rt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-X&&H>=0&&H<=w.height-O){mt.bindFramebuffer(P.FRAMEBUFFER,Dt);const Nt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.bufferData(P.PIXEL_PACK_BUFFER,ft.byteLength,P.STREAM_READ),P.readPixels(F,H,X,O,Zt.convert(Wt),Zt.convert(Yt),0);const le=L!==null?Tt.get(L).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,le);const ve=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Du(P,ve,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ft),P.deleteBuffer(Nt),P.deleteSync(ve),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,H=0){w.isTexture!==!0&&(Ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);const X=Math.pow(2,-H),O=Math.floor(w.image.width*X),ft=Math.floor(w.image.height*X),St=F!==null?F.x:0,Dt=F!==null?F.y:0;E.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,St,Dt,O,ft),mt.unbindTexture()},this.copyTextureToTexture=function(w,F,H=null,X=null,O=0){w.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],F=arguments[2],O=arguments[3]||0,H=null);let ft,St,Dt,Ut,Wt,Yt,Nt,le,ve;const ye=w.isCompressedTexture?w.mipmaps[O]:w.image;H!==null?(ft=H.max.x-H.min.x,St=H.max.y-H.min.y,Dt=H.isBox3?H.max.z-H.min.z:1,Ut=H.min.x,Wt=H.min.y,Yt=H.isBox3?H.min.z:0):(ft=ye.width,St=ye.height,Dt=ye.depth||1,Ut=0,Wt=0,Yt=0),X!==null?(Nt=X.x,le=X.y,ve=X.z):(Nt=0,le=0,ve=0);const tn=Zt.convert(F.format),ce=Zt.convert(F.type);let Ot;F.isData3DTexture?(E.setTexture3D(F,0),Ot=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(E.setTexture2DArray(F,0),Ot=P.TEXTURE_2D_ARRAY):(E.setTexture2D(F,0),Ot=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const kn=P.getParameter(P.UNPACK_ROW_LENGTH),he=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Mn=P.getParameter(P.UNPACK_SKIP_PIXELS),Bi=P.getParameter(P.UNPACK_SKIP_ROWS),an=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ye.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ye.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ut),P.pixelStorei(P.UNPACK_SKIP_ROWS,Wt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Yt);const Ms=w.isDataArrayTexture||w.isData3DTexture,Se=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Ln=Tt.get(w),ys=Tt.get(F),mn=Tt.get(Ln.__renderTarget),Qn=Tt.get(ys.__renderTarget);mt.bindFramebuffer(P.READ_FRAMEBUFFER,mn.__webglFramebuffer),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let ti=0;ti<Dt;ti++)Ms&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Tt.get(w).__webglTexture,O,Yt+ti),w.isDepthTexture?(Se&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Tt.get(F).__webglTexture,O,ve+ti),P.blitFramebuffer(Ut,Wt,ft,St,Nt,le,ft,St,P.DEPTH_BUFFER_BIT,P.NEAREST)):Se?P.copyTexSubImage3D(Ot,O,Nt,le,ve+ti,Ut,Wt,ft,St):P.copyTexSubImage2D(Ot,O,Nt,le,ve+ti,Ut,Wt,ft,St);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Se?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(Ot,O,Nt,le,ve,ft,St,Dt,tn,ce,ye.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Ot,O,Nt,le,ve,ft,St,Dt,tn,ye.data):P.texSubImage3D(Ot,O,Nt,le,ve,ft,St,Dt,tn,ce,ye):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,O,Nt,le,ft,St,tn,ce,ye.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,O,Nt,le,ye.width,ye.height,tn,ye.data):P.texSubImage2D(P.TEXTURE_2D,O,Nt,le,ft,St,tn,ce,ye);P.pixelStorei(P.UNPACK_ROW_LENGTH,kn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,he),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Mn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Bi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,an),O===0&&F.generateMipmaps&&P.generateMipmap(Ot),mt.unbindTexture()},this.copyTextureToTexture3D=function(w,F,H=null,X=null,O=0){return w.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,X=arguments[1]||null,w=arguments[2],F=arguments[3],O=arguments[4]||0),Ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,H,X,O)},this.initRenderTarget=function(w){Tt.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),mt.unbindTexture()},this.resetState=function(){T=0,R=0,L=null,mt.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}class il{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new il(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class qm extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ym extends Qe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=pn,h=pn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mc extends ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Qi=new ee,gc=new ee,vr=[],_c=new Ui,jm=new ee,Rs=new Qt,Cs=new Ni;class Oa extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qi),_c.copy(t.boundingBox).applyMatrix4(Qi),this.boundingBox.union(_c)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qi),Cs.copy(t.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),t.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qi),gc.multiplyMatrices(n,Qi),Rs.matrixWorld=gc,Rs.raycast(t,vr);for(let a=0,o=vr.length;a<o;a++){const l=vr[a];l.instanceId=r,l.object=this,e.push(l)}vr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ym(new Float32Array(s*this.count),s,this.count,$o,Nn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Oo extends di{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const kr=new I,Gr=new I,xc=new ee,Ps=new tl,Mr=new Ni,Ba=new I,vc=new I;class $m extends De{constructor(t=new Me,e=new Oo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)kr.fromBufferAttribute(e,s-1),Gr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=kr.distanceTo(Gr);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(s),Mr.radius+=r,t.ray.intersectsSphere(Mr)===!1)return;xc.copy(s).invert(),Ps.copy(t.ray).applyMatrix4(xc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){const d=h.getX(v),_=h.getX(v+1),y=yr(this,t,Ps,l,d,_);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(p),d=yr(this,t,Ps,l,v,m);d&&e.push(d)}}else{const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){const d=yr(this,t,Ps,l,v,v+1);d&&e.push(d)}if(this.isLineLoop){const v=yr(this,t,Ps,l,g-1,p);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function yr(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(kr.fromBufferAttribute(a,s),Gr.fromBufferAttribute(a,r),e.distanceSqToSegment(kr,Gr,Ba,vc)>n)return;Ba.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ba);if(!(l<t.near||l>t.far))return{distance:l,point:vc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Mc=new I,yc=new I;class Sc extends $m{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Mc.fromBufferAttribute(e,s),yc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mc.distanceTo(yc);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bo extends di{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const bc=new ee,zo=new tl,Sr=new Ni,br=new I;class wc extends De{constructor(t=new Me,e=new Bo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(s),Sr.radius+=r,t.ray.intersectsSphere(Sr)===!1)return;bc.copy(s).invert(),zo.copy(t.ray).applyMatrix4(bc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,v=p;g<v;g++){const m=c.getX(g);br.fromBufferAttribute(u,m),Ec(br,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,v=p;g<v;g++)br.fromBufferAttribute(u,g),Ec(br,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ec(i,t,e,n,s,r,a){const o=zo.distanceSqToPoint(i);if(o<e){const l=new I;zo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,s=[],r=[],a=[],o=new I,l=new ee;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(qe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(qe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class sl extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Zm extends sl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function rl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const wr=new I,za=new rl,ka=new rl,Ga=new rl;class yh extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(wr.subVectors(s[0],s[1]).add(s[0]),c=wr);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(wr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),za.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),ka.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),Ga.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(za.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ka.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ga.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(za.calc(l),ka.calc(l),Ga.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Tc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Jm(i,t){const e=1-i;return e*e*t}function Km(i,t){return 2*(1-i)*i*t}function Qm(i,t){return i*i*t}function Fs(i,t,e,n){return Jm(i,t)+Km(i,e)+Qm(i,n)}function tg(i,t){const e=1-i;return e*e*e*t}function eg(i,t){const e=1-i;return 3*e*e*i*t}function ng(i,t){return 3*(1-i)*i*i*t}function ig(i,t){return i*i*i*t}function Os(i,t,e,n,s){return tg(i,t)+eg(i,e)+ng(i,n)+ig(i,s)}class Sh extends Bn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Os(t,s.x,r.x,a.x,o.x),Os(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sg extends Bn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Os(t,s.x,r.x,a.x,o.x),Os(t,s.y,r.y,a.y,o.y),Os(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bh extends Bn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rg extends Bn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wh extends Bn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fs(t,s.x,r.x,a.x),Fs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ag extends Bn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fs(t,s.x,r.x,a.x),Fs(t,s.y,r.y,a.y),Fs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eh extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Tc(o,l.x,c.x,h.x,u.x),Tc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new pt().fromArray(s))}return this}}var ko=Object.freeze({__proto__:null,ArcCurve:Zm,CatmullRomCurve3:yh,CubicBezierCurve:Sh,CubicBezierCurve3:sg,EllipseCurve:sl,LineCurve:bh,LineCurve3:rg,QuadraticBezierCurve:wh,QuadraticBezierCurve3:ag,SplineCurve:Eh});class og extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ko[s.type]().fromJSON(s))}return this}}class Ac extends og{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new bh(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new wh(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Sh(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Eh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new sl(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ze extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new I,h=new pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Be extends Me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const v=[],m=n/2;let d=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(p,2));function _(){const x=new I,C=new I;let T=0;const R=(e-t)/n;for(let L=0;L<=r;L++){const M=[],S=L/r,A=S*(e-t)+t;for(let N=0;N<=s;N++){const D=N/s,B=D*l+o,q=Math.sin(B),k=Math.cos(B);C.x=A*q,C.y=-S*n+m,C.z=A*k,u.push(C.x,C.y,C.z),x.set(q,R,k).normalize(),f.push(x.x,x.y,x.z),p.push(D,1-S),M.push(g++)}v.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){const S=v[M][L],A=v[M+1][L],N=v[M+1][L+1],D=v[M][L+1];(t>0||M!==0)&&(h.push(S,A,D),T+=3),(e>0||M!==r-1)&&(h.push(A,N,D),T+=3)}c.addGroup(d,T,0),d+=T}function y(x){const C=g,T=new pt,R=new I;let L=0;const M=x===!0?t:e,S=x===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),g++;const A=g;for(let N=0;N<=s;N++){const B=N/s*l+o,q=Math.cos(B),k=Math.sin(B);R.x=M*k,R.y=m*S,R.z=M*q,u.push(R.x,R.y,R.z),f.push(0,S,0),T.x=q*.5+.5,T.y=k*.5*S+.5,p.push(T.x,T.y),g++}for(let N=0;N<s;N++){const D=C+N,B=A+N;x===!0?h.push(B,B+1,D):h.push(B+1,B,D),L+=3}c.addGroup(d,L,x===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jn extends Be{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new jn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ea extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new I,x=new I,C=new I;for(let T=0;T<e.length;T+=3)p(e[T+0],y),p(e[T+1],x),p(e[T+2],C),l(y,x,C,_)}function l(_,y,x,C){const T=C+1,R=[];for(let L=0;L<=T;L++){R[L]=[];const M=_.clone().lerp(x,L/T),S=y.clone().lerp(x,L/T),A=T-L;for(let N=0;N<=A;N++)N===0&&L===T?R[L][N]=M:R[L][N]=M.clone().lerp(S,N/A)}for(let L=0;L<T;L++)for(let M=0;M<2*(T-L)-1;M++){const S=Math.floor(M/2);M%2===0?(f(R[L][S+1]),f(R[L+1][S]),f(R[L][S])):(f(R[L][S+1]),f(R[L+1][S+1]),f(R[L+1][S]))}}function c(_){const y=new I;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const _=new I;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const x=m(_)/2/Math.PI+.5,C=d(_)/Math.PI+.5;a.push(x,1-C)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){const y=a[_+0],x=a[_+2],C=a[_+4],T=Math.max(y,x,C),R=Math.min(y,x,C);T>.9&&R<.1&&(y<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),C<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,y){const x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const _=new I,y=new I,x=new I,C=new I,T=new pt,R=new pt,L=new pt;for(let M=0,S=0;M<r.length;M+=9,S+=6){_.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),T.set(a[S+0],a[S+1]),R.set(a[S+2],a[S+3]),L.set(a[S+4],a[S+5]),C.copy(_).add(y).add(x).divideScalar(3);const A=m(C);v(T,S+0,_,A),v(R,S+2,y,A),v(L,S+4,x,A)}}function v(_,y,x,C){C<0&&_.x===1&&(a[y]=_.x-1),x.x===0&&x.z===0&&(a[y]=C/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.vertices,t.indices,t.radius,t.details)}}class Gs extends Ac{constructor(t){super(t),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Ac().fromJSON(s))}return this}}const lg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Th(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,p;if(n&&(r=dg(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Vs(r,a,e,o,l,p,0),a}};function Th(i,t,e,n,s){let r,a;if(s===wg(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Rc(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Rc(r,i[r],i[r+1],a);return a&&na(a,a.next)&&(Ws(a),a=a.next),a}function Di(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(na(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Ws(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&xg(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?hg(i,n,s,r):cg(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ws(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ug(Di(i),t,e),Vs(i,t,e,n,s,r,2)):a===2&&fg(i,t,e,n,s,r):Vs(Di(i),t,e,n,s,r,1);break}}}function cg(i){const t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&is(s,o,r,l,a,c,g.x,g.y)&&Ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hg(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Ae(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,d=Go(p,g,t,e,n),_=Go(v,m,t,e,n);let y=i.prevZ,x=i.nextZ;for(;y&&y.z>=d&&x&&x.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&is(o,h,l,u,c,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&is(o,h,l,u,c,f,x.x,x.y)&&Ae(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&is(o,h,l,u,c,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&is(o,h,l,u,c,f,x.x,x.y)&&Ae(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ug(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!na(s,r)&&Ah(s,n,n.next,r)&&Hs(s,r)&&Hs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ws(n),Ws(n.next),n=i=r),n=n.next}while(n!==i);return Di(n)}function fg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yg(a,o)){let l=Rh(a,o);a=Di(a,a.next),l=Di(l,l.next),Vs(a,t,e,n,s,r,0),Vs(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function dg(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Th(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Mg(c));for(s.sort(pg),r=0;r<s.length;r++)e=mg(s[r],e);return e}function pg(i,t){return i.x-t.x}function mg(i,t){const e=gg(i,t);if(!e)return t;const n=Rh(e,i);return Di(n,n.next),Di(e,e.next)}function gg(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&is(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Hs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&_g(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function _g(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function xg(i,t,e,n){let s=i;do s.z===0&&(s.z=Go(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vg(s)}function vg(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Go(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Mg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function is(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function yg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Sg(i,t)&&(Hs(i,t)&&Hs(t,i)&&bg(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||na(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function na(i,t){return i.x===t.x&&i.y===t.y}function Ah(i,t,e,n){const s=Tr(Ae(i,t,e)),r=Tr(Ae(i,t,n)),a=Tr(Ae(e,n,i)),o=Tr(Ae(e,n,t));return!!(s!==r&&a!==o||s===0&&Er(i,e,t)||r===0&&Er(i,n,t)||a===0&&Er(e,i,n)||o===0&&Er(e,t,n))}function Er(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Tr(i){return i>0?1:i<0?-1:0}function Sg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ah(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hs(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function bg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Rh(i,t){const e=new Vo(i.i,i.x,i.y),n=new Vo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rc(i,t,e,n){const s=new Vo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function wg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class ui{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ui.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Cc(t),Pc(n,t);let a=t.length;e.forEach(Cc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Pc(n,e[l]);const o=lg.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Cc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ia extends Me{constructor(t=new Gs([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Eg;let y,x=!1,C,T,R,L;d&&(y=d.getSpacedPoints(h),x=!0,f=!1,C=d.computeFrenetFrames(h,!1),T=new I,R=new I,L=new I),f||(m=0,p=0,g=0,v=0);const M=o.extractPoints(c);let S=M.shape;const A=M.holes;if(!ui.isClockWise(S)){S=S.reverse();for(let et=0,ht=A.length;et<ht;et++){const P=A[et];ui.isClockWise(P)&&(A[et]=P.reverse())}}const D=ui.triangulateShape(S,A),B=S;for(let et=0,ht=A.length;et<ht;et++){const P=A[et];S=S.concat(P)}function q(et,ht,P){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ht,P)}const k=S.length,J=D.length;function W(et,ht,P){let Ft,rt,Rt;const mt=et.x-ht.x,kt=et.y-ht.y,Tt=P.x-et.x,E=P.y-et.y,b=mt*mt+kt*kt,G=mt*E-kt*Tt;if(Math.abs(G)>Number.EPSILON){const $=Math.sqrt(b),it=Math.sqrt(Tt*Tt+E*E),Z=ht.x-kt/$,It=ht.y+mt/$,xt=P.x-E/it,At=P.y+Tt/it,Kt=((xt-Z)*E-(At-It)*Tt)/(mt*E-kt*Tt);Ft=Z+mt*Kt-et.x,rt=It+kt*Kt-et.y;const lt=Ft*Ft+rt*rt;if(lt<=2)return new pt(Ft,rt);Rt=Math.sqrt(lt/2)}else{let $=!1;mt>Number.EPSILON?Tt>Number.EPSILON&&($=!0):mt<-Number.EPSILON?Tt<-Number.EPSILON&&($=!0):Math.sign(kt)===Math.sign(E)&&($=!0),$?(Ft=-kt,rt=mt,Rt=Math.sqrt(b)):(Ft=mt,rt=kt,Rt=Math.sqrt(b/2))}return new pt(Ft/Rt,rt/Rt)}const dt=[];for(let et=0,ht=B.length,P=ht-1,Ft=et+1;et<ht;et++,P++,Ft++)P===ht&&(P=0),Ft===ht&&(Ft=0),dt[et]=W(B[et],B[P],B[Ft]);const _t=[];let Et,Vt=dt.concat();for(let et=0,ht=A.length;et<ht;et++){const P=A[et];Et=[];for(let Ft=0,rt=P.length,Rt=rt-1,mt=Ft+1;Ft<rt;Ft++,Rt++,mt++)Rt===rt&&(Rt=0),mt===rt&&(mt=0),Et[Ft]=W(P[Ft],P[Rt],P[mt]);_t.push(Et),Vt=Vt.concat(Et)}for(let et=0;et<m;et++){const ht=et/m,P=p*Math.cos(ht*Math.PI/2),Ft=g*Math.sin(ht*Math.PI/2)+v;for(let rt=0,Rt=B.length;rt<Rt;rt++){const mt=q(B[rt],dt[rt],Ft);Q(mt.x,mt.y,-P)}for(let rt=0,Rt=A.length;rt<Rt;rt++){const mt=A[rt];Et=_t[rt];for(let kt=0,Tt=mt.length;kt<Tt;kt++){const E=q(mt[kt],Et[kt],Ft);Q(E.x,E.y,-P)}}}const ie=g+v;for(let et=0;et<k;et++){const ht=f?q(S[et],Vt[et],ie):S[et];x?(R.copy(C.normals[0]).multiplyScalar(ht.x),T.copy(C.binormals[0]).multiplyScalar(ht.y),L.copy(y[0]).add(R).add(T),Q(L.x,L.y,L.z)):Q(ht.x,ht.y,0)}for(let et=1;et<=h;et++)for(let ht=0;ht<k;ht++){const P=f?q(S[ht],Vt[ht],ie):S[ht];x?(R.copy(C.normals[et]).multiplyScalar(P.x),T.copy(C.binormals[et]).multiplyScalar(P.y),L.copy(y[et]).add(R).add(T),Q(L.x,L.y,L.z)):Q(P.x,P.y,u/h*et)}for(let et=m-1;et>=0;et--){const ht=et/m,P=p*Math.cos(ht*Math.PI/2),Ft=g*Math.sin(ht*Math.PI/2)+v;for(let rt=0,Rt=B.length;rt<Rt;rt++){const mt=q(B[rt],dt[rt],Ft);Q(mt.x,mt.y,u+P)}for(let rt=0,Rt=A.length;rt<Rt;rt++){const mt=A[rt];Et=_t[rt];for(let kt=0,Tt=mt.length;kt<Tt;kt++){const E=q(mt[kt],Et[kt],Ft);x?Q(E.x,E.y+y[h-1].y,y[h-1].x+P):Q(E.x,E.y,u+P)}}}j(),ct();function j(){const et=s.length/3;if(f){let ht=0,P=k*ht;for(let Ft=0;Ft<J;Ft++){const rt=D[Ft];wt(rt[2]+P,rt[1]+P,rt[0]+P)}ht=h+m*2,P=k*ht;for(let Ft=0;Ft<J;Ft++){const rt=D[Ft];wt(rt[0]+P,rt[1]+P,rt[2]+P)}}else{for(let ht=0;ht<J;ht++){const P=D[ht];wt(P[2],P[1],P[0])}for(let ht=0;ht<J;ht++){const P=D[ht];wt(P[0]+k*h,P[1]+k*h,P[2]+k*h)}}n.addGroup(et,s.length/3-et,0)}function ct(){const et=s.length/3;let ht=0;nt(B,ht),ht+=B.length;for(let P=0,Ft=A.length;P<Ft;P++){const rt=A[P];nt(rt,ht),ht+=rt.length}n.addGroup(et,s.length/3-et,1)}function nt(et,ht){let P=et.length;for(;--P>=0;){const Ft=P;let rt=P-1;rt<0&&(rt=et.length-1);for(let Rt=0,mt=h+m*2;Rt<mt;Rt++){const kt=k*Rt,Tt=k*(Rt+1),E=ht+Ft+kt,b=ht+rt+kt,G=ht+rt+Tt,$=ht+Ft+Tt;Bt(E,b,G,$)}}}function Q(et,ht,P){l.push(et),l.push(ht),l.push(P)}function wt(et,ht,P){zt(et),zt(ht),zt(P);const Ft=s.length/3,rt=_.generateTopUV(n,s,Ft-3,Ft-2,Ft-1);se(rt[0]),se(rt[1]),se(rt[2])}function Bt(et,ht,P,Ft){zt(et),zt(ht),zt(Ft),zt(ht),zt(P),zt(Ft);const rt=s.length/3,Rt=_.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);se(Rt[0]),se(Rt[1]),se(Rt[3]),se(Rt[1]),se(Rt[2]),se(Rt[3])}function zt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function se(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Tg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ko[s.type]().fromJSON(s)),new ia(n,t.options)}}const Eg={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-u),new pt(f,1-g),new pt(v,1-d)]:[new pt(o,1-l),new pt(h,1-u),new pt(p,1-g),new pt(m,1-d)]}};function Tg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ai extends ea{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ai(t.radius,t.detail)}}class Ie extends ea{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ie(t.radius,t.detail)}}class Bs extends Me{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,p=new I,g=new pt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const d=r+m/n*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let d=0;d<n;d++){const _=d+m,y=_,x=_+n+1,C=_+n+2,T=_+1;o.push(y,x,T),o.push(x,C,T)}}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class al extends Me{constructor(t=new Gs([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(a,2));function c(h){const u=s.length/3,f=h.extractPoints(e);let p=f.shape;const g=f.holes;ui.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){const _=g[m];ui.isClockWise(_)===!0&&(g[m]=_.reverse())}const v=ui.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){const _=g[m];p=p.concat(_)}for(let m=0,d=p.length;m<d;m++){const _=p[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,d=v.length;m<d;m++){const _=v[m],y=_[0]+u,x=_[1]+u,C=_[2]+u;n.push(y,x,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Ag(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new al(n,t.curveSegments)}}function Ag(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Ze extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new I,f=new I,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){const _=[],y=d/n;let x=0;d===0&&a===0?x=.5/e:d===n&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const T=C/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(T+x,1-y),_.push(c++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){const y=h[d][_+1],x=h[d][_],C=h[d+1][_],T=h[d+1][_+1];(d!==0||a>0)&&p.push(y,x,T),(d!==n-1||l<Math.PI)&&p.push(x,C,T)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class me extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new I,u=new I,f=new I;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const v=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,_=(s+1)*p+g;a.push(v,m,_),a.push(m,d,_)}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Rg extends di{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Cg extends di{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ol extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Pg extends ol{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Va=new ee,Lc=new I,Ic=new I;class Ch{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Lc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lc),Ic.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ic),e.updateMatrixWorld(),Va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Va),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Dc=new ee,Ls=new I,Ha=new I;class Lg extends Ch{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ls.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ls),Ha.copy(n.position),Ha.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ha),n.updateMatrixWorld(),s.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Dc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc)}}class Wa extends ol{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ig extends Ch{constructor(){super(new mh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Uc extends ol{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Ig}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wo);const wn=Math.PI/180,Vr=80,Hr=45,Dg=new I(0,0,1),Ug=new dn(-Math.SQRT1_2,0,0,Math.SQRT1_2);class Ng{constructor(){this.enabled=!1,this.supported=typeof window<"u"&&"DeviceOrientationEvent"in window,this.hasReading=!1,this.targetYaw=0,this.targetPitch=0,this.yaw=0,this.pitch=0,this._baseQuatInv=null,this._euler=new Ye,this._q0=new dn,this._qCurrent=new dn,this._qRel=new dn,this._relEuler=new Ye(0,0,0,"YXZ"),this._onOrientation=t=>this.handleOrientation(t)}getScreenOrientationRad(){return window.screen&&window.screen.orientation&&typeof window.screen.orientation.angle=="number"?window.screen.orientation.angle*wn:typeof window.orientation=="number"?window.orientation*wn:0}async enable(){if(!this.supported)return{ok:!1,reason:"この端末・ブラウザはジャイロセンサーに対応していません（タッチドラッグで操作できます）"};try{if(typeof DeviceOrientationEvent.requestPermission=="function"&&await DeviceOrientationEvent.requestPermission()!=="granted")return{ok:!1,reason:"ジャイロセンサーの許可が拒否されました"}}catch{return{ok:!1,reason:"ジャイロ権限のリクエストに失敗しました（HTTPS環境が必要な場合があります）"}}return this.enabled||(window.addEventListener("deviceorientation",this._onOrientation,!0),this.enabled=!0),this.recenter(),{ok:!0}}disable(){this.enabled&&(window.removeEventListener("deviceorientation",this._onOrientation,!0),this.enabled=!1),this.hasReading=!1,this._baseQuatInv=null}recenter(){this._baseQuatInv=null,this.targetYaw=0,this.targetPitch=0}addManualDelta(t,e){const n=Vr*wn,s=Hr*wn;this.targetYaw=Math.max(-n,Math.min(n,this.targetYaw+t)),this.targetPitch=Math.max(-s,Math.min(s,this.targetPitch+e))}handleOrientation(t){if(t.alpha==null||t.beta==null||t.gamma==null)return;const e=t.alpha*wn,n=t.beta*wn,s=t.gamma*wn,r=this.getScreenOrientationRad();this._euler.set(n,e,-s,"YXZ"),this._qCurrent.setFromEuler(this._euler),this._qCurrent.multiply(Ug),this._qCurrent.multiply(this._q0.setFromAxisAngle(Dg,-r)),this._baseQuatInv||(this._baseQuatInv=this._qCurrent.clone().invert(),this.hasReading=!0),this._qRel.copy(this._baseQuatInv).multiply(this._qCurrent),this._relEuler.setFromQuaternion(this._qRel,"YXZ");const a=Vr*wn,o=Hr*wn;this.targetYaw=Math.max(-a,Math.min(a,this._relEuler.y)),this.targetPitch=Math.max(-o,Math.min(o,this._relEuler.x)),this.hasReading=!0}update(t){const e=Math.min(1,t*16);this.yaw+=(this.targetYaw-this.yaw)*e,this.pitch+=(this.targetPitch-this.pitch)*e}getYawDeg(){return Math.round(this.yaw/wn)}getPitchDeg(){return Math.round(this.pitch/wn)}}function Fg(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Me;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Nc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][f]);const g=Nc(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Nc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new ge(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){const v=h.getComponent(f,g);o.setComponent(f+u,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Xa=new Map;function K(i,t={}){const e=[i,t.emissive??0,t.emissiveIntensity??0,t.metalness??.35,t.roughness??.5,t.opacity??1,t.doubleSide?1:0].join("|");return Xa.has(e)||Xa.set(e,new Rg({color:i,flatShading:!0,metalness:t.metalness??.35,roughness:t.roughness??.5,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??0,transparent:(t.opacity??1)<1,opacity:t.opacity??1,side:t.doubleSide?fn:On})),Xa.get(e)}const Mt=(i,t=1.6)=>K(i,{emissive:i,emissiveIntensity:t,metalness:0,roughness:.4});function An(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Og(i,t,e,n=.08){const s=Math.min(n,i/2.01,t/2.01,e/2.01),r=new Gs,a=-i/2+s,o=-t/2+s,l=i-2*s,c=t-2*s;r.moveTo(a,o),r.lineTo(a+l,o),r.lineTo(a+l,o+c),r.lineTo(a,o+c),r.closePath();const h=new ia(r,{depth:Math.max(e-2*s,.01),bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:1,steps:1});return h.translate(0,0,-e/2+s),h}function yi(i,t,e,n=.15){const s=e*n,r=[-i/2,0,e/2],a=[i/2,0,e/2],o=[i/2,0,-e/2],l=[-i/2,0,-e/2],c=[-i/2,t,-e/2+s],h=[i/2,t,-e/2+s];return Ph([[r,a,o,l],[l,o,h,c],[a,r,c,h],[r,l,c],[o,a,h]].map(u=>u.length===3?[u[0],u[1],u[2],u[2]]:u))}function Ph(i){const t=[];for(const[n,s,r,a]of i)t.push(...n,...s,...r,...n,...r,...a);const e=new Me;return e.setAttribute("position",new te(t,3)),e.setAttribute("uv",new te(new Float32Array(t.length/3*2),2)),e.computeVertexNormals(),e}function os(i,t=8){const e=a=>{const o=[],l=a.w/2,c=a.h/2,h=.38,u=[[-l*(1-h),c],[l*(1-h),c],[l,c*(1-h)],[l,-c*(1-h)],[l*(1-h),-c],[-l*(1-h),-c],[-l,-c*(1-h)],[-l,c*(1-h)]];for(const[f,p]of u)o.push([f,p+(a.y||0),a.z]);return o},n=i.map(e),s=[];for(let a=0;a<n.length-1;a++)for(let o=0;o<t;o++){const l=(o+1)%t;s.push([n[a][o],n[a+1][o],n[a+1][l],n[a][l]])}const r=(a,o)=>{const l=[0,a.reduce((c,h)=>c+h[1],0)/a.length,a[0][2]];for(let c=0;c<t;c++){const h=(c+1)%t;s.push(o?[l,a[h],a[c],a[c]]:[l,a[c],a[h],a[h]])}};return r(n[0],!1),r(n[n.length-1],!0),Ph(s)}function at(i,t,e,n=0,s=0,r=0,a=0,o=0,l=0){const c=new Qt(t,e);return c.position.set(n,s,r),c.rotation.set(a,o,l),i.add(c),c}const z=(i,t,e,n,s,r,a,o,l=0,c=0,h=0)=>at(i,new Fi(t,e,n),s,r,a,o,l,c,h),Pn=(i,t,e,n,s,r,a,o,l=0,c=0,h=0,u)=>at(i,Og(t,e,n,u??Math.min(t,e,n)*.18),s,r,a,o,l,c,h),be=(i,t,e,n,s,r,a,o,l,c=0,h=0,u=0)=>at(i,new Be(t,e,n,s),r,a,o,l,c,h,u),Le=(i,t,e,n,s,r,a,o,l=0,c=0,h=0)=>at(i,new jn(t,e,n),s,r,a,o,l,c,h);function Fn(i,t,e,n,s,r,a,o){const l=new st;l.position.set(r,a,o),i.add(l),be(l,t*.72,t,e,12,n,0,0,0,Math.PI/2),be(l,t*.98,t*.8,e*.35,12,K(1711396,{metalness:.6,roughness:.35}),0,0,-e*.32,Math.PI/2);const c=at(l,new ze(t*.78,14),s,0,0,-e*.46,0,Math.PI,0);c.material=s,Le(l,t*.34,e*.7,10,K(2830136,{metalness:.7,roughness:.3}),0,0,-e*.2,-Math.PI/2);for(let h=0;h<6;h++){const u=h/6*Math.PI*2;z(l,t*.1,t*.42,e*.8,n,Math.cos(u)*t*.92,Math.sin(u)*t*.92,0,0,0,u+Math.PI/2)}return l}function ps(i,t,e,n,s,r,a,o,l={}){const c=l.barrels??2,h=new st;h.name="turret",h.position.set(r,a,o),h.rotation.y=l.ry??0,i.add(h),be(h,t*1.15,t*1.35,t*.5,10,n,0,t*.25,0);const u=new st;u.position.y=t*.5,h.add(u),Pn(u,t*1.9,t*.95,t*2.5,e,0,t*.45,-t*.15),Pn(u,t*1.5,t*.5,t*1.1,n,0,t*1.05,-t*.7);const f=new st;f.position.set(0,t*.55,t*.9),u.add(f),f.rotation.x=-(l.elevation??.12);for(let p=0;p<c;p++){const g=c===1?0:(p-(c-1)/2)*t*.62;be(f,t*.16,t*.2,t*3.4,8,n,g,0,t*1.7,Math.PI/2),be(f,t*.24,t*.24,t*.5,8,e,g,0,t*3.15,Math.PI/2),at(f,new ze(t*.13,8),s,g,0,t*3.41)}return z(u,t*.5,t*.22,t*.1,s,0,t*.72,t*1.12),h.userData.head=u,h.userData.pitch=f,h}function Bg(i,t,e,n,s,r,a,o,l,c=0,h=0){const u=An(h||12345),f=new st;f.position.set(a,o,l),f.rotation.y=c,i.add(f);const p=new Cn(n,s);for(let g=0;g<t;g++){if(u()<.18)continue;const v=new Qt(p,r);v.position.set((g-(t-1)/2)*e,0,0),f.add(v)}return f}function zg(i,t,e,n,s,r={}){const a=An(s),o=new st;i.add(o);const l=r.maxSize??1;for(let c=0;c<e;c++){const h=n[Math.floor(a()*n.length)],u=(.3+a()*1.4)*l,f=(.25+a()*.9)*l,p=(.3+a()*1.8)*l,g=t.x[0]+a()*(t.x[1]-t.x[0]),v=t.y[0]+a()*(t.y[1]-t.y[0]),m=t.z[0]+a()*(t.z[1]-t.z[0]);if(a()<.22){const d=p*2.2;be(o,u*.22,u*.22,d,8,h,g,v,m,Math.PI/2,0,0)}else z(o,u,f,p,h,g,v,m,0,r.alignY?0:(a()-.5)*.12,0)}return o}function Wr(i,t,e,n,s,r,a){const o=new st;return o.position.set(s,r,a),i.add(o),be(o,.05,.12,t,6,e,0,t/2,0),z(o,t*.55,.07,.07,e,0,t*.78,0),z(o,t*.38,.07,.07,e,0,t*.92,0),at(o,new Ze(.16,7,5),n,0,t+.1,0),o}function qa(i){let t=0,e=0;return i.traverse(n=>{if(n.isMesh){e++;const s=n.geometry;t+=(s.index?s.index.count:s.attributes.position.count)/3}}),{tris:Math.round(t),meshes:e}}function En(i,t=new Set){i.updateMatrixWorld(!0);const e=new Map,n=(r,a)=>{const o=a||t.has(r);if(r.isMesh&&!o){const l=r.geometry.clone().applyMatrix4(r.matrixWorld),c=l.index?l.toNonIndexed():l;for(const h of Object.keys(c.attributes))["position","normal","uv","color"].includes(h)||c.deleteAttribute(h);e.has(r.material)||e.set(r.material,[]),e.get(r.material).push(c)}for(const l of r.children)n(l,o)};n(i,!1);const s=new st;s.name=i.name+"-merged";for(const[r,a]of e){const o=Fg(a,!1);o&&s.add(new Qt(o,r))}for(const r of t){const a=r.clone(!0);a.matrixAutoUpdate=!1,a.matrix.copy(r.matrixWorld),s.add(a)}return s}const V={light:K(12896462,{metalness:.35,roughness:.45}),hull:K(11120310,{metalness:.4,roughness:.45}),hull2:K(9278364,{metalness:.42,roughness:.46}),armor:K(7633797,{metalness:.45,roughness:.44}),dark:K(3817287,{metalness:.55,roughness:.38}),dark2:K(5660006,{metalness:.5,roughness:.42})},ot={glowO:Mt(16742938,1.9),glowR:Mt(16722458,2),glowY:Mt(16761405,1.5),window:Mt(16757596,1.2),accent:K(10238506,{metalness:.35,roughness:.5})},pe={light:K(11125474,{metalness:.35,roughness:.45}),hull:K(8232132,{metalness:.4,roughness:.45}),hull2:K(6258603,{metalness:.42,roughness:.46}),armor:K(4613263,{metalness:.45,roughness:.44}),dark:K(2569805,{metalness:.55,roughness:.38}),dark2:K(3821939,{metalness:.5,roughness:.42})},ae={glowC:Mt(3531007,1.8),glowB:Mt(2788095,1.6),window:Mt(12577535,1.15),accent:K(2779804,{metalness:.35,roughness:.5}),glass:K(936550,{emissive:1744856,emissiveIntensity:.85,metalness:.2,roughness:.25})},xn=(i,t,e,n,s,r,a=14,o=10)=>at(i,new Ze(t,a,o),e,n,s,r),_e=(i,t,e,n,s,r,a,o=0,l=0,c=0,h=36)=>at(i,new me(t,e,8,h),n,s,r,a,o,l,c);function Oe(i,t,e,n,s,r=0,a={}){const o=An(a.seed??99);for(let l=0;l<e;l++){if(a.skip&&a.skip(l))continue;const c=l/e*Math.PI*2+(a.phase??0),h=Array.isArray(s)?s[Math.floor(o()*s.length)]:s,u=n*(a.jitter?.75+o()*.6:1),f=a.bevel?Pn(i,u,n*(a.hRatio??1),n*(a.dRatio??1),h,Math.cos(c)*t,Math.sin(c)*t,r,0,0,c+Math.PI/2,n*.16):z(i,u,n*(a.hRatio??1),n*(a.dRatio??1),h,Math.cos(c)*t,Math.sin(c)*t,r,0,0,c+Math.PI/2);a.tilt&&(f.rotation.x=(o()-.5)*a.tilt)}}function es(i,t,e,n,s,r,a,o,l={}){const c=new st;return c.position.set(s,r,a),c.rotation.z=o-Math.PI/2,i.add(c),ps(c,t,e[0],e[1],n,0,0,0,l)}function Fc(){const i=new st;i.name="playerShip";const t=[];at(i,os([{z:1.65,w:.35,h:.4,y:0},{z:1.25,w:.95,h:.85,y:.02},{z:.5,w:1.25,h:1.1,y:.05},{z:-.5,w:1.35,h:1.15,y:.05},{z:-1.25,w:1.1,h:.95,y:.02}]),V.hull),xn(i,.33,ae.glass,0,.4,.92,12,8),_e(i,.35,.06,V.dark,0,.4,.92,.5,0,0,18),Pn(i,.9,.3,1.1,V.dark2,0,.52,.35,-.08,0,0,.08),xn(i,.14,ae.glowC,0,-.05,1.62,10,8);for(const s of[-1,1])be(i,.07,.09,.85,8,V.dark,s*.42,-.32,1.35,Math.PI/2),at(i,new ze(.055,8),ae.glowC,s*.42,-.32,1.78),z(i,.1,.1,1.5,ae.glowC,s*.64,.18,.15),z(i,.34,.12,.7,ae.accent,s*.58,.5,-.55);for(let s=0;s<3;s++)Pn(i,.85-s*.07,.13,.6,s%2?V.armor:V.light,0,.62,-.15-s*.5,.04,0,0,.04);for(const s of[-1,1]){const r=new st;r.position.set(s*1.35,-.05,-.15),i.add(r),z(i,.85,.22,.5,V.dark2,s*.85,.05,-.15,0,0,s*.1),be(i,.09,.09,.9,8,V.dark,s*.85,-.28,-.15,0,0,Math.PI/2),at(r,os([{z:1,w:.3,h:.35,y:0},{z:.55,w:.72,h:.72,y:0},{z:-.3,w:.8,h:.8,y:0},{z:-.95,w:.62,h:.62,y:0}]),V.hull2),xn(r,.23,ae.glass,0,.36,.42,11,8),_e(r,.25,.05,V.dark,0,.36,.42,.5,0,0,16);for(const a of[-.16,.16])be(r,.06,.075,.8,8,V.dark,s*.18,a-.05,1.15,Math.PI/2),at(r,new ze(.045,8),ae.glowC,s*.18,a-.05,1.56);Fn(r,.34,.55,V.dark,ae.glowC,0,0,-1.15),z(r,.08,.08,1.3,ae.glowC,s*.42,.1,-.1)}t.push(ps(i,.34,V.hull2,V.dark,ae.glowC,0,.62,-.85,{barrels:2,elevation:.15}));const e=ps(i,.3,V.dark2,V.dark,ae.glowC,0,-.62,-.5,{barrels:2,elevation:.2});e.rotation.x=Math.PI,t.push(e);const n=new st;n.position.set(0,.02,-1.45),i.add(n),_e(n,.85,.13,V.armor,0,0,0,0,0,0,28),Oe(n,.85,10,.2,[V.dark2,V.light],0,{hRatio:.8,dRatio:1.4});for(let s=0;s<5;s++){const r=s/5*Math.PI*2;z(n,.14,.14,.3,ae.glowC,Math.cos(r)*.85,Math.sin(r)*.85,-.12)}Fn(i,.42,.7,V.dark,ae.glowC,0,.02,-1.55);for(let s=0;s<3;s++){const r=s/3*Math.PI*2+.5;z(i,.12,.75,.12,V.dark2,Math.cos(r)*.45,Math.sin(r)*.45,-1.35,0,0,r+Math.PI/2)}return Wr(i,.65,V.dark,ae.glowC,.35,.6,-.3),i.userData={turrets:t,spinners:[{obj:n,axis:"z",speed:.8}]},i}const Xr=[{id:"fang",label:"ファング"},{id:"scythe",label:"サイス"},{id:"lance",label:"ランス"},{id:"claw",label:"クロウ"},{id:"halberd",label:"ハルバード"}],Ur=[{id:"gray",label:"灰色"},{id:"red",label:"赤色"},{id:"black",label:"黒＋蛍光ミドリ"}],qr={gray:{...V,glow1:ot.glowR,glow2:ot.glowO,glow3:ot.glowY},red:{light:K(14711378,{metalness:.35,roughness:.45}),hull:K(12729128,{metalness:.4,roughness:.45}),hull2:K(10497056,{metalness:.42,roughness:.46}),armor:K(8134938,{metalness:.45,roughness:.44}),dark:K(3674639,{metalness:.55,roughness:.38}),dark2:K(5905686,{metalness:.5,roughness:.42}),glow1:Mt(16765501,2),glow2:Mt(16747050,1.9),glow3:Mt(16773836,1.5)},black:{light:K(4542297,{metalness:.45,roughness:.4}),hull:K(2567476,{metalness:.5,roughness:.42}),hull2:K(1777702,{metalness:.5,roughness:.44}),armor:K(3357508,{metalness:.52,roughness:.4}),dark:K(724497,{metalness:.6,roughness:.36}),dark2:K(1316893,{metalness:.55,roughness:.4}),glow1:Mt(54838,1.35),glow2:Mt(2883358,1.25),glow3:Mt(5504814,1.1)}},rn=(i,t,e,n,s,r,a=1,o=1,l=1)=>{const c=at(i,new Ie(t,0),e,n,s,r);return c.scale.set(a,o,l),c};function kg(i,t,e,n=1,s=.9,r=0){const a=e/2,o=[0,a,t/2],l=[0,a,-t/2],c=[n*i,a+r,-t*s],h=[0,-a,t/2],u=[0,-a,-t/2],f=[n*i,-a+r,-t*s],p=[o,l,c,h,f,u,o,c,f,o,f,h,l,u,f,l,f,c,o,h,u,o,u,l],g=[];for(const m of p)g.push(...m);const v=new Me;return v.setAttribute("position",new te(g,3)),v.setAttribute("uv",new te(new Float32Array(g.length/3*2),2)),v.computeVertexNormals(),v}const Je=(i,t,e,n,s,r,a,o,l=1,c=.9,h=0,u=0,f=0,p=0)=>at(i,kg(t,e,n,l,c,h),s,r,a,o,u,f,p);function Ys(i,t,e,n,s,r=.34){rn(t,r,i.glow1,e,n,s,1.7,.42,.55);const a=z(t,r*2.3,.09,.34,i.dark,e,n+r*.52,s+.02);a.rotation.x=.5}function Gg(i){const t=new st;rn(t,1,i.hull,0,0,.1,.9,.72,1.9),rn(t,.8,i.hull2,0,.12,-.85,1,.62,1),Le(t,.34,1.5,4,i.armor,0,0,2.05,Math.PI/2,0,Math.PI/4);for(const e of[-1,1])Je(t,2.3,1.9,.22,i.hull2,e*.45,.12,.35,e,1.05,-.72),Je(t,1.5,1.15,.17,i.armor,e*.5,-.22,-.55,e,1.2,-.35),Le(t,.2,2,4,i.dark,e*.66,-.34,1.8,Math.PI/2-.22,0,e*.14),at(t,new Cn(.14,1.5),i.glow2,e*.78,.16,.1,0,e*Math.PI/2,Math.PI/2);return Je(t,1.35,1.2,.18,i.armor,0,.32,-.7,1,1.15,0,0,0,Math.PI/2),Ys(i,t,0,.3,1.55),rn(t,.34,i.glow2,0,0,-1.78,1,.7,.6),t}function Vg(i){const t=new st,e=rn(t,1,i.hull,-.25,0,0,.75,.95,1.85);return e.rotation.z=.12,Le(t,.3,1.6,4,i.armor,-.25,.05,2,Math.PI/2,0,Math.PI/4),Je(t,2.9,1.55,.22,i.hull2,.1,.35,.55,1,-.55,.25,0,0,-.18),Je(t,2,1.05,.17,i.armor,.05,-.05,.1,1,-.2,.1,0,0,-.3),Je(t,1.15,1.3,.18,i.armor,-.6,-.1,-.35,-1,1.25,-.35),Le(t,.16,2,4,i.dark,-.25,-.3,-1.85,-Math.PI/2+.22,0,0),Je(t,1.2,.95,.11,i.dark2,-.25,.45,-.95,1,1.3,0,0,0,Math.PI/2-.25),Le(t,.14,1.3,4,i.dark,-.55,-.45,1.15,Math.PI/2-.35,0,.3),Je(t,1,.75,.1,i.dark2,-.3,-.5,-.75,-1,1.4,-.3),Ys(i,t,-.25,.38,1.35,.3),at(t,new Cn(.13,1.6),i.glow2,.42,.05,.15,0,Math.PI/2,Math.PI/2),rn(t,.3,i.glow2,-.25,0,-1.85,.8,.8,.6),t}function Hg(i){const t=new st;Le(t,.26,3.1,4,i.armor,0,0,1.55,Math.PI/2,0,Math.PI/4),rn(t,.85,i.hull,0,0,-.55,.7,.88,1.5),rn(t,.7,i.hull2,0,0,-1.55,.85,.95,.85);for(let e=0;e<4;e++){const n=new st;n.rotation.z=e/4*Math.PI*2+Math.PI/4,t.add(n),Je(n,1.3,.95,.17,e%2?i.armor:i.hull2,.18,0,-1.15,1,1.35,0)}for(const e of[-1,1])Le(t,.13,1,4,i.dark,e*.62,-.28,.15,Math.PI/2-.5,0,e*.7);return Ys(i,t,0,.34,.62,.28),at(t,new Cn(.12,1.9),i.glow2,0,-.52,-.35,Math.PI/2,0,0),rn(t,.36,i.glow2,0,0,-2.25,.9,.9,.55),t}function Wg(i){const t=new st,e=rn(t,1,i.hull,0,.25,-.25,.95,1,1.6);e.rotation.x=.28,rn(t,.72,i.hull2,0,.02,.95,.85,.7,.9);for(const[n,s]of[[-.82,2.2],[0,2.6],[.82,2.2]]){const r=Le(t,.3,s,4,i.armor,n,-.42,1.3,Math.PI/2+.34,0,n*-.2);r.scale.x=.48;const a=Le(t,.17,.95,4,i.dark,n*1.18,-.95,2.25,Math.PI/2+.85,0,n*-.35);a.scale.x=.48}for(let n=0;n<3;n++)Le(t,.3-n*.06,1.4-n*.3,4,i.dark,0,.95-n*.12,.45-n*.75,-.55,0,Math.PI/4);for(const n of[-1,1])Je(t,1.25,1.05,.17,i.hull2,n*.55,.42,-.5,n,1.3,.3);return Ys(i,t,0,.32,1.62,.36),rn(t,.32,i.glow2,0,.42,-1.85,.9,.75,.55),t}function Xg(i){const t=new st;rn(t,.95,i.hull,0,-.15,-.2,.72,.95,1.8),Le(t,.24,2.1,4,i.armor,0,-.05,1.95,Math.PI/2,0,Math.PI/4),Je(t,2.15,1.95,.2,i.hull2,0,.35,.55,1,1,0,0,0,Math.PI/2),Je(t,1.45,1.3,.17,i.armor,0,.3,-.85,1,1.25,0,0,0,Math.PI/2-.18),Je(t,1.5,1.15,.18,i.armor,0,-.55,.75,1,-.85,0,0,0,-Math.PI/2);for(const e of[-1,1])Je(t,1.05,.95,.1,i.dark2,e*.35,-.3,-.9,e,1.35,-.3),at(t,new Cn(.12,1.4),i.glow2,e*.52,-.1,-.15,0,e*Math.PI/2,Math.PI/2);return Le(t,.15,1.15,4,i.dark,0,.62,-1.35,-.7,0,Math.PI/4),Je(t,.95,.7,.1,i.dark2,0,-.5,-1.15,1,1.4,0,0,0,-Math.PI/2+.3),Ys(i,t,0,.18,1.28,.29),rn(t,.3,i.glow2,0,-.15,-1.95,.75,.9,.55),t}const qg=[Gg,Vg,Hg,Wg,Xg],Yg=[.82,.9,.88,.92,.9];function Lh(i=0,t="gray"){const n=((typeof i=="number"?i:Xr.findIndex(o=>o.id===i))%5+5)%5,s=qr[t]||qr.gray,r=qg[n](s);r.scale.setScalar(Yg[n]);const a=new st;return a.add(r),a.name=`zako_${Xr[n].id}_${t}`,a.userData.zakoType=n,a.userData.zakoColor=t,a.userData.spinners=r.userData.spinners||[],a}function jg(i="gray"){const t=qr[i]||qr.gray,e=new st;e.name="defenseDrone",at(e,new Ie(.62,0),t.hull2),at(e,new Ie(.24,0),t.glow1,0,0,.52);const n=new st;n.rotation.set(1.1,.2,0),e.add(n),at(n,new me(.85,.08,3,8),t.dark2);for(let s=0;s<4;s++){const r=s/4*Math.PI*2+.4;Le(e,.16,.8,4,t.armor,Math.cos(r)*.66,Math.sin(r)*.66,-.3,.5,0,r-Math.PI/2)}return at(e,new ze(.2,6),t.glow2,0,0,-.64,0,Math.PI,0),e.userData={spinners:[{obj:n,axis:"z",speed:2.4}]},e}function $g(){const i=new st;i.name="allyFighter",at(i,new Ie(.95,0),pe.hull).scale.set(.85,.85,1.8),at(i,new Ie(.3,0),ae.glowC,0,.12,1.55);const t=new st;t.position.z=-.55,i.add(t),at(t,new me(1.22,.11,3,10),pe.armor);for(const e of[-1,1])Le(i,.36,1.7,4,pe.hull2,e*1.12,-.1,-.45,Math.PI/2,0,0),z(i,.12,.12,1.5,ae.glowC,e*.72,.28,.1);return at(i,new Ie(.34,0),ae.glowB,0,0,-1.78),i.userData={spinners:[{obj:t,axis:"z",speed:1.2}]},i}function Oc(){const i=new st;i.name="enemyCruiser";const t=[],e=[],n=An(90210),s=[[34,2.2],[26,3.4],[16,4.6],[4,5.4],[-8,5],[-20,4.2],[-30,3.2],[-37,2]];for(let l=0;l<s.length-1;l++){const[c,h]=s[l],[u,f]=s[l+1];be(i,h,f,c-u,10,l%2?V.hull2:V.hull,0,(c+u)/2,0),_e(i,Math.max(h,f)+.35,.42,V.dark,0,u,0,Math.PI/2,0,0,24)}xn(i,3.1,V.armor,0,36.5,0,16,12),xn(i,1.15,ot.glowR,0,36.5,2.75,12,9),_e(i,1.45,.3,V.dark,0,36.5,2.6,0,0,0,20),Le(i,.5,7,8,V.dark2,0,42.5,0),xn(i,.55,ot.glowR,0,46.4,0,9,7),Wr(i,6,V.dark,ot.glowO,2.2,38.5,-1.5),[{y:20,R:13.5,turrets:4},{y:2,R:17,turrets:6},{y:-17,R:14.5,turrets:4}].forEach((l,c)=>{const h=new st;h.position.y=l.y,i.add(h),_e(h,l.R,1.7,V.hull2,0,0,0,Math.PI/2,0,0,44),_e(h,l.R,.55,V.dark,0,1.9,0,Math.PI/2,0,0,44);for(const f of[1.55,-1.55]){const p=new st;p.position.y=f,p.rotation.x=Math.PI/2,h.add(p),Oe(p,l.R,30,2.5,[V.armor,V.hull,V.light,V.hull2],0,{hRatio:.55,dRatio:1.15,bevel:!0,seed:100+c*10+f,jitter:!0})}const u=new st;u.rotation.x=Math.PI/2,h.add(u),Oe(u,l.R+1.72,44,.85,ot.window,0,{hRatio:.62,dRatio:.25,seed:200+c,skip:f=>f%5===3}),_e(h,l.R-1.85,.28,ot.glowO,0,0,0,Math.PI/2,0,0,44);for(let f=0;f<6;f++){const p=f/6*Math.PI*2+c*.35,g=l.R-3;z(h,g,1.15,1.7,V.dark2,Math.cos(p)*(3+g/2),0,-Math.sin(p)*(3+g/2),0,p,0),z(h,g*.8,.4,.4,ot.glowO,Math.cos(p)*(3+g/2),.85,-Math.sin(p)*(3+g/2),0,p,0)}for(let f=0;f<l.turrets;f++){const p=f/l.turrets*Math.PI*2+c*.6,g=ps(h,1.05,V.hull2,V.dark,ot.glowO,Math.cos(p)*l.R,2.1,-Math.sin(p)*l.R,{barrels:2,ry:-p+Math.PI/2,elevation:.35});t.push(g)}e.push({obj:h,axis:"y",speed:(c%2?-1:1)*.05})});for(let l=0;l<6;l++){const c=l/7*Math.PI*2+.4,h=26-l*9.5+(n()-.5)*4,u=21+n()*6,f=Math.cos(c)*u,p=Math.sin(c)*u,g=new st;g.position.set(f,h,p),g.rotation.y=-c,i.add(g);const v=4.5+n()*3,m=6+n()*7,d=4.5+n()*3;Pn(g,v,m,d,l%2?V.hull:V.hull2,0,0,0,0,0,(n()-.5)*.2,.5),Pn(g,v*.7,m*.4,d*.7,V.armor,0,m*.55,0,0,.4,0,.4),z(g,v+.25,.5,d+.25,ot.glowO,0,-m*.28,0),Bg(g,4,1.05,.62,.48,ot.window,0,m*.12,d/2+.06,0,300+l),l%2===0&&t.push(ps(g,.8,V.dark2,V.dark,ot.glowY,0,m/2+.4,0,{barrels:2,ry:n()*3,elevation:.4})),Fn(g,1.15,2.2,V.dark,ot.glowO,0,-m/2-.8,0),g.children[g.children.length-1].rotation.x=Math.PI/2;const _=new I(Math.cos(c)*6,h,Math.sin(c)*6),y=new I(f,h,p),x=new I().subVectors(y,_),C=new Qt(new Be(.22,.22,x.length(),6),K(16742938,{emissive:16742938,emissiveIntensity:1.1,opacity:.75}));C.position.copy(_).addScaledVector(x,.5),C.quaternion.setFromUnitVectors(new I(0,1,0),x.normalize()),i.add(C),xn(i,.65,ot.glowY,_.x,_.y,_.z,9,7)}const a=new st;a.position.y=-38,i.add(a),xn(a,4.4,V.armor,0,0,0,16,12),_e(a,4.6,.6,V.dark,0,-1.2,0,Math.PI/2,0,0,28);const o=Fn(a,2.9,5,V.dark,ot.glowO,0,-5.2,0);o.rotation.x=Math.PI/2;for(let l=0;l<4;l++){const c=l/4*Math.PI*2+.4,h=new st;h.position.set(Math.cos(c)*5.2,-2.6,Math.sin(c)*5.2),h.rotation.set(Math.sin(c)*.55,0,-Math.cos(c)*.55),a.add(h);const u=Fn(h,1.5,3.2,V.dark,ot.glowY,0,-1.6,0);u.rotation.x=Math.PI/2,z(a,4.6,.9,1.3,V.dark2,Math.cos(c)*3.4,-1.4,Math.sin(c)*3.4,0,-c,0)}for(let l=0;l<9;l++){const c=28-l*7.5;Zg(i,c,5.9-Math.abs(c)*.045,12,ot.window,.7)}return zg(i,{x:[-5.5,5.5],y:[-30,30],z:[-5.5,5.5]},70,[V.dark2,V.armor,V.dark],777,{maxSize:1.5}),i.userData={turrets:t,spinners:e},i}function Zg(i,t,e,n,s,r){const a=new st;a.position.y=t,a.rotation.x=Math.PI/2,i.add(a),Oe(a,e,n,r,s,0,{hRatio:.65,dRatio:.3,skip:o=>o%4===2,seed:t*10})}function Ya(){const i=new st;i.name="enemyDreadnought";const t=[],e=[],n=An(13579),s=126,r=new st;i.add(r),_e(r,s,15,V.hull,0,0,0,0,0,0,72),_e(r,s,9,V.hull2,0,0,10,0,0,0,72),_e(r,s,9,V.armor,0,0,-10,0,0,0,72),Oe(r,s+13.5,76,8.6,[V.armor,V.hull2,V.light,V.hull],0,{hRatio:.62,dRatio:1.5,bevel:!0,seed:11,jitter:!0}),Oe(r,s-13.5,64,7.6,[V.dark2,V.armor,V.hull2],0,{hRatio:.6,dRatio:1.4,bevel:!0,seed:12,jitter:!0}),Oe(r,s,84,6.4,[V.light,V.hull,V.hull2],16.5,{hRatio:.72,dRatio:.55,bevel:!0,seed:13,jitter:!0}),Oe(r,s,84,6.4,[V.hull2,V.armor],-16.5,{hRatio:.72,dRatio:.55,bevel:!0,seed:14,jitter:!0}),Oe(r,s+7,140,1.05,ot.window,17.2,{hRatio:.62,dRatio:.3,seed:21,skip:m=>m%6===4}),Oe(r,s-7.5,128,1.05,ot.window,17.2,{hRatio:.62,dRatio:.3,seed:22,skip:m=>m%5===3}),Oe(r,s+19.5,104,1.2,ot.window,0,{hRatio:.6,dRatio:1.6,seed:23,skip:m=>m%4===2}),_e(r,s-15.5,.9,ot.glowO,0,0,6,0,0,0,72),_e(r,s+15.5,.9,ot.glowO,0,0,-6,0,0,0,72);for(let m=0;m<16;m++){const d=m/16*Math.PI*2+.12;t.push(es(r,3.4,[V.hull2,V.dark],ot.glowO,Math.cos(d)*(s+16),Math.sin(d)*(s+16),4,d,{barrels:3,elevation:.25}))}for(let m=0;m<12;m++){const d=m/12*Math.PI*2+.3;t.push(es(r,2.4,[V.dark2,V.dark],ot.glowY,Math.cos(d)*(s-16),Math.sin(d)*(s-16),6,d+Math.PI,{barrels:2,elevation:.4}))}for(let m=0;m<10;m++){const d=m/10*Math.PI*2+.31;Fn(r,6.5,13,V.dark,ot.glowO,Math.cos(d)*s,Math.sin(d)*s,-24)}for(let m=0;m<18;m++){const d=m/18*Math.PI*2+.17,_=s+30+m%3*5,y=new st;y.position.set(Math.cos(d)*_,Math.sin(d)*_,(n()-.5)*14),y.rotation.z=d+Math.PI/2,y.rotation.x=(n()-.5)*.35,r.add(y),Le(y,5.2,21,4,m%3?V.armor:V.light,0,0,0,0,Math.PI/4,-Math.PI/2).scale.set(1,1,.24),Le(y,3.6,14,4,V.dark2,-8.5,0,0,0,Math.PI/4,Math.PI/2).scale.set(1,1,.24),z(y,13,1,1,ot.glowO,0,0,1.4)}e.push({obj:r,axis:"z",speed:.016});const a=new st;i.add(a);const o=new Ze(46,28,20,0,Math.PI*2,.165,Math.PI-.165);at(a,o,V.hull,0,0,-4,Math.PI/2,0,0);const l=new Ze(47.5,24,16,0,Math.PI*2,.16,Math.PI-.16);at(a,l,V.hull2,0,0,-10,Math.PI/2,0,0);for(let m=0;m<170;m++){const d=n()*Math.PI*2,_=Math.acos(2*n()-1),y=new I(Math.sin(_)*Math.cos(d),Math.cos(_),Math.sin(_)*Math.sin(d));if(y.z>.55&&Math.hypot(y.x,y.y)<.24||y.z<-.25)continue;const x=Pn(a,2.8+n()*2.6,.8,2.8+n()*2.6,[V.armor,V.light,V.hull2,V.dark2][m%4],y.x*46.5,y.y*46.5,-4+y.z*46.5,0,0,0,.8);x.lookAt(x.position.clone().add(y)),x.rotateX(Math.PI/2)}for(const[m,d,_]of[[.55,39,14],[0,46.8,-4],[-.55,39,-22]])Oe(a,d,84,1,ot.window,_,{hRatio:.62,dRatio:.35,seed:30+m*10,skip:y=>y%6===5});_e(a,46.8,1.1,ot.glowO,0,0,-4,0,0,0,64);for(let m=0;m<10;m++){const d=m/10*Math.PI*2+.2;t.push(es(a,2.7,[V.hull2,V.dark],ot.glowO,Math.cos(d)*47,Math.sin(d)*47,-6,d,{barrels:2,elevation:.3}))}for(let m=0;m<6;m++){const d=m/6*Math.PI*2;Fn(a,5.5,12,V.dark,ot.glowY,Math.cos(d)*30,Math.sin(d)*30,-44)}for(let m=0;m<4;m++){const d=m/4*Math.PI*2+Math.PI/4,_=s-44,y=44+_/2;z(i,_,9,13,V.hull2,Math.cos(d)*y,Math.sin(d)*y,-4,0,0,d),z(i,_*.92,2.2,2.2,ot.glowO,Math.cos(d)*y,Math.sin(d)*y,3.4,0,0,d);for(let x=0;x<7;x++){const C=56+x*(_-16)/6;Pn(i,6,8.5,10,x%2?V.armor:V.light,Math.cos(d)*C,Math.sin(d)*C,-4,0,0,d,1)}t.push(es(i,2.5,[V.dark2,V.dark],ot.glowY,Math.cos(d)*(s-34),Math.sin(d)*(s-34),4,d,{barrels:2,elevation:.45}))}const c=new st;c.position.set(0,0,38),i.add(c);const h=7.5;_e(c,h+1.6,1.9,V.armor,0,0,2.2,0,0,0,40),_e(c,h+3.6,1.2,V.hull2,0,0,.2,0,0,0,40),_e(c,h-.3,.5,ot.glowR,0,0,3.9,0,0,0,40),_e(c,h+2.9,.42,ot.glowO,0,0,1.9,0,0,0,40);for(let m=0;m<16;m++){const d=m/16*Math.PI*2,_=Le(c,1.7,7.5,4,m%2?V.armor:V.light,Math.cos(d)*(h+4.6),Math.sin(d)*(h+4.6),-.8,0,Math.PI/4,d-Math.PI/2);_.scale.set(1,1,.3),_.rotation.x=Math.sin(d)*.22,_.rotation.y=-Math.cos(d)*.22,z(c,2.6,.55,.55,ot.glowO,Math.cos(d)*(h+3.6),Math.sin(d)*(h+3.6),1.6,0,0,d)}Oe(c,h-1.1,20,.85,ot.glowY,2.8,{hRatio:.7,dRatio:.4,seed:41,skip:m=>m%3===2});const u=K(2896186,{metalness:.5,roughness:.55,doubleSide:!0}),f=new Qt(new Be(h,h*1.55,54,24,1,!0),u);f.rotation.x=Math.PI/2,f.position.z=-24,c.add(f);for(let m=0;m<5;m++){const d=h+m*.95;_e(c,d,.55,m%2?V.dark:V.armor,0,0,-2-m*11,0,0,0,32),_e(c,d-.8,.32,m%2?ot.glowY:ot.glowO,0,0,-7-m*11,0,0,0,32)}for(let m=0;m<7;m++){const d=m/7*Math.PI*2,_=z(c,2,8.6,.5,V.dark2,Math.cos(d)*5.2,Math.sin(d)*5.2,-40,0,0,d+Math.PI/2);_.rotation.x=.5}at(c,new Be(2.6,2.6,2.4,10),V.armor,0,0,-40).rotation.x=Math.PI/2,at(c,new ze(1.5,10),ot.glowR,0,0,-38.7);const p=at(c,new ze(10.5,20),K(16734746,{emissive:16734746,emissiveIntensity:.85,opacity:.34,doubleSide:!0}),0,0,-46);p.material=p.material.clone();for(const m of[-3.2,3.2])z(c,.5,.35,46,ot.glowO,m,-h*.82,-22);for(const m of[-1,1])t.push(es(i,2.2,[V.dark2,V.dark],ot.glowY,m*40,-30,36,Math.atan2(-30,m*40),{barrels:2,elevation:.5}));const g=[],v=[];for(const m of[-1,1]){const d=new st;d.position.set(0,m*(s+4),0),m<0&&(d.rotation.z=Math.PI),i.add(d),be(d,15,18,9,20,V.dark2,0,2,0),be(d,12,14.5,6,20,V.hull2,0,8.5,0);const _=xn(d,10.5,Mt(16731410,1.35),0,12,0,20,14),y=new st;y.position.y=15,d.add(y),_e(y,14,1.15,V.dark,0,0,0,Math.PI/2,0,0,36);const x=new st;x.rotation.x=Math.PI/2,y.add(x),Oe(x,14,10,3,ot.glowR,0,{hRatio:.8,dRatio:.8,seed:51});const C=new st;C.position.y=19.5,C.rotation.z=.45,d.add(C),_e(C,11.5,.85,V.armor,0,0,0,Math.PI/2,0,0,32);const T=new st;T.rotation.x=Math.PI/2,C.add(T),Oe(T,11.5,8,2.4,ot.glowY,0,{hRatio:.8,dRatio:.8,seed:52});for(let R=0;R<4;R++){const L=R/4*Math.PI*2+.4;z(d,2.2,15,2.2,V.dark,Math.cos(L)*15.5,6,Math.sin(L)*15.5,Math.sin(L)*.2,0,-Math.cos(L)*.2)}d.name="shieldGen",_.name="shieldDome",y.name="shieldRingA",C.name="shieldRingB",v.push({group:d,dome:_,ring:y,ring2:C}),e.push({obj:y,axis:"y",speed:.9},{obj:C,axis:"y",speed:-1.4})}return i.userData={turrets:t,shieldGens:v,spinners:e,hangar:{group:c,iris:g},setHatchOpen(m){c.position.z=38}},i.userData.setHatchOpen(0),i}function Jg(i=0){const t=new st;t.name="enemyMediumCarrier";const e=[],n=[],s=[],r=K(1053464,{metalness:.2,roughness:.95}),a=(M,S,A,N,D,B,q,k=0)=>at(M,new Cn(S,A),N,D,B,q,0,k,0),o=(M,S,A,N,D,B,q)=>(M.name=`destructible_${S}`,s.push({obj:M,kind:S,hp:A,score:N,radius:D,canFire:B,explodeScale:q}),M),l=(M,S,A,N,D)=>{const B=new st;B.position.set(M,S,A),B.scale.setScalar(N),t.add(B),z(B,6.4,1.6,6.4,V.dark2,0,.8,0),z(B,5.2,2.6,6.2,V.hull2,0,2.9,-.4);for(const q of[-1.5,1.5])z(B,.75,.75,7.5,V.dark,q,3.6,4.6),a(B,.8,.8,ot.glowO,q,3.6,8.4);return a(B,2.6,.9,ot.glowR,0,3.4,2.75),e.push(B),o(B,"aaTurret",42,600,8,D,1.7)},c=(M,S,A,N)=>{const D=new st;D.position.set(M,S,A),D.scale.setScalar(N),t.add(D),be(D,3.4,4.1,1.8,6,V.dark2,0,.9,0),z(D,6.6,3.2,7.2,V.armor,0,3.4,-.5);for(const B of[-2.1,0,2.1])z(D,.85,.85,8.6,V.dark,B,4.2,5.2),a(D,.9,.9,ot.glowY,B,4.2,9.55);return a(D,3.4,1,ot.glowR,0,3.9,3.15),e.push(D),o(D,"defenseCannon",65,900,9.5,!0,2)},h=(M,S,A,N,D=0)=>{const B=new st;B.position.set(M,S,A),B.rotation.y=D,B.scale.setScalar(N),t.add(B),z(B,7.4,8.2,5.4,V.hull2,0,0,0),z(B,8.2,1.4,6,V.dark2,0,4.6,0);for(const q of[-1.9,1.9])for(const k of[-2,1.6])a(B,2.5,2.5,r,q,k,2.76),a(B,1.1,1.1,ot.glowO,q,k,2.82);return a(B,7.4,.8,ot.glowR,0,-3.4,2.76),o(B,"missilePod",55,800,8.5,!1,2.1)},u=(M,S,A,N)=>{const D=new st;return D.position.set(M,S,A),D.scale.setScalar(N),t.add(D),z(D,4.6,2.2,4.6,V.dark2,0,1.1,0),be(D,.55,.95,10.5,5,V.dark,0,7.2,0),z(D,8.6,.7,.7,V.dark,0,10.6,0),at(D,new jn(3.1,1.7,6),V.armor,0,12.6,1.2,Math.PI/2.6,0,0),at(D,new Ie(1.15,0),ot.glowR,0,13.4,0),a(D,2.2,.8,ot.glowO,0,1.4,2.36),o(D,"sensorTower",36,700,7.5,!1,1.6)},f=(M,S,A,N)=>{const D=new st;return D.position.set(M,S,A),D.scale.setScalar(N),t.add(D),be(D,3.3,3.3,12.5,8,V.armor,0,0,0),z(D,3.4,1.5,3.4,V.dark2,0,6.9,0),a(D,4.6,1,ot.glowO,0,2.2,3.32),a(D,4.6,1,ot.glowR,0,-3.4,3.32),o(D,"fuelTank",30,650,8,!1,2.4)},p=[[-17,66],[17,66],[29,52],[31,40],[24,14],[17,-22],[9,-52],[0,-84],[-9,-52],[-17,-22],[-24,14],[-31,40],[-29,52]],g=new Gs;p.forEach(([M,S],A)=>A?g.lineTo(M,S):g.moveTo(M,S)),g.closePath();const v=new ia(g,{depth:27,bevelEnabled:!0,bevelThickness:3.2,bevelSize:2.7,bevelSegments:1,steps:1});v.translate(0,0,-13.5),at(t,v,V.hull);for(const[M,S,A,N]of[[-19,50,11,9],[19,50,11,9],[-20,-2,9,14],[20,-2,9,14],[-11,-38,8,13],[11,-38,8,13]])z(t,A,N,2.2,V.hull2,M,S,17.2);const m=at(t,yi(7,5.5,58,.06),V.light,0,-34,18.5,Math.PI/2,0,0);m.rotation.z=Math.PI,a(t,1.1,58,ot.glowO,0,-40,21.6),at(t,new Ie(2.2,0),ot.glowR,0,-79,10);for(const M of[-1,1])at(t,yi(3.2,28,16,.1),V.armor,M*12,-34,0,0,0,Math.PI+M*.42),a(t,.9,14,ot.glowO,M*15.5,-50,5).rotation.z=M*.42;const d=new st;d.position.set(0,64,0),t.add(d),at(d,os([{z:17,w:9,h:5,y:2.5},{z:7,w:29,h:21,y:10.5},{z:-5,w:34,h:28,y:14},{z:-20,w:10,h:8,y:4}]),V.light);const _=a(d,17,1.1,ot.glowR,0,16.5,12.4);_.rotation.x=-.62;const y=a(d,11,.8,ot.window,0,20.5,10.6);y.rotation.x=-.62;for(const M of[-1,1])at(d,yi(4.5,17,26,.12),V.armor,M*19,0,-3,0,0,M*.38),a(d,15,.9,ot.window,M*17.8,10,0,M*Math.PI/2),a(d,.9,11,ot.glowO,M*24.5,7,6).rotation.z=M*.38;at(d,yi(3.2,19,34,.08),V.hull2,0,20,-7),a(d,.8,12,ot.glowO,1.7,27,-16,Math.PI/2).rotation.z=.5,a(d,.8,12,ot.glowO,-1.7,27,-16,-Math.PI/2).rotation.z=-.5;const x=new st;x.position.set(0,36,-13),d.add(x),at(x,yi(15,3.4,2.2,.1),V.dark2,0,-1.7,0),at(x,new Ie(1.4,0),ot.glowR,0,1.2,0),n.push({obj:x,axis:"y",speed:.7});for(const M of[-1,1]){z(t,16,6,14,V.dark2,M*28,44,0),a(t,14,1.1,ot.glowO,M*28,47.6,7.1);const S=new st;S.position.set(M*38,42,0),t.add(S),at(S,os([{z:15,w:4,h:5,y:0},{z:4,w:14,h:18,y:0},{z:-13,w:11,h:14,y:0}]),V.hull2),a(S,17,1.8,ot.glowO,M*6.4,2.5,0,M*Math.PI/2),a(S,9,.8,ot.glowR,0,-3.4,8.7),a(S,6,.7,ot.glowO,0,-6.8,8.2)}const C=M=>{const S=[[66,17],[52,29],[40,31],[14,24],[-22,17],[-52,9],[-84,0]];for(let A=0;A<S.length-1;A++){const[N,D]=S[A],[B,q]=S[A+1];if(M<=N&&M>=B)return D+(q-D)*(N-M)/(N-B)}return 0};for(const M of[-1,1]){const S=M*Math.PI/2,A=[[47,15,17,2,V.armor],[30,18,22,-3,V.hull2],[11,19,18,3,V.dark2],[-9,18,21,-2,V.armor],[-29,17,16,2,V.hull2],[-47,14,13,0,V.dark2]];for(const[k,J,W,dt,_t]of A){const Et=M*(C(k)+.8),Vt=-M*.2;z(t,4.2,J,W,_t,Et,k,dt,0,0,Vt),a(t,W*.62,.9,ot.glowO,M*(C(k)+3.05),k+J*.22,dt,S)}for(const[k,J,W]of[[33,42,11],[-19,70,10]]){const dt=M*(C(k)+1.6);z(t,3.4,J,3.6,V.dark2,dt,k,W,0,0,-M*.2),a(t,.8,J*.82,ot.glowR,M*(C(k)+3.4),k,W,S).rotation.z=-M*.2}const N=new st;N.position.set(M*25.5,-6,0),t.add(N),at(N,os([{z:13,w:5,h:6,y:0},{z:3,w:13,h:15,y:0},{z:-12,w:10,h:12,y:0}]),V.hull2),z(N,14,2.4,19,V.dark2,0,8.2,0),a(N,16,1.6,ot.glowO,M*6.2,1.5,0,S),a(N,8,.8,ot.glowR,0,-4.2,10.2);const D=new st;D.position.set(M*28.5,33,-7),t.add(D),be(D,4.4,5.6,17,7,V.armor,0,0,0,Math.PI/2),be(D,5.9,5.9,2.2,7,V.dark2,0,0,4,Math.PI/2),at(D,new ze(3.6,7),ot.glowO,0,0,-8.6,0,Math.PI,0),a(D,13,.9,ot.glowR,M*5.2,1.8,0,S),at(t,yi(19,3,21,.12),V.armor,M*33,57,-3,0,0,-M*.42),a(t,15,.8,ot.glowO,M*39,61.5,-3,S).rotation.z=-M*.42;const B=new st;B.position.set(M*36,-16,0),t.add(B),z(B,34,2.2,27,V.dark2,0,0,0),z(B,34,3.2,2,V.armor,0,-2.4,12.5),z(B,34,3.2,2,V.armor,0,-2.4,-12.5);for(const k of[-8,0,8])at(B,new Cn(31,.9),ot.glowO,0,1.16,k,-Math.PI/2,0,0);a(B,26,1,ot.glowR,M*17.1,.4,0,S);for(const k of[-9,9])z(B,20,2.4,2.4,V.dark,-M*8,-7.5,k,0,0,M*.62);at(B,yi(3,7,24,.15),V.armor,-M*15.5,1.1,0,0,0,M*.5);let q=i*7+(M>0?3:0);for(const k of[32,44])for(const J of[-8,0,8]){const W=Lh(q%5,Ur[(q*2+i)%3].id);q++,W.position.set(M*k,-11.6,J),W.rotation.y=M*Math.PI/2,W.scale.setScalar(1.75),t.add(W),o(W,"parkedFighter",22,450,7,!1,1.3)}for(let k=0;k<4;k++){const J=42-k*20;a(t,2.4,1.1,ot.window,M*(C(J)+3.1),J,-6+k%2*9,S)}}const T=new st;T.position.set(0,24,15.8),t.add(T);const R=(M,S,A)=>{const N=new Gs;return M.forEach(([D,B],q)=>q?N.lineTo(D,B):N.moveTo(D,B)),N.closePath(),at(T,new al(N),S,0,0,A)};R([[-13,23],[13,23],[17.5,8],[13.5,-17],[0,-27],[-13.5,-17],[-17.5,8]],V.hull2,1.2),R([[-9.5,18],[9.5,18],[13,6],[9.5,-13],[0,-21],[-9.5,-13],[-13,6]],V.light,2.6),z(T,5.2,44,2.6,V.armor,0,0,5.2),a(T,1.1,40,ot.glowO,0,0,6.6);for(const M of[-1,1])a(T,.7,26,V.dark,M*8.6,1,2.8).rotation.z=M*.22,a(T,.8,15,ot.glowR,M*11.8,9,2.9).rotation.z=M*.22,a(T,7,.7,ot.glowO,M*7.5,-15.5,2.9).rotation.z=-M*.35;a(T,13,.8,ot.glowY,0,19.5,2.9);for(const M of[-1,1]){for(let S=0;S<10;S++){const A=56-S*12.5,N=A>14?28-(52-A)*.16:22-(14-A)*.18;N<12||(a(t,2.6,1.15,S%3?ot.window:ot.glowO,M*(N-6.5),A,18.55),a(t,1.5,1,ot.window,M*(N-11),A-5.5,18.55))}for(let S=0;S<5;S++)a(t,7.5,.75,S%2?ot.glowO:ot.glowR,M*19.5,44-S*24,18.5)}for(const M of[-1,1]){for(let S=0;S<6;S++){const A=52-S*15,N=A>14?28-(52-A)*.16:22-(14-A)*.18;a(t,1.8,1.2,ot.window,M*(N-3),A,18.4)}a(t,.9,32,ot.glowO,M*24.5,30,15.5).rotation.z=M*.12}for(const[M,S,A]of[[0,50,6.5],[-13,42,3.8],[13,42,3.8]])at(t,new jn(A,10,7),V.dark,M,S,-19,-Math.PI/2,0,0),at(t,new ze(A*.72,7),ot.glowO,M,S,-23.6,0,Math.PI,0);for(const M of[-1,1])l(M*24,53,15,1.3,!0),l(M*25.5,3.2,0,1.15,!0),l(M*13.5,-44,15,1.1,!1),l(M*38,51.5,2,1.25,!0),c(M*19.5,42,19,1.25),h(M*38,40,13.5,1.25),h(M*17.5,-30,0,1.15,M*Math.PI/2),u(M*26,60,13,1.2),f(M*26,16,15,1.25),f(M*9.5,-60,11,1.1),f(M*27.5,21,-7,1.15),l(M*15.5,-40,5,1.05,!0).rotation.y=M*Math.PI/2;const L=new st;for(;t.children.length;)L.add(t.children[0]);return L.scale.setScalar(.85),L.position.y=-8.5,t.add(L),t.userData={turrets:e,spinners:n,destructibles:s},t}function Bc(){const i=new st;i.name="allyBattleship";const t=[],e=[],n=An(24680);at(i,os([{z:104,w:2,h:3,y:0},{z:84,w:13,h:15,y:0},{z:52,w:21,h:24,y:0},{z:12,w:25,h:28,y:0},{z:-34,w:23,h:26,y:0},{z:-72,w:16,h:19,y:0},{z:-100,w:5,h:7,y:0}]),pe.hull),xn(i,4.2,pe.light,0,0,100,16,12),xn(i,1.7,ae.glowC,0,0,103.6,12,9);for(const r of[-1,1])z(i,.8,.8,130,ae.glowC,r*11.6,5.5,2,0,r*.035,0),z(i,.8,.8,110,ae.glowC,r*10.8,-7,-4,0,r*.04,0);_e(i,13.5,1,ae.glowC,0,0,62,0,0,0,40),_e(i,12.2,1,pe.dark,0,0,-58,0,0,0,40);for(let r=0;r<44;r++){const a=78-n()*156,o=13.5-Math.abs(a)*.055,l=n()*Math.PI*2,c=Pn(i,8+n()*7,1.8,9+n()*8,[pe.armor,pe.light,pe.hull2,pe.dark2][r%4],Math.cos(l)*o,Math.sin(l)*o,a,0,0,0,.7);c.lookAt(Math.cos(l)*o*2,Math.sin(l)*o*2,a),c.rotateX(Math.PI/2)}for(const r of[44,18,-10,-38])Oe(i,14.2-Math.abs(r)*.04,40,1.8,ae.window,r,{hRatio:.62,dRatio:.35,seed:60+r,skip:a=>a%6===4});for(const[r,a,o]of[[14.5,34,0],[15.5,2,0],[14.5,-30,0],[-14.5,20,1],[-15,-14,1]]){const l=ps(i,2.6,pe.hull2,pe.dark,ae.glowC,0,r,a,{barrels:3,ry:(n()-.5)*.7,elevation:.22});o&&(l.rotation.x=Math.PI),t.push(l)}const s=[];for(const[r,a]of[[38,47],[-40,52]]){const o=new st;o.position.z=r,i.add(o),_e(o,a,4.6,pe.hull2,0,0,0,0,0,0,56),_e(o,a,1.6,ae.glowC,0,0,4.8,0,0,0,56),Oe(o,a+4.2,36,6.5,[pe.armor,pe.light,pe.hull],0,{hRatio:.6,dRatio:1.25,bevel:!0,seed:70+r,jitter:!0}),Oe(o,a,48,1.9,ae.window,5.2,{hRatio:.62,dRatio:.3,seed:71+r,skip:l=>l%5===3});for(let l=0;l<4;l++){const c=l/4*Math.PI*2+.4,h=Math.cos(c)*a,u=Math.sin(c)*a;xn(o,6.2,pe.armor,h,u,0,14,10),t.push(es(o,2,[pe.hull2,pe.dark],ae.glowC,h*1.06,u*1.06,3,c,{barrels:2,elevation:.35})),Fn(o,3.4,7,pe.dark,ae.glowC,h,u,-8)}for(let l=0;l<4;l++){const c=l/4*Math.PI*2,h=a-12;z(o,h,3.6,5,pe.dark2,Math.cos(c)*(12+h/2),Math.sin(c)*(12+h/2),0,0,0,c),z(o,h*.9,1.1,1.1,ae.glowC,Math.cos(c)*(12+h/2),Math.sin(c)*(12+h/2),2.8,0,0,c)}s.push(o),e.push({obj:o,axis:"z",speed:r>0?.12:-.09})}Fn(i,8.5,15,pe.dark,ae.glowC,0,0,-106);for(let r=0;r<4;r++){const a=r/4*Math.PI*2+.4;Fn(i,3.6,9,pe.dark,ae.glowB,Math.cos(a)*11,Math.sin(a)*11,-96)}for(let r=0;r<10;r++){const a=r/10*Math.PI*2+.3,o=60-r*13,l=30+r%2*7,c=Pn(i,11,6,1.6,r%3?pe.armor:pe.light,Math.cos(a)*l,Math.sin(a)*l,o,0,0,a+Math.PI/2,.6);c.rotation.y=(n()-.5)*.4,z(i,7.5,.9,.9,ae.glowC,Math.cos(a)*l,Math.sin(a)*l,o+1.4,0,0,a+Math.PI/2)}return Wr(i,13,pe.dark,ae.glowC,5,13,-52),Wr(i,10,pe.dark,ae.glowC,-6,12,48),i.userData={turrets:t,spinners:e,warpRings:s},i}const $e=[{id:1,dur:14,en:"CUT 01 // LAUNCH",jp:"味方母艦カタパルトから発進",bgm:"launch",cue:"slice_launch"},{id:2,dur:16,en:"CUT 02 // ALLIED FLEET",jp:"味方艦隊に見送られて — 敵影の濃い宙域へ",bgm:"space",cue:"slice_fleet"},{id:3,dur:14,en:"CUT 03 // BANDITS INBOUND",jp:"敵編隊 第1波",bgm:"space",cue:"slice_bandits"},{id:4,dur:22,en:"CUT 04 // CARRIER FLEET BREAKTHROUGH",jp:"中型敵母艦の艦隊を通り抜けろ",bgm:"space",cue:"slice_carrier_fleet"},{id:5,dur:20,en:"CUT 05 // MOTHERSHIP",jp:"敵母船 — 通気口シールド発生器を破壊せよ",bgm:"boss_ship",cue:"slice_shield"},{id:6,dur:10,en:"CUT 06 // VENT DUCT BREACH",jp:"通気口の格子を壊してダクトへ突入",bgm:"boss_ship",cue:"slice_bay"},{id:7,dur:16,en:"CUT 07 // HANGAR DECK",jp:"格納庫デッキ — 駐機中の敵機を叩け",bgm:"reentry",cue:"slice_hangar_deck"},{id:8,dur:12,en:"CUT 08 // INNER HATCH",jp:"内部ハッチを撃って破壊せよ",bgm:"reentry",cue:"slice_inner_hatch"},{id:9,dur:20,en:"CUT 09 // FACTORY DECK",jp:"船内工場 — 生産ラインを破壊せよ",bgm:"reentry",cue:"slice_factory"},{id:10,dur:18,en:"CUT 10 // REACTOR CORE",jp:"エネルギーコア・弱点",bgm:"boss_final",cue:"slice_core"},{id:11,dur:10,en:"CUT 11 // ESCAPE",jp:"爆発から脱出",bgm:"boss_final",cue:"slice_escape"},{id:12,dur:8,en:"CUT 12 // TARGET DESTROYED",jp:"母船大爆発・帰還",bgm:"victory",cue:"slice_victory"}],Nr=$e.reduce((i,t)=>i+t.dur,0),ut=(i,t,e)=>new I(i,t,e),He=(i,t,e)=>Math.max(t,Math.min(e,i)),Ce=(i,t,e)=>i+(t-i)*e,Ee=(i,t,e)=>{const n=He((e-i)/(t-i),0,1);return n*n*(3-2*n)},Kg=(i,t,e=2.4)=>Ee(0,e,i)*(1-Ee(t-e,t,i)),Qg=[[0,0,300],[0,0,120],[0,3,-80],[-70,18,-320],[-185,42,-600],[-95,20,-780],[45,4,-905],[25,2,-1030],[-30,8,-1160],[-104,22,-1348],[107,-64,-1472],[-111,-54,-1592],[126,40,-1698],[150,105,-1835],[1050,460,-1380],[460,1080,-1320],[-980,580,-1380],[-700,-860,-1340],[600,-920,-1300],[90,-60,-1780],[0,0,-1900],[0,0,-2040],[6,3,-2210],[-7,-2,-2370],[0,0,-2480],[4,2,-2520],[0,0,-2620],[8,4,-2780],[-8,-4,-2930],[0,0,-3040],[58,26,-3120],[66,-12,-3220],[8,-26,-3290],[-14,10,-3460],[16,-12,-3620],[0,0,-3780],[130,55,-3960],[300,95,-4140]],t_=[0,2,6,8,13,18,21,24,26,29,32,35],cn=ut(0,0,-2171),Ar=57.5,zc=64.5,Is=[{pos:ut(-186,46,-1348),rotY:.28,scale:1.28},{pos:ut(190,-40,-1472),rotY:-.32,scale:1.42},{pos:ut(-194,-30,-1592),rotY:.16,scale:1.32},{pos:ut(208,66,-1698),rotY:-.48,scale:1.16},{pos:ut(-545,235,-1760),rotY:.55,scale:1.02}],we=ut(0,0,-3180),In=ut(0,0,-1924),nn=43,Si=-2560,oi=6;class e_{constructor(t,e={}){this.canvas=t,this.hooks=e,this.mode="attract",this.time=0,this.cutIndex=-1,this.score=0,this.hull=100,this.plasma=0,this.kills=0,this.shots=0,this.hits=0,this.crewScores=[0,0,0,0,0,0],this.input={aimYaw:0,aimPitch:0,firing:!1,plasmaHeld:!1,steerX:0,steerY:0},this.autoplay=!1,this.speedMul=1,this.shake=0,this.fireTimer=0,this.gunSide=1,this.plasmaCharging=!1,this.targets=[],this.bullets=[],this.spawnQueue=[],this.rand=An(20261224),this.renderer=new Xm({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.scene=new qm,this.scene.background=new Xt(263692),this.scene.fog=new il(263692,1700,10500),this.camera=new un(64,16/9,.1,22e3),this.rig=new st,this.rig.add(this.camera),this.scene.add(this.rig),this._buildLights(),this._buildRail(),this._faders=[],this._enemyDensity=0,this._carrierReveal=0,this._warpFactor=0,this._speedSmooth=0,this._rush=0,this._catapultClock=0,this._buildEnvironment(),this._buildShips(),this._buildSwarm(),this._buildInterior(),this._buildEffects(),this._buildPlayerAndWingmen(),this._buildSpeedFx(),this._buildWarpFx(),this._registerFaders(),this._last=performance.now(),this._raf=requestAnimationFrame(n=>this._loop(n)),this.resize()}_buildLights(){this.scene.add(new Pg(12440575,1712176,.85));const t=new Uc(16777215,2.4);t.position.set(600,900,400),this.scene.add(t);const e=new Uc(8956671,.5);e.position.set(-700,-300,-500),this.scene.add(e),this.interiorLight=new Wa(16752720,0,420,1.2),this.scene.add(this.interiorLight),this.coreLight=new Wa(16734746,0,520,1.1),this.coreLight.position.copy(we),this.scene.add(this.coreLight)}_buildRail(){const t=Qg.map(a=>ut(...a));this.curve=new yh(t,!1,"centripetal",.5),this.curve.arcLengthDivisions=1200;const e=this.curve.getLength(),n=this.curve.getSpacedPoints(2400);this.cutU=t_.map(a=>{const o=t[a];let l=0,c=1e18;return n.forEach((h,u)=>{const f=h.distanceToSquared(o);f<c&&(c=f,l=u)}),l/2400}),this.cutU.push(1),this.railLength=e,this.cutStartTime=[];let s=0;for(const a of $e)this.cutStartTime.push(s),s+=a.dur;this.cutStartTime.push(s);const r=$e.map((a,o)=>(this.cutU[o+1]-this.cutU[o])/a.dur);this.cutSlope=r.map((a,o)=>{if(o===0)return a;const l=r[o-1],c=$e[o-1].dur,h=$e[o].dur,u=2*h+c,f=h+2*c;return(u+f)/(u/l+f/a)}),this.cutSlope.push(r[r.length-1])}_uAtTime(t){let e=$e.length-1;for(let g=0;g<$e.length;g++)if(t<this.cutStartTime[g]+$e[g].dur){e=g;break}const n=$e[e].dur,s=He((t-this.cutStartTime[e])/n,0,1),r=e===0?-.16:e===5?-.1:0,a=r===0?s:He(s+r*Math.sin(Math.PI*s)**2,0,1),o=this.cutU[e],l=this.cutU[e+1],c=this.cutSlope[e]*n,h=this.cutSlope[e+1]*n,u=a*a,f=u*a,p=(2*f-3*u+1)*o+(f-2*u+a)*c+(-2*f+3*u)*l+(f-u)*h;return{u:He(p,0,1),cut:e,local:s}}_buildEnvironment(){const t=new Me,e=2600,n=new Float32Array(e*3),s=new Float32Array(e*3),r=An(777);for(let d=0;d<e;d++){const _=r()*Math.PI*2,y=Math.acos(2*r()-1),x=3800;n[d*3]=x*Math.sin(y)*Math.cos(_),n[d*3+1]=x*Math.cos(y),n[d*3+2]=-2e3+x*Math.sin(y)*Math.sin(_);const C=.55+r()*.45,T=r()<.25;s[d*3]=C,s[d*3+1]=C*(T?.85:.95),s[d*3+2]=C*(T?.7:1)}t.setAttribute("position",new ge(n,3)),t.setAttribute("color",new ge(s,3)),this.stars=new wc(t,new Bo({size:1.7,sizeAttenuation:!1,vertexColors:!0,fog:!1,depthWrite:!1})),this.scene.add(this.stars);const a=new st;a.position.set(-2700,-1350,-4600),at(a,new Ze(620,28,20),K(4020856,{metalness:.05,roughness:.95})),at(a,new Ze(636,28,20),K(7321599,{emissive:2779903,emissiveIntensity:.35,opacity:.16}));const o=at(a,new Bs(760,1150,48),K(10336460,{opacity:.28,doubleSide:!0,metalness:0,roughness:1}));o.rotation.x=Math.PI/2.35,a.traverse(d=>{d.isMesh&&(d.material=d.material.clone(),d.material.fog=!1)}),this.scene.add(a);const l=new Ai(1,0),c=new Oa(l,K(6975608,{roughness:.9}),150),h=new ee,u=new dn,f=new Ye;for(let d=0;d<150;d++){const _=r()<.5?-1:1,y=ut(_*(480+r()*900),(r()-.5)*800,-300-r()*2400);f.set(r()*3,r()*3,r()*3),u.setFromEuler(f);const x=4+r()*18;h.compose(y,u,ut(x,x*(.6+r()*.7),x)),c.setMatrixAt(d,h)}this.scene.add(c),this.dock=this._buildDock(),this.scene.add(this.dock);const p=new Fi(1.5,.9,7),g=new Xe({color:16777215,fog:!1});this.chaseLights=new Oa(p,g,56),this.chaseLights.frustumCulled=!1;const v=new ee;let m=0;for(const d of[-1,1])for(let _=0;_<28;_++)v.makeTranslation(d*7.5,-31.8,318-_*18),this.chaseLights.setMatrixAt(m,v),this.chaseLights.setColorAt(m,new Xt(1127236)),m++;this.scene.add(this.chaseLights)}_buildDock(){const t=new st,e=K(4348284,{metalness:.45,roughness:.55,doubleSide:!0}),n=K(2569805,{metalness:.5,roughness:.5}),s=K(6258603,{metalness:.5,roughness:.45}),r=132,a=68,o=80,l=520;z(t,r,2.4,l,K(3031129,{metalness:.55,roughness:.5}),0,-a/2,o),z(t,r,2,l,e,0,a/2,o),z(t,2,a,l,e,-r/2,0,o),z(t,2,a,l,e,r/2,0,o);for(const c of[-1,1])z(t,.8,.8,l,Mt(3520255,1.6),c*(r/2-1.4),14,o),z(t,.8,.8,l,Mt(3531007,1.4),c*(r/2-1.4),-16,o),z(t,.8,.8,l,Mt(12577535,1.2),c*(r/2-1.4),28,o);for(let c=0;c<11;c++){const h=320-c*48;for(const u of[-1,1])z(t,3.6,a,3.6,c%2?n:s,u*(r/2-1.8),0,h),z(t,1.3,9,1.3,Mt(3531007,1.7),u*(r/2-4.2),8,h-16),z(t,1.3,9,1.3,Mt(16761405,1.4),u*(r/2-4.2),-14,h-16);z(t,r,3.6,3.6,c%2?s:n,0,a/2-1.8,h),z(t,26,1.1,1.8,Mt(c%2?3531007:12577535,1.8),0,a/2-4.4,h-10)}for(const c of[-42,-21,0,21,42]){z(t,3,.9,500,K(1845048,{metalness:.6,roughness:.4}),c,-a/2+1.6,o);for(const h of[-1,1])z(t,.6,.5,500,Mt(c===0?16761405:3520255,1.7),c+h*3.6,-a/2+1.7,o);for(let h=0;h<14;h++)z(t,8.6,.55,2,K(3821939,{metalness:.5,roughness:.45}),c,-a/2+1.5,310-h*37);z(t,11,15,1.3,s,c,-a/2+8.5,330,-.5,0,0),z(t,11,1.2,1.2,Mt(3531007,1.6),c,-a/2+15.2,326.4)}for(const c of[-1,1])z(t,5,a+8,6,s,c*(r/2+1),0,-178);z(t,r+10,5,6,s,0,a/2+2.5,-178),z(t,r+10,5,6,n,0,-a/2-2.5,-178),z(t,r+4,1.2,1.2,Mt(3531007,1.9),0,a/2-.6,-174),z(t,r+4,1.2,1.2,Mt(16761405,1.6),0,-a/2+.6,-174),at(t,new me(88,14,7,26),K(6258603,{metalness:.45,roughness:.46}),0,0,-196),at(t,new me(104,1.8,5,36),Mt(3520255,1.7),0,0,-188);for(let c=0;c<16;c++){const h=c/16*Math.PI*2;z(t,20,9,8,K(c%2?4613263:11125474,{metalness:.45,roughness:.45}),Math.cos(h)*106,Math.sin(h)*106,-192,0,0,h+Math.PI/2),z(t,3.6,1.8,1.8,Mt(12577535,1.5),Math.cos(h+.19)*90,Math.sin(h+.19)*90,-182,0,0,h)}return En(t)}_prepareShip(t,e){t.updateMatrixWorld(!0);const n=new Set,s=[];t.traverse(a=>{a!==t&&e(a)&&(a.name=`excl_${s.length}_${a.name||"part"}`,n.add(a),s.push(a))});const r=En(t,n);return r.userData.excluded=s.map((a,o)=>{const l=r.children.find(c=>c.name===a.name);return{orig:a,clone:l}}),r}_buildShips(){this.fleetGroup=new st,this.scene.add(this.fleetGroup),this.bgShips=[];const t=(_,y,x,C,T)=>{const R=this._coloredMerge(Bc());return R.position.set(_,y,x),R.rotation.y=C,R.scale.setScalar(T),R},e=t(-300,85,-680,.38,1.45),n=t(345,-60,-920,-.34,1.3),s=t(-520,-120,-1120,.58,1.65),r=t(560,175,-1240,-.62,1.2),a=t(430,-60,-4200,-.35,1.3),o=this._coloredMerge(Oc());o.position.set(520,110,-1080),o.rotation.z=.12,o.scale.setScalar(1.15);const l=this._coloredMerge(Ya());l.position.set(2650,880,-4300),l.scale.setScalar(1.9),l.rotation.y=-.4;const c=this._coloredMerge(Oc());c.position.set(-720,250,-1620),c.rotation.z=-.2;for(const[_,y,x]of[[e,"ally","allyStart"],[n,"ally","allyStart"],[s,"ally","allyStart"],[r,"ally","allyStart"],[a,"ally","allyReturn"],[o,"enemy","enemyBg"],[l,"enemy","enemyBg"],[c,"enemy","enemyBg"]])this.fleetGroup.add(_),this.bgShips.push({obj:_,side:y,role:x,basePos:_.position.clone(),phase:this.rand()*10,tilt:0});this.allyReturn=a,this.fleetTimer=0,this.mediumCarrierGroup=new st,this.scene.add(this.mediumCarrierGroup),this.mediumCarrierParts=[],Is.forEach((_,y)=>{const x=Jg(y);this.mediumCarrierTris=qa(x).tris,x.updateMatrixWorld(!0);const C=new Set(x.userData.destructibles.map(M=>M.obj)),T=this._prepareShip(x,M=>C.has(M));for(const{clone:M}of T.userData.excluded)M.removeFromParent();T.position.copy(_.pos),T.rotation.y=_.rotY,T.scale.setScalar(_.scale),this.mediumCarrierGroup.add(T);const R=Math.cos(_.rotY),L=Math.sin(_.rotY);for(const M of x.userData.destructibles){const S=M.obj.getWorldPosition(new I),A=this._coloredMerge(M.obj);A.children[0].geometry.translate(-S.x,-S.y,-S.z),A.scale.setScalar(_.scale),A.rotation.y=_.rotY,A.position.set(_.pos.x+(S.x*R+S.z*L)*_.scale,_.pos.y+S.y*_.scale,_.pos.z+(-S.x*L+S.z*R)*_.scale),this.mediumCarrierGroup.add(A),this.mediumCarrierParts.push({node:A,meta:M,scale:_.scale})}}),this.allyPatrolGroup=new st,this.scene.add(this.allyPatrolGroup),this.allyPatrol=[];const h=this._coloredMerge(Bc());[{center:ut(-680,190,-560),radius:210,speed:.11,scale:.5},{center:ut(720,-160,-860),radius:230,speed:-.09,scale:.55},{center:ut(-780,-80,-1220),radius:240,speed:.08,scale:.48},{center:ut(820,260,-1460),radius:260,speed:-.07,scale:.6},{center:ut(-900,160,-1720),radius:280,speed:.06,scale:.66},{center:ut(960,-260,-1820),radius:300,speed:-.055,scale:.7},{center:ut(240,130,-4300),radius:260,speed:.07,scale:.8}].forEach((_,y)=>{const x=h.clone();x.scale.setScalar(_.scale),this.allyPatrolGroup.add(x),this.allyPatrol.push({ship:x,..._,phase:y*1.93,tilt:.24+y%3*.14})});const f=Ya();f.updateMatrixWorld(!0);const p=new Set(f.userData.shieldGens.map(_=>_.group)),g=[...f.userData.turrets].map(_=>({t:_,p:_.getWorldPosition(new I)})).sort((_,y)=>y.p.z-_.p.z),v=new Set(g.slice(0,10).map(_=>_.t));this.dreadnought=this._prepareShip(f,_=>p.has(_)||v.has(_)),this.dreadnought.position.copy(cn),this.dreadnought.scale.setScalar(oi),this.scene.add(this.dreadnought),this.shieldGenObjs=[],this.dreadTurretObjs=[];for(const{orig:_,clone:y}of this.dreadnought.userData.excluded)if(p.has(_))this.shieldGenObjs.push(y);else{const x=this._coloredMerge(y),C=new I().setFromMatrixPosition(y.matrix);x.children[0].geometry.translate(-C.x,-C.y,-C.z),x.position.copy(C),y.removeFromParent(),this.dreadnought.add(x),this.dreadTurretObjs.push(x)}this.shieldBubble=new Qt(new Ze(196*oi,24,16),new Xe({color:16731410,transparent:!0,opacity:.05,blending:We,depthWrite:!1,side:On,fog:!1})),this.shieldBubble.position.copy(cn),this.scene.add(this.shieldBubble),this.bayBarrier=new st,this.bayBarrier.position.copy(In);const m=new Xe({color:16731410,transparent:!0,opacity:.16,blending:We,depthWrite:!1,side:fn,fog:!1});this.bayBarrier.add(new Qt(new ze(nn,36),m));for(const[_,y]of[[nn,1.4],[31,.9],[19,.7]]){const x=new Qt(new me(_,y,5,48),new Xe({color:16742938,transparent:!0,opacity:.4,blending:We,depthWrite:!1,fog:!1}));this.bayBarrier.add(x)}this.scene.add(this.bayBarrier),this._buildVentGrate(),this.finaleDread=this._coloredMerge(Ya()),this.finaleDread.position.set(-1650,430,-6600),this.finaleDread.scale.setScalar(oi),this.finaleDread.rotation.set(.15,.5,.1),this.scene.add(this.finaleDread),this.zakoTemplates=[];for(let _=0;_<Xr.length;_++)for(const y of Ur)this.zakoTemplates.push(this._coloredMerge(Lh(_,y.id)));this.zakoTris=this.zakoTemplates.map(_=>qa(_).tris),this.fighterTemplate=this.zakoTemplates[0],this.droneTemplates=Ur.map(_=>this._coloredMerge(jg(_.id))),this.droneTemplate=this.droneTemplates[0],this.fighterTris=this.zakoTris[0],this.droneTris=qa(this.droneTemplate).tris,this._zakoSeq=0,this.allyFighterTemplate=this._coloredMerge($g()),this.catapultGroup=new st,this.scene.add(this.catapultGroup),this.catapultCraft=[];const d=[-42,-21,21,42];for(let _=0;_<16;_++){const y=d[_%d.length],x=this.allyFighterTemplate.clone();x.scale.setScalar(2.3);const C=new Qt(new jn(.85,6.5,8),new Xe({color:3520255,transparent:!0,opacity:.5,blending:We,depthWrite:!1,fog:!1}));C.position.set(0,0,-3.4),C.rotation.x=-Math.PI/2,x.add(C),this.catapultGroup.add(x),this.catapultCraft.push({ship:x,flame:C,laneX:y,laneY:-11+_%3*7.5,phase:_/16,cycle:3.1+_%4*.3,veer:(_%2?1:-1)*(.7+_%3*.35)})}}_swarmGeometry(t){const e=[],n=(u,f,p)=>{const g=u.index?u.toNonIndexed():u;p&&g.applyMatrix4(p);const v=g.attributes.position.count,m=new Float32Array(v*3),d=new Xt(f);for(let _=0;_<v;_++)m.set([d.r,d.g,d.b],_*3);g.setAttribute("color",new ge(m,3));for(const _ of Object.keys(g.attributes))["position","normal","color"].includes(_)||g.deleteAttribute(_);e.push(g)},s=(u,f,p,g=0,v=0,m=0,d=1,_=1,y=1)=>new ee().compose(ut(u,f,p),new dn().setFromEuler(new Ye(g,v,m)),ut(d,_,y));if(t==="enemy"){n(new Ie(1,0),8686485,s(0,0,0,0,0,0,1,1,1.35)),n(new Ie(.36,0),16725284,s(0,.05,1.15)),n(new Bs(1.32,1.58,10),5660006,s(0,0,-.1,.85,.25,0));for(let u=0;u<3;u++){const f=u/3*Math.PI*2+Math.PI/2;n(new jn(.3,1.7,4),7633797,s(Math.cos(f)*1.25,Math.sin(f)*1.25,-.75,-Math.PI/2.6,0,f-Math.PI/2))}n(new Ie(.3,0),16742938,s(0,0,-1.35))}else{n(new Ie(1,0),6259640,s(0,0,0,0,0,0,.85,.85,1.7)),n(new Ie(.3,0),3531007,s(0,.1,1.45)),n(new Bs(1.15,1.38,10),4022166,s(0,0,-.55));for(const u of[-1,1])n(new jn(.34,1.5,4),4878245,s(u*1.05,-.1,-.5,Math.PI/2,0,0));n(new Ie(.32,0),3531007,s(0,0,-1.7))}let r=0;for(const u of e)r+=u.attributes.position.count;const a=new Float32Array(r*3),o=new Float32Array(r*3),l=new Float32Array(r*3);let c=0;for(const u of e)a.set(u.attributes.position.array,c*3),o.set(u.attributes.normal.array,c*3),l.set(u.attributes.color.array,c*3),c+=u.attributes.position.count;const h=new Me;return h.setAttribute("position",new ge(a,3)),h.setAttribute("normal",new ge(o,3)),h.setAttribute("color",new ge(l,3)),h}_buildSwarm(){const t=An(424242),e=[[-640,240,-720,270],[740,-220,-960,300],[-840,-190,-1220,290],[670,390,-1480,310],[-1040,550,-1740,350],[1100,-470,-1840,340],[0,780,-1350,390],[-500,-640,-860,260],[1240,630,-1150,330],[-1320,-430,-1540,370],[-780,430,-4420,390]],n=[];for(let l=0;l<12;l++){const c=Math.floor((l+1)/2),h=l===0?0:l%2?1:-1;n.push(ut(h*c*17,(l%3-1)*5,-c*19))}this.squads={enemy:[],ally:[]};for(const[l,c,h,u]of e)for(let f=0;f<2;f++){const p=ut(t()-.5,t()-.5,t()-.5).normalize(),g=ut(0,1,0).cross(p).normalize();g.lengthSq()<.01&&g.set(1,0,0);const v=p.clone().cross(g).normalize(),m=f===0?1:-1,d=m*(.16+t()*.13),_=t()*Math.PI*2,y=ut(l+(t()-.5)*120,c+(t()-.5)*90,h+(t()-.5)*120),x=f===0?"enemy":"ally",C=f===0?"ally":"enemy";this.squads[x].push({center:y,u:g,v,radius:u*(.6+t()*.24),speed:d,phase:_,count:x==="enemy"?10:9}),this.squads[C].push({center:y,u:g,v,radius:u*(.66+t()*.24),speed:d,phase:_-m*.42,count:C==="enemy"?10:9})}this.streams={enemy:[],ally:[]};const s=[["enemy",ut(-1650,580,-1080),ut(1,-.05,-.1)],["ally",ut(1650,-540,-850),ut(-1,.06,-.08)],["enemy",ut(1600,740,-1630),ut(-1,-.08,.04)],["ally",ut(-1630,-700,-1430),ut(1,.09,-.04)],["enemy",ut(-1450,-780,-680),ut(1,.1,-.16)],["ally",ut(1550,840,-1930),ut(-1,-.1,.06)]];for(const[l,c,h]of s)this.streams[l].push({start:c,dir:h.normalize(),length:3300,speed:105+t()*42,count:16,phase:t()*3300});this.launchCount=72,this.catapultLaunchCount=48;const r=l=>this.squads[l].reduce((c,h)=>c+h.count,0)+this.streams[l].reduce((c,h)=>c+h.count,0)+(l==="enemy"?this.launchCount+this.catapultLaunchCount:0);this.swarm={};for(const l of["enemy","ally"]){const c=r(l),h=new st;this.scene.add(h);const u=new Xe({vertexColors:!0,side:fn,transparent:l==="enemy",opacity:l==="enemy"?0:1,depthWrite:l!=="enemy"}),f=y=>l==="ally"?0:y%5*3+(y*2+Math.floor(y/5))%3,p=l==="ally"?1:15,g=new Array(p).fill(0);for(let y=0;y<c;y++)g[f(y)]++;const v=[];let m=0;for(let y=0;y<p;y++){const x=l==="ally"?this._swarmGeometry(l):this.zakoTemplates[y].children[0].geometry;m+=x.attributes.position.count/3*g[y];const C=new Oa(x,u,Math.max(1,g[y]));C.count=g[y],C.frustumCulled=!1,C.instanceMatrix.setUsage(Ks),h.add(C),v.push(C)}const d=new Array(c),_=new Array(p).fill(0);for(let y=0;y<c;y++){const x=f(y);d[y]={mesh:v[x],local:_[x]++}}this.swarm[l]={group:h,meshes:v,buckets:d,count:c,tris:Math.round(m/c),pos:Array.from({length:c},()=>new I(0,0,99999)),deadUntil:new Float32Array(c),scale:l==="enemy"?2.85:2.95}}this.stats={bgEnemy:this.swarm.enemy.count,bgAlly:this.swarm.ally.count,bgLaunch:this.launchCount,bgEnemyTris:this.swarm.enemy.tris,bgAllyTris:this.swarm.ally.tris,fighterTris:this.fighterTris,droneTris:this.droneTris,zakoTypes:Xr.length,zakoColors:Ur.length,zakoTris:this.zakoTris,swarmMeshes:this.swarm.enemy.meshes.length+this.swarm.ally.meshes.length,dreadDiameter:Math.round(338.6*oi),dreadRatio:Math.round(338.6*oi/3.7),mediumCarriers:Is.length,allyPatrol:this.allyPatrol.length,mediumCarrierTris:this.mediumCarrierTris,mediumCarrierParts:this.mediumCarrierParts.length,allyMotherships:this.bgShips.filter(l=>l.role==="allyStart").length,catapultCraft:this.catapultCraft.length};const a=240;this.bgBeamMax=a,this.bgBeamHead=0,this.bgBeamPos=new Float32Array(a*6),this.bgBeamCol=new Float32Array(a*6),this.bgBeamBase=new Float32Array(a*3),this.bgBeamLife=new Float32Array(a),this.bgBeamMaxLife=new Float32Array(a);const o=new Me;o.setAttribute("position",new ge(this.bgBeamPos,3).setUsage(Ks)),o.setAttribute("color",new ge(this.bgBeamCol,3).setUsage(Ks)),this.bgBeams=new Sc(o,new Oo({vertexColors:!0,transparent:!0,opacity:.95,blending:We,depthWrite:!1,fog:!1})),this.bgBeams.frustumCulled=!1,this.scene.add(this.bgBeams),this._beamBudget=0,this._boomBudget=0,this._swarmTick=0,this._updateSwarm(0,0,!1)}_updateSwarm(t,e,n){if(this.speedMul>2&&++this._swarmTick%10!==0)return;const s=new ee,r=new dn,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I,f=[];for(let p=0;p<16;p++){const g=Math.floor((p+1)/2),v=p===0?0:p%2?1:-1;f.push([v*g*24,(p%3-1)*8,-g*27])}for(const p of["enemy","ally"]){const g=this.swarm[p];let v=0;const m=(d,_,y,x=1)=>{g.pos[v].copy(d);const C=e<g.deadUntil[v];l.set(0,1,0),Math.abs(_.y)>.92&&l.set(1,0,0),s.lookAt(h.copy(d).add(_),d,l),r.setFromRotationMatrix(s),r.multiply(new dn().setFromAxisAngle(ut(0,0,1),y));const T=C?0:g.scale*x;s.compose(d,r,u.set(T,T,T));const R=g.buckets[v];R.mesh.setMatrixAt(R.local,s),v++};for(const d of this.squads[p]){const _=d.phase+e*d.speed,y=Math.cos(_),x=Math.sin(_);a.copy(d.center).addScaledVector(d.u,y*d.radius).addScaledVector(d.v,x*d.radius),o.copy(d.u).multiplyScalar(-x).addScaledVector(d.v,y).multiplyScalar(Math.sign(d.speed)).normalize(),c.crossVectors(l.set(0,1,0),o).normalize();const C=-Math.sign(d.speed)*.85;for(let T=0;T<d.count;T++){const[R,L,M]=f[T];h.copy(a).addScaledVector(c,R).addScaledVector(o,M),h.y+=L+Math.sin(e*1.7+T*1.3+d.phase)*2.2,m(h,o,C+Math.sin(e*2.1+T)*.18)}}for(const d of this.streams[p]){c.crossVectors(l.set(0,1,0),d.dir).normalize();for(let _=0;_<d.count;_++){const y=(d.phase+e*d.speed+_*4)%d.length,[x,C,T]=f[_%12];h.copy(d.start).addScaledVector(d.dir,y).addScaledVector(c,x*1.25).addScaledVector(d.dir,T),h.y+=C*1.6+Math.sin(e*1.4+_*2)*3,m(h,d.dir,Math.sin(e*.9+_*1.1)*.4)}}if(p==="enemy")for(let d=0;d<this.catapultLaunchCount;d++){const _=Is[d%4],y=_.pos.x<0?1:-1,x=(Math.floor(d/4)%3-1)*8*.85*_.scale,T=(e/7+d/this.catapultLaunchCount)%1,R=T*T*(.55+.45*T),L=y*50*.85*_.scale,M=x,S=Math.cos(_.rotY),A=Math.sin(_.rotY),N=_.pos.x+L*S+M*A,D=_.pos.y+(-25*.85-8.5)*_.scale,B=_.pos.z+(-L*A+M*S);h.set(N+y*R*300+Math.sin(T*4+d)*5*T,D+R*R*(d%2?190:-165),B-R*R*560),o.set(y*(1-R*.75),(d%2?.42:-.36)*R,-R*1.15).normalize();const q=Math.min(1,T/.05)*(T>.93?Math.max(0,(1-T)/.07):1)*(this._carrierReveal??1);m(h,o,y*R*.8,q*.55)}if(p==="enemy")for(let d=0;d<this.launchCount;d++){const _=d%12/12*Math.PI*2+.26,x=(e/8.5+d/this.launchCount)%1,C=x*x*(.55+.45*x),T=760+C*C*620;h.set(Math.cos(_)*T+Math.sin(x*5+d)*8*x,Math.sin(_)*T+C*C*(d%2?240:-220),-2120+C*980),o.set(Math.cos(_)*C*1.2,Math.sin(_)*C*1.2+(d%2?.3:-.28)*C,1).normalize();const R=Math.min(1,x/.04)*(x>.94?Math.max(0,(1-x)/.06):1)*(this._warpFactor??1);m(h,o,Math.cos(_)*C*.9,R*.6)}for(const d of g.meshes)d.instanceMatrix.needsUpdate=!0}if(n){for(this._beamBudget+=t*48*(this._enemyDensity??1);this._beamBudget>=1;){this._beamBudget-=1;const p=this.rand()<.5?"enemy":"ally",g=p==="enemy"?"ally":"enemy",v=this.swarm[p],m=this.swarm[g];let d=!1;for(let _=0;_<6&&!d;_++){const y=Math.floor(this.rand()*v.count),x=Math.floor(this.rand()*m.count);if(e<v.deadUntil[y]||e<m.deadUntil[x])continue;const C=v.pos[y],T=m.pos[x],R=C.distanceTo(T);if(R<40||R>1500)continue;const L=this.bgBeamHead;this.bgBeamHead=(this.bgBeamHead+1)%this.bgBeamMax;const M=this.rand()<.45;this.bgBeamPos.set([C.x,C.y,C.z,T.x+(M?(this.rand()-.5)*60:0),T.y+(M?(this.rand()-.5)*44:0),T.z+(M?(this.rand()-.5)*60:0)],L*6);const S=p==="enemy"?[1.7,.42,.16]:[.25,1.25,1.7];this.bgBeamBase.set(S,L*3),this.bgBeamLife[L]=this.bgBeamMaxLife[L]=.13+this.rand()*.18,d=!0}}for(this._boomBudget+=t*3.4*(this._enemyDensity??1);this._boomBudget>=1;){this._boomBudget-=1;const p=this.rand()<.52?"enemy":"ally",g=this.swarm[p],v=Math.floor(this.rand()*g.count);e<g.deadUntil[v]||(this.explosion(g.pos[v],2.4+this.rand()*1.6,16752701),this.rand()<.65&&(g.deadUntil[v]=e+2.5+this.rand()*3.5))}for(let p=0;p<this.bgBeamMax;p++){if(this.bgBeamLife[p]<=0)continue;this.bgBeamLife[p]-=t;const g=Math.max(0,this.bgBeamLife[p]/this.bgBeamMaxLife[p]);this.bgBeamCol.set([this.bgBeamBase[p*3]*g,this.bgBeamBase[p*3+1]*g,this.bgBeamBase[p*3+2]*g,this.bgBeamBase[p*3]*g*.35,this.bgBeamBase[p*3+1]*g*.35,this.bgBeamBase[p*3+2]*g*.35],p*6),this.bgBeamLife[p]<=0&&(this.bgBeamPos[p*6+2]=99999,this.bgBeamPos[p*6+5]=99999)}this.bgBeams.geometry.attributes.position.needsUpdate=!0,this.bgBeams.geometry.attributes.color.needsUpdate=!0}}_coloredMerge(t){t.updateMatrixWorld(!0);const e=[];t.traverse(u=>{if(!u.isMesh)return;const f=u.geometry.clone().applyMatrix4(u.matrixWorld),p=f.index?f.toNonIndexed():f,g=p.attributes.position.count,v=new Float32Array(g*3),m=u.material.color.clone();u.material.emissiveIntensity>.5&&m.multiplyScalar(1.5);for(let d=0;d<g;d++)v.set([m.r,m.g,m.b],d*3);p.setAttribute("color",new ge(v,3));for(const d of Object.keys(p.attributes))["position","normal","color"].includes(d)||p.deleteAttribute(d);e.push(p)});let n=0;for(const u of e)n+=u.attributes.position.count;const s=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n*3);let o=0;for(const u of e)s.set(u.attributes.position.array,o*3),r.set(u.attributes.normal.array,o*3),a.set(u.attributes.color.array,o*3),o+=u.attributes.position.count;const l=new Me;l.setAttribute("position",new ge(s,3)),l.setAttribute("normal",new ge(r,3)),l.setAttribute("color",new ge(a,3));const c=new Qt(l,new Cg({vertexColors:!0,flatShading:!0})),h=new st;return h.add(c),h}_tunnelSet(t,e,n,s={}){const r=new st,a=Math.abs(e-t),o=(t+e)/2,l=K(4146511,{metalness:.45,roughness:.6,doubleSide:!0}),c=new Qt(new Be(n,n,a,14,1,!0),l);c.rotation.x=Math.PI/2,c.position.z=o,r.add(c);const h=K(2303791,{metalness:.5,roughness:.5}),u=K(6975867,{metalness:.5,roughness:.45}),f=Math.floor(a/42);for(let p=0;p<=f;p++){const g=t+(e-t)*p/f;at(r,new me(n-.6,1.1,5,18),p%2?h:u,0,0,g);for(let v=0;v<6;v++){const m=v/6*Math.PI*2+.26;z(r,1.1,1.1,7,Mt(p%2?16742938:16761405,1.5),Math.cos(m)*(n-1.6),Math.sin(m)*(n-1.6),g-14)}}for(let p=0;p<5;p++){const g=p/5*Math.PI*2+.7;be(r,1.3,1.3,a,7,h,Math.cos(g)*(n-2.6),Math.sin(g)*(n-2.6),o,Math.PI/2)}if(s.alarm)for(let p=0;p<f;p++){const g=t+(e-t)*(p+.5)/f;z(r,6,1.2,1.2,Mt(16722458,1.9),0,n-2.2,g)}return En(r)}_hallSet(t,e,n,s,r={}){const a=new st,o=Math.abs(e-t),l=(t+e)/2,c=K(r.wall??3817545,{metalness:.45,roughness:.6,doubleSide:!0});z(a,n,1.6,o,c,0,s/2,l),z(a,n,1.6,o,c,0,-s/2,l),z(a,1.6,s,o,c,-n/2,0,l),z(a,1.6,s,o,c,n/2,0,l);const h=K(2303791,{metalness:.5,roughness:.5}),u=K(6975867,{metalness:.5,roughness:.45});z(a,n-4,1.2,o,K(2896186,{metalness:.55,roughness:.5}),0,-s/2+.6,l);for(const p of[-1,1])z(a,1.1,.5,o,Mt(r.guide??16761405,1.4),p*(n/2-7),-s/2+1.4,l),z(a,.9,.9,o,Mt(16742938,1.2),p*(n/2-1.2),s/2-6,l);const f=Math.floor(o/46);for(let p=0;p<=f;p++){const g=t+(e-t)*p/f;for(const v of[-1,1])z(a,3.2,s,3.2,p%2?h:u,v*(n/2-1.6),0,g);z(a,n,3.2,3.2,p%2?u:h,0,s/2-1.6,g),z(a,16,1.1,1.6,Mt(p%2?16761405:16773836,1.6),0,s/2-3.6,g);for(const v of[-1,1])z(a,1.2,7,1.2,Mt(r.alarm?16722458:16742938,1.5),v*(n/2-3.4),8,g-12)}return En(a)}_zone(t){return t}_buildHullSpine(){const t=new st,e=K(7173246,{metalness:.5,roughness:.48,doubleSide:!0}),n=K(4541268,{metalness:.5,roughness:.52,doubleSide:!0}),s=K(9278364,{metalness:.52,roughness:.42}),r=(c,h,u,f)=>{const p=Math.abs(f-u),g=(u+f)/2;z(t,c,3,p,e,0,h/2,g),z(t,c,3,p,n,0,-h/2,g),z(t,3,h,p,e,-c/2,0,g),z(t,3,h,p,e,c/2,0,g);const v=Math.floor(p/92);for(let m=0;m<=v;m++){const d=u+(f-u)*m/v;for(const _ of[-1,1])z(t,4.5,h+7,5,m%2?n:s,_*(c/2+1),0,d);z(t,c+7,4.5,5,m%2?s:n,0,h/2+1,d),z(t,c+7,4.5,5,m%2?n:s,0,-h/2-1,d)}for(const m of[-1,1]){z(t,1.1,1.1,p,Mt(16742938,1.25),m*(c/2+1.8),h*.22,g),z(t,1.1,1.1,p,Mt(16761405,1),m*(c/2+1.8),-h*.26,g);const d=Math.floor(p/64);for(let _=0;_<d;_++)z(t,1.2,2.6,7,Mt(16773836,1.15),m*(c/2+1.8),h*.36,u-40-_*64)}z(t,7,13,p*.92,n,0,h/2+8,g),z(t,1.4,1.4,p*.92,Mt(16722458,1.5),0,h/2+15,g)},a=new Qt(new Be(44,66,250,24,1,!0),K(3554373,{metalness:.45,roughness:.6,doubleSide:!0}));a.rotation.x=Math.PI/2,a.position.z=-2075,t.add(a);for(let c=0;c<4;c++){const h=45+c*6;at(t,new me(h,1.8,5,32),c%2?n:s,0,0,-1972-c*62),at(t,new me(h-2.5,.9,4,32),Mt(c%2?16761405:16742938,1.3),0,0,-2002-c*62)}r(130,82,-1952,-2548),r(150,96,-2612,-3092);const o=(c,h,u,f)=>{const p=Math.abs(f-u),g=new Qt(new Be(h,c,p,18,1,!0),e);g.rotation.x=Math.PI/2,g.position.z=(u+f)/2,t.add(g);for(const v of[u,f])at(t,new me((v===u?c:h)+1.5,2.6,5,24),s,0,0,v)};o(46,58,-2528,-2640),o(66,96,-3060,-3160),at(t,new me(114,5,6,36),s,we.x,we.y,we.z),at(t,new me(114,3,5,36),n,we.x,we.y,we.z).rotation.x=Math.PI/2,o(58,34,-3260,-3360),o(34,30,-3340,-3820);const l=new Qt(new Be(44,30,70,18,1,!0),n);return l.rotation.x=Math.PI/2,l.position.z=-3855,t.add(l),at(t,new me(44,3.4,5,24),Mt(16742938,1.4),0,0,-3890),En(t)}_buildVentGrate(){const t=new st;t.position.copy(In),this.ventGroup=t,this.scene.add(t);const e=K(7173246,{metalness:.52,roughness:.44}),n=K(2830392,{metalness:.55,roughness:.42}),s=K(9278364,{metalness:.52,roughness:.4});at(t,new me(nn+2,3.2,6,40),e,0,0,0),at(t,new me(nn+5.5,1.6,5,40),n,0,0,-2.5),at(t,new me(nn-1,.9,5,40),Mt(16722458,1.9),0,0,2.6),at(t,new me(nn+8,.8,5,40),Mt(16742938,1.4),0,0,-1);for(let o=0;o<16;o++){const l=o/16*Math.PI*2;z(t,7,2.2,1.6,o%2?Mt(16761405,1.5):n,Math.cos(l)*(nn+9),Math.sin(l)*(nn+9),.5,0,0,l+Math.PI/2)}this.ventBars=[];const r=(o,l,c,h)=>{const u=new st;z(u,o,l,3,n,0,0,0),z(u,Math.max(.8,o*.36),Math.max(.8,l*.96),1,Mt(16742938,1.35),0,0,1.9),u.position.set(c,h,0),t.add(u);const f=ut(c,h,0);f.lengthSq()<1&&f.set(.3,1,0),f.normalize(),this.ventBars.push({bar:u,home:u.position.clone(),dir:f})};for(let o=-3;o<=3;o++){const l=o*12;r(3.4,2*Math.sqrt(Math.max(20,nn*nn-l*l))-2,l,0)}for(let o=-2;o<=2;o++){const l=o*15;r(2*Math.sqrt(Math.max(20,nn*nn-l*l))-2,3,0,l)}const a=new st;at(a,new Be(7.5,8.5,4.5,12),s,0,0,0).rotation.x=Math.PI/2,at(a,new ze(3.6,12),Mt(16722458,2),0,0,2.4),t.add(a),this.ventBars.push({bar:a,home:a.position.clone(),dir:ut(.2,.5,0).normalize()}),this.ventFan=new st,this.ventFan.position.z=-30,t.add(this.ventFan),this.ventFanBlades=[];for(let o=0;o<7;o++){const l=new st;l.rotation.z=o/7*Math.PI*2;const c=z(l,9,30,1.4,K(4541268,{metalness:.55,roughness:.4}),4.5,21,0,0,.55,.32);z(l,2,27,.8,Mt(16742938,1.2),8.6,21,.8,0,.55,.32),this.ventFan.add(l),this.ventFanBlades.push({pivot:l,blade:c,homeRot:l.rotation.z})}at(this.ventFan,new Be(8,9,6,12),n,0,0,0).rotation.x=Math.PI/2,at(this.ventFan,new ze(4,12),Mt(16761405,1.8),0,0,3.2),this.ventHeat=new Qt(new ze(41,24),new Xe({color:16734746,transparent:!0,opacity:.2,blending:We,depthWrite:!1,side:fn,fog:!1})),this.ventHeat.position.z=-46,t.add(this.ventHeat),this._ventBroken=!1,this._fanSpeed=2.4}_resetVentVisual(){this._ventBroken=!1,this._fanSpeed=2.4;for(const{bar:t,home:e}of this.ventBars)t.visible=!0,t.position.copy(e),t.rotation.set(0,0,0);this.ventFan.visible=!0,this.ventFan.position.set(0,0,-30),this.ventFan.rotation.set(0,0,0);for(const t of this.ventFanBlades)t.pivot.visible=!0,t.pivot.position.set(0,0,0),t.pivot.rotation.set(0,0,t.homeRot)}_breakVentGrate(){var s,r,a,o,l,c;if(this._ventBroken)return;this._ventBroken=!0;const t=In.clone();this.explosion(t,5.2,16765501),this.explosion(t.clone().add(ut(-24,16,6)),3,16742938),this.explosion(t.clone().add(ut(24,-16,6)),3,16742938),this.shake=Math.max(this.shake,.9),(r=(s=this.hooks).sfx)==null||r.call(s,"explosion",3),(o=(a=this.hooks).onCue)==null||o.call(a,"slice_vent_down"),(c=(l=this.hooks).onBanner)==null||c.call(l,"VENT BREACHED","通気口の格子を破壊 — 排気ダクトへ突入せよ");const e=this.ventBars.map(({bar:h,dir:u})=>({obj:h,vel:ut(u.x*(26+this.rand()*22),u.y*(26+this.rand()*22),-34-this.rand()*26),spin:ut((this.rand()-.5)*4,(this.rand()-.5)*4,(this.rand()-.5)*3)}));for(const h of this.ventFanBlades){const u=h.homeRot;e.push({obj:h.pivot,vel:ut(Math.cos(u)*30,Math.sin(u)*30,-42-this.rand()*20),spin:ut((this.rand()-.5)*5,(this.rand()-.5)*5,(this.rand()-.5)*4)})}let n=0;this.updaters.push(h=>{n+=h;for(const u of e)u.obj.position.addScaledVector(u.vel,h),u.obj.rotation.x+=u.spin.x*h,u.obj.rotation.y+=u.spin.y*h,u.obj.rotation.z+=u.spin.z*h;if(this.ventFan.position.z-=h*30,n>1.7){for(const u of e)u.obj.visible=!1;return this.ventFan.visible=!1,!1}return!0})}_buildSpeedFx(){this.dustN=420,this.dustPos=new Float32Array(420*6),this.dustData=[];const e=An(90210);for(let o=0;o<420;o++){const l=e()*Math.PI*2,c=30+Math.pow(e(),1.6)*128;this.dustData.push({x:Math.cos(l)*c,y:Math.sin(l)*c*.72,z:-270+e()*282,f:.55+e()*.9})}const n=new Me;n.setAttribute("position",new ge(this.dustPos,3).setUsage(Ks)),this.dust=new Sc(n,new Oo({color:12576511,transparent:!0,opacity:0,blending:We,depthWrite:!1,fog:!1})),this.dust.frustumCulled=!1,this.rig.add(this.dust);const s=new st,r=K(6258603,{metalness:.55,roughness:.4}),a=K(2569805,{metalness:.55,roughness:.45});for(const o of[-1,1])z(s,.9,.7,12,r,o*5.3,-4.5,-5.5),z(s,.32,.32,12,Mt(16761405,1.8),o*5.85,-4.5,-5.5),z(s,.65,1.9,.85,a,o*4.8,-3.7,-9.8,.5,0,o*.35),z(s,1.3,.9,2.6,a,o*5.3,-4.4,-.6);z(s,11.4,.75,1,r,0,-4.6,-11.4),z(s,11.4,.4,.5,Mt(3531007,1.7),0,-4.15,-11.4),z(s,2.8,1,4.2,a,0,-4.9,-2.2),this.sled=s,this.rig.add(s)}_updateDust(t,e,n){const s=(10+e*1.25)*t,r=2.5+n*19;for(let a=0;a<this.dustN;a++){const o=this.dustData[a];if(o.z+=s*o.f,o.z>14){o.z-=284;const c=this.rand()*Math.PI*2,h=30+Math.pow(this.rand(),1.6)*128;o.x=Math.cos(c)*h,o.y=Math.sin(c)*h*.72}const l=a*6;this.dustPos[l]=o.x,this.dustPos[l+1]=o.y,this.dustPos[l+2]=o.z,this.dustPos[l+3]=o.x,this.dustPos[l+4]=o.y,this.dustPos[l+5]=o.z-r*o.f}this.dust.geometry.attributes.position.needsUpdate=!0,this.dust.material.opacity=He(.04+n*.42,0,.48)}_buildWarpFx(){this.warpRings=[];for(let t=0;t<3;t++){const e=new Qt(new me(1,.011,6,72),new Xe({color:t%2?16752701:10217727,transparent:!0,opacity:0,blending:We,depthWrite:!1,fog:!1}));e.position.copy(cn),this.scene.add(e),this.warpRings.push(e)}this.warpGlow=new Qt(new Ze(1,24,16),new Xe({color:16767392,transparent:!0,opacity:0,blending:We,depthWrite:!1,side:Ke,fog:!1})),this.warpGlow.position.copy(cn),this.warpGlow.scale.setScalar(1120),this.scene.add(this.warpGlow),this.warpLight=new Wa(16763274,0,4600,1.3),this.warpLight.position.copy(cn).add(ut(0,0,500)),this.scene.add(this.warpLight)}_makeFadable(t){const e=[],n=new Map;t.traverse(r=>{if(!r.isMesh)return;const a=o=>{if(!n.has(o)){const l=o.clone();n.set(o,l),e.push({mat:l,base:l.opacity??1})}return n.get(o)};r.material=Array.isArray(r.material)?r.material.map(a):a(r.material)});const s={mats:e,value:-1};return s.set=r=>{if(!(Math.abs(r-s.value)<.004&&s.value>=0)){s.value=r;for(const{mat:a,base:o}of e){a.opacity=o*r;const l=r<.999||o<1;a.transparent!==l&&(a.transparent=l,a.needsUpdate=!0),a.depthWrite=!0}}},this._faders.push(s),s}_registerFaders(){this.faderDread=this._makeFadable(this.dreadnought),this.faderVent=this._makeFadable(this.ventGroup),this.faderInterior=this._makeFadable(this.interiorGroup),this.faderCarriers=this._makeFadable(this.mediumCarrierGroup),this.faderFinale=this._makeFadable(this.finaleDread),this.faderSled=this._makeFadable(this.sled),this.faderBgEnemy=this.bgShips.filter(t=>t.side==="enemy").map(t=>this._makeFadable(t.obj))}_applyReveal(t,e=!1){var f;let n,s,r,a,o;e?n=s=r=a=o=1:(n=.45*Ee(18,34,t)+.55*Ee(34,60,t),s=Ee(28,46,t),r=Ee(20,44,t),a=Ee(Ar,zc,t),o=Ee(158,170,t)),this._enemyDensity=n,this._carrierReveal=s,this._warpFactor=a,this.faderCarriers.set(s);for(const p of this.faderBgEnemy)p.set(r);if(this.faderDread.set(a),this.faderVent.set(Math.pow(a,1.6)),this.faderInterior.set(Math.pow(a,1.6)),this.faderFinale.set(o),(f=this.swarm)!=null&&f.enemy)for(const p of this.swarm.enemy.meshes)p.material.opacity=n;this.bgBeams&&(this.bgBeams.material.opacity=.95*n);const l=1+(1-a)*.9;this.dreadnought.scale.set(oi,oi,oi*l),this.dreadnought.position.z=cn.z-90*(1-a),this.shieldBubble.scale.set(1,1,l),this.shieldBubble.position.z=cn.z-90*(1-a);const c=137*(1-a);this.ventGroup.position.z=In.z+c,this.bayBarrier.position.z=In.z+c;const h=Math.sin(Math.PI*He(a,0,1));this.warpRings.forEach((p,g)=>{const v=He(a*1.3-g*.14,0,1),m=Ce(230,1380,1-Math.pow(1-v,2.2));p.scale.set(m,m,m),p.material.opacity=Math.sin(Math.PI*v)*.6,p.rotation.z=v*(g%2?-.7:.7)}),this.warpGlow.material.opacity=h*h*.05,this.warpLight.intensity=h*3200;const u=e?1:Ee(14,66,t);this.scene.fog.near=Ce(620,1700,u),this.scene.fog.far=Ce(2700,10500,u)}_buildInterior(){this.interiorGroup=new st,this.scene.add(this.interiorGroup),this.interiorGroup.add(this._zone(this._hallSet(-1980,-2520,112,64,{guide:16761405}))),this.interiorGroup.add(this._zone(this._tunnelSet(-2520,-2640,34))),this.interiorGroup.add(this._zone(this._hallSet(-2640,-3060,132,78,{wall:3356995,guide:3520255}))),this.interiorGroup.add(this._zone(this._tunnelSet(-3310,-3800,23,{alarm:!0}))),this.interiorGroup.add(this._buildHullSpine());const t=new st;for(const l of[-25,0,25]){for(const c of[-1,1])z(t,1,.6,500,Mt(16742938,1.5),l+c*3.4,-30.4,-2250);for(let c=0;c<16;c++)z(t,8.5,.5,1.6,K(2303791,{metalness:.5,roughness:.5}),l,-30.5,-2020-c*31)}for(let l=0;l<6;l++){const c=-2080-l*84;z(t,104,3.4,4.5,K(5660006,{metalness:.5,roughness:.45}),0,27,c),z(t,7,5,6,K(3817287,{metalness:.5,roughness:.45}),l%2?-18:18,23.5,c),z(t,2.2,2.2,2.2,Mt(16761405,1.6),l%2?-18:18,20.4,c)}this.interiorGroup.add(this._zone(En(t))),this.parkedFighters=[];for(const l of[-1,1])for(let c=0;c<6;c++){const h=this._pickZako(c+(l>0?6:0)).clone();h.scale.setScalar(3.9),h.position.set(l*40,-23,-2075-c*82),h.rotation.y=l*.16,this.interiorGroup.add(this._zone(h)),this.parkedFighters.push(h)}this.fuelTanks=[];for(const[l,c]of[[-48,-2140],[48,-2300],[-48,-2440]]){const h=new st,u=at(h,new Be(6.5,6.5,17,12),K(9278364,{metalness:.5,roughness:.4}));u.rotation.x=Math.PI/2,at(h,new me(6.6,.9,5,16),Mt(16722458,1.5),0,0,4),at(h,new me(6.6,.9,5,16),K(3817287,{metalness:.5,roughness:.45}),0,0,-4),z(h,9,2.4,12,K(3817287,{metalness:.5,roughness:.45}),0,-7.6,0);const f=this._coloredMerge(h);f.position.set(l,-21,c),this.interiorGroup.add(this._zone(f)),this.fuelTanks.push(f)}this.innerDoor={z:Si,broken:!1,plates:[]};const e=new st;e.position.set(0,0,Si);const n=K(5660006,{metalness:.5,roughness:.45});z(e,150,26,5,n,0,43,0),z(e,150,26,5,n,0,-43,0),z(e,42,62,5,n,-54,0,0),z(e,42,62,5,n,54,0,0),z(e,70,3.4,6,K(2303791,{metalness:.5,roughness:.5}),0,31.5,0),z(e,70,3.4,6,K(2303791,{metalness:.5,roughness:.5}),0,-31.5,0);for(const l of[-1,1])z(e,3.4,62,6,K(2303791,{metalness:.5,roughness:.5}),l*34.5,0,0),z(e,1.4,58,1.4,Mt(16722458,1.8),l*32.6,0,3.4);z(e,66,1.4,1.4,Mt(16722458,1.8),0,29.6,3.4),z(e,66,1.4,1.4,Mt(16722458,1.8),0,-29.6,3.4);for(const[l,c]of[[-16.5,15],[16.5,15],[-16.5,-15],[16.5,-15]]){const h=new st;z(h,32,29,3.6,K(7633797,{metalness:.5,roughness:.42}),0,0,0),z(h,26,3.2,1.4,K(3817287,{metalness:.5,roughness:.45}),0,8,2.2),z(h,26,3.2,1.4,K(3817287,{metalness:.5,roughness:.45}),0,-8,2.2),z(h,3.2,22,1.4,Mt(16761405,1.4),l>0?-13:13,0,2.2),at(h,new Be(4.6,4.6,2.2,10),K(5660006,{metalness:.55,roughness:.4}),l>0?-9:9,c>0?-8:8,2.4).rotation.x=Math.PI/2,at(h,new ze(2.6,10),Mt(16722458,1.9),l>0?-9:9,c>0?-8:8,3.6);const u=this._coloredMerge(h);u.position.set(l,c,0),e.add(u),this.innerDoor.plates.push({plate:u,home:u.position.clone()})}this.innerDoor.group=e,this.interiorGroup.add(this._zone(e));const s=new st;for(const l of[-1,1]){z(s,17,2.2,380,K(2303791,{metalness:.5,roughness:.55}),l*44,-26,-2850),z(s,15,.8,380,K(3817287,{metalness:.4,roughness:.7}),l*44,-24.6,-2850);for(const c of[-1,1])z(s,1,1,380,Mt(3520255,1.3),l*44+c*8.2,-24.2,-2850);for(let c=0;c<12;c++)z(s,15,.5,2.2,K(5660006,{metalness:.5,roughness:.45}),l*44,-24.1,-2670-c*33);be(s,2,2,380,8,K(5660006,{metalness:.5,roughness:.45}),l*62,14,-2850,Math.PI/2),be(s,1.3,1.3,380,8,Mt(16742938,.9),l*62,9,-2850,Math.PI/2)}for(let l=0;l<6;l++){const c=-2690-l*68;z(s,124,3.6,4.5,K(5660006,{metalness:.5,roughness:.45}),0,33,c),z(s,8,5.5,6.5,K(3817287,{metalness:.5,roughness:.45}),l%2?-30:30,29,c),z(s,2.4,2.4,2.4,Mt(3531007,1.6),l%2?-30:30,25.8,c)}this.interiorGroup.add(this._zone(En(s))),this.factoryMovers=[];for(const l of[-1,1])for(let c=0;c<6;c++){const h=new st,u=this._pickZako(c*2+(l>0?7:0)).clone();u.scale.setScalar(2.7),u.position.y=3.2,h.add(u);for(const[p,g]of[[-6,-6],[6,-6],[-6,6],[6,6]])z(h,.7,11,.7,K(16761405,{metalness:.4,roughness:.5}),p,0,g);z(h,13,.7,.7,K(16761405,{metalness:.4,roughness:.5}),0,5.4,-6),z(h,13,.7,.7,K(16761405,{metalness:.4,roughness:.5}),0,5.4,6),z(h,10,1.6,10,K(3817287,{metalness:.5,roughness:.45}),0,-5.2,0);const f=En(h);f.position.set(l*44,-18.5,-2680-c*63),this.interiorGroup.add(this._zone(f)),this.factoryMovers.push({unit:f,side:l,offset:c*63+(l>0?31:0)})}this.robotArms=[];for(const l of[-1,1])for(let c=0;c<3;c++){const h=new st;h.position.set(l*58,-30,-2730-c*120),be(h,5.5,7,7,10,K(5660006,{metalness:.5,roughness:.45}),0,3.5,0),at(h,new me(6.2,.8,5,16),Mt(16761405,1.4),0,7.2,0).rotation.x=Math.PI/2;const u=new st;u.position.y=7.5,h.add(u),z(u,4.6,17,4.6,K(9278364,{metalness:.5,roughness:.42}),0,8.5,0),z(u,1.2,13,1.2,Mt(16742938,1.3),-l*2.6,8.5,0);const f=new st;f.position.y=17,u.add(f),at(f,new Ze(3.1,10,8),K(3817287,{metalness:.55,roughness:.4})),z(f,3.4,15,3.4,K(7633797,{metalness:.5,roughness:.42}),0,7.5,0);const p=new st;p.position.y=15.5,f.add(p),Le(p,1.5,4.2,8,K(2303791,{metalness:.55,roughness:.4}),0,1.6,0),at(p,new Ie(.85,0),Mt(10217727,2.2),0,4.1,0),u.rotation.z=l*.55,f.rotation.z=-l*1.15,this.interiorGroup.add(this._zone(h)),this.robotArms.push({base:h,shoulder:u,elbow:f,tip:p,side:l,phase:c*1.7+(l>0?.8:0)})}this.hangingHulls=[];for(let l=0;l<3;l++){const c=new st,h=this._pickZako(l*4+2).clone();h.scale.setScalar(3.1),c.add(h),z(c,.6,15,.6,K(2303791,{metalness:.5,roughness:.5}),-4,11,0),z(c,.6,15,.6,K(2303791,{metalness:.5,roughness:.5}),4,11,0),z(c,11,2.2,7,K(5660006,{metalness:.5,roughness:.45}),0,19,0);const u=En(c);u.position.set(l%2?20:-20,12,-2740-l*110),this.interiorGroup.add(this._zone(u)),this.hangingHulls.push({unit:u,offset:l*110})}this.factoryNodes=[];for(const[l,c,h]of[[-60,2,-2760],[60,2,-2880],[-60,2,-2980]]){const u=new st;u.position.set(l,c,h),be(u,5,6,13,10,K(9278364,{metalness:.5,roughness:.4}),0,0,0),at(u,new me(5.4,.9,5,16),Mt(3531007,1.7),0,3,0).rotation.x=Math.PI/2,at(u,new Ie(2.4,0),Mt(3531007,2),0,8.6,0),this.interiorGroup.add(this._zone(u)),this.factoryNodes.push(u)}const r=new st,a=new Qt(new Ze(112,22,16),K(3554373,{metalness:.45,roughness:.6,doubleSide:!0}));a.position.copy(we),r.add(a);const o=An(31337);for(let l=0;l<26;l++){const c=o()*Math.PI*2,h=.5+o()*2.1,u=ut(Math.sin(h)*Math.cos(c),Math.cos(h),Math.sin(h)*Math.sin(c));if(Math.abs(u.z)>.82)continue;const f=we.clone().addScaledVector(u,100);z(r,7,7,34,K(5660006,{metalness:.5,roughness:.45}),f.x,f.y,f.z).lookAt(we),z(r,1.4,1.4,30,Mt(16742938,1.4),f.x*.97,f.y*.97,we.z+(f.z-we.z)*.97).lookAt(we)}for(let l=0;l<3;l++)at(r,new me(104-l*6,1.6,5,36),K(2303791,{metalness:.5,roughness:.5}),we.x,we.y,we.z).rotation.set(l*.7,l*1.1,0);this.interiorGroup.add(this._zone(En(r))),this.coreGroup=new st,this.coreGroup.position.copy(we),this.coreMesh=at(this.coreGroup,new Ai(15,1),Mt(16738842,2.1)),at(this.coreGroup,new Ai(9.5,1),Mt(16765501,2.4)),this.coreRings=[];for(let l=0;l<3;l++){const c=new st;c.rotation.set(l*1.05,l*.7,0),at(c,new me(24+l*4,2.6,6,28),K(7633797,{metalness:.55,roughness:.35}));for(let h=0;h<6;h++){const u=h/6*Math.PI*2;z(c,5,8.5,3.4,K(3817287,{metalness:.55,roughness:.4}),Math.cos(u)*(24+l*4),Math.sin(u)*(24+l*4),0,0,0,u+Math.PI/2),z(c,2,2,2,Mt(16722458,1.8),Math.cos(u+.5)*(24+l*4),Math.sin(u+.5)*(24+l*4),0)}this.coreGroup.add(c),this.coreRings.push({ring:c,speed:(l%2?-1:1)*(.55+l*.22),axis:l})}be(this.coreGroup,3.4,5.5,78,8,K(3817287,{metalness:.55,roughness:.4}),0,62,0),be(this.coreGroup,5.5,3.4,78,8,K(3817287,{metalness:.55,roughness:.4}),0,-62,0),this.interiorGroup.add(this._zone(this.coreGroup)),this.coolingUnits=[];for(let l=0;l<4;l++){const c=l/4*Math.PI*2+.4,h=new st,u=at(h,new Be(8,10,26,10),K(9278364,{metalness:.5,roughness:.4}));u.rotation.x=Math.PI/2,at(h,new me(9.5,1.4,5,16),Mt(3520255,1.6),0,0,8),at(h,new ze(6.4,12),Mt(3531007,1.9),0,0,13.2);for(let p=0;p<5;p++)z(h,1.6,15,18,K(5660006,{metalness:.5,roughness:.45}),Math.cos(p/5*6.28)*11,Math.sin(p/5*6.28)*11,0,0,0,p/5*6.28);const f=this._coloredMerge(h);f.position.set(Math.cos(c)*78,Math.sin(c)*62,we.z+(l%2?34:-34)),f.lookAt(we.x,we.y,f.position.z+100),this.interiorGroup.add(this._zone(f)),this.coolingUnits.push(f)}}_buildEffects(){this.pMax=2600,this.pHead=0,this.pPos=new Float32Array(2600*3),this.pCol=new Float32Array(2600*3),this.pVel=new Float32Array(2600*3),this.pLife=new Float32Array(2600),this.pMaxLife=new Float32Array(2600),this.pBaseCol=new Float32Array(2600*3);const e=new Me;e.setAttribute("position",new ge(this.pPos,3)),e.setAttribute("color",new ge(this.pCol,3)),this.particles=new wc(e,new Bo({size:2.6,vertexColors:!0,transparent:!0,opacity:.95,blending:We,depthWrite:!1})),this.particles.frustumCulled=!1,this.scene.add(this.particles);for(let s=0;s<2600;s++)this.pPos[s*3+2]=99999;this.beams=[];const n=new Be(1,1,1,6,1,!0);n.translate(0,.5,0);for(let s=0;s<56;s++){const r=new Qt(n,new Xe({color:16777215,transparent:!0,opacity:0,blending:We,depthWrite:!1,fog:!1}));r.visible=!1,r.frustumCulled=!1,this.scene.add(r),this.beams.push({mesh:r,life:0,maxLife:1})}this.flashes=[];for(let s=0;s<24;s++){const r=new Qt(new Ze(1,14,10),new Xe({color:16761405,transparent:!0,opacity:0,blending:We,depthWrite:!1,fog:!1}));r.visible=!1,this.scene.add(r),this.flashes.push({mesh:r,life:0,maxLife:1,scale:1})}this.bulletPool=[];for(let s=0;s<70;s++){const r=new Qt(new Ze(.85,8,6),new Xe({color:16734762,fog:!1}));r.visible=!1,this.scene.add(r);const a=new Qt(new Ze(1.7,8,6),new Xe({color:16722458,transparent:!0,opacity:.3,blending:We,depthWrite:!1,fog:!1}));r.add(a),this.bulletPool.push(r)}}_buildPlayerAndWingmen(){const t=En(Fc());this.playerShip=t,this.playerShip.visible=!1,this.rig.add(this.playerShip),this.engineFlames=[];for(const n of[-1.35,0,1.35]){const s=new Qt(new jn(.2,1.7,8),new Xe({color:3531007,transparent:!0,opacity:.4,blending:We,depthWrite:!1,fog:!1}));s.position.set(n*.9,-3.3,-6.6),s.rotation.x=Math.PI/2,s.visible=!1,this.rig.add(s),this.engineFlames.push(s)}this.wingmen=[];const e=[[-16,3,-26],[16,3,-26],[-30,8,-48],[30,8,-48],[0,13,-62]];for(const[n,s,r]of e){const a=this._coloredMerge(Fc());a.scale.setScalar(1.6),a.userData.offset=ut(n,s,r),this.scene.add(a),this.wingmen.push(a)}}explosion(t,e=1,n=16752701){const s=new Xt(n),r=Math.round(26*e);for(let o=0;o<r;o++){const l=this.pHead;this.pHead=(this.pHead+1)%this.pMax;const c=this.rand()*Math.PI*2,h=Math.acos(2*this.rand()-1),u=(9+this.rand()*30)*e;this.pPos.set([t.x,t.y,t.z],l*3),this.pVel.set([u*Math.sin(h)*Math.cos(c),u*Math.cos(h),u*Math.sin(h)*Math.sin(c)],l*3);const f=this.rand();this.pBaseCol.set([Ce(1,s.r,f),Ce(.92,s.g,f),Ce(.75,s.b,f)],l*3),this.pLife[l]=this.pMaxLife[l]=.5+this.rand()*.9}const a=this.flashes.find(o=>o.life<=0)||this.flashes[0];a.mesh.position.copy(t),a.mesh.material.color.set(n),a.life=a.maxLife=.34,a.scale=7*e,a.mesh.visible=!0}beam(t,e,n=3531007,s=.32,r=.12){const a=this.beams.find(c=>c.life<=0)||this.beams[0],o=e.clone().sub(t),l=o.length();a.mesh.position.copy(t),a.mesh.quaternion.setFromUnitVectors(ut(0,1,0),o.normalize()),a.mesh.scale.set(s,l,s),a.mesh.material.color.set(n),a.mesh.material.opacity=.9,a.life=a.maxLife=r,a.mesh.visible=!0}_updateEffects(t){for(let e=0;e<this.pMax;e++){if(this.pLife[e]<=0)continue;if(this.pLife[e]-=t,this.pLife[e]<=0){this.pPos[e*3+2]=99999,this.pCol.set([0,0,0],e*3);continue}const n=Math.max(0,1-t*1.6);this.pVel[e*3]*=n,this.pVel[e*3+1]*=n,this.pVel[e*3+2]*=n,this.pPos[e*3]+=this.pVel[e*3]*t,this.pPos[e*3+1]+=this.pVel[e*3+1]*t,this.pPos[e*3+2]+=this.pVel[e*3+2]*t;const s=this.pLife[e]/this.pMaxLife[e];this.pCol.set([this.pBaseCol[e*3]*s,this.pBaseCol[e*3+1]*s,this.pBaseCol[e*3+2]*s],e*3)}this.particles.geometry.attributes.position.needsUpdate=!0,this.particles.geometry.attributes.color.needsUpdate=!0;for(const e of this.beams)e.life<=0||(e.life-=t,e.mesh.material.opacity=.9*Math.max(0,e.life/e.maxLife),e.life<=0&&(e.mesh.visible=!1));for(const e of this.flashes){if(e.life<=0)continue;e.life-=t;const n=1-Math.max(0,e.life/e.maxLife),s=e.scale*(.35+n*1.15);e.mesh.scale.setScalar(s),e.mesh.material.opacity=.75*(1-n),e.life<=0&&(e.mesh.visible=!1)}}addTarget(t){const e=Object.assign({obj:null,radius:4,hp:30,maxHp:30,score:300,kind:"enemy",alive:!0,fireTimer:2+this.rand()*3,canFire:!1,update:null,onDestroy:null,fixedPos:null,invulnerable:!1},t);return e.maxHp=e.hp,this.targets.push(e),e}targetPos(t,e=new I){return t.fixedPos?e.copy(t.fixedPos):t.obj.getWorldPosition(e)}damageTarget(t,e,n=!0){var r,a,o,l,c,h,u;if(!t.alive||t.invulnerable)return!1;t.hp-=e;const s=this.targetPos(t);return this.explosion(s,.35,16765501),n&&((a=(r=this.hooks).sfx)==null||a.call(r,"hit")),t.hp<=0?(t.alive=!1,this.kills++,this.score+=t.score,n&&(this.crewScores[0]+=t.score),this.explosion(s,t.explodeScale||1.4,16742938),(l=(o=this.hooks).sfx)==null||l.call(o,"explosion",t.explodeScale||1),(h=(c=this.hooks).onPopup)==null||h.call(c,`+${t.score}`,s,"#ffd166"),t.obj&&t.hideOnDestroy!==!1&&(t.obj.visible=!1,t.obj.userData.destroyed=!0),(u=t.onDestroy)==null||u.call(t,t),!0):!1}_pickZako(t){const e=t??this._zakoSeq++,n=(e%5+5)%5,s=((e*2+Math.floor(e/5))%3+3)%3;return this.zakoTemplates[n*3+s]}spawnFormation(t,e={}){const n=e.mode||"approach",s=new st;this.scene.add(s),(this.spawned||(this.spawned=[])).push(s);const r=[],a=n==="cross"?[[0,0,66],[15,6,33],[-15,6,33],[30,12,0],[-30,12,0],[45,18,-33],[-45,18,-33],[8,-13,50],[-8,-13,50]]:[[0,0,0],[-30,8,-24],[30,8,-24],[-60,16,-48],[60,16,-48],[0,-18,-36],[-90,24,-72],[90,24,-72],[0,26,-60]];for(let l=0;l<t;l++){const c=this._pickZako().clone();c.scale.setScalar(e.scale||5.2),s.add(c);const h=this.addTarget({obj:c,radius:14.5,hp:e.hp||26,score:400,kind:"fighter",canFire:!0,explodeScale:1.1});r.push({ship:c,target:h,offset:ut(...a[l%a.length])})}const o={group:s,members:r,age:0,dur:e.dur||26,mode:n,lateral:e.lateral??(this.rand()-.5)*70,vertical:e.vertical??(this.rand()-.5)*36,phase:this.rand()*10,dir:e.dir??(this.rand()<.5?-1:1)};return o.update=l=>{o.age+=l;const c=o.age;let h,u,f;if(n==="cross"){const v=He(c/15,0,1),m=o.dir*Ce(-235,235,v),d=178+Math.sin(v*Math.PI)*-32;if(h=this.playerPos.clone().addScaledVector(this.forward,d).addScaledVector(this.right,m).addScaledVector(this.up,o.vertical+Math.sin(c*.5+o.phase)*9),u=this.right.clone().multiplyScalar(o.dir).addScaledVector(this.forward,-.12).normalize(),f=o.dir*.32+Math.sin(c*.8+o.phase)*.12,c>15+1.5){for(const _ of r)_.target.alive&&(_.target.alive=!1);return s.visible=!1,!1}}else{const v=c%19,m=Math.floor(c/19);let d;if(v<9){const x=v/9;d=Ce(m===0?640:430,128,1-Math.pow(1-x,1.7))}else v<15?d=Ce(128,92,(v-9)/6):d=Ce(92,-190,(v-15)/4);c>o.dur&&(d+=(c-o.dur)*150);const _=Math.sin(c*.42+o.phase)*22,y=v>=15?o.dir*Ee(15,17.5,v)*85:0;if(h=this.playerPos.clone().addScaledVector(this.forward,d).addScaledVector(this.right,o.lateral+_+y).addScaledVector(this.up,o.vertical+Math.cos(c*.34+o.phase)*10),u=this.forward.clone().negate().addScaledVector(this.right,Math.cos(c*.42+o.phase)*.16).normalize(),f=He(-Math.cos(c*.42+o.phase)*.55,-.7,.7),c>o.dur+3.5){for(const x of r)x.target.alive&&(x.target.alive=!1);return s.visible=!1,!1}}s.position.clone(),o.snapped?s.position.lerp(h,Math.min(1,l*2.6)):(s.position.copy(h),o.snapped=!0);const p=s.position.clone().add(u);s.lookAt(p),s.rotateZ(f);for(const g of r)g.ship.position.copy(g.offset),g.ship.rotation.z=Math.sin(c*1.4+g.offset.x)*.22,g.ship.rotation.y=0;return!0},this.updaters.push(o.update),o}spawnDrones(t,e=[8]){const n=[];for(let s=0;s<t;s++){const r=this.droneTemplates[(s+this._zakoSeq)%3].clone();r.scale.setScalar(3.4),this.scene.add(r),(this.spawned||(this.spawned=[])).push(r);const a=this.addTarget({obj:r,radius:5.6,hp:20,score:300,kind:"drone",canFire:!0,explodeScale:.8}),o={ship:r,target:a,age:-s*.55,lat:(this.rand()-.5)*46,ver:(this.rand()-.5)*30,phase:this.rand()*10};o.update=l=>{if(!a.alive)return!1;if(o.age+=l,o.age<0)return r.visible=!1,!0;r.visible=!0,r.userData.destroyed=!1;const c=o.age%11/11,h=o.age<11?420:230;let u=c<.6?Ce(h,-40,c/.6):Ce(-40,230,(c-.6)/.4);o.age>40&&(u+=(o.age-40)*160),r.scale.setScalar(3.4*Math.min(1,o.age/1.2));const f=this.playerPos.clone().addScaledVector(this.forward,u).addScaledVector(this.right,o.lat+Math.sin(o.age*1.6+o.phase)*12).addScaledVector(this.up,o.ver+Math.cos(o.age*1.3+o.phase)*8);return o.snapped?r.position.lerp(f,Math.min(1,l*3)):(r.position.copy(f),o.snapped=!0),r.lookAt(this.playerPos),r.rotateZ(Math.sin(o.age*2.2+o.phase)*.7),o.age<43},n.push(o),this.updaters.push(o.update)}return n}spawnTunnelObstacles(t,e={}){for(const n of t){const r=(this.rand()<.5?-1:1)*(7+this.rand()*8),a=(this.rand()-.5)*16,o=new st;o.position.set(r,a,n);const l=6+this.rand()*4;z(o,l,l*.8,l*1.3,K(7633797,{metalness:.5,roughness:.45}),0,0,0),z(o,l+.4,1.1,l*1.3+.4,Mt(16742938,1.3),0,l*.28,0),z(o,l*.6,l*.5,1.2,K(3817287,{metalness:.5,roughness:.45}),0,0,l*.68),this.scene.add(o),(this.spawned||(this.spawned=[])).push(o);const c=this.addTarget({obj:o,radius:l*.85,hp:36,score:350,kind:"obstacle",explodeScale:1.2});c.collide={lat:r,ver:a,z:n,r:l*.75,hit:!1},this.colliders.push(c)}}spawnDebris(t){for(const e of t){const n=(this.rand()-.5)*26,s=(this.rand()-.5)*22,r=new Qt(new Ai(3.4+this.rand()*2.6,0),K(6975608,{roughness:.9}));r.position.set(n,s,e),r.rotation.set(this.rand()*3,this.rand()*3,0),this.scene.add(r),(this.spawned||(this.spawned=[])).push(r);const a=this.addTarget({obj:r,radius:5.4,hp:26,score:300,kind:"debris",explodeScale:1});a.collide={lat:n,ver:s,z:e,r:4.6,hit:!1},this.colliders.push(a);const o=(this.rand()-.5)*1.6;this.updaters.push(l=>a.alive?(r.rotation.x+=o*l,r.rotation.y+=o*.7*l,!0):!1)}}start(t=0,e=0){this.mode="playing",this.time=this.cutStartTime[t]+e,this.cutIndex=-1,this.score=0,this.hull=100,this.plasma=0,this.kills=0,this.shots=0,this.hits=0,this.crewScores=[0,0,0,0,0,0];for(const n of this.spawned||[])this.scene.remove(n);for(const n of this.bullets||[])n.mesh.visible=!1;this.spawned=[],this.targets=[],this.bullets=[],this.updaters=[],this.colliders=[],this.spawnQueue=[],this.shieldGensAlive=2,this.coreHp=900,this.coolingAlive=4,this.finaleStarted=!1,this.finaleDread.visible=!0,this._warpShocked=!1,this._speedSmooth=0,this._prevRailPos=null,this._resetVentVisual(),this._applyReveal(this.time),this._smoothLook=null,this._smoothLookDir=null,this._frameRight=null,this._shakeOff={x:0,y:0},this._wingSnap=!0,this._setupStaticTargets(),this._enterCut(this._uAtTime(this.time).cut,!0)}_setupStaticTargets(){this.mediumCarrierParts.forEach(({node:t,meta:e,scale:n})=>{t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:e.radius*n,hp:e.hp,score:e.score,kind:e.kind,canFire:e.canFire,explodeScale:e.explodeScale,cutGate:3,onDestroy:s=>{const r=this.targetPos(s);setTimeout(()=>this.explosion(r,e.explodeScale*.8,5593955),130)}})}),this.dreadTurretObjs.forEach(t=>{t.visible=!0,this.addTarget({obj:t,radius:44,hp:60,score:700,kind:"turret",canFire:!0,explodeScale:2.2,cutGate:4})}),this.shieldGenObjs.forEach(t=>{t.visible=!0,this.addTarget({obj:t,radius:96,hp:320,score:3e3,kind:"shieldGen",explodeScale:4.2,cutGate:4,hideOnDestroy:!1,onDestroy:()=>{var e,n,s,r;this.shieldGensAlive--,t.visible=!1,this.shieldGensAlive<=0&&(this.shieldBubble.visible=!1,this.bayBarrier.visible=!1,this.ventTarget&&(this.ventTarget.invulnerable=!1),this.explosion(In,6,16742938),(n=(e=this.hooks).onCue)==null||n.call(e,"slice_shield_down"),(r=(s=this.hooks).onBanner)==null||r.call(s,"VENT EXPOSED","通気口シールド消滅 — 格子を撃ち壊して突入せよ"),this.score+=2e3)}})}),this.shieldBubble.visible=!0,this.bayBarrier.visible=!0,this.ventTarget=this.addTarget({obj:this.ventGroup,fixedPos:In.clone(),radius:nn,hp:240,score:3e3,kind:"ventGrate",explodeScale:3.6,cutGate:4,hideOnDestroy:!1,invulnerable:this.shieldGensAlive>0,onDestroy:()=>this._breakVentGrate()});for(const t of this.parkedFighters)t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:8,hp:30,score:450,kind:"parked",explodeScale:1.3,cutGate:6});for(const t of this.fuelTanks)t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:8.5,hp:45,score:900,kind:"fuelTank",explodeScale:2.6,cutGate:6,onDestroy:()=>{this.shake=Math.max(this.shake,.5)}});this.innerDoor.broken=!1,this._doorRescue=!1;for(const{plate:t,home:e}of this.innerDoor.plates)t.visible=!0,t.position.copy(e),t.rotation.set(0,0,0);this.doorTarget=this.addTarget({obj:this.innerDoor.group,fixedPos:ut(0,0,Si),radius:30,hp:300,score:2500,kind:"innerDoor",explodeScale:3.4,cutGate:6,hideOnDestroy:!1,onDestroy:()=>this._breakInnerDoor()});for(const{unit:t}of this.factoryMovers)t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:8.5,hp:42,score:600,kind:"factoryUnit",explodeScale:1.4,cutGate:8});for(const t of this.robotArms)t.base.visible=!0,t.base.userData.destroyed=!1,this.addTarget({obj:t.base,radius:8,hp:75,score:800,kind:"robotArm",explodeScale:1.7,cutGate:8});for(const t of this.factoryNodes)t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:8,hp:55,score:1e3,kind:"factoryNode",explodeScale:2,cutGate:8});this.coolingUnits.forEach(t=>{t.visible=!0,t.userData.destroyed=!1,this.addTarget({obj:t,radius:10,hp:85,score:1200,kind:"cooling",explodeScale:1.8,cutGate:9,onDestroy:()=>{this.coolingAlive--}})}),this.coreTarget=this.addTarget({obj:this.coreGroup,fixedPos:we.clone(),radius:17,hp:900,score:1e4,kind:"core",explodeScale:4,cutGate:9,hideOnDestroy:!1,onDestroy:()=>{var t,e;this.coreHp=0,this.explosion(we,6,16765501),this.shake=Math.max(this.shake,1.2),(e=(t=this.hooks).sfx)==null||e.call(t,"explosion",3)}})}_breakInnerDoor(){var e,n,s,r,a,o;if(this.innerDoor.broken)return;this.innerDoor.broken=!0;const t=ut(0,0,Si);this.explosion(t,4.5,16765501),this.explosion(t.clone().add(ut(-18,12,4)),2.6,16742938),this.explosion(t.clone().add(ut(18,-12,4)),2.6,16742938),this.shake=Math.max(this.shake,.85),(n=(e=this.hooks).sfx)==null||n.call(e,"explosion",2.6),(r=(s=this.hooks).onCue)==null||r.call(s,"slice_hatch_down"),(o=(a=this.hooks).onBanner)==null||o.call(a,"HATCH BREACHED",this._doorRescue?"味方の集中砲火でハッチ破壊 — 工場へ進め":"内部ハッチ破壊 — 船内工場へ進め");for(const{plate:l,home:c}of this.innerDoor.plates){const h=ut(Math.sign(c.x)*(16+this.rand()*12),Math.sign(c.y)*(10+this.rand()*10),-26-this.rand()*18),u=ut((this.rand()-.5)*3.2,(this.rand()-.5)*3.2,(this.rand()-.5)*2);let f=0;this.updaters.push(p=>(f+=p,l.position.addScaledVector(h,p),l.rotation.x+=u.x*p,l.rotation.y+=u.y*p,l.rotation.z+=u.z*p,f>1.6?(l.visible=!1,!1):!0))}}_schedule(t,e){this.spawnQueue.push({at:t,fn:e,done:!1})}_enterCut(t,e=!1){var a,o,l,c,h,u;this.cutIndex=t;const n=$e[t];(o=(a=this.hooks).onBanner)==null||o.call(a,n.en,n.jp),(c=(l=this.hooks).onCue)==null||c.call(l,n.cue),(u=(h=this.hooks).onBgm)==null||u.call(h,n.bgm);const s=this.cutStartTime[t],r=(f,p)=>this._schedule(s+f,p);if(t===0&&(r(.25,()=>{var f,p;return(p=(f=this.hooks).sfx)==null?void 0:p.call(f,"catapultCharge")}),r(5.4,()=>{var f,p;return(p=(f=this.hooks).sfx)==null?void 0:p.call(f,"catapultLaunch")})),t===1&&r(10.5,()=>this.spawnFormation(6,{mode:"cross",vertical:16})),t===2&&(r(.5,()=>this.spawnFormation(7,{mode:"approach",dur:24})),r(6.5,()=>this.spawnFormation(6,{mode:"cross",vertical:-12}))),t===3&&(r(1.5,()=>this.spawnFormation(6,{mode:"cross",vertical:20})),r(9,()=>this.spawnFormation(6,{mode:"approach",dur:16,lateral:36,scale:3})),r(Ar-s+.4,()=>{var f,p,g,v,m,d;(p=(f=this.hooks).onCue)==null||p.call(f,"slice_warp"),(v=(g=this.hooks).sfx)==null||v.call(g,"warp"),(d=(m=this.hooks).onBanner)==null||d.call(m,"WARP SIGNATURE","大規模ワープ反応 — 巨大な何かが出現する")})),t===4&&(r(1,()=>this.spawnFormation(7,{mode:"approach",dur:22})),r(10,()=>this.spawnFormation(5,{mode:"cross",vertical:30}))),t===5&&(r(.5,()=>this.spawnFormation(5,{mode:"approach",dur:10,lateral:30,vertical:14})),this.shieldGensAlive>0&&r(.9,()=>{for(const f of this.targets.filter(p=>p.kind==="shieldGen"&&p.alive)){const p=this.targetPos(f);this.beam(p.clone().add(ut(-420,190,320)),p,3531007,2.2,.5),this.damageTarget(f,9999,!1)}})),t===6&&r(1.5,()=>this.spawnDrones(6,[6,7])),t===8&&(r(1,()=>this.spawnDrones(8,[8,9])),this.spawnTunnelObstacles([-2760,-2900],{factory:!0})),t===10&&(this.spawnDebris([-3400,-3500,-3580,-3660,-3730]),this.spawnTunnelObstacles([-3440,-3620])),t===11&&!this.finaleStarted&&(this.finaleStarted=!0,this._finaleExplosion()),e)for(const f of this.spawnQueue)!f.done&&f.at<=this.time+.01&&(f.done=!0,f.fn())}_finaleExplosion(){const t=this.finaleDread.position.clone();let e=0;const n=setInterval(()=>{var r,a;if(this.mode!=="playing"){clearInterval(n);return}const s=t.clone().add(ut((this.rand()-.5)*1900,(this.rand()-.5)*1900,(this.rand()-.5)*420));if(this.explosion(s,9+this.rand()*9,this.rand()<.4?16765501:16742938),e%3===0&&((a=(r=this.hooks).sfx)==null||a.call(r,"explosion",2.4)),++e>26){clearInterval(n),this.explosion(t,46,16773836),this.shake=Math.max(this.shake,.9),this.finaleDread.visible=!1;for(let o=0;o<40;o++){const l=new Qt(new Ai(2+this.rand()*7,0),K(5660006,{roughness:.8}));l.position.copy(t).add(ut((this.rand()-.5)*1700,(this.rand()-.5)*1700,(this.rand()-.5)*520)),l.userData.vel=ut((this.rand()-.5)*14,(this.rand()-.5)*14,(this.rand()-.5)*8),this.scene.add(l),(this.spawned||(this.spawned=[])).push(l),this.updaters.push(c=>(l.position.addScaledVector(l.userData.vel,c),l.rotation.x+=c*.4,l.rotation.y+=c*.3,this.mode==="playing"))}}},260)}resize(){const t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}_loop(t){this._raf=requestAnimationFrame(n=>this._loop(n));let e=Math.max(0,Math.min(.05,(t-this._last)/1e3));if(this._last=t,this.mode==="playing"){const n=Math.max(1,Math.round(this.speedMul));for(let s=0;s<n&&this.mode==="playing";s++)this._update(e*this.speedMul/n)}else this.mode==="attract"?(this._updateAttract(e),this._updateEffects(e),this._updateFleetBattle(e,!0)):this._updateEffects(e);this.renderer.render(this.scene,this.camera)}_updateAttract(t){const e=performance.now()/1e3;this._applyReveal(0,!0),this.faderSled.set(0),this._ventBroken&&this._resetVentVisual(),this.shieldBubble.visible=!0,this.bayBarrier.visible=!0,this.finaleDread.visible=!0,this._catapultClock+=t,this._updateDust(t,26,.22);const n=e*.07;this.rig.position.set(Math.sin(n)*2100,520+Math.sin(e*.11)*180,cn.z+Math.cos(n)*2100);const s=new ee().lookAt(this.rig.position,ut(cn.x,cn.y+20,cn.z),ut(0,1,0));this.rig.quaternion.setFromRotationMatrix(s),this.camera.rotation.set(0,0,0),this.playerPos=this.rig.position.clone(),this.forward=ut(0,0,-1),this.right=ut(1,0,0),this.up=ut(0,1,0),this._animateShips(t,e),this._updateSwarm(t,e,!0)}_animateShips(t,e){if(this.catapultGroup.visible){const r=this.playerPos?this.playerPos.z:300;for(const a of this.catapultCraft){const o=((this._catapultClock??e)/a.cycle+a.phase)%1,l=o*o*(.35+.65*o),c=Math.min(322,r+78-l*430),h=Math.max(0,(o-.62)/.38),u=a.laneX+Math.sign(a.laneX)*h*h*190,f=a.laneY+h*h*85*a.veer+Math.sin(o*9+a.phase*20)*.7;a.ship.position.set(u,f,c),a.ship.rotation.set(-h*.35*a.veer,Math.PI+Math.sign(a.laneX)*h*.55,Math.sign(a.laneX)*h*.8);const p=2.3*Math.min(1,o/.03)*(o>.96?Math.max(0,(1-o)/.04):1);a.ship.scale.setScalar(Math.max(.001,p)),a.flame.scale.set(1,.5+l*1.5,1),a.flame.material.opacity=.28+l*.4}}if(this.allyPatrolGroup.visible)for(const r of this.allyPatrol){const a=r.phase+e*r.speed,o=ut(r.center.x+Math.cos(a)*r.radius,r.center.y+Math.sin(a*1.7+r.phase)*42,r.center.z+Math.sin(a)*r.radius*.72),l=ut(r.center.x+Math.cos(a+.05*Math.sign(r.speed))*r.radius,o.y,r.center.z+Math.sin(a+.05*Math.sign(r.speed))*r.radius*.72);r.ship.position.copy(o),r.ship.lookAt(l),r.ship.rotateZ(r.tilt*Math.sign(r.speed))}for(const r of this.shieldGenObjs)r.visible&&r.traverse(a=>{a.name.includes("shieldRingA")&&(a.rotation.y+=t*.9),a.name.includes("shieldRingB")&&(a.rotation.y-=t*1.4)});const n=1+Math.sin(e*4.2)*.05;this.coreMesh.scale.setScalar(n);for(const{ring:r,speed:a,axis:o}of this.coreRings)o===0?r.rotation.z+=a*t:o===1?r.rotation.x+=a*t:r.rotation.y+=a*t;const s=this.mode==="attract"?1:this._warpFactor??1;if(this.shieldBubble.visible&&(this.shieldBubble.material.opacity=(.02+Math.sin(e*2.6)*.008)*s,this.shieldBubble.rotation.y+=t*.05),this.bayBarrier.visible&&this.bayBarrier.children.forEach((r,a)=>{r.material.opacity=(a===0?.13+Math.sin(e*5.2)*.05:.32+Math.sin(e*5.2+1)*.14)*s}),this._ventBroken||(this.ventFan.rotation.z-=t*this._fanSpeed),this.ventHeat&&(this.ventHeat.material.opacity=(.16+Math.sin(e*6.3)*.06)*s),this.interiorGroup.visible){for(const{unit:r,offset:a}of this.factoryMovers){const o=(a+e*13)%378;r.position.z=-2662-o;const l=Math.min(1,o/26,(378-o)/26);r.scale.setScalar(Math.max(.001,l))}for(const r of this.robotArms)r.shoulder.rotation.z=r.side*(.55+Math.sin(e*.7+r.phase)*.22),r.shoulder.rotation.y=Math.sin(e*.45+r.phase*1.3)*.5,r.elbow.rotation.z=-r.side*(1.15+Math.sin(e*.9+r.phase)*.3);for(const{unit:r,offset:a}of this.hangingHulls){const o=(a+e*9)%330;r.position.z=-2680-o;const l=Math.min(1,o/24,(330-o)/24);r.scale.setScalar(Math.max(.001,l)),r.rotation.z=Math.sin(e*.8+a)*.05}}}_update(t){var _t,Et,Vt,ie,j,ct;this.time+=t;const e=this.time;if(e>=Nr||this.hull<=0){this._finish();return}const{u:n,cut:s,local:r}=this._uAtTime(e);s!==this.cutIndex&&this._enterCut(s);for(const nt of this.spawnQueue)!nt.done&&nt.at<=e&&(nt.done=!0,nt.fn());this._applyReveal(e),!this._warpShocked&&this._warpFactor>.55&&e<zc+2&&(this._warpShocked=!0,this.shake=Math.max(this.shake,.55)),this._catapultSurge=s===0?Ee(.3,.65,r)*(1-Ee(.88,1,r)):0,this._catapultCharge=s===0?1-Ee(.25,.5,r):0,this._ventSurge=s===5?Ee(.32,.68,r)*(1-Ee(.86,1,r)):0,this._catapultClock+=t*(1+this._catapultSurge*1.7);const a=this.curve.getPointAt(n);if(this._prevRailPos&&t>0){const nt=a.distanceTo(this._prevRailPos)/t;this._speedSmooth=Ce(this._speedSmooth||nt,nt,1-Math.exp(-t*2.6))}this._prevRailPos=a.clone();const o=He((this._speedSmooth-16)/145,0,1);this._speedNorm=o,this._rush=He(o+this._catapultSurge*.72+this._ventSurge*.55,0,1);const l=this.curve.getPointAt(Math.min(1,n+.004)),c=l.clone().sub(a).normalize(),u=this.curve.getPointAt(Math.min(1,n+.012)).clone().sub(l).normalize(),f=new I().crossVectors(c,u).y,p=Ee(-1780,-2080,a.z)*(1-Ee(-3720,-3920,a.z)),g=Ce(95,26,p),v=He(f*g,-.38,.38);this.bank=Ce(this.bank||0,v,1-Math.exp(-t*2.1));const m=this.input;this.steerPos=this.steerPos||{x:0,y:0},this.steerPos.x=Ce(this.steerPos.x,m.steerX*10.5,Math.min(1,t*5)),this.steerPos.y=Ce(this.steerPos.y,m.steerY*6.5,Math.min(1,t*5));const d=ut(0,1,0),_=new I().crossVectors(c,d);this._frameRight?_.lengthSq()>.04&&(_.normalize(),_.dot(this._frameRight)<0&&_.negate(),this._frameRight.lerp(_,1-Math.exp(-t*3.5))):this._frameRight=_.lengthSq()>.01?_.clone().normalize():ut(1,0,0);const y=this._frameRight.clone().addScaledVector(c,-this._frameRight.dot(c));y.lengthSq()<.001&&y.set(1,0,0),y.normalize(),this._frameRight.copy(y);const x=new I().crossVectors(y,c).normalize();this.forward=c,this.right=y,this.up=x,this.playerPos=a.clone().addScaledVector(y,this.steerPos.x).addScaledVector(x,this.steerPos.y),this.rig.position.copy(this.playerPos);let C=a.clone().addScaledVector(c,120);const T=r*$e[s].dur,R=Kg(T,$e[s].dur,3.2),L=(nt,Q)=>{C.lerp(nt,Q*R)};if(s===3){const nt=He(r*4,0,3.999),Q=Math.floor(nt),wt=Is[Q].pos.clone().lerp(Is[Math.min(3,Q+1)].pos,Ee(.55,1,nt-Q));L(wt,.34)}s===1&&L(ut(-200,25,-950),.1);const M=Ee(Ar-1.5,Ar+2.5,e)*(1-Ee(66,70,e));M>0&&C.lerp(cn,M*.22),s===4&&L(cn,.55),s===5&&L(In,.55),s===7&&L(ut(0,0,Si),.55),s===9&&L(we,.7),s===11&&L(this.finaleDread.position,.55);const S=C.sub(this.playerPos).normalize();this._smoothLookDir||(this._smoothLookDir=S.clone()),this._smoothLookDir.lerp(S,1-Math.exp(-t*3)).normalize(),this._smoothLook=this.playerPos.clone().addScaledVector(this._smoothLookDir,160);const A=new ee().lookAt(this.playerPos,this._smoothLook,x);this.rig.quaternion.setFromRotationMatrix(A),this.rig.rotateZ(this.bank+this.steerPos.x*-.012),this.rig.updateMatrixWorld(!0),this.shake=Math.max(0,this.shake-t*1.8);const N=Math.max(o*.13,this._catapultSurge*.42+this._catapultCharge*.1,this._ventSurge*.3,s===10?R*.22:0),D=Math.max(this.shake,N);this._shakeOff=this._shakeOff||{x:0,y:0};const B=1-Math.exp(-t*18);this._shakeOff.x=Ce(this._shakeOff.x,(this.rand()-.5)*D*.035,B),this._shakeOff.y=Ce(this._shakeOff.y,(this.rand()-.5)*D*.035,B),this.camera.rotation.set(this.input.aimPitch+this._shakeOff.y,-this.input.aimYaw+this._shakeOff.x,0,"YXZ");const q=64+o*13+this._catapultSurge*8+this._ventSurge*6+(s===10?R*4:0);this.camera.fov=Ce(this.camera.fov,Math.min(86,q),1-Math.exp(-t*2.8)),this.camera.updateProjectionMatrix(),this._updateDust(t,this._speedSmooth,this._rush),this.stars.material.size=1.7+this._rush*1.5,(Et=(_t=this.hooks).onWind)==null||Et.call(_t,this._rush,p);const k=s===0?Ee(.64,.9,r):1;if(this.sled.position.set(0,-k*4.5,k*11),this.sled.rotation.x=k*.35,this.faderSled.set(1-k),s===0||s===1){const nt=e*(3+this._catapultCharge*5+this._catapultSurge*26),Q=new Xt;for(let wt=0;wt<28;wt++){const Bt=Math.pow(.5+.5*Math.sin(wt*.85-nt),3),zt=.12+Bt*(.55+this._catapultSurge*1.5);Q.setRGB(zt*.35,zt*.95,zt*1.25),this._catapultSurge>.4&&Q.lerp(new Xt(1.6,1.05,.25),this._catapultSurge*Bt*.7),this.chaseLights.setColorAt(wt,Q),this.chaseLights.setColorAt(wt+28,Q)}this.chaseLights.instanceColor&&(this.chaseLights.instanceColor.needsUpdate=!0)}this.playerShip.visible=!1;for(const nt of this.engineFlames)nt.visible=!1;this.interiorLight.position.copy(this.playerPos).addScaledVector(c,60);const J=1-Ee(-120,-420,a.z);this.interiorLight.intensity=250*Math.max(J,p);const W=this.playerPos.distanceTo(we);this.coreLight.intensity=(520+Math.sin(e*5)*110)*Ee(900,420,W);const dt=Ce(1,.42,p);if(this.wingmen.forEach((nt,Q)=>{const wt=nt.userData.offset,Bt=this.playerPos.clone().addScaledVector(y,wt.x*dt).addScaledVector(x,wt.y*dt).addScaledVector(c,wt.z*Ce(1,.7,p));Bt.y+=Math.sin(e*1.3+Q*1.7)*1.6,this._wingSnap?nt.position.copy(Bt):nt.position.lerp(Bt,Math.min(1,t*3.2)),nt.lookAt(nt.position.clone().add(c)),nt.rotateZ(this.bank*.8+Math.sin(e+Q)*.08)}),this._wingSnap=!1,(Vt=this.doorTarget)!=null&&Vt.alive&&s>=6&&s<=7){const nt=1-this.doorTarget.hp/this.doorTarget.maxHp;if(nt>0&&(this.innerDoor.group.position.x=(this.rand()-.5)*nt*1.6,this.innerDoor.group.position.y=(this.rand()-.5)*nt*1.6,this.rand()<nt*.5&&this.explosion(ut((this.rand()-.5)*44,(this.rand()-.5)*40,Si+5),.9,16752701)),s===7&&r>.36){if(this._doorRescue=!0,this.rand()<.85){const Q=this.playerPos.clone().add(ut((this.rand()-.5)*36,6+this.rand()*10,-14)),wt=ut((this.rand()-.5)*46,(this.rand()-.5)*42,Si+4);this.beam(Q,wt,16758830,.34,.11)}this.damageTarget(this.doorTarget,(r>.52?900:150)*t,!1)}}if(s===8&&this.rand()<.55){const nt=this.robotArms[Math.floor(this.rand()*this.robotArms.length)];if(nt.base.visible){const Q=nt.tip.getWorldPosition(new I);this.explosion(Q,.4,10217727)}}if((ie=this.ventTarget)!=null&&ie.alive&&s===5&&r>.3&&!this.ventTarget.invulnerable){if(this.rand()<.85){const nt=this.playerPos.clone().add(ut((this.rand()-.5)*40,8+this.rand()*12,-16)),Q=In.clone().add(ut((this.rand()-.5)*56,(this.rand()-.5)*56,4));this.beam(nt,Q,16758830,.36,.11)}this.damageTarget(this.ventTarget,(r>.5?950:180)*t,!1)}if((s===4||s===5)&&this._warpFactor>.9&&this.rand()<.5){const nt=this.rand()*Math.PI*2,Q=this.rand()*nn*.9;this.explosion(ut(Math.cos(nt)*Q,Math.sin(nt)*Q,In.z+8),.55,16742938)}if(s===9&&this.coreTarget.alive){const Q=e%6.5/6.5,wt=.38+(4-this.coolingAlive)*.13,Bt=Q<wt;this.coreTarget.invulnerable=!Bt,this.coreMesh.material=Mt(Bt?16738842:9058836,Bt?2.2:.8),this.coreHp=Math.max(0,this.coreTarget.hp),r>.86&&this.coreTarget.alive&&this.damageTarget(this.coreTarget,400*t,!1)}if(this.updaters=(this.updaters||[]).filter(nt=>nt(t)!==!1),this._updateFleetBattle(t,!0),this._updateSwarm(t,e,!0),this._updateEnemyFire(t,s),this._updateBullets(t),this._updateShooting(t),this._updateAiGunners(t),this._updateCollisions(),this._animateShips(t,e),this._updateEffects(t),s===10&&this.rand()<.75){const nt=this.playerPos.clone().addScaledVector(c,-46).add(ut((this.rand()-.5)*26,(this.rand()-.5)*26,0));this.explosion(nt,2.6,16734746)}(ct=(j=this.hooks).onHud)==null||ct.call(j,this._hudState(s))}_hudState(t){var n,s,r,a;let e=null;if(t===4)e={name:"MOTHERSHIP // 通気口シールド発生器",frac:this.targets.filter(c=>c.kind==="shieldGen").reduce((c,h)=>c+Math.max(0,h.hp),0)/(320*2),parts:`SHIELD GEN: ${this.shieldGensAlive} / 2 — 通気口を守る発生器を壊せ`};else if(t===5)e={name:"VENT GRATE // 通気口の格子",frac:Math.max(0,((n=this.ventTarget)==null?void 0:n.hp)??0)/240,parts:this._ventBroken?"VENT BREACHED! ダクトへ突入":(s=this.ventTarget)!=null&&s.invulnerable?"シールドが格子を守っている":"格子を撃ち壊して突入せよ"};else if(t===7)e={name:"INNER HATCH // 内部ハッチ",frac:Math.max(0,this.doorTarget.hp)/this.doorTarget.maxHp,parts:this.innerDoor.broken?"HATCH BREACHED!":"撃って破壊せよ"};else if(t===8){const o=this.targets.filter(l=>["factoryUnit","robotArm","factoryNode"].includes(l.kind));e={name:"FACTORY DECK // 船内工場",frac:o.filter(l=>l.alive).length/Math.max(1,o.length),parts:`生産設備: ${o.filter(l=>l.alive).length} / ${o.length}`}}else if(t===9)e={name:"ENERGY CORE // 弱点コア",frac:Math.max(0,this.coreTarget.hp)/900,parts:this.coreTarget.invulnerable?"CORE SHIELDED — 冷却装置を撃て":"CORE EXPOSED!"};else if(t===3){const o=this.targets.filter(l=>l.cutGate===3);e={name:"CARRIER FLEET // 中型敵母艦艦隊",frac:o.filter(l=>l.alive).length/Math.max(1,o.length),parts:`破壊可能部位: ${o.filter(l=>l.alive).length} / ${o.length} — 艦隊を通り抜けろ`}}return{cut:$e[t],timeLeft:Math.max(0,Nr-this.time),score:this.score,hull:Math.max(0,Math.round(this.hull)),plasma:this.plasma,boss:e,crewScores:this.crewScores,aimYaw:this.input.aimYaw,aimPitch:this.input.aimPitch,steerX:((r=this.steerPos)==null?void 0:r.x)/10.5||0,steerY:((a=this.steerPos)==null?void 0:a.y)/6.5||0,bank:this.bank||0,speed:Math.round(this._speedSmooth||0),speedNorm:this._speedNorm||0,rush:this._rush||0}}_updateFleetBattle(t,e){const n=performance.now()/1e3;for(const f of this.bgShips)f.obj.position.y=f.basePos.y+Math.sin(n*.14+f.phase)*7,f.obj.rotation.z+=Math.sin(n*.05+f.phase)*t*.004;if(!e||(this._enemyDensity??1)<.2||(this.fleetTimer-=t,this.fleetTimer>0))return;this.fleetTimer=.24+this.rand()*.5;const s=this.bgShips.filter(f=>f.side==="ally"&&f.obj.visible&&f.obj!==this.allyReturn),r=this.bgShips.filter(f=>f.side==="enemy"&&f.obj.visible),a=this.rand()<.5,o=(a?s:r)[Math.floor(this.rand()*(a?s:r).length)],l=(a?r:s)[Math.floor(this.rand()*(a?r:s).length)];if(!o||!l)return;const c=o.obj.position.clone().add(ut((this.rand()-.5)*90,(this.rand()-.5)*60,(this.rand()-.5)*90)),h=l.obj.position.clone().add(ut((this.rand()-.5)*120,(this.rand()-.5)*90,(this.rand()-.5)*80));this.beam(c,h,a?3531007:16734762,1.35,.4),this.rand()<.72&&setTimeout(()=>this.explosion(h,2.6+this.rand()*2.2,16752701),90);const u=r[2];u&&u.tilt<.5&&(u.tilt+=.0016,u.obj.rotation.z=-.2-u.tilt,u.obj.position.y-=.05,this.rand()<.3&&this.explosion(u.obj.position.clone().add(ut((this.rand()-.5)*80,(this.rand()-.5)*80,0)),2.2,16742938))}_aimDirection(){const t=ut(0,0,-1);return t.applyEuler(new Ye(this.input.aimPitch,-this.input.aimYaw,0,"YXZ")),t.applyQuaternion(this.rig.quaternion),t.normalize()}_gunWorldPos(){return this.gunSide*=-1,this.rig.localToWorld(ut(this.gunSide*1.5,-2.7,-8))}_rayHit(t,e,n=1400){let s=null,r=n;const a=new I;for(const o of this.targets){if(!o.alive||o.invulnerable||o.cutGate!==void 0&&this.cutIndex<o.cutGate)continue;this.targetPos(o,a);const l=a.clone().sub(t),c=l.dot(e);if(c<4||c>r)continue;l.addScaledVector(e,-c).length()<o.radius+1.6&&(s=o,r=c)}return s?{target:s,dist:r}:null}_updateShooting(t){var n,s;if(this.autoplay){const r=new I;let a=null,o=1e18;const l=c=>["shieldGen","ventGrate","innerDoor","core"].includes(c)?0:["cooling","factoryNode","fuelTank"].includes(c)?1:c==="turret"?2:3;for(const c of this.targets){if(!c.alive||c.invulnerable||c.cutGate!==void 0&&this.cutIndex<c.cutGate||c.kind==="bullet")continue;this.targetPos(c,r);const h=r.distanceTo(this.playerPos);if(h>(l(c.kind)===0?1500:900))continue;const u=r.clone().sub(this.playerPos).normalize().dot(this.forward),f=l(c.kind)*1e4+h;u>(l(c.kind)===0?.35:.72)&&f<o&&(o=f,a=c)}if(a){this.targetPos(a,r);const c=this.rig.worldToLocal(r.clone());this.input.aimYaw=He(Math.atan2(c.x,-c.z),-.62,.62),this.input.aimPitch=He(Math.atan2(c.y,Math.hypot(c.x,c.z)),-.45,.45),this.input.firing=!0}else this.input.firing=!1;this.input.steerX=Math.sin(this.time*.7)*.5,this.input.steerY=Math.cos(this.time*.55)*.4}if(this.input.plasmaHeld?(this.plasma=He(this.plasma+t/1.15,0,1),this.plasmaCharging=!0):this.plasmaCharging&&(this.plasmaCharging=!1,this.plasma>.25&&this._firePlasma(this.plasma),this.plasma=0),this.fireTimer-=t,this.input.firing&&this.fireTimer<=0){this.fireTimer=.115,this.shots++;const r=this.playerPos.clone(),a=this._aimDirection(),o=this._rayHit(r,a),l=this._gunWorldPos();if(o){this.hits++;const c=r.clone().addScaledVector(a,o.dist);this.beam(l,c,3531007,.3,.1),this.damageTarget(o.target,13,!0)}else this.beam(l,r.clone().addScaledVector(a,520),3531007,.26,.09);(s=(n=this.hooks).sfx)==null||s.call(n,"laser")}}_firePlasma(t){var o,l;const e=this.playerPos.clone(),n=this._aimDirection(),s=this._rayHit(e,n),r=s?e.clone().addScaledVector(n,s.dist):e.clone().addScaledVector(n,380);this.beam(this._gunWorldPos(),r,10217727,1.5+t*2.2,.3),this.explosion(r,2.2+t*3,10217727),this.shake=Math.max(this.shake,.35),(l=(o=this.hooks).sfx)==null||l.call(o,"plasma");const a=new I;for(const c of[...this.targets])c.alive&&(this.targetPos(c,a),a.distanceTo(r)<30+t*26&&this.damageTarget(c,90+t*170,!0))}_updateAiGunners(t){if(this.aiTimer=(this.aiTimer||0)-t,this.aiTimer>0)return;this.aiTimer=.55+this.rand()*.7;const e=this.targets.filter(o=>o.alive&&(o.cutGate===void 0||this.cutIndex>=o.cutGate)&&["fighter","drone","turret","parked","factoryUnit","aaTurret","defenseCannon","missilePod","sensorTower","fuelTank"].includes(o.kind));if(!e.length)return;const n=e[Math.floor(this.rand()*e.length)],s=this.targetPos(n);if(s.distanceTo(this.playerPos)>700)return;const r=1+Math.floor(this.rand()*5),a=this.rig.localToWorld(ut((this.rand()-.5)*3.4,-2.4,-8));if(this.rand()<.38){this.beam(a,s,[16758830,3468169,16735324,6333946,14285131][r-1],.24,.1);const o=this.score;this.damageTarget(n,9,!1),this.crewScores[r]+=Math.max(0,this.score-o)}else{const o=s.clone().add(ut((this.rand()-.5)*46,(this.rand()-.5)*36,(this.rand()-.5)*30));this.beam(a,o,10475775,.2,.09)}}_updateEnemyFire(t,e){const n=new I;for(const s of this.targets){if(!s.alive||!s.canFire||s.cutGate!==void 0&&e<s.cutGate||(s.fireTimer-=t,s.fireTimer>0))continue;s.fireTimer=2.4+this.rand()*2.6,this.targetPos(s,n);const r=n.distanceTo(this.playerPos);if(r>640||r<26||n.clone().sub(this.playerPos).normalize().dot(this.forward)<.25)continue;const o=this.playerPos.clone().addScaledVector(this.forward,r*.32).add(ut((this.rand()-.5)*17,(this.rand()-.5)*13,(this.rand()-.5)*10)),l=this.bulletPool.find(u=>!u.visible);if(!l)continue;l.position.copy(n),l.visible=!0;const c=o.sub(n).normalize().multiplyScalar(105),h={mesh:l,vel:c,life:7,target:null};h.target=this.addTarget({obj:l,radius:3.4,hp:1,score:100,kind:"bullet",explodeScale:.5,onDestroy:()=>{l.visible=!1,h.life=0}}),this.bullets.push(h)}}_updateBullets(t){for(const e of this.bullets)if(!(e.life<=0)){if(e.life-=t,e.mesh.position.addScaledVector(e.vel,t),e.life<=0){e.mesh.visible=!1,e.target&&(e.target.alive=!1);continue}e.mesh.position.distanceTo(this.playerPos)<4.6&&(e.life=0,e.mesh.visible=!1,e.target&&(e.target.alive=!1),this._damagePlayer(4.5))}this.bullets=this.bullets.filter(e=>e.life>0)}_damagePlayer(t){var n,s,r,a,o,l;if(this.mode!=="playing")return;typeof location>"u"||new URLSearchParams(location.search).get("god")!=="0"||(this.hull-=t),this.shake=Math.max(this.shake,.65),(s=(n=this.hooks).sfx)==null||s.call(n,"damage"),(a=(r=this.hooks).onDamage)==null||a.call(r),this.hull<=25&&!this._hullWarned&&(this._hullWarned=!0,(l=(o=this.hooks).onCue)==null||l.call(o,"hull_critical"))}_updateCollisions(){var t,e;for(const n of this.colliders||[]){if(!n.alive||!n.collide||n.collide.hit)continue;const s=n.collide;if(Math.abs(this.playerPos.z-s.z)<7){const r=this.playerPos.x-s.lat,a=this.playerPos.y-s.ver;Math.hypot(r,a)<s.r&&(s.hit=!0,this._damagePlayer(9),this.explosion(this.playerPos.clone().addScaledVector(this.forward,14),1.6,16742938),(e=(t=this.hooks).onBanner)==null||e.call(t,"COLLISION!","障害物に接触 — 操舵で回避せよ"))}}}_finish(){var n,s;if(this.mode==="done")return;this.mode="done";const t=this.hull>0,e=t?Math.round(this.hull)*60:0;this.score+=e,this.crewScores[0]+=e,(s=(n=this.hooks).onFinish)==null||s.call(n,{cleared:t,score:this.score,hull:Math.max(0,Math.round(this.hull)),time:Math.min(Nr,this.time),kills:this.kills,accuracy:this.shots?Math.round(this.hits/this.shots*100):0,crewScores:this.crewScores,hullBonus:e})}skipToCut(t,e=0){const n=this.mode==="playing";return this.start(t,e),n}}const Lt=i=>document.getElementById(i),ms=(i,t,e)=>Math.max(t,Math.min(e,i)),ts=new URLSearchParams(location.search),Te=new Hh(i=>n_(i)),sn=new Ng;let Xs=!0,Zn=!0,Jn=!0,kc=null;function ll(i,t){i==="GYRO OFF"&&(Lt("event-banner-title").textContent=i,Lt("event-banner-sub").textContent=t||"",Lt("event-banner").classList.remove("hidden"),clearTimeout(kc),kc=setTimeout(()=>Lt("event-banner").classList.add("hidden"),3400))}let Gc=null;function n_(i){i&&(Lt("comms-speaker").textContent=i.speaker,Lt("comms-en").textContent=i.en,Lt("comms-jp").textContent=i.jp,Lt("comms-bar").classList.remove("hidden"),clearTimeout(Gc),Gc=setTimeout(()=>Lt("comms-bar").classList.add("hidden"),4600))}const ja=[];function i_(){}const $t=new e_(Lt("gl-canvas"),{onBanner:ll,onCue:i=>Te.speakCue(i),onBgm:i=>Te.setBgmMode(i),onPopup:i_,onDamage:()=>{const i=Lt("damage-flash");i.style.opacity="1",setTimeout(()=>{i.style.opacity="0"},90)},sfx:(i,t)=>{i==="laser"?Te.playLaser(1,!1):i==="plasma"?Te.playLaser(1,!0):i==="hit"?Te.playHit(!1):i==="explosion"?Te.playExplosion(t||1):i==="damage"?Te.playDamage():i==="catapultCharge"?Te.playCatapultCharge():i==="catapultLaunch"?Te.playCatapultLaunch():i==="warp"&&Te.playWarp()},onWind:(i,t)=>Te.setWind(i,t),onHud:r_,onFinish:h_});window.__sd6={game:$t,CUTS:$e,TOTAL_TIME:Nr};for(const i of["gesturestart","gesturechange","gestureend"])document.addEventListener(i,t=>t.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>{i.touches.length>1&&i.preventDefault()},{passive:!1});document.addEventListener("dblclick",i=>i.preventDefault(),{passive:!1});let Vc=0;document.addEventListener("touchend",i=>{if($t.mode!=="playing")return;const t=performance.now();t-Vc<320&&i.preventDefault(),Vc=t},{passive:!1});const s_=Lt("hud-crew-strip");s_.innerHTML=Ho.map((i,t)=>`
  <div class="crew-chip ${t===0?"is-pilot-chip":""}" style="--seat:${i.color}">
    <span class="crew-label">${t===0?"★":""}${i.label}</span>
    <span class="crew-score" id="crew-score-${t}">0</span>
  </div>`).join("");function Ih(i){const t=Math.floor(i/60),e=Math.floor(i%60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}let Ns=null;function r_(i){Ns=i,Lt("hud-phase-en").textContent=i.cut.en,Lt("hud-phase-jp").textContent=i.cut.jp,Lt("hud-timer").textContent=Ih(i.timeLeft),Lt("hud-team-score").textContent=String(i.score).padStart(6,"0"),Lt("hud-hull-pct").textContent=`${i.hull}%`;const t=Lt("hud-hull-fill");t.style.width=`${i.hull}%`,t.style.background=i.hull>50?"":i.hull>25?"#EEC448":"#FF705D",Lt("plasma-pct-label").textContent=`${Math.round(i.plasma*100)}%`,Lt("btn-plasma-fire").classList.toggle("charged",i.plasma>.25),i.crewScores.forEach((s,r)=>{const a=Lt(`crew-score-${r}`);a&&(a.textContent=s.toLocaleString())});const e=Lt("boss-hud");i.boss?(e.classList.remove("hidden"),Lt("boss-name").textContent=i.boss.name,Lt("boss-parts").textContent=i.boss.parts,Lt("boss-bar-fill").style.width=`${Math.max(0,i.boss.frac*100)}%`):e.classList.add("hidden"),Lt("gyro-angle-readout").textContent=`${Math.round(i.aimYaw*180/Math.PI)}° / ${Math.round(i.aimPitch*180/Math.PI)}°`;const n=Lt("helm-dot");n&&(n.style.left=`${50+i.steerX*42}%`,n.style.top=`${50-i.steerY*42}%`)}const Pi=Lt("hud-canvas"),re=Pi.getContext("2d");function a_(){Pi.width=innerWidth*devicePixelRatio,Pi.height=innerHeight*devicePixelRatio,Pi.style.width=`${innerWidth}px`,Pi.style.height=`${innerHeight}px`}const o_=Ho.slice(1).map((i,t)=>({color:i.color,phase:t*1.37,x:0,y:0})),l_=Array.from({length:96},(i,t)=>({angle:t/96*Math.PI*2+Math.sin(t*12.9898)*.09,seed:Math.sin(t*78.233)*43758.5453%1,width:1+t%3*.7}));function c_(i,t,e,n){if(e<.07)return;const s=i/2,r=t/2,a=Math.hypot(s,r);re.lineCap="round";for(const o of l_){const l=((o.seed+n*(.14+e*.85))%1+1)%1,c=(.36+l*.62)*a,h=(.035+e*.13)*a*(.4+l),u=e*Math.sin(l*Math.PI)*.36;if(u<.02)continue;const f=Math.cos(o.angle),p=Math.sin(o.angle)*(t/i)*1.35,g=Math.hypot(f,p)||1;re.strokeStyle=`rgba(165,224,255,${u.toFixed(3)})`,re.lineWidth=o.width*devicePixelRatio,re.beginPath(),re.moveTo(s+f/g*c,r+p/g*c),re.lineTo(s+f/g*(c+h),r+p/g*(c+h)),re.stroke()}}function Dh(){requestAnimationFrame(Dh);const i=Pi.width,t=Pi.height;if(re.clearRect(0,0,i,t),$t.mode!=="playing"||!Ns)return;const e=devicePixelRatio;c_(i,t,Ns.rush||0,performance.now()/1e3);const n=$t.camera.fov*Math.PI/180,s=2*Math.atan(Math.tan(n/2)*$t.camera.aspect),r=i/2+Math.tan(Ns.aimYaw)/Math.tan(s/2)*(i/2),a=t/2-Math.tan(Ns.aimPitch)/Math.tan(n/2)*(t/2);Hc(r,a,26*e,"#85D5E9","");const o=performance.now()/1e3;o_.forEach((c,h)=>{const u=r+Math.sin(o*.9+c.phase)*i*.16,f=a+Math.cos(o*.7+c.phase*1.3)*t*.13;c.x+=(u-c.x)*.06,c.y+=(f-c.y)*.06,c.x&&Hc(c.x,c.y,12*e,c.color,"",!0)});const l=performance.now();for(let c=ja.length-1;c>=0;c--){const h=ja[c],u=(l-h.born)/1e3;if(u>1.15){ja.splice(c,1);continue}re.globalAlpha=1-u/1.15,re.fillStyle=h.color,re.font=`700 ${17*e}px Orbitron, sans-serif`,re.textAlign="center",re.fillText(h.text,h.x*e,(h.y-u*44)*e)}re.globalAlpha=1}function Hc(i,t,e,n,s,r=!1){re.strokeStyle=n,re.lineWidth=(r?1.4:2.2)*devicePixelRatio,re.beginPath(),re.arc(i,t,e,0,Math.PI*2),re.stroke();const a=e*.45,o=e*1.35;re.beginPath(),re.moveTo(i-o,t),re.lineTo(i-a,t),re.moveTo(i+a,t),re.lineTo(i+o,t),re.moveTo(i,t-o),re.lineTo(i,t-a),re.moveTo(i,t+a),re.lineTo(i,t+o),re.stroke(),re.fillStyle=n,re.font=`700 ${10*devicePixelRatio}px Orbitron, sans-serif`,re.textAlign="center",re.fillText(s,i,t+e+13*devicePixelRatio)}requestAnimationFrame(Dh);function sa(i){Lt("lobby-screen").classList.toggle("hidden",i!=="lobby"),Lt("game-hud").classList.toggle("hidden",i!=="game"),Lt("result-screen").classList.toggle("hidden",i!=="result"),Lt("cockpit-frame").classList.toggle("hidden",i!=="game")}async function cl(i=0,t=0){if(Te.unlock(),Te.setBgmEnabled(Zn),Te.setVoiceEnabled(Jn),Xs&&sn.supported){const e=await sn.enable();e.ok||ll("GYRO OFF",e.reason)}sa("game"),$t.start(i,t)}function h_(i){Te.setBgmMode(i.cleared?"victory":"lobby"),Lt("result-title").textContent=i.cleared?"MISSION ACCOMPLISHED":"MISSION FAILED",Lt("result-subtitle").textContent=i.cleared?`敵ドレッドノートを撃破！ 船体ボーナス +${i.hullBonus.toLocaleString()}`:"機体が限界に達しました。緊急離脱します。",Lt("res-team-score").textContent=i.score.toLocaleString(),Lt("res-hull").textContent=`${i.hull}%`,Lt("res-time").textContent=Ih(i.time);const t=(Lt("input-callsign").value||"DRAGOON-1").toUpperCase(),e=Ho.map((n,s)=>({label:n.label,name:s===0?t:`${n.callsign} (AI)`,score:i.crewScores[s],color:n.color,pilot:s===0})).sort((n,s)=>s.score-n.score);Lt("ranking-body").innerHTML=e.map((n,s)=>`
    <tr>
      <td>${s+1}</td>
      <td style="color:${n.color}">${n.pilot?"★ ":""}${n.label} ${n.name}</td>
      <td>${n.score.toLocaleString()}</td>
      <td>${n.pilot?i.kills:"-"}</td>
      <td>${n.pilot?i.accuracy+"%":"-"}</td>
      <td>-</td><td>-</td>
    </tr>`).join(""),setTimeout(()=>sa("result"),900)}Lt("btn-start-mission").addEventListener("click",()=>cl());Lt("btn-retry").addEventListener("click",()=>cl());Lt("btn-back-lobby").addEventListener("click",()=>{$t.mode="attract",Te.setWind(0),Te.setBgmMode("lobby"),sa("lobby")});function Oi(){Lt("btn-lobby-gyro").textContent=`ジャイロ: ${Xs?"発進時ON":"OFF"}`,Lt("btn-lobby-bgm").textContent=`BGM: ${Zn?"ON":"OFF"}`,Lt("btn-lobby-voice").textContent=`英語音声: ${Jn?"ON":"OFF"}`,Lt("btn-hud-gyro").classList.toggle("off",!sn.enabled),Lt("btn-hud-bgm").classList.toggle("off",!Zn),Lt("btn-hud-voice").classList.toggle("off",!Jn)}Lt("btn-lobby-gyro").addEventListener("click",()=>{Xs=!Xs,Oi()});Lt("btn-lobby-bgm").addEventListener("click",()=>{Zn=!Zn,Te.unlock(),Te.setBgmEnabled(Zn),Oi()});Lt("btn-lobby-voice").addEventListener("click",()=>{Jn=!Jn,Te.setVoiceEnabled(Jn),Oi()});Lt("btn-hud-gyro").addEventListener("click",async()=>{if(sn.enabled)sn.disable();else{const i=await sn.enable();i.ok||ll("GYRO OFF",i.reason)}Oi()});Lt("btn-hud-recenter").addEventListener("click",()=>sn.recenter());Lt("btn-hud-bgm").addEventListener("click",()=>{Zn=!Zn,Te.setBgmEnabled(Zn),Oi()});Lt("btn-hud-voice").addEventListener("click",()=>{Jn=!Jn,Te.setVoiceEnabled(Jn),Oi()});Oi();const hn=new Set,zs=new Set;let ra=!1,Yr=!1;addEventListener("keydown",i=>{hn.add(i.code),i.code==="Space"&&($t.input.firing=!0,i.preventDefault()),i.code==="KeyF"&&($t.input.plasmaHeld=!0),i.code==="KeyC"&&sn.recenter()});addEventListener("keyup",i=>{hn.delete(i.code),i.code==="Space"&&($t.input.firing=ra||zs.size>0),i.code==="KeyF"&&($t.input.plasmaHeld=Yr)});let Fr=null;addEventListener("mousemove",i=>{if($t.mode!=="playing"||sn.enabled)return;const t=(i.clientX/innerWidth-.5)*2,e=(i.clientY/innerHeight-.5)*2;Fr={yaw:t*(Vr*.62)*Math.PI/180,pitch:-e*(Hr*.72)*Math.PI/180}});Lt("gl-canvas").addEventListener("mousedown",i=>{$t.mode==="playing"&&(i.button===2?$t.input.plasmaHeld=!0:(ra=!0,$t.input.firing=!0))});addEventListener("mouseup",i=>{i.button===2?$t.input.plasmaHeld=Yr:(ra=!1,!hn.has("Space")&&zs.size===0&&($t.input.firing=!1))});addEventListener("contextmenu",i=>i.preventDefault());const Wc=(i,t)=>ms(i*180/Math.PI,-t,t)*Math.PI/180;let jr=null,Or=null;Lt("gl-canvas").addEventListener("pointerdown",i=>{$t.mode!=="playing"||i.pointerType==="mouse"||(jr=i.pointerId,Or={x:i.clientX,y:i.clientY})});addEventListener("pointermove",i=>{if(i.pointerId!==jr||sn.enabled)return;const t=i.clientX-Or.x,e=i.clientY-Or.y;Or={x:i.clientX,y:i.clientY},$t.input.aimYaw=Wc($t.input.aimYaw+t*.0032,Vr),$t.input.aimPitch=Wc($t.input.aimPitch-e*.0032,Hr)});addEventListener("pointerup",i=>{i.pointerId===jr&&(jr=null)});function Uh(i,t,e){const n=r=>{r.preventDefault(),i.classList.add("active"),t()},s=r=>{r.preventDefault(),i.classList.remove("active"),e()};i.addEventListener("pointerdown",n),i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s),i.addEventListener("pointerleave",s)}for(const i of["btn-fire-left","btn-fire-right"])Uh(Lt(i),()=>{zs.add(i),$t.input.firing=!0},()=>{zs.delete(i),zs.size===0&&!ra&&!hn.has("Space")&&($t.input.firing=!1)});Uh(Lt("btn-plasma-fire"),()=>{Yr=!0,$t.input.plasmaHeld=!0},()=>{Yr=!1,hn.has("KeyF")||($t.input.plasmaHeld=!1)});const Nh=Lt("pilot-stick-pad"),$r=Lt("pilot-stick-knob");let Zr=null,Jr={x:0,y:0};function Fh(i){const t=Nh.getBoundingClientRect(),e=ms((i.clientX-(t.left+t.width/2))/(t.width/2),-1,1),n=ms((i.clientY-(t.top+t.height/2))/(t.height/2),-1,1);Jr={x:e,y:-n},$r.style.left=`${50+e*36}%`,$r.style.top=`${50+n*36}%`}Nh.addEventListener("pointerdown",i=>{Zr=i.pointerId,Fh(i),i.preventDefault()});addEventListener("pointermove",i=>{i.pointerId===Zr&&Fh(i)});addEventListener("pointerup",i=>{i.pointerId===Zr&&(Zr=null,Jr={x:0,y:0},$r.style.left="50%",$r.style.top="50%")});let Xc=performance.now();function Oh(i){requestAnimationFrame(Oh);const t=Math.min(.05,(i-Xc)/1e3);Xc=i,sn.enabled?(sn.update(t),$t.input.aimYaw=-sn.yaw,$t.input.aimPitch=sn.pitch):Fr&&$t.mode==="playing"&&!$t.autoplay&&($t.input.aimYaw+=(Fr.yaw-$t.input.aimYaw)*Math.min(1,t*14),$t.input.aimPitch+=(Fr.pitch-$t.input.aimPitch)*Math.min(1,t*14));let e=Jr.x,n=Jr.y;(hn.has("KeyA")||hn.has("ArrowLeft"))&&(e-=1),(hn.has("KeyD")||hn.has("ArrowRight"))&&(e+=1),(hn.has("KeyW")||hn.has("ArrowUp"))&&(n+=1),(hn.has("KeyS")||hn.has("ArrowDown"))&&(n-=1),$t.autoplay||($t.input.steerX=ms(e,-1,1),$t.input.steerY=ms(n,-1,1)),Lt("rotate-hint").classList.toggle("hidden",!(innerHeight>innerWidth&&$t.mode==="playing"))}requestAnimationFrame(Oh);function Bh(){$t.resize(),a_()}addEventListener("resize",Bh);Bh();sa("lobby");Te.setBgmMode("lobby");if(ts.has("cut")||ts.has("auto")){const i=ms(parseInt(ts.get("cut")||"1",10)-1,0,$e.length-1),t=parseFloat(ts.get("t")||"0");$t.autoplay=ts.has("auto"),$t.speedMul=parseFloat(ts.get("speed")||"1"),Xs=!1,cl(i,t)}
