(() => {
  const $ = selector => document.querySelector(selector);
  // Cloudflare Pages strips .html while GitHub Pages retains it.
  const path = location.pathname.replace(/^(\/(?:page_[\w-]+|posts\/[\w-]+))\/?$/, '$1.html');
  const posts = [...(window.PEAKPARK_POSTS || [])].sort((a,b)=>b.date.localeCompare(a.date));
  const current = posts.find(p=>p.file===path);
  const section = path.match(/page_(\w+)\.html/)?.[1];
  const params = new URLSearchParams(location.search);
  let en = params.get('lang')==='en';
  try { if (!params.has('lang')) en = localStorage.getItem('pp-lang')==='en'; } catch {}
  const t = (zh,english)=>en?english:zh;
  const labels = {car:t('汽车','Cars'),photo:t('影像','Photos'),lab:t('硬件','Hardware'),
    travel:t('旅行','Travel'),music:t('音乐','Music')};
  const esc = value => String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;')
    .replaceAll('>','&gt;').replaceAll('"','&quot;');
  const version = p => '?v='+encodeURIComponent((p.updated||p.date).replaceAll('.',''));
  const link = (url,text)=>'<a href="'+esc(url)+'">'+esc(text)+'</a>';
  const topic = key => link('/overview.html#'+key,labels[key]||key);
  const names={blog:t('文章','Blog'),photo:t('影像','Photos'),web:t('网页实验室','Web Lab'),about:t('关于','About')};
  const target=k=>k==='about'?'/index.html#about':'/page_'+k+'.html';
  const samples=[
    ['ticket',t('落單編號 4292','Order No. 4292'),t('用一张热敏小票试验窄幅排版、虚线和大号数字。','A narrow receipt with dotted rules and oversized numerals.')],
    ['terminal',t('初代观测站','Original station'),t('用字符画和键盘光标搭出最早的首页。','The original home page in ASCII art with keyboard navigation.')],
    ['music',t('终端播放器','Audio terminal'),t('把播放控制放进命令行界面。','Playback controls in a command-line interface.')]
  ];
  const gallery=()=>'<p>'+t('这里用可以直接打开的网页，试试不同的排版、视觉风格和交互。','A collection of working pages exploring layout, visual style and interaction.')+'</p>'+
    samples.map(([id,name,desc],i)=>'<a class="sample" href="'+(id==='terminal'?'/terminal.html':target(id))+'"><b>0'+(i+1)+'　'+name+' ↗</b><small>'+desc+'</small></a>').join('');
  const title = p => en && p.en?.title || p.title;
  const row = p => `<a class="entry" href="${esc(p.file+version(p))}">
    ${p.cover?'<img loading="lazy" alt="" src="'+esc(p.cover+version(p))+'">':''}
    <span><time>${esc(p.date)}</time><strong>${esc(title(p))}</strong>
    ${esc(en && p.en?.summary || p.summary)}${en?'<small>Chinese original</small>':''}</span></a>`;
  function themeButton(mode,label,pathData){
    return `<button data-theme-choice="${mode}" title="${label}" aria-label="${label}">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${pathData}"/></svg>
    </button>`;
  }
  // Deliberately curated, independent of the automatic article index.
  const photos = [
  "/posts/images/beijing-2025/bj-78.jpg",
  "/posts/images/camera-last/cam-53.jpg",
  "/posts/images/camera-last/cam-54.jpg",
  "/posts/images/camera-last/cam-55.jpg",
  "/posts/images/camera-last/cam-56.jpg",
  "/posts/images/camera-last/cam-57.jpg",
  "/posts/images/camera-last/cam-58.jpg",
  "/posts/images/kl-39h/kl-20.jpg"
];
  const station = $('#station');
  const home = $('#portal');
  const blog = link('/page_blog.html',t('全部文章','Articles'));
  const heading = (a,b)=>'<h2>'+t(a,b)+'</h2>';
  const notice = window.PEAKPARK_POSTS?t('暂无记录','No records'):t('目录加载失败，请刷新','Archive unavailable. Reload to retry.');
  document.documentElement.lang=t('zh-CN','en');
  document.body.insertAdjacentHTML('afterbegin',`<header class="pp bar"><nav>
    ${link('/index.html','PEAKPARK')} · ${Object.keys(names).map(k=>link(target(k),names[k])).join('')}</nav>
    <div class="tools">
      <div class="pp-theme" role="group" aria-label="${t('显示主题','Theme')}">
        ${themeButton('light',t('浅色','Light'),'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0')}
        ${themeButton('dark',t('深色','Dark'),'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z')}
      </div>
      <button id="pp-language" title="${t('切换至 English','Switch to Simplified Chinese')}" aria-label="${t('切换至英语','Switch to Simplified Chinese')}">
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
          <circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/>
        </svg>${t('EN','ZH')}
      </button></div></header>`);
  $('#pp-language').onclick=()=>{
    const lang=t('en','zh');
    try {localStorage.setItem('pp-lang',lang);} catch {}
    params.set('lang',lang);
    location.search=params.toString();
  };
  if(station){
    const bar=$('.pp.bar nav');
    bar.innerHTML=link('/terminal.html',t('远程观测站','Remote observation station'))+' / PEAK 01';
    const dirs=Object.keys(names);
    const directory=$('#directory'), panel=$('#readout');
    const records=k=>k==='blog'?posts:posts.filter(p=>p.sections?.includes(k));
    directory.innerHTML=dirs.map(k=>link(target(k),names[k])).join('');
    const items=Array.from(directory.querySelectorAll('a'));
    let selected;
    function show(i){
      if(i===selected)return;
      selected=i;
      const k=dirs[i], list=records(k);
      items.forEach((a,n)=>a.classList.toggle('selected',i===n));
      const heading='<h2><span>'+names[k]+'</span><small>'+String(i+1).padStart(2,'0')+' / 0'+dirs.length+'</small></h2>';
      if(k==='web'){
        panel.innerHTML=heading+gallery();
        return;
      }
      if(k==='about'){
        panel.innerHTML=heading+'<p>'+t('这里记录我的硬件实验、用车经历、旅行和摄影。','Notes on my hardware experiments, cars, travel and photography.')+'</p>'+link('/terminal.html',t('旧版终端 →','Classic terminal →'));
        return;
      }
      const lines=list.slice(0,6).map(p=>`<a class="logline" href="${esc(p.file+version(p))}"><time>${esc(p.date)}</time><span>${esc(title(p))}</span></a>`).join('');
      const preview=k==='photo'?'<a class="strip" href="/page_photo.html" aria-label="'+names.photo+'">'+photos.slice(0,2).map(src=>'<img src="'+src+'" alt="">').join('')+'</a>':'';
      panel.innerHTML=heading+preview+(lines||notice)+
        (list.length===1?'<p>'+esc(en && list[0].en?.summary||list[0].summary)+'</p>':'')+
        '<div class="open">'+link(target(k),t('进入','Open')+' '+names[k]+' →')+'</div>';
    }
    function sync(){
      const k=location.hash.slice(1);
      if(/^\d{4}$/.test(k)){location.replace('/overview.html#'+k);return;}
      if(k==='ticket'||k==='music')return show(dirs.indexOf('web'));
      if(['car','travel','lab'].includes(k)){location.replace('/overview.html#'+k);return;}
      pinned=dirs.includes(k);show(Math.max(0,dirs.indexOf(k)));
    }
    let pinned=false, timer;
    function choose(i){
      clearTimeout(timer);
      pinned=true;
      show(i);
    }
    items.forEach((a,i)=>{
      a.onpointerenter=e=>{
        if(e.pointerType!=='mouse'||pinned)return;
        clearTimeout(timer);
        timer=setTimeout(()=>show(i),180);
      };
      a.onpointerleave=()=>clearTimeout(timer);
      a.onfocus=()=>{if(a.matches(':focus-visible'))choose(i);};
      a.onclick=e=>{
        if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
        if(e.detail===0&&dirs[i]!=='about')return;
        if(!pinned||selected!==i||dirs[i]==='about'){
          e.preventDefault();
          choose(i);
          history.replaceState(null,'','#'+dirs[i]);
        }
      };
    });
    window.addEventListener('keydown',e=>{
      if(e.key==='Escape'){pinned=false;clearTimeout(timer);return;}
      if(e.altKey||e.metaKey||e.ctrlKey||e.target.closest('button,input,textarea'))return;
      if(['ArrowDown','ArrowUp'].includes(e.key)){
        e.preventDefault();
        const next=(selected+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
        choose(next);items[next].focus();
      }else if(e.key==='Enter'&&(!e.target.closest('a')||directory.contains(e.target))){
        e.preventDefault();items[selected].click();
      }
    });
    window.addEventListener('hashchange',sync);
    sync();
    $('#keys').textContent=t('单击固定 · 再点进入 · Esc 恢复悬停','CLICK TO PIN · AGAIN TO OPEN · ESC TO UNPIN');
    $('#signal').textContent=t('正在连接…','CONNECTING…');
    setTimeout(()=>$('#signal').textContent=t('已连接','CONNECTED')+'  /  '+posts.length+t(' 篇记录',' RECORDS'),550);
    return;
  }
  function renderHome(){
    const key=location.hash.slice(1);
    const byTopic=k=>posts.filter(p=>p.sections?.includes(k));
    const years=[...new Set(posts.map(p=>p.date.slice(0,4)))];
    const filter=Object.hasOwn(labels,key)?labels[key]:years.includes(key)?key:'';
    const list=!filter?posts:years.includes(key)?posts.filter(p=>p.date.startsWith(key)):byTopic(key);
    const pick=posts.find(p=>p.cover && !list.includes(p))||posts.find(p=>p.id==='last-camera')||posts[0];
    home.className='pp';
    home.innerHTML=`<h1>PEAKPARK</h1><small>PEAK 01　/　${t('个人观测档案站','Personal Observation Archive')}</small>
      <div class="grid"><aside>${heading('按主题','Topics')}${link('#all',t('全部','All')+' · '+posts.length)}
      ${Object.keys(labels).map(k=>link('#'+k,labels[k]+' · '+byTopic(k).length)).join('')}
      <br>${heading('年份','Years')}${years.map(y=>link('#'+y,y)).join('')}</aside>
      <section class="feed">${heading(filter||'近期更新',filter||'Latest')}${list.map(row).join('')||notice}<p>${blog}</p></section>
      <aside>${heading('档案选读','From the archive')}${pick?
        '<a href="'+esc(pick.file+version(pick))+'">'+(pick.cover?'<img class="cover" alt="" src="'+esc(pick.cover)+'">':'')+esc(title(pick))+'</a>':''}
      <br>${heading('关于本站','About')}<p>${t('这里收录我的硬件实验、用车经历、旅行和摄影记录。','Notes on my hardware experiments, cars, journeys and photography.')}</p>
      ${link('/terminal.html',t('旧版终端','Classic terminal'))}</aside></div>`;
    document.title='PEAKPARK · '+(filter||t('个人观测站','Observation station'));
  }
  if(home){renderHome();window.addEventListener('hashchange',renderHome);return;}
  function set(selector,value){if($(selector)) $(selector).textContent=value;}
  set('.back-link, .music-nav a',current?t('← 全部文章','← Articles'):t('← 首页','← Home'));
  set('.content-kicker','PEAKPARK / '+(labels[section]||t('文章','Articles')));
  if(section==='web'){
    document.title=names.web+' / Peakpark';
    set('.content-kicker','PEAKPARK / '+names.web);
    $('#samples').innerHTML=gallery();
    return;
  }
  if(section==='ticket'||section==='music'){
    const back=$('.back-link, .music-nav a');
    back.href=target('web');
    back.textContent='← '+names.web;
    if(section==='ticket'){
      set('.content-kicker','PEAKPARK / 001');
      set('.order-label',t('落單編號','ORDER NUMBER'));
      return;
    }
  }
  if(section==='blog'){
    const requested=posts.find(p=>p.id===params.get('p'));
    if(requested){location.replace(requested.file+version(requested));return;}
    set('.blog-count',posts.length+t(' 篇文章',' articles'));
    $('.post-list').classList.add('pp');
    $('.post-list').innerHTML=(posts.map(row).join('')||notice)+link('/overview.html',t('按主题和年份浏览 →','Browse by topic and year →'));
    return;
  }
  const matches=posts.filter(p=>current?p!==current && (
    current.related?.includes(p.id)||p.related?.includes(current.id)||
    p.sections?.some(k=>current.sections?.includes(k))):p.sections?.includes(section));
  if(current){
    const text=$('.post-body')||$('main');
    text.lang='zh-CN';
    if(en) $('.content-kicker').insertAdjacentHTML('afterend','<p lang="en">'+esc(title(current))+' · Chinese original</p>');
  }
  if(section==='photo'){
    const wall=$('.masonry');
    wall.innerHTML=photos.map((src,i)=>{
      const source=posts.find(p=>p.cover && p.cover.slice(0,p.cover.lastIndexOf('/')+1)===src.slice(0,src.lastIndexOf('/')+1));
      const name=source?title(source):names.photo;
      return '<a class="photo-card" href="'+src+'"><img src="'+src+'" alt="'+esc(name)+' / 0'+(i+1)+'"><span class="photo-info">'+esc(name)+'</span></a>';
    }).join('');
    wall.querySelectorAll('img').forEach(img=>{
      const hide=()=>{img.parentElement.hidden=true;};
      img.onerror=hide;
      if(img.complete&&!img.naturalWidth)hide();
    });
  }
  if(section==='music'){
    set('.station-label',t('声音档案 / 001','Audio archive / 001'));
    set('.track-index',t('当前曲目','Now loaded'));
    set('.key-hint',t('空格 播放或暂停　← → 快进或后退','Space Play / Pause · ← → Seek'));
  }
  const links='<div class="pp links">'+(current?(current.sections||[]).map(topic).join(''):'')+
    (matches.length?heading('关联文章','Related articles')+matches.map(p=>link(p.file+version(p),title(p))).join(''):'')+'</div>';
  const anchor=$('.back-link, .music-nav');
  if(anchor) anchor.insertAdjacentHTML('beforebegin',links);
  else $('main').insertAdjacentHTML('afterbegin',links);
})();
