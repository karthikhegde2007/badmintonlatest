/* ============ ICONS ============ */
const I = {
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
  video:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-4v12l-6-4"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  match:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/></svg>',
  upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 16V4M6 10l6-6 6 6"/><path d="M4 20h16"/></svg>',
  yt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor" stroke="none"/></svg>',
  about:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 16v-5M12 8h.01"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>',
  date:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M15 6l-6 6 6 6"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>',
  download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 21h16"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-3.9M8.6 13.5l6.8 3.9"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
  film:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 15h18M9 4v16M15 4v16"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6L9 17l-5-5"/></svg>',
  alert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/></svg>',
  link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 17H7a5 5 0 010-10h2M15 7h2a5 5 0 010 10h-2M8 12h8"/></svg>',
  lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/></svg>',
  fullscreen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 00-2 2v3M16 3h3a2 2 0 012 2v3M21 16v3a2 2 0 01-2 2h-3M3 16v3a2 2 0 002 2h3"/></svg>',
};
const NAV = [
  {id:'home', label:'Home', icon:I.home, admin:false},
  {id:'videos', label:'Videos', icon:I.video, admin:false},
  {id:'calendar', label:'Calendar', icon:I.cal, admin:false},
  {id:'matches', label:'Matches', icon:I.match, admin:false},
  {id:'upload', label:'Upload Video', icon:I.upload, admin:false},
  {id:'about', label:'About', icon:I.about, admin:false},
];

let STATE = { page:'home', dateSel:null, search:'', videoFilter:'all', videoSort:'date', calYear:new Date().getFullYear(), calMonth:new Date().getMonth()+1, cameraMode:false, uploadQueue:[] };

/* ============ API HELPER ============ */
async function api(path, opts={}){
  const res = await fetch(path, { credentials:'same-origin', headers: opts.body && !(opts.body instanceof FormData) ? {'Content-Type':'application/json'} : undefined, ...opts,
    body: opts.body && !(opts.body instanceof FormData) ? JSON.stringify(opts.body) : opts.body });
  let data = null;
  try { data = await res.json(); } catch(e){ /* no body */ }
  if(!res.ok){ throw new Error((data && data.error) || `Request failed (${res.status})`); }
  return data;
}

/* ============ HELPERS ============ */
function fmtDur(s){ s=s||0; const m=Math.floor(s/60), sec=s%60; return `${m}:${String(sec).padStart(2,'0')}`; }
function fmtDurLong(s){ s=s||0; const h=Math.floor(s/3600), m=Math.floor((s%3600)/60); return h>0?`${h}h ${m}m`:`${m}m`; }
function fmtDate(d){ const dt=new Date(d+'T00:00:00'); return dt.toLocaleDateString('en-GB',{day:'2-digit',month:'long',year:'numeric'}); }
function fmtDateShort(d){ const dt=new Date(d+'T00:00:00'); return dt.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}); }
function fmtBytes(b){ if(!b) return '—'; const mb=b/1024/1024; return mb>1024 ? (mb/1024).toFixed(2)+' GB' : mb.toFixed(0)+' MB'; }
function chipClass(type){ return {Match:'match',Practice:'practice',Tournament:'tournament',Training:'practice',Other:'practice'}[type]||'practice'; }
function icon(name,cls){ return `<span class="${cls||''}" style="display:inline-flex">${I[name]}</span>`; }
function esc(s){ return (s||'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

/* ============ MY UPLOADS (delete tokens, kept in this browser only) ============ */
function getMyTokens(){
  try{ return JSON.parse(localStorage.getItem('bs_delete_tokens') || '{}'); }catch(e){ return {}; }
}
function saveMyToken(videoId, token){
  const t = getMyTokens(); t[videoId] = token;
  localStorage.setItem('bs_delete_tokens', JSON.stringify(t));
}
function myTokenFor(videoId){ return getMyTokens()[videoId]; }
function canDelete(videoId){ return true; } // deletion is open to everyone, same as uploading

function toast(msg, isErr){
  const t=document.getElementById('toast');
  t.innerHTML = (isErr?icon('alert'):icon('check')) + `<span>${esc(msg)}</span>`;
  t.className = 'toast show' + (isErr?' err':'');
  clearTimeout(window._toastT);
  window._toastT = setTimeout(()=>t.className='toast', 3800);
}
function go(page, extra){
  STATE.page=page; if(extra) Object.assign(STATE, extra); render(); window.scrollTo(0,0);
}
function renderSidebarFoot(){
  const active = STATE.uploadQueue.filter(q=>q.status==='uploading'||q.status==='processing').length;
  document.getElementById('sidebarFoot').innerHTML = active
    ? `<b>🏸 ${active} upload${active>1?'s':''} in progress</b>Uploading in the background — feel free to browse elsewhere.`
    : `<b>🏸 Open archive</b>Anyone can upload, edit, or delete — no account needed.`;
}

/* ============ NAV ============ */
function renderNav(){
  document.getElementById('navlist').innerHTML = NAV.map(n=>`
    <button class="navitem ${STATE.page===n.id?'active':''}" onclick="go('${n.id}')">${n.icon}<span>${n.label}</span></button>
  `).join('');
  renderBottomNav();
}
const BOTTOM_NAV_IDS = ['home','videos','calendar','upload','matches'];
function renderBottomNav(){
  const el = document.getElementById('bottomnav');
  if(!el) return;
  el.innerHTML = NAV.filter(n=>BOTTOM_NAV_IDS.includes(n.id)).map(n=>`
    <button class="bnitem ${STATE.page===n.id?'active':''}" onclick="go('${n.id}')">${n.icon}<span>${n.label.split(' ')[0]}</span></button>
  `).join('');
}

/* ============ VIDEO CARD ============ */
function videoCard(v){
  const isPhoto = v.mediaType === 'photo';
  return `
  <div class="card" onclick="openPlayer('${v.id}')">
    <div class="thumb">
      ${v.thumbnailUrl? `<img src="${v.thumbnailUrl}" alt="">` : icon('film','sc')}
      <div class="vis"><span class="chip ${v.visibility==='Public'?'public':'private'}">${v.visibility}</span></div>
      <div class="dur">${isPhoto ? '📷 Photo' : fmtDur(v.duration)}</div>
      <div class="playmini"><div class="circ">${isPhoto ? I.eye : I.play}</div></div>
    </div>
    <div class="cbody">
      <div class="ctitle">${esc(v.title)}</div>
      <div class="cmeta">
        <div class="left"><span class="chip ${chipClass(v.type)}">${v.type}</span></div>
        <div>${icon('eye')} ${v.views}</div>
      </div>
      <div class="cmeta" style="margin-top:8px;"><div>${icon('date')} ${fmtDateShort(v.videoDate)}</div></div>
    </div>
  </div>`;
}
function skeletonGrid(n){ return `<div class="grid">${Array(n).fill(0).map(()=>`<div class="card" style="cursor:default;"><div class="thumb" style="background:var(--card-hi);"></div><div class="cbody"><div style="height:12px;background:var(--card-hi);border-radius:4px;width:70%;margin-bottom:10px;"></div><div style="height:10px;background:var(--card-hi);border-radius:4px;width:40%;"></div></div></div>`).join('')}</div>`; }

/* ============ PAGE: HOME ============ */
async function pageHome(){
  setRoot(`<div class="loading-row">Loading your archive…</div>`);
  try{
    const [stats, videos] = await Promise.all([ api('/api/stats'), api('/api/videos?sort=date') ]);
    if(!videos.length){
      setRoot(`
        <div style="margin-bottom:22px;">
          <div class="eyebrow">Personal Video Archive</div>
          <div class="hero-title" style="font-size:30px;">BADMINTON SOMANALLI</div>
          <div style="color:var(--slate); font-size:13.5px; margin-top:4px;">Your complete badminton video archive — every session, dated and remembered.</div>
        </div>
        ${emptyState('No badminton videos yet', 'Upload your first match or practice session.')}
      `);
      return;
    }
    STATE._lastList = videos;
    const hero = videos[0];
    const statCards = [
      {n:stats.totalVideos, l:'Total Videos'},
      {n:stats.totalMatches, l:'Total Matches'},
      {n:stats.playingDays, l:'Playing Days'},
      {n:fmtDurLong(stats.totalDurationSeconds), l:'Total Duration'},
      {n:stats.uploadedThisMonth, l:'Uploaded This Month'},
    ];
    setRoot(`
      <div style="margin-bottom:22px;">
        <div class="eyebrow">Personal Video Archive</div>
        <div class="hero-title" style="font-size:30px;">BADMINTON SOMANALLI</div>
        <div style="color:var(--slate); font-size:13.5px; margin-top:4px;">Your complete badminton video archive — every session, dated and remembered.</div>
      </div>
      <div class="hero">
        <div class="hero-media" onclick="openPlayer('${hero.id}')">
          ${hero.thumbnailUrl? `<img src="${hero.thumbnailUrl}" alt="">` : ''}
          <div class="court-lines"></div>
          <div class="hero-live"><span class="chip ${chipClass(hero.type)}">${hero.type}</span></div>
          <div class="playbtn">${hero.mediaType==='photo' ? I.eye : I.play}</div>
          <div class="hero-dur">${hero.mediaType==='photo' ? '📷 Photo' : fmtDur(hero.duration)}</div>
        </div>
        <div class="hero-info">
          <div class="eyebrow">Featured / Latest Upload</div>
          <div class="hero-title">${esc(hero.title)}</div>
          <div class="hero-meta">
            <div>${I.date} ${fmtDate(hero.videoDate)}</div>
            <div>${I.pin} ${esc(hero.location)||'Location not set'}</div>
            ${hero.mediaType==='photo' ? '' : `<div>${I.clock} ${fmtDur(hero.duration)} runtime</div>`}
          </div>
          <div class="hero-actions">
            <button class="btn primary" onclick="event.stopPropagation(); openPlayer('${hero.id}')">${hero.mediaType==='photo' ? I.eye : I.play} ${hero.mediaType==='photo'?'View now':'Watch now'}</button>
            <button class="btn ghost" onclick="event.stopPropagation(); go('calendar')">${I.cal} Open calendar</button>
          </div>
        </div>
      </div>
      <div class="stats">${statCards.map(s=>`<div class="stat"><div class="n mono">${s.n}</div><div class="l">${s.l}</div></div>`).join('')}</div>
      <div class="masthead"><h2>Latest Videos</h2><a class="link" onclick="go('videos')">View all videos →</a></div>
      <div class="grid">${videos.slice(0,6).map(videoCard).join('')}</div>
    `);
  }catch(e){ setRoot(errBox(e.message)); }
}

/* ============ PAGE: VIDEOS ============ */
async function pageVideos(){
  setRoot(filterBar() + skeletonGrid(6));
  try{
    const params = new URLSearchParams();
    if(STATE.videoFilter!=='all') params.set('type', STATE.videoFilter);
    if(STATE.search) params.set('search', STATE.search);
    params.set('sort', STATE.videoSort);
    const list = await api('/api/videos?'+params.toString());
    STATE._lastList = list;
    setRoot(`<div class="masthead"><h2>Video Library</h2></div>` + filterBar() + (list.length? `<div class="grid">${list.map(videoCard).join('')}</div>` : emptyState('No videos match your search','Try a different date, type, or keyword.')));
  }catch(e){ setRoot(errBox(e.message)); }
}
function filterBar(){
  const filters=['all','match','practice','tournament'];
  return `<div class="filterbar">
    ${filters.map(fl=>`<button class="fchip ${STATE.videoFilter===fl?'on':''}" onclick="STATE.videoFilter='${fl}'; pageVideos();">${fl==='all'?'All':fl[0].toUpperCase()+fl.slice(1)}</button>`).join('')}
    <select class="fchip" style="background:var(--card); border:1px solid rgba(255,255,255,0.06); margin-left:auto;" onchange="STATE.videoSort=this.value; pageVideos();">
      <option value="date" ${STATE.videoSort==='date'?'selected':''}>Sort: Date played</option>
      <option value="uploaded" ${STATE.videoSort==='uploaded'?'selected':''}>Sort: Recently uploaded</option>
      <option value="duration" ${STATE.videoSort==='duration'?'selected':''}>Sort: Duration</option>
    </select>
  </div>`;
}

/* ============ PAGE: MATCHES ============ */
async function pageMatches(){
  setRoot(skeletonGrid(4));
  try{
    const list = await api('/api/videos?sort=date');
    const matches = list.filter(v=>v.type==='Match'||v.type==='Tournament');
    STATE._lastList = matches;
    setRoot(`<div class="masthead"><h2>Matches &amp; Tournaments</h2></div>` + (matches.length? `<div class="grid">${matches.map(videoCard).join('')}</div>` : emptyState('No matches recorded yet','Upload a match video to see it here.')));
  }catch(e){ setRoot(errBox(e.message)); }
}

/* ============ PAGE: CALENDAR ============ */
async function pageCalendar(){
  if(STATE.dateSel) return pageDateDetail(STATE.dateSel);
  setRoot(`<div class="loading-row">Loading calendar…</div>`);
  try{
    const year=STATE.calYear, month=STATE.calMonth;
    const byDate = await api(`/api/calendar/${year}/${month}`);
    const first = new Date(year, month-1, 1);
    const startDow = first.getDay();
    const daysInMonth = new Date(year, month, 0).getDate();
    const monthName = first.toLocaleDateString('en-GB',{month:'long', year:'numeric'});
    const todayIso = new Date().toISOString().slice(0,10);
    let cells='';
    for(let i=0;i<startDow;i++) cells += `<div class="day empty"></div>`;
    for(let d=1; d<=daysInMonth; d++){
      const iso = `${year}-${String(month).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
      const count = byDate[iso];
      cells += `<div class="day ${count?'has-video':''} ${iso===todayIso?'today':''}" ${count?`onclick="go('calendar',{dateSel:'${iso}'})"`:''}>
        <div class="num">${d}</div>
        ${count? `<div><div style="color:var(--lime); font-size:12px;">🏸</div><div class="count">${count} vid${count>1?'s':''}</div></div>` : ''}
      </div>`;
    }
    setRoot(`
      <div class="cal-head">
        <div class="cal-title">${monthName}</div>
        <div class="cal-nav">
          <button onclick="shiftMonth(-1)">${'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M15 6l-6 6 6 6"/></svg>'}</button>
          <button onclick="shiftMonth(1)">${'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M9 6l6 6-6 6"/></svg>'}</button>
        </div>
      </div>
      <div class="dow"><div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div></div>
      <div class="calgrid">${cells}</div>
    `);
  }catch(e){ setRoot(errBox(e.message)); }
}
function shiftMonth(delta){
  let m = STATE.calMonth + delta, y = STATE.calYear;
  if(m<1){ m=12; y--; } if(m>12){ m=1; y++; }
  STATE.calMonth=m; STATE.calYear=y; pageCalendar();
}
async function pageDateDetail(dateIso){
  setRoot(`<a class="back" onclick="go('calendar',{dateSel:null})">${I.back} Back to calendar</a>` + skeletonGrid(3));
  try{
    const vids = await api(`/api/videos/date/${dateIso}`);
    STATE._lastList = vids;
    const totalDur = vids.reduce((s,v)=>s+v.duration,0);
    setRoot(`
      <a class="back" onclick="go('calendar',{dateSel:null})">${I.back} Back to calendar</a>
      <div class="eyebrow">🏸 Badminton Somanalli</div>
      <div class="dateline">${fmtDate(dateIso)}</div>
      <div class="datesub">Videos played on this day: <b>${vids.length}</b> &nbsp;·&nbsp; Total playing time: <b>${fmtDurLong(totalDur)}</b></div>
      ${vids.length? `<div class="grid">${vids.map(videoCard).join('')}</div>` : emptyState('No videos for this day','')}
    `);
  }catch(e){ setRoot(errBox(e.message)); }
}

/* ============ PAGE: UPLOAD ============ */
/* ============ PAGE: UPLOAD (queue-based, auto-publishing) ============ */
function pageUpload(){
  if(STATE.cameraMode){ renderCameraUI(); return; }
  setRoot(`
    <div class="masthead"><h2>Upload Video</h2></div>
    <input type="file" id="fileInput" accept=".mp4,.mov,.avi,.mkv,.webm,.jpg,.jpeg,.png,.webp" style="display:none" onchange="startUpload(this.files[0]); this.value='';">
    <div class="dropzone" id="dz" onclick="document.getElementById('fileInput').click()"
         ondragover="event.preventDefault(); this.classList.add('drag')"
         ondragleave="this.classList.remove('drag')"
         ondrop="event.preventDefault(); this.classList.remove('drag'); startUpload(event.dataTransfer.files[0])">
      ${I.upload}
      <h3>Drag &amp; drop a badminton video or photo here</h3>
      <p>or click to browse from your device</p>
      <div class="formats"><span>MP4</span><span>MOV</span><span>WebM</span><span>JPG</span><span>PNG</span></div>
    </div>
    <div style="display:flex; align-items:center; gap:12px; margin:18px 0; color:var(--slate); font-size:11.5px;">
      <div style="flex:1; height:1px; background:rgba(255,255,255,0.08);"></div>OR<div style="flex:1; height:1px; background:rgba(255,255,255,0.08);"></div>
    </div>
    <button class="btn primary" style="width:100%; justify-content:center; padding:14px;" onclick="openCamera()">
      ${camIcon()} Record with camera
    </button>
    <div style="font-size:11px; color:var(--slate); margin-top:12px; text-align:center;">
      Videos publish automatically as soon as they finish uploading — no form to fill in first.
      You can start another upload or recording right away; each one uploads in the background.
    </div>
    <div id="uploadQueue">${renderQueue()}</div>
  `);
}
function renderQueue(){
  if(!STATE.uploadQueue.length) return '';
  return `
    <div class="masthead" style="margin-top:26px;"><h2>This session's uploads</h2></div>
    <div style="display:flex; flex-direction:column; gap:10px;">
      ${STATE.uploadQueue.slice().reverse().map(q => `
        <div class="uploadcard" style="padding:14px 16px; margin-top:0;">
          <div class="uprow" style="margin-bottom:${q.status==='uploading'?'10px':'0'};">
            <div class="upicon">${q.status==='done' ? I.check : (q.status==='error' ? I.alert : I.film)}</div>
            <div style="flex:1; min-width:0;">
              <div class="upname">${esc(q.name)}</div>
              <div class="upsub">${q.status==='uploading' ? `Uploading ${q.progress}%...` : q.status==='processing' ? 'Processing (extracting date, generating thumbnail)...' : q.status==='done' ? `Published · ${esc(q.title||'')}` : (q.error||'Upload failed')}</div>
            </div>
            ${q.status==='done' ? `<button class="btn ghost" style="padding:7px 12px;" onclick="openPlayer('${q.videoId}')">View</button>` : ''}
          </div>
          ${q.status==='uploading' ? `<div class="progwrap" style="margin-bottom:0;"><div class="progbar" style="width:${q.progress}%"></div></div>` : ''}
        </div>
      `).join('')}
    </div>
  `;
}
function refreshQueueUI(){
  const el = document.getElementById('uploadQueue');
  if(el) el.innerHTML = renderQueue();
  updateUploadIndicator();
  renderSidebarFoot();
}
function updateUploadIndicator(){
  const active = STATE.uploadQueue.filter(q=>q.status==='uploading'||q.status==='processing');
  const el = document.getElementById('uploadIndicator');
  if(!el) return;
  if(active.length===0){ el.classList.add('hidden'); return; }
  el.classList.remove('hidden');
  const uploading = active.filter(q=>q.status==='uploading');
  document.getElementById('uploadIndicatorText').textContent = uploading.length
    ? `Uploading ${uploading.length} (${Math.round(uploading.reduce((s,q)=>s+q.progress,0)/uploading.length)}%)`
    : `Processing ${active.length}...`;
}
function startUpload(file){
  if(!file) return;
  const q = { tempId:'q'+(Date.now()+Math.random()), name:file.name, size:fmtBytes(file.size), status:'uploading', progress:0, videoId:null, title:null, error:null };
  STATE.uploadQueue.push(q);
  refreshQueueUI();

  const xhr = new XMLHttpRequest();
  xhr.open('POST', '/api/videos/upload');
  xhr.upload.onprogress = (e)=>{
    if(e.lengthComputable){
      q.progress = Math.round((e.loaded/e.total)*100);
      if(q.progress>=100) q.status='processing';
      refreshQueueUI();
    }
  };
  xhr.onload = ()=>{
    if(xhr.status>=200 && xhr.status<300){
      const data = JSON.parse(xhr.responseText);
      q.status = 'done'; q.videoId = data.video.id; q.title = data.video.title;
      if(data.deleteToken) saveMyToken(data.video.id, data.deleteToken);
      refreshQueueUI();
      toast(`"${data.video.title}" published and added to the calendar`);
    } else {
      let msg = 'Upload failed. Please check your internet connection and try again.';
      try{ msg = JSON.parse(xhr.responseText).error || msg; }catch(e){}
      q.status = 'error'; q.error = msg;
      refreshQueueUI();
      toast(msg, true);
    }
  };
  xhr.onerror = ()=>{
    q.status='error'; q.error='Upload failed. Please check your internet connection and try again.';
    refreshQueueUI();
    toast(q.error, true);
  };
  const fd = new FormData();
  fd.append('video', file);
  xhr.send(fd);
}

/* ============ CAMERA RECORDING ============ */
function camIcon(){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;vertical-align:-3px;margin-right:4px;"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>'; }
let CAM = { stream:null, recorder:null, chunks:[], recording:false, seconds:0, timerId:null };

function openCamera(){
  STATE.cameraMode = true;
  pageUpload();
}
function closeCamera(){
  stopStream();
  STATE.cameraMode = false;
  pageUpload();
}
function stopStream(){
  if(CAM.stream){ CAM.stream.getTracks().forEach(t=>t.stop()); CAM.stream=null; }
  clearInterval(CAM.timerId); CAM.timerId=null;
  CAM.recording=false; CAM.recorder=null; CAM.chunks=[]; CAM.seconds=0;
}
async function renderCameraUI(){
  setRoot(`
    <div class="masthead"><h2>Record with Camera</h2></div>
    <div class="uploadcard" style="padding:0; overflow:hidden;">
      <div style="position:relative; aspect-ratio:16/9; background:#000;">
        <video id="camPreview" autoplay muted playsinline style="width:100%; height:100%; object-fit:cover;"></video>
        <div id="camTimer" style="position:absolute; top:12px; left:12px; background:rgba(0,0,0,0.6); padding:4px 10px; border-radius:6px; font-family:'JetBrains Mono',monospace; font-size:12px; display:none;">● 00:00</div>
      </div>
      <div style="display:flex; gap:10px; padding:16px; justify-content:center;">
        <button class="btn ghost" onclick="closeCamera()">Cancel</button>
        <button class="btn primary" id="camActionBtn" onclick="toggleRecording()">${camIcon()} Start recording</button>
      </div>
    </div>
    <div style="font-size:11.5px; color:var(--slate); margin-top:14px; text-align:center;">
      Your browser will ask for camera &amp; microphone permission. Recording uploads automatically once you stop.
    </div>
  `);
  try{
    CAM.stream = await navigator.mediaDevices.getUserMedia({ video:{ facingMode:'environment' }, audio:true });
  }catch(e){
    try{ CAM.stream = await navigator.mediaDevices.getUserMedia({ video:true, audio:true }); }
    catch(e2){ toast('Could not access camera/microphone: ' + e2.message, true); closeCamera(); return; }
  }
  const videoEl = document.getElementById('camPreview');
  if(videoEl) videoEl.srcObject = CAM.stream;
}
function toggleRecording(){
  if(!CAM.recording) startRecording(); else stopRecording();
}
function startRecording(){
  if(!CAM.stream) return;
  CAM.chunks = [];
  let mimeType = 'video/webm;codecs=vp9,opus';
  if(!MediaRecorder.isTypeSupported(mimeType)) mimeType = 'video/webm;codecs=vp8,opus';
  if(!MediaRecorder.isTypeSupported(mimeType)) mimeType = 'video/webm';
  CAM.recorder = new MediaRecorder(CAM.stream, { mimeType });
  CAM.recorder.ondataavailable = (e)=>{ if(e.data && e.data.size>0) CAM.chunks.push(e.data); };
  CAM.recorder.onstop = onRecordingStopped;
  CAM.recorder.start();
  CAM.recording = true;
  CAM.seconds = 0;
  const timerEl = document.getElementById('camTimer');
  if(timerEl) timerEl.style.display = 'block';
  CAM.timerId = setInterval(()=>{
    CAM.seconds++;
    if(timerEl) timerEl.textContent = `● ${fmtDur(CAM.seconds)}`;
  }, 1000);
  const btn = document.getElementById('camActionBtn');
  if(btn){ btn.innerHTML = '⏹ Stop recording'; btn.classList.remove('primary'); btn.classList.add('danger'); }
}
function stopRecording(){
  if(CAM.recorder && CAM.recording){ CAM.recorder.stop(); }
  clearInterval(CAM.timerId); CAM.timerId=null;
  CAM.recording = false;
}
function onRecordingStopped(){
  const blob = new Blob(CAM.chunks, { type:'video/webm' });
  if(CAM.stream){ CAM.stream.getTracks().forEach(t=>t.stop()); CAM.stream=null; }
  STATE.cameraMode = false;
  if(blob.size < 1000){ toast('Recording was too short — try again.', true); pageUpload(); return; }
  const filename = `camera-recording-${Date.now()}.webm`;
  const file = new File([blob], filename, { type:'video/webm' });
  pageUpload(); // back to the main upload screen immediately — ready to record/pick another
  startUpload(file); // this one uploads in the background from here
}
function editVideo(id){
  const v = STATE._openVideo;
  if(!v) return;
  document.getElementById('modalRoot').insertAdjacentHTML('beforeend', `
    <div class="modal-bg" id="editModalBg" onclick="if(event.target===this) document.getElementById('editModalBg').remove()">
      <div class="player-modal" style="max-width:480px;">
        <div class="player-info">
          <h2>Edit Video Information</h2>
          <div class="field"><label>Video Title</label><input id="e_title" value="${esc(v.title)}"></div>
          <div class="row2">
            <div class="field"><label>Date Played</label><input id="e_date" type="date" value="${v.videoDate}"></div>
            <div class="field"><label>Type</label>
              <select id="e_type"><option>Match</option><option>Practice</option><option>Tournament</option><option>Training</option><option>Other</option></select>
            </div>
          </div>
          <div class="field"><label>Location</label><input id="e_loc" value="${esc(v.location||'')}" placeholder="e.g. Somanalli Community Court"></div>
          <div class="row2">
            <div class="field"><label>Players</label><input id="e_players" value="${esc(v.players||'')}"></div>
            <div class="field"><label>Opponent</label><input id="e_opp" value="${esc(v.opponent||'')}"></div>
          </div>
          <div class="field"><label>Notes</label><textarea id="e_notes">${esc(v.notes||'')}</textarea></div>
          <div class="field"><label>Visibility</label><select id="e_vis"><option>Public</option><option>Unlisted</option><option>Private</option></select></div>
          <div style="display:flex; gap:10px;">
            <button class="btn primary" onclick="saveVideoEdit('${v.id}')">${I.check} Save changes</button>
            <button class="btn ghost" onclick="document.getElementById('editModalBg').remove()">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  `);
  document.getElementById('e_type').value = v.type;
  document.getElementById('e_vis').value = v.visibility;
}
async function saveVideoEdit(id){
  try{
    await api(`/api/videos/${id}`, {method:'PATCH', body:{
      title: document.getElementById('e_title').value,
      videoDate: document.getElementById('e_date').value,
      videoType: document.getElementById('e_type').value,
      location: document.getElementById('e_loc').value,
      players: document.getElementById('e_players').value,
      opponent: document.getElementById('e_opp').value,
      notes: document.getElementById('e_notes').value,
      visibility: document.getElementById('e_vis').value,
    }});
    document.getElementById('editModalBg').remove();
    toast('Video updated');
    openPlayer(id);
    if(STATE.page==='videos') pageVideos();
    if(STATE.page==='calendar') pageCalendar();
  }catch(e){ toast(e.message, true); }
}

/* ============ PAGE: ABOUT ============ */
function pageAbout(){
  setRoot(`
    <div class="masthead"><h2>About Badminton Somanalli</h2></div>
    <div class="hero" style="grid-template-columns:1fr;">
      <div class="hero-info">
        <div class="eyebrow">Why this exists</div>
        <div class="hero-title" style="font-size:22px;">A personal archive, organized by the calendar</div>
        <p style="color:var(--line-dim); font-size:13.5px; line-height:1.7; max-width:640px;">
          Every badminton session gets filed under the day it happened. Upload a video, and it's automatically
          dated (from the file's own metadata when available), thumbnailed, and dropped onto the calendar —
          so months or years later you can open a date and remember exactly what you played.
        </p>
      </div>
    </div>
  `);
}

function emptyState(title, sub){ return `<div class="empty">${I.film}<h3>${esc(title)} 🏸</h3><p>${esc(sub)}</p></div>`; }
function errBox(msg){ return `<div class="empty">${I.alert}<h3>Something went wrong</h3><p>${esc(msg)}</p></div>`; }

/* ============ PLAYER MODAL ============ */
async function openPlayer(id){
  try{
    const v = await api(`/api/videos/${id}`);
    STATE._openVideo = v;
    const related = STATE._lastList ? STATE._lastList.filter(x=>x.videoDate===v.videoDate && x.id!==v.id) : [];
    document.getElementById('modalRoot').innerHTML = `
      <div class="modal-bg" onclick="if(event.target===this) closePlayer()">
        <div class="player-modal">
          <div class="player-stage">
            <button class="player-close" onclick="closePlayer()">${I.close}</button>
            <button class="player-fullscreen" onclick="goFullscreen()" title="Fullscreen">${I.fullscreen}</button>
            ${v.mediaType === 'photo'
              ? `<img id="playerMedia" src="${v.videoUrl}" alt="${esc(v.title)}" style="width:100%; height:100%; object-fit:contain; background:#000;">`
              : `<video id="playerMedia" src="${v.videoUrl}" controls autoplay playsinline poster="${v.thumbnailUrl||''}"></video>`}
          </div>
          <div class="player-info">
            <h2>${esc(v.title)}</h2>
            <div class="player-meta">
              <div>${I.date} ${fmtDate(v.videoDate)}</div>
              ${v.mediaType === 'photo' ? '' : `<div>${I.clock} ${fmtDur(v.duration)}</div>`}
              <div>${I.pin} ${esc(v.location)||'—'}</div>
              <div><span class="chip ${chipClass(v.type)}">${v.type}</span></div>
              <div><span class="chip ${v.visibility==='Public'?'public':'private'}">${v.visibility}</span></div>
            </div>
            <div class="player-actions">
              <button class="btn ghost" onclick="editVideo('${v.id}')">${I.edit} Edit information</button>
              <a class="btn ghost" href="${v.videoUrl}" download>${I.download} Download</a>
              <button class="btn ghost" onclick="shareVideo('${v.id}')">${I.share} Share</button>
              ${canDelete(v.id)? `<button class="btn danger" onclick="deleteVideo('${v.id}')">${I.trash} Delete</button>` : ''}
            </div>
            ${v.notes? `<p style="font-size:12.5px; color:var(--line-dim); margin-bottom:16px;">${esc(v.notes)}</p>`:''}
          </div>
        </div>
      </div>
    `;
  }catch(e){ toast(e.message, true); }
}
function closePlayer(){ document.getElementById('modalRoot').innerHTML=''; }
function goFullscreen(){
  const el = document.getElementById('playerMedia');
  if(!el) return;
  const req = el.requestFullscreen || el.webkitRequestFullscreen || el.webkitEnterFullscreen;
  if(req) req.call(el);
  else toast('Fullscreen isn\'t supported on this browser', true);
}
function shareVideo(id){
  const url = window.location.origin + '/?video=' + id;
  navigator.clipboard && navigator.clipboard.writeText(url).catch(()=>{});
  toast('Share link copied: /?video='+id);
}
async function deleteVideo(id){
  if(!confirm('Delete this video permanently? This cannot be undone.')) return;
  try{
    const token = myTokenFor(id);
    await api(`/api/videos/${id}`, { method:'DELETE', headers: token ? {'X-Delete-Token': token} : undefined });
    closePlayer(); toast('Video deleted');
    render();
  }catch(e){ toast(e.message, true); }
}

/* ============ ROOT RENDER ============ */
function setRoot(html){ document.getElementById('pageRoot').innerHTML = `<div class="page">${html}</div>`; }
const PAGES = { home:pageHome, videos:pageVideos, calendar:pageCalendar, matches:pageMatches, upload:pageUpload, about:pageAbout };
function render(){ renderNav(); (PAGES[STATE.page]||pageHome)(); }

/* ============ SEARCH ============ */
let searchDebounce;
document.getElementById('searchInput').addEventListener('input', (e)=>{
  STATE.search = e.target.value;
  clearTimeout(searchDebounce);
  searchDebounce = setTimeout(()=>{ if(STATE.page!=='videos') go('videos'); else pageVideos(); }, 250);
});

/* ============ BOOT ============ */
renderSidebarFoot();
render();
