export const MAX_PLAYERS = 6;
export const DEFAULT_MISSION_DURATION = 300; // 5 minutes
export const QUICK_MISSION_DURATION = 135;   // ~2m15s quick-play option

export const STEER_LIMIT_X = 9.5;
export const STEER_LIMIT_Y = 5.5;

export const SEAT_CONFIG = [
  { seat: 1, label: 'P1', callsign: 'DRAGOON-1', color: '#22e5ff', hex: 0x22e5ff },
  { seat: 2, label: 'P2', callsign: 'DRAGOON-2', color: '#ffb82e', hex: 0xffb82e },
  { seat: 3, label: 'P3', callsign: 'DRAGOON-3', color: '#34eb89', hex: 0x34eb89 },
  { seat: 4, label: 'P4', callsign: 'DRAGOON-4', color: '#ff5c5c', hex: 0xff5c5c },
  { seat: 5, label: 'P5', callsign: 'DRAGOON-5', color: '#60a5fa', hex: 0x60a5fa },
  { seat: 6, label: 'P6', callsign: 'DRAGOON-6', color: '#d9f94b', hex: 0xd9f94b },
];

// Normalized timeline fractions (sum = 1.0) matching a 300-second (5-minute) arc:
// 0:00-0:35 Launch (35s)
// 0:35-1:45 Deep Space & Enemy Battleship (70s)
// 1:45-2:25 Atmospheric Re-entry (40s)
// 2:25-3:25 Metropolis Air Combat (60s)
// 3:25-4:10 Mountain Canyon Run (45s)
// 4:10-5:00 Giant Cannon Finale (50s)
export const PHASES = [
  {
    id: 'launch',
    index: 0,
    startFrac: 0.0,
    endFrac: 35 / 300,
    titleEn: 'PHASE 01 // CARRIER LAUNCH',
    titleJp: '宇宙母艦発進',
    bgmMode: 'launch',
  },
  {
    id: 'space',
    index: 1,
    startFrac: 35 / 300,
    endFrac: 105 / 300,
    titleEn: 'PHASE 02 // ORBITAL BATTLE & DREADNOUGHT',
    titleJp: '宇宙戦・敵戦艦撃破',
    bgmMode: 'space',
  },
  {
    id: 'reentry',
    index: 2,
    startFrac: 105 / 300,
    endFrac: 145 / 300,
    titleEn: 'PHASE 03 // ATMOSPHERIC RE-ENTRY',
    titleJp: '大気圏突入',
    bgmMode: 'reentry',
  },
  {
    id: 'city',
    index: 3,
    startFrac: 145 / 300,
    endFrac: 205 / 300,
    titleEn: 'PHASE 04 // METROPOLIS AIR COMBAT',
    titleJp: '都市圏防衛戦',
    bgmMode: 'city',
  },
  {
    id: 'mountain',
    index: 4,
    startFrac: 205 / 300,
    endFrac: 250 / 300,
    titleEn: 'PHASE 05 // ALPINE CANYON RUN',
    titleJp: '山岳群突破',
    bgmMode: 'mountain',
  },
  {
    id: 'cannon',
    index: 5,
    startFrac: 250 / 300,
    endFrac: 1.0,
    titleEn: 'PHASE 06 // GIANT CANNON FORTRESS',
    titleJp: '敵巨大砲台決戦',
    bgmMode: 'boss_final',
  },
];

export const VOICE_CUES = {
  launch_init: {
    speaker: 'AI',
    en: 'All stations online. Gunship Dragoon Six, catapult sequence engaged.',
    jp: '全ステーション起動完了。ガンシップ・ドラグーン6、発進シークエンス開始。',
  },
  launch_go: {
    speaker: 'COMMANDER',
    en: 'Three, two, one... Launch! Clear the carrier bay and engage hostiles!',
    jp: '3、2、1……発進！母艦ドックを離脱、敵部隊を迎撃せよ！',
  },
  space_scouts: {
    speaker: 'COMMANDER',
    en: 'Enemy fighter squadrons dead ahead! All gunners, weapons free!',
    jp: '前方より敵戦闘機編隊！全砲手、攻撃開始！',
  },
  battleship_warn: {
    speaker: 'AI',
    en: 'Warning! Massive warp signature detected! Enemy dreadnought emerging ahead!',
    jp: '警告！大規模ワープ反応！敵巨大戦艦が前方に出現！',
  },
  battleship_target: {
    speaker: 'COMMANDER',
    en: 'Focus fire on the dreadnought turrets and destroy its main reactor core!',
    jp: '敵戦艦の砲台を叩き、中央リアクターコアを破壊せよ！',
  },
  battleship_down: {
    speaker: 'COMMANDER',
    en: 'Enemy dreadnought destroyed! Outstanding teamwork! Prepare for planetfall!',
    jp: '敵戦艦を撃破！見事な連携だ！惑星降下に備えろ！',
  },
  reentry_start: {
    speaker: 'AI',
    en: 'Entering planetary atmosphere. Thermal shields active. Hull temperature rising.',
    jp: '大気圏へ突入。耐熱シールド展開。機体表面温度が急上昇中。',
  },
  reentry_steer: {
    speaker: 'COMMANDER',
    en: 'Pilot, steer clear of the burning debris! Gunners, shoot down the interceptors!',
    jp: 'パイロット、燃え盛る破片を回避しろ！砲手は迎撃機を落とせ！',
  },
  city_enter: {
    speaker: 'COMMANDER',
    en: 'We cleared the cloud layer! Entering metropolis airspace. Defend the skyline!',
    jp: '雲海を突破！都市圏上空に進入。市街地を防衛せよ！',
  },
  city_heavy: {
    speaker: 'AI',
    en: 'Caution. High-rise skyscraper corridor ahead. Heavy assault cruisers closing.',
    jp: '注意。高層ビル街を通過中。敵重襲撃艇が接近中。',
  },
  mountain_enter: {
    speaker: 'COMMANDER',
    en: 'Metropolis secured! Pushing into the mountain range toward the enemy cannon!',
    jp: '都市圏を突破！山岳地帯を抜け、敵巨大砲台の拠点へ向かう！',
  },
  mountain_canyon: {
    speaker: 'AI',
    en: 'Low altitude alert. Anti-air batteries and rock spires detected in the canyon.',
    jp: '低空飛行警報。渓谷内に岩柱および対空砲台を多数確認。',
  },
  cannon_sight: {
    speaker: 'COMMANDER',
    en: 'Target sighted! The enemy Giant Cannon! Stop it before it fires!',
    jp: '目標を視認！敵の巨大砲台だ！発射前に破壊せよ！',
  },
  cannon_weakpoints: {
    speaker: 'AI',
    en: 'Weak points locked. Destroy the cooling vents and strike the central firing core!',
    jp: '弱点をロックオン。冷却ユニットを破壊し、中央発射コアを撃破せよ！',
  },
  cannon_charge: {
    speaker: 'AI',
    en: 'Alert! Giant Cannon energy at eighty percent! Concentrate all firepower on the core!',
    jp: '緊急警報！巨大砲台の充填率80%！全火力をコアに集中せよ！',
  },
  cannon_destroyed: {
    speaker: 'COMMANDER',
    en: 'Direct hit! The Giant Cannon is going critical! Pull up, Dragoon Six!',
    jp: '直撃！巨大砲台が臨界爆発を起こす！機首を上げろ、ドラグーン6！',
  },
  mission_complete: {
    speaker: 'COMMANDER',
    en: 'Giant Cannon neutralized! Mission accomplished! Great job, crew!',
    jp: '巨大砲台の完全沈黙を確認！作戦完了！よくやった、クルー諸君！',
  },

  // --- 宇宙戦スライス用 ---
  slice_launch: { speaker: 'COMMANDER', en: 'Catapult charged... Dragoon squadron, launch!', jp: 'カタパルト充填完了……ドラグーン隊、発進！' },
  slice_fleet: { speaker: 'AI', en: 'Allied fleet seeing us off. Enemy contacts grow denser ahead — stay in formation.', jp: '味方艦隊が見送っています。前方ほど敵影が濃くなります。隊形を維持してください。' },
  slice_bandits: { speaker: 'COMMANDER', en: 'Bandits inbound!', jp: '敵機接近！' },
  slice_cruiser: { speaker: 'AI', en: 'Cruiser on our flank. Target its turrets.', jp: '側面に敵巡洋艦。砲塔を狙ってください。' },
  slice_carrier_fleet: { speaker: 'COMMANDER', en: 'Enemy carrier fleet ahead! Skim their hulls and thread through them!', jp: '前方に中型敵母艦の艦隊だ！表面スレスレを通り抜けろ！' },
  slice_warp: { speaker: 'AI', en: 'Warning! Massive warp signature dead ahead! Something enormous is coming through!', jp: '警告！前方に大規模ワープ反応！何か巨大なものが出現します！' },
  slice_shield: { speaker: 'COMMANDER', en: 'That mothership is enormous! Its vent is shielded — take out the shield generators!', jp: 'でかい母船だ！通気口はシールドで守られている。発生器を破壊せよ！' },
  slice_shield_down: { speaker: 'COMMANDER', en: 'Vent shield down! Shoot out the vent grate and dive in!', jp: '通気口シールド消滅！格子を撃ち壊して突入せよ！' },
  slice_vent_down: { speaker: 'AI', en: 'Vent grate breached. Diving into the exhaust duct!', jp: '通気口の格子を破壊。排気ダクトへ突入します！' },
  slice_bay: { speaker: 'AI', en: 'Exhaust duct. Hot gas and fan wash — hold your line to the hangar!', jp: '排気ダクト内です。熱気とファンの乱流に注意。格納庫まで進路を維持してください！' },
  slice_hangar: { speaker: 'AI', en: 'Hangar open. Going in!', jp: 'ハッチ開放。突入します！' },
  slice_hangar_deck: { speaker: 'AI', en: 'Hangar deck. Parked fighters and fuel tanks — light them up!', jp: '格納庫デッキです。駐機中の敵機と燃料タンクを叩いてください！' },
  slice_inner_hatch: { speaker: 'COMMANDER', en: 'Inner hatch ahead! Shoot it down!', jp: '前方に内部ハッチ！撃ってこじ開けろ！' },
  slice_hatch_down: { speaker: 'AI', en: 'Hatch breached. Factory deck ahead.', jp: 'ハッチ破壊。先は船内工場です。' },
  slice_factory: { speaker: 'AI', en: 'Factory deck. They are building fighters on the line — wreck it!', jp: '船内工場です。生産ラインで敵機を量産中 — 破壊してください！' },
  slice_interior: { speaker: 'AI', en: 'Hull interior. Watch the bulkheads!', jp: '艦内です。隔壁に注意してください！' },
  slice_drones: { speaker: 'COMMANDER', en: 'Defense drones! Almost to the core!', jp: '防衛ドローンだ！コアはもうすぐだ！' },
  slice_core: { speaker: 'AI', en: 'Energy core exposed. All guns, fire!', jp: 'エネルギーコア露出。全砲門、撃て！' },
  slice_escape: { speaker: 'COMMANDER', en: 'Get out of there, Dragoons!', jp: 'そこから脱出しろ、ドラグーン隊！' },
  slice_victory: { speaker: 'COMMANDER', en: 'Target destroyed. Well done.', jp: '目標破壊。よくやった。' },
  hull_critical: {
    speaker: 'AI',
    en: 'Warning! Hull integrity critical! Pilot, take evasive action!',
    jp: '警告！機体装甲が危険域！パイロット、回避行動を取れ！',
  },
  mission_failed: {
    speaker: 'COMMANDER',
    en: 'Hull breach! Dragoon Six cannot hold! Emergency retreat!',
    jp: '装甲限界！これ以上の戦闘継続は不能！緊急離脱せよ！',
  },
};

export const ENEMY_TYPES = {
  scout: {
    name: 'GALAX-SCOUT',
    radius: 2.8,
    hp: 30,
    score: 250,
    fireInterval: 3.6,
  },
  interceptor: {
    name: 'VIPER-INTERCEPTOR',
    radius: 3.1,
    hp: 45,
    score: 400,
    fireInterval: 2.9,
  },
  cruiser: {
    name: 'ASSAULT-CRUISER',
    radius: 5.5,
    hp: 150,
    score: 1200,
    fireInterval: 2.4,
  },
  turret: {
    name: 'AA-TURRET',
    radius: 3.8,
    hp: 85,
    score: 650,
    fireInterval: 2.5,
  },
  meteor: {
    name: 'RE-ENTRY DEBRIS',
    radius: 4.0,
    hp: 50,
    score: 300,
    fireInterval: 999,
  },
  boss_ship_part: {
    name: 'DREADNOUGHT TURRET',
    radius: 5.2,
    hp: 360,
    score: 2500,
    fireInterval: 2.6,
  },
  boss_ship_core: {
    name: 'DREADNOUGHT REACTOR',
    radius: 6.5,
    hp: 950,
    score: 8000,
    fireInterval: 2.3,
  },
  boss_cannon_part: {
    name: 'COOLING VENT',
    radius: 5.4,
    hp: 420,
    score: 3000,
    fireInterval: 2.5,
  },
  boss_cannon_core: {
    name: 'GIANT CANNON CORE',
    radius: 7.5,
    hp: 1450,
    score: 15000,
    fireInterval: 2.0,
  },
};
