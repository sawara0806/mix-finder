const camelotKeys = [
  { value: "1A", root: "Ab" },
  { value: "2A", root: "Eb" },
  { value: "3A", root: "Bb" },
  { value: "4A", root: "F" },
  { value: "5A", root: "C" },
  { value: "6A", root: "G" },
  { value: "7A", root: "D" },
  { value: "8A", root: "A" },
  { value: "9A", root: "E" },
  { value: "10A", root: "B" },
  { value: "11A", root: "F#" },
  { value: "12A", root: "Db" },
  { value: "1B", root: "B" },
  { value: "2B", root: "F#" },
  { value: "3B", root: "Db" },
  { value: "4B", root: "Ab" },
  { value: "5B", root: "Eb" },
  { value: "6B", root: "Bb" },
  { value: "7B", root: "F" },
  { value: "8B", root: "C" },
  { value: "9B", root: "G" },
  { value: "10B", root: "D" },
  { value: "11B", root: "A" },
  { value: "12B", root: "E" },
];

const keyRootByCamelot = Object.fromEntries(camelotKeys.map((key) => [key.value, key.root]));
const keyOptions = ["A", "Ab", "B", "Bb", "C", "D", "Db", "E", "Eb", "F", "F#", "G"];
const circleOfFifths = ["C", "G", "D", "A", "E", "B", "F#", "Db", "Ab", "Eb", "Bb", "F"];

const tracks = [
  { id: "m1", source: "tokyo", title: "Midnight Signal", artist: "Aki Mori", album: "Neon Routes", bpm: 124, key: "8A", recent: 97, hue: "linear-gradient(135deg, #1ed760, #0b6b3a 48%, #0d1117)", cover: "MS" },
  { id: "m2", source: "tokyo", title: "Shibuya Low Pass", artist: "Kento Ray", album: "Crossfade", bpm: 126, key: "8A", recent: 88, hue: "linear-gradient(135deg, #4cc9f0, #22223b 55%, #111)", cover: "SL" },
  { id: "m3", source: "tokyo", title: "Kiss in the Queue", artist: "Nami East", album: "Sleepless", bpm: 121, key: "9A", recent: 82, hue: "linear-gradient(135deg, #f15bb5, #5a189a 58%, #10002b)", cover: "KQ" },
  { id: "m4", source: "tokyo", title: "Arcade Fog", artist: "Mono Loop", album: "Coin Return", bpm: 117, key: "7A", recent: 76, hue: "linear-gradient(135deg, #f3d35b, #f77f00 48%, #1a1a1a)", cover: "AF" },
  { id: "m5", source: "tokyo", title: "Blue Taxi Home", artist: "Luna Frame", album: "Soft Landing", bpm: 132, key: "8B", recent: 74, hue: "linear-gradient(135deg, #4361ee, #4cc9f0 48%, #0b132b)", cover: "BT" },
  { id: "m16", source: "tokyo", title: "Glass Elevator", artist: "Mai Drift", album: "Upper Lobby", bpm: 110, key: "5A", recent: 63, hue: "linear-gradient(135deg, #06d6a0, #26547c 52%, #111)", cover: "GE" },
  { id: "m17", source: "tokyo", title: "Rain on Route 246", artist: "North Exit", album: "Wet Neon", bpm: 136, key: "11B", recent: 61, hue: "linear-gradient(135deg, #3a86ff, #90e0ef 50%, #03045e)", cover: "RR" },
  { id: "m18", source: "tokyo", title: "Basement Bloom", artist: "Tomo Vega", album: "Below Street", bpm: 98, key: "4A", recent: 58, hue: "linear-gradient(135deg, #ffadad, #9d4edd 46%, #1d1128)", cover: "BB" },
  { id: "m19", source: "tokyo", title: "Silver Ticket", artist: "Yuri Lane", album: "Last Train", bpm: 140, key: "2B", recent: 55, hue: "linear-gradient(135deg, #f8f9fa, #adb5bd 48%, #212529)", cover: "ST" },
  { id: "m20", source: "tokyo", title: "Sidechain Lantern", artist: "Kei Bloom", album: "Small Hours", bpm: 116, key: "12A", recent: 51, hue: "linear-gradient(135deg, #ffd166, #118ab2 54%, #073b4c)", cover: "SL" },
  { id: "m21", source: "tokyo", title: "Plastic Moon", artist: "Oto River", album: "Late Market", bpm: 128, key: "10A", recent: 48, hue: "linear-gradient(135deg, #ff006e, #fb5607 52%, #111)", cover: "PM" },
  { id: "m22", source: "tokyo", title: "West Exit Pulse", artist: "Aya Coast", album: "Platform 3", bpm: 104, key: "6B", recent: 46, hue: "linear-gradient(135deg, #bde0fe, #ffafcc 52%, #2b2d42)", cover: "WP" },
  { id: "m6", source: "house", title: "Warm Circuit", artist: "Mira & Sol", album: "Room Two", bpm: 122, key: "1A", recent: 67, hue: "linear-gradient(135deg, #06d6a0, #118ab2 52%, #073b4c)", cover: "WC" },
  { id: "m7", source: "house", title: "Palm Sync", artist: "Garden State", album: "Late Check", bpm: 125, key: "2A", recent: 59, hue: "linear-gradient(135deg, #7bdff2, #b2f7ef 46%, #1b4332)", cover: "PS" },
  { id: "m8", source: "house", title: "Left Deck", artist: "The Aux Send", album: "Booth Notes", bpm: 128, key: "1B", recent: 53, hue: "linear-gradient(135deg, #ff006e, #8338ec 52%, #111)", cover: "LD" },
  { id: "m9", source: "house", title: "Pressure Bloom", artist: "Noa Signal", album: "Green Room", bpm: 118, key: "12A", recent: 49, hue: "linear-gradient(135deg, #d8f3dc, #52b788 50%, #081c15)", cover: "PB" },
  { id: "m23", source: "house", title: "Atrium Step", artist: "Mila Cord", album: "Open Floor", bpm: 130, key: "3A", recent: 47, hue: "linear-gradient(135deg, #c77dff, #7209b7 50%, #10002b)", cover: "AS" },
  { id: "m24", source: "house", title: "Dry Ice Smile", artist: "Pocket Sun", album: "Fader Dust", bpm: 113, key: "7B", recent: 44, hue: "linear-gradient(135deg, #caf0f8, #0077b6 52%, #03045e)", cover: "DI" },
  { id: "m25", source: "house", title: "Subway Perc", artist: "Low Mode", album: "Night Card", bpm: 134, key: "9B", recent: 41, hue: "linear-gradient(135deg, #80ed99, #22577a 50%, #111)", cover: "SP" },
  { id: "m26", source: "house", title: "Mirror Ballad", artist: "Echo Hana", album: "Two Drinks", bpm: 100, key: "6A", recent: 38, hue: "linear-gradient(135deg, #f72585, #4cc9f0 50%, #1d1d1d)", cover: "MB" },
  { id: "m27", source: "house", title: "Peak Time Receipt", artist: "Club Method", album: "Tab Open", bpm: 142, key: "11A", recent: 35, hue: "linear-gradient(135deg, #ffbe0b, #fb5607 52%, #171717)", cover: "PR" },
  { id: "m28", source: "house", title: "Cloud Room", artist: "Ena Gold", album: "Soft Ceiling", bpm: 108, key: "4B", recent: 32, hue: "linear-gradient(135deg, #a2d2ff, #cdb4db 50%, #22223b)", cover: "CR" },
  { id: "m10", source: "after", title: "Half Time Liner", artist: "Cassette Blue", album: "Night Bus", bpm: 62, key: "8A", recent: 91, hue: "linear-gradient(135deg, #90dbf4, #a3c4f3 48%, #2b2d42)", cover: "HL" },
  { id: "m11", source: "after", title: "Double Room", artist: "Ryo Fields", album: "Closed Curtains", bpm: 248, key: "9A", recent: 64, hue: "linear-gradient(135deg, #ffd166, #ef476f 50%, #351f39)", cover: "DR" },
  { id: "m12", source: "after", title: "Roofline Echo", artist: "Jun Pearl", album: "Daybreak", bpm: 112, key: "7B", recent: 71, hue: "linear-gradient(135deg, #cdb4db, #ffc8dd 45%, #22162b)", cover: "RE" },
  { id: "m29", source: "after", title: "Velvet Exit", artist: "Michi Tone", album: "Dawn Desk", bpm: 92, key: "2A", recent: 68, hue: "linear-gradient(135deg, #b8f2e6, #ffa69e 46%, #2f3e46)", cover: "VE" },
  { id: "m30", source: "after", title: "Taxi Meter Dub", artist: "Slow Current", album: "Receipt Light", bpm: 86, key: "10B", recent: 65, hue: "linear-gradient(135deg, #e9c46a, #2a9d8f 50%, #264653)", cover: "TD" },
  { id: "m31", source: "after", title: "Sunrise Adapter", artist: "Noon Ghost", album: "Cable Bag", bpm: 150, key: "5B", recent: 62, hue: "linear-gradient(135deg, #ffd6ff, #bdb2ff 50%, #212529)", cover: "SA" },
  { id: "m32", source: "after", title: "Low Battery Love", artist: "Mellow Arc", album: "Power Save", bpm: 76, key: "3B", recent: 60, hue: "linear-gradient(135deg, #b7e4c7, #40916c 48%, #081c15)", cover: "LB" },
  { id: "m33", source: "after", title: "Harbor Delay", artist: "Paper Synth", album: "Blue Notice", bpm: 154, key: "12B", recent: 56, hue: "linear-gradient(135deg, #48cae4, #023e8a 52%, #000814)", cover: "HD" },
  { id: "m13", source: "history", title: "One More Lift", artist: "Sora Club", album: "Stairs", bpm: 123, key: "8A", recent: 100, hue: "linear-gradient(135deg, #80ed99, #38a3a5 52%, #102a43)", cover: "OL" },
  { id: "m14", source: "history", title: "Fifth Avenue Spin", artist: "Mellow Map", album: "Circle Walk", bpm: 124, key: "9A", recent: 95, hue: "linear-gradient(135deg, #f9c74f, #43aa8b 52%, #202020)", cover: "FS" },
  { id: "m15", source: "history", title: "Relative Minor", artist: "Haru Mode", album: "Key Change", bpm: 119, key: "8B", recent: 93, hue: "linear-gradient(135deg, #3a86ff, #ffbe0b 50%, #1b1b1b)", cover: "RM" },
  { id: "m34", source: "history", title: "Shortcut Home", artist: "Loop City", album: "Recent Turns", bpm: 127, key: "1A", recent: 89, hue: "linear-gradient(135deg, #ffcad4, #9d4edd 50%, #1a1a1a)", cover: "SH" },
  { id: "m35", source: "history", title: "Kitchen Reverb", artist: "Aya Mono", album: "After Set", bpm: 107, key: "6B", recent: 87, hue: "linear-gradient(135deg, #fdffb6, #ffd6a5 48%, #333533)", cover: "KR" },
  { id: "m36", source: "history", title: "Final Cue", artist: "Ken North", album: "Last Blend", bpm: 138, key: "11A", recent: 84, hue: "linear-gradient(135deg, #e0aaff, #240046 52%, #10002b)", cover: "FC" },
];

[
  ["tokyo", "Chrome Alley", "Nagi Phase", "Side Streets", 88, "1A"],
  ["tokyo", "Signal Green", "Metro Silk", "Crossing Lights", 94, "2A"],
  ["tokyo", "Vending Machine Heart", "Rina Cue", "Pocket Change", 102, "3B"],
  ["tokyo", "Taxi Door Chord", "Jun Atlas", "Yellow Line", 109, "4B"],
  ["tokyo", "Overpass Filter", "Saki Mono", "Concrete Sky", 115, "5B"],
  ["tokyo", "Coin Locker Bass", "Mika Low", "Station Dust", 123, "6A"],
  ["tokyo", "Late Gate", "Kiyo Room", "Last Entry", 129, "7B"],
  ["tokyo", "Packet Loss", "Dai Arc", "Soft Error", 137, "9B"],
  ["tokyo", "Mirror Tunnel", "Hana Grid", "Underpass", 145, "10B"],
  ["tokyo", "Five AM Receipt", "Tess Loop", "Open Tab", 156, "12B"],
  ["tokyo", "Station Bloom", "Nobu Frame", "Green Exit", 72, "5A"],
  ["tokyo", "Rooftop Loading", "Yui Fields", "Buffer", 168, "11A"],
  ["tokyo", "Half Tempo Signal", "Aki Mori", "Tempo Tests", 62, "8A"],
  ["tokyo", "Double Tempo Signal", "Kento Ray", "Tempo Tests", 248, "8B"],
  ["house", "Floor Check", "Soma Relay", "Line Test", 96, "8B"],
  ["house", "Velcro Groove", "Mina Deck", "Utility", 111, "12B"],
  ["house", "Channel Strip", "Nao Send", "Insert One", 119, "10A"],
  ["house", "Green Cable", "Patch Point", "Booth Kit", 126, "11B"],
  ["house", "Kick Finder", "Riku Meter", "Gain Stage", 131, "5A"],
  ["house", "Aux Return", "Melo Bus", "Room Tone", 139, "6B"],
  ["house", "White Label Wink", "Taro Club", "Sleeve", 148, "2B"],
  ["house", "Foyer Dub", "Nina Bay", "Coat Check", 83, "4A"],
  ["house", "Strobe Receipt", "Moss Index", "Peak Ledger", 152, "3A"],
  ["house", "Warm Bottle", "Kai Soul", "Backbar", 106, "9A"],
  ["after", "Curtain Cable", "Lio Palm", "Slow Exit", 68, "1B"],
  ["after", "Street Cleaner", "Ryo Vale", "Dawn Route", 78, "2A"],
  ["after", "Blue Ashtray", "Tiny Floor", "Closed Tab", 90, "3A"],
  ["after", "Empty Platform", "Koma Set", "First Train", 101, "4B"],
  ["after", "Phone Glow", "Suzu Night", "Dim Screen", 118, "6A"],
  ["after", "Coffee Queue", "Mina Slow", "Open Sign", 133, "7A"],
  ["after", "Checkout Echo", "Yen Blue", "Counter", 146, "9B"],
  ["after", "Afterimage", "Luna Type", "Soft Print", 159, "10A"],
  ["history", "Recent Tab", "Haru Click", "Browser", 91, "12A"],
  ["history", "Liked It Twice", "Mio Save", "Heart Folder", 114, "8B"],
  ["history", "Queue Jump", "Kenta Bay", "Shortcut", 122, "1A"],
  ["history", "Backspin Note", "Yuri Port", "Undo", 135, "2B"],
  ["history", "Last Good Blend", "Noa Thread", "Memory", 149, "5B"],
  ["history", "Morning Sync", "Aki Base", "Reconnect", 162, "6B"],
].forEach(([source, title, artist, album, bpm, key], index) => {
  const hues = ["#1ed760", "#4cc9f0", "#f15bb5", "#f3d35b", "#3a86ff", "#06d6a0", "#ff006e", "#bde0fe", "#ffbe0b", "#c77dff", "#80ed99", "#ffd166"];
  const color = hues[index % hues.length];
  const dark = index % 2 ? "#101010" : "#242424";
  tracks.push({
    id: `x${index + 1}`,
    source,
    title,
    artist,
    album,
    bpm,
    key,
    recent: 30 + ((index * 7) % 70),
    hue: `linear-gradient(135deg, ${color}, ${dark} 58%, #050505)`,
    cover: title.split(" ").map((word) => word[0]).join("").slice(0, 2),
  });
});

if (Array.isArray(window.spotifyHistoryTracks)) {
  tracks.push(...window.spotifyHistoryTracks);
}

const state = {
  bpmRange: "all",
  sourceMode: "playlist",
  playlist: "tokyo",
  crate: new Set(),
};

const els = {
  list: document.querySelector("#trackList"),
  sourceButtons: document.querySelectorAll(".nav-item"),
  playlistButtons: document.querySelectorAll(".playlist-button"),
  search: document.querySelector("#searchInput"),
  enrichButton: document.querySelector("#enrichButton"),
  optionButton: document.querySelector("#optionButton"),
  optionPanel: document.querySelector("#optionPanel"),
  bpm: document.querySelector("#targetBpm"),
  bpmLabel: document.querySelector("#targetBpmLabel"),
  rangeButtons: document.querySelectorAll(".range-choice"),
  key: document.querySelector("#targetKey"),
  tempoBridge: document.querySelector("#tempoBridge"),
  nearKeys: document.querySelector("#nearKeys"),
  sort: document.querySelector("#sortBy"),
  resultCount: document.querySelector("#resultCount"),
  crateCount: document.querySelector("#crateCount"),
  targetSummary: document.querySelector("#targetSummary"),
  toast: document.querySelector("#toast"),
};

const noKeyOption = document.createElement("option");
noKeyOption.value = "";
noKeyOption.textContent = "-";
els.key.append(noKeyOption);

keyOptions.forEach((key) => {
  const option = document.createElement("option");
  option.value = key;
  option.textContent = key;
  els.key.append(option);
});

function parseCamelot(key) {
  return { num: Number.parseInt(key, 10), mode: key.endsWith("A") ? "A" : "B" };
}

function wrapCamelot(num) {
  if (num < 1) return 12;
  if (num > 12) return 1;
  return num;
}

function isCompatibleKey(trackKey, targetKey, includeNear) {
  const trackRoot = keyRootByCamelot[trackKey];
  if (!trackRoot) return false;
  if (trackRoot === targetKey) return true;
  if (!includeNear) return false;
  const targetIndex = circleOfFifths.indexOf(targetKey);
  const nearRoots = [
    circleOfFifths[(targetIndex + circleOfFifths.length - 1) % circleOfFifths.length],
    circleOfFifths[(targetIndex + 1) % circleOfFifths.length],
  ];
  return nearRoots.includes(trackRoot);
}

function keyDistance(a, b) {
  const root = keyRootByCamelot[a];
  if (!root) return 99;
  if (!b || root === b) return 0;
  if (isCompatibleKey(a, b, true)) return 1;
  const rootIndex = circleOfFifths.indexOf(root);
  const targetIndex = circleOfFifths.indexOf(b);
  const clockwise = Math.abs(rootIndex - targetIndex);
  return Math.min(clockwise, circleOfFifths.length - clockwise);
}

function bpmTargets(targetBpm) {
  const targets = [targetBpm];
  if (els.tempoBridge.checked) {
    targets.push(targetBpm / 2, targetBpm * 2);
  }
  return targets;
}

function bpmGap(trackBpm, targetBpm) {
  if (!Number.isFinite(trackBpm)) return Infinity;
  return bpmTargets(targetBpm).reduce((best, value) => Math.min(best, Math.abs(trackBpm - value)), Infinity);
}

function bpmEnabled() {
  return Number(els.bpm.value) >= 60;
}

function scoreTrack(track) {
  const useBpm = bpmEnabled();
  const hasBpmTarget = useBpm && state.bpmRange !== "all";
  const hasKeyTarget = els.key.value !== "";
  const targetBpm = useBpm ? Number(els.bpm.value) : track.bpm;
  const trackBpmGap = bpmGap(track.bpm, targetBpm);
  const kGap = hasKeyTarget ? keyDistance(track.key, els.key.value) : 0;
  const bpmScore = Number.isFinite(track.bpm) ? (hasBpmTarget ? Math.max(0, 50 - trackBpmGap * 5) : 30) : 0;
  const keyScore = hasKeyTarget ? Math.max(0, 35 - kGap * 10) : 20;
  return Math.round(bpmScore + keyScore);
}

function sourceTracks() {
  if (state.sourceMode === "history") return tracks.filter((track) => track.source === "history");
  if (state.sourceMode === "crate") return tracks.filter((track) => state.crate.has(track.id));
  return tracks.filter((track) => track.source === state.playlist);
}

function filteredTracks() {
  const query = els.search.value.trim().toLowerCase();
  const useBpm = bpmEnabled();
  const hasBpmTarget = useBpm && state.bpmRange !== "all";
  const hasKeyTarget = els.key.value !== "";
  const targetBpm = Number(els.bpm.value);
  const bpmRange = Number(state.bpmRange);
  const rows = sourceTracks().filter((track) => {
    const text = `${track.title} ${track.artist} ${track.album}`.toLowerCase();
    const bpmOk = !hasBpmTarget || bpmGap(track.bpm, targetBpm) <= bpmRange;
    return text.includes(query) && bpmOk;
  });

  return rows.sort((a, b) => {
    if (els.sort.value === "playlist") return tracks.indexOf(a) - tracks.indexOf(b);
    if (els.sort.value === "bpm") {
      if (!useBpm) return (a.bpm ?? Infinity) - (b.bpm ?? Infinity);
      const bpmSort = bpmGap(a.bpm, targetBpm) - bpmGap(b.bpm, targetBpm);
      if (bpmSort !== 0) return bpmSort;
      if (hasKeyTarget) return keyDistance(a.key, els.key.value) - keyDistance(b.key, els.key.value);
      return tracks.indexOf(a) - tracks.indexOf(b);
    }
    if (els.sort.value === "key") {
      const keySort = hasKeyTarget
        ? keyDistance(a.key, els.key.value) - keyDistance(b.key, els.key.value)
        : trackKeyLabel(a).localeCompare(trackKeyLabel(b));
      if (keySort !== 0) return keySort;
      if (useBpm) return bpmGap(a.bpm, targetBpm) - bpmGap(b.bpm, targetBpm);
      return tracks.indexOf(a) - tracks.indexOf(b);
    }
    if (els.sort.value === "recent") return b.recent - a.recent;
    return scoreTrack(b) - scoreTrack(a);
  });
}

function render() {
  const rows = filteredTracks();
  const total = sourceTracks().length;
  const conditions = [];
  els.list.innerHTML = "";
  els.resultCount.textContent = `${rows.length} / ${total}`;
  els.crateCount.textContent = state.crate.size;
  const useBpm = bpmEnabled();
  els.bpmLabel.textContent = useBpm ? els.bpm.value : "-";
  if (!useBpm) conditions.push("BPM指定なし");
  else if (state.bpmRange !== "all") {
    const bridge = els.tempoBridge.checked ? " 半分/倍含む" : "";
    conditions.push(`${els.bpm.value} BPM ±${state.bpmRange}${bridge}`);
  } else {
    conditions.push(`${els.bpm.value} BPM`);
  }
  if (els.key.value !== "") conditions.push(`${els.key.value}${els.nearKeys.checked ? " 近いキー含む" : ""}`);
  else conditions.push("全キー");
  els.targetSummary.textContent = conditions.join(" / ");

  if (!rows.length) {
    els.list.innerHTML = `<div class="empty">条件に合う曲がありません。検索やオプションを少し広げると候補が増えます。</div>`;
    return;
  }

  rows.forEach((track, index) => {
    const row = document.createElement("article");
    row.className = "track-row";
    row.innerHTML = `
      <div class="index">${index + 1}</div>
      <div class="track-meta">
        <div class="cover" style="--cover:${track.hue}">${track.cover}</div>
        <div class="title-block">
          <div class="title">${track.title}</div>
          <div class="artist">${track.artist} · ${track.album}</div>
        </div>
      </div>
      <div><span class="pill">${track.bpm ?? "-"}</span></div>
      <div><span class="pill key-pill">${trackKeyLabel(track)}</span></div>
      <div class="match">${scoreTrack(track)}%</div>
      <button class="add-button ${state.crate.has(track.id) ? "in-crate" : ""}" aria-label="候補リストに追加" data-add="${track.id}">${state.crate.has(track.id) ? "✓" : "+"}</button>
    `;
    els.list.append(row);
  });
}

function toast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  window.setTimeout(() => els.toast.classList.remove("show"), 2200);
}

function trackKeyLabel(track) {
  return keyRootByCamelot[track.key] || track.key || "-";
}

function normalizeRootKey(value) {
  if (!value) return "";
  const normalized = String(value)
    .replace("♭", "b")
    .replace("♯", "#")
    .replace(/major|minor|maj|min/gi, "")
    .trim();
  const root = normalized.match(/[A-G](?:#|b)?/i)?.[0];
  if (!root) return "";
  return root[0].toUpperCase() + root.slice(1);
}

function cacheKey(track) {
  return track.uri || `${track.title}::${track.artist}`.toLowerCase();
}

function loadMetadataCache() {
  try {
    return JSON.parse(localStorage.getItem("mixFinderMetadata") || "{}");
  } catch {
    return {};
  }
}

function saveMetadataCache(cache) {
  localStorage.setItem("mixFinderMetadata", JSON.stringify(cache));
}

function applyMetadataCache() {
  const cache = loadMetadataCache();
  tracks.forEach((track) => {
    const cached = cache[cacheKey(track)];
    if (!cached) return;
    if (Number.isFinite(cached.bpm)) track.bpm = cached.bpm;
    if (cached.key) track.key = cached.key;
  });
}

async function fetchGetSongBpmMetadata(track, apiKey) {
  if (location.protocol.startsWith("http")) {
    const proxyUrl = new URL("/api/getsongbpm", location.origin);
    proxyUrl.searchParams.set("title", track.title);
    proxyUrl.searchParams.set("artist", track.artist);
    const proxyResponse = await fetch(proxyUrl);
    if (!proxyResponse.ok) throw new Error(`Lookup ${proxyResponse.status}`);
    const proxyData = await proxyResponse.json();
    const song = proxyData.match;
    if (!song) return null;
    const bpm = Number(song.tempo || song.bpm);
    const rootKey = normalizeRootKey(song.key_of || song.key);
    return {
      bpm: Number.isFinite(bpm) ? Math.round(bpm) : undefined,
      key: rootKey || undefined,
    };
  }

  const lookup = `song:${track.title} artist:${track.artist}`;
  const url = new URL("https://api.getsong.co/search/");
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("type", "both");
  url.searchParams.set("lookup", lookup);
  url.searchParams.set("limit", "1");

  const response = await fetch(url);
  if (!response.ok) throw new Error(`GetSongBPM ${response.status}`);
  const data = await response.json();
  const result = Array.isArray(data) ? data[0] : data?.search?.[0] || data?.songs?.[0];
  if (!result?.id) return null;

  const detailUrl = new URL("https://api.getsong.co/song/");
  detailUrl.searchParams.set("api_key", apiKey);
  detailUrl.searchParams.set("id", result.id);
  const detailResponse = await fetch(detailUrl);
  if (!detailResponse.ok) throw new Error(`GetSongBPM detail ${detailResponse.status}`);
  const detailData = await detailResponse.json();
  const song = detailData.song || detailData;

  const bpm = Number(song.tempo || song.bpm || result.tempo || result.bpm);
  const rootKey = normalizeRootKey(song.key_of || song.key || result.key_of || result.key);
  return {
    bpm: Number.isFinite(bpm) ? Math.round(bpm) : undefined,
    key: rootKey || undefined,
  };
}

async function enrichVisibleTracks() {
  let apiKey = "";
  if (!location.protocol.startsWith("http")) {
    apiKey = localStorage.getItem("getsongbpmApiKey");
  }
  if (!apiKey && !location.protocol.startsWith("http")) {
    apiKey = window.prompt("GetSongBPM API keyを入力してください。キーはこのブラウザ内だけに保存します。");
    if (!apiKey) return;
    localStorage.setItem("getsongbpmApiKey", apiKey);
  }

  const cache = loadMetadataCache();
  const targets = filteredTracks().filter((track) => !Number.isFinite(track.bpm) || !track.key).slice(0, 15);
  if (!targets.length) {
    toast("取得が必要な曲はありません");
    return;
  }

  toast(`${targets.length}曲のBPM/キーを取得中`);
  let updated = 0;
  for (const track of targets) {
    try {
      const metadata = await fetchGetSongBpmMetadata(track, apiKey);
      if (!metadata) continue;
      if (Number.isFinite(metadata.bpm)) track.bpm = metadata.bpm;
      if (metadata.key) track.key = metadata.key;
      cache[cacheKey(track)] = { bpm: track.bpm, key: track.key, source: "getsongbpm" };
      updated += 1;
    } catch (error) {
      console.warn(error);
      toast("BPM/キー取得に失敗しました");
      break;
    }
  }
  saveMetadataCache(cache);
  render();
  toast(`${updated}曲を更新しました`);
}

document.addEventListener("input", (event) => {
  if (event.target.matches("input, select")) render();
});

document.addEventListener("change", (event) => {
  if (event.target.matches("select, input")) render();
});

document.addEventListener("click", (event) => {
  const rangeButton = event.target.closest(".range-choice");
  if (rangeButton) {
    state.bpmRange = rangeButton.dataset.range;
    els.rangeButtons.forEach((button) => button.classList.toggle("active", button === rangeButton));
    render();
    return;
  }

  if (event.target === els.optionButton) {
    const willOpen = els.optionPanel.hidden;
    els.optionPanel.hidden = !willOpen;
    els.optionButton.setAttribute("aria-expanded", String(willOpen));
    return;
  }

  if (!els.optionPanel.hidden && !els.optionPanel.contains(event.target) && event.target !== els.optionButton) {
    els.optionPanel.hidden = true;
    els.optionButton.setAttribute("aria-expanded", "false");
  }

  const addId = event.target.dataset.add;
  if (addId) {
    if (state.crate.has(addId)) {
      state.crate.delete(addId);
      toast("候補リストから外しました");
    } else {
      state.crate.add(addId);
      toast("候補リストに追加しました");
    }
    render();
  }
});

els.sourceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.sourceMode = button.dataset.source;
    els.sourceButtons.forEach((item) => item.classList.toggle("active", item === button));
    render();
  });
});

els.playlistButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.playlist = button.dataset.playlist;
    state.sourceMode = "playlist";
    els.sourceButtons.forEach((item) => item.classList.toggle("active", item.dataset.source === "playlist"));
    els.playlistButtons.forEach((item) => item.classList.toggle("selected", item === button));
    render();
  });
});

document.querySelector("#connectButton").addEventListener("click", () => {
  toast("次の段階でSpotify OAuth読み込みに接続します");
});

els.enrichButton.addEventListener("click", () => {
  enrichVisibleTracks();
});

document.querySelector("#shareButton").addEventListener("click", () => {
  if (!state.crate.size) {
    toast("共有する曲を候補リストに追加してください");
    return;
  }
  toast(`${state.crate.size}曲のSpotifyプレイリスト作成を準備しました`);
});

applyMetadataCache();
render();
