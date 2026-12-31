const main=document.querySelector('#main'), all=window.versions;
const repo="https://github.com/aaaajjjaaa/pixel-ninja-run";
const icon='<i class="play"></i>';
const play=(v,txt='开始游戏')=>`<a class="btn" href="#play/${v}">${icon}${txt}</a>`;
const note=v=>`<a class="link" href="#log/${v}">更新详情 <span>↗</span></a>`;
const previous=i=>all[i+1]?'对比 v'+all[i+1].v:'初始版本';
const keymap=[['左右移动','A / D','← / →'],['跳跃 · 连按三段跳','空格','W / ↑'],['滑铲、下翻或速降','S','↓'],['冲刺','J / L','鼠标右键'],['使用武器','E'],['释放技能','R'],['大招','G'],['神话角色专属技','Q'],['菜单确认','Enter'],['暂停或返回','Esc']];
let group='全部',lastY=0,lastRoute='';
function tiles(){
 const items=all.filter(a=>group==='全部'||a.v[0]===group[0]);
 document.querySelector('#grid').innerHTML=items.map(({v,art,date,title},i)=>`<article><a class="thumb" href="#play/${v}" aria-label="开始游戏 ${v} ${title}"><img width="424" height="238" src="site/${art}.png" alt="" ${i>3?'loading="lazy"':''}><b>v${v}</b><span>${icon}</span></a><div class="meta"><div><h3><a href="#play/${v}">${title}</a></h3><time>${date.replaceAll('-','.')}</time></div>${note(v)}</div></article>`).join('');
 document.querySelectorAll('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.filter===group));
}
function home(){
 main.innerHTML=`<section class="hero"><div class="copy"><div class="tag"><em></em> 最新版本　v3.7</div><h1>绝望的同盟</h1><p>武士将军与忍者大师同时出战。<br>穿过极夜冰原，迎接第四章的双首领试炼。</p><div class="actions">${play('3.7')}<a class="secondary" href="#log/3.7">本次更新 <span>↗</span></a></div></div></section>
 <section><div class="heading"><h2>选择版本 <small>${all.length}</small></h2><div class="filters" aria-label="版本系列">${['全部','3.x','2.x','1.x','0.x'].map(x=>`<button data-filter="${x}">${x}</button>`).join('')}</div></div>
 <div id="grid"></div></section>`;
 tiles();document.querySelectorAll('[data-filter]').forEach(el=>el.onclick=()=>{group=el.dataset.filter;tiles()});
}
function log(a){
 const i=all.indexOf(a);
 main.innerHTML=`<h2 class="section-title">版本更新</h2><div class="logs"><aside>${all.map(b=>`<a href="#log/${b.v}" class="${a===b?'current':''}"><b>v${b.v}</b> ${b.title}</a>`).join('')}</aside>
 <section class="paper"><div class="tag">v${a.v}　/　${previous(i)}</div><h1>${a.title}</h1><time>约 ${a.date}　·　按归档目录时间整理</time><p>${a.blurb}</p>
 <div class="actions">${play(a.v,'玩这个版本')}<a class="link" href="${repo}/blob/main/docs/changes/${a.v}.md" target="_blank" rel="noopener">数值与源码对照 ↗</a></div>
 ${a.changes.map(([t,d])=>`<h3>${t}</h3><p>${d}</p>`).join('')}
 <div class="adj">${[i-1,i+1].map(k=>all[k]?`<a href="#log/${all[k].v}">${k<i?'← 新版':'旧版'} v${all[k].v}${k>i?' →':''}</a>`:'<span></span>').join('')}</div></section></div>`;
 const side=main.querySelector('aside'),on=side.querySelector('.current');
 side.scrollTop=on.offsetTop-side.offsetTop-80;side.scrollLeft=on.offsetLeft-side.offsetLeft-14;
}
function guide(){
 main.innerHTML=`<h2 class="section-title">操作指南</h2><div class="guide"><section class="paper"><div class="tag">v3.7　/　键盘与鼠标</div><h1>基础操作</h1>${keymap.map(([t,...keys])=>`<div class="keys"><span>${t}</span>${keys.map(k=>'<kbd>'+k+'</kbd>').join('')}</div>`).join('')}</section><section class="paper"><h3>第一次跑酷</h3><p>用方向键和回车从故事模式进入序章。第一跳越过障碍，后两跳留给空中的追兵。绳桥上按下可以翻到另一侧。</p><h3>怎么攻击首领？</h3><p>拾取蓝色能量球会自动投出手里剑。部分角色、装备和特殊关卡有各自的操作提示，早期版本尚未开放所有技能。</p><h3>绝望的同盟在哪里？</h3><p>在 3.7 通关第四章 4-7 零度神域后，从 4-8 进入。两位首领各自变换阶段，别只盯着一条血条。</p><h3>存档与设备</h3><p>建议使用电脑或横屏游玩。点击游戏画面即可恢复键盘焦点。换版会结束当前对局，进度只保存在此浏览器。清除网站数据会移除存档。</p>${play('3.7')}</section></div>`
}
function launch(a){
 main.innerHTML=`<section class="player"><div class="controls"><a href="#home">← 返回大厅</a><select aria-label="切换游戏版本">${all.map(b=>`<option value="${b.v}" ${b===a?'selected':''}>v${b.v}　${b.title}</option>`).join('')}</select><button id="full">⛶　全屏</button></div><div class="screen"><div id="load">正在载入 v${a.v}　…</div></div><div class="tips"><span>点击画面操作　·　切换版本将结束当前对局</span><a href="${a.v}/game.html" target="_blank" rel="noopener">独立窗口 ↗</a></div></section>`;
 const scr=main.querySelector('.screen'),frame=document.createElement('iframe');
 frame.title='忍者跑酷 v'+a.v;frame.allowFullscreen=true;
 frame.allow='autoplay; fullscreen; gamepad';
 frame.onload=()=>{try{if(!frame.contentDocument.querySelector('canvas'))throw Error()}catch{document.querySelector('#load').textContent='加载失败，请刷新或在独立窗口打开';return}
 frame.style.visibility='visible';document.querySelector('#load')?.remove();frame.focus()};
 frame.src=a.v+'/game.html';scr.append(frame);
 main.querySelector('select').onchange=e=>location.hash='play/'+e.target.value;
 const full=main.querySelector('#full');
 full.onclick=async()=>{try{if(!scr.requestFullscreen)throw Error();await scr.requestFullscreen();frame.focus()}catch{window.open(frame.src,'_blank','noopener')}};
}
function render(){
 const [route='home',id]=location.hash.slice(1).split('/'),page=['log','help','play'].includes(route)?route:'home';
 if(lastRoute==='home')lastY=scrollY;
 const a=all.find(x=>x.v===id)||all[0];
 document.body.classList.toggle('playing',page==='play');
 document.querySelectorAll('nav a').forEach(el=>el.classList.toggle('on',el.hash==='#'+(page==='play'?'home':page)));
 document.title=({home:'游戏大厅',play:'v'+a.v+' '+a.title,log:'版本更新 · v'+a.v,help:'操作指南'})[page]+' · 忍者跑酷';
 ({home,log,play:launch,help:guide})[page](a);
 window.scrollTo(0,page==='home'?lastY:0);lastRoute=page;
}
history.scrollRestoration='manual';addEventListener('hashchange',render);render();
