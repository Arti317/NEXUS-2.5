Pages.dashboard={icon:'🏠',title:'Dashboard',desc:'Ta journée en un coup d’œil.',
render(el){
  const t=Store.get('tasks',[]),left=t.filter(x=>x.status!=='done'),pct=t.length?Math.round(100*(t.length-left.length)/t.length):0;
  const goals=Store.get('goals',[]),h=new Date().getHours();
  const hi=h<5?'Good evening':h<12?'Good morning':h<18?'Good afternoon':'Good evening';
  el.innerHTML=`<div class="hello"><h2>${hi}, ${esc(Store.get('settings',{}).name||'Arthur')}.</h2><div class="sub">${new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})} · <span class="clock" id="clk"></span></div><div class="sub">Stay focused. Keep progressing.</div></div>
  <div class="grid"><div class="card"><h3>Today</h3><div class="big">${left.length}</div><div class="sub">tâche${left.length>1?'s':''} restante${left.length>1?'s':''}</div>${left.slice(0,3).map(x=>`<div style="margin-top:8px">${esc(x.title)}</div>`).join('')}</div>
  <div class="card"><h3>Daily progress</h3><div class="big">${pct} %</div><div class="bar" style="margin-top:12px"><i style="width:${pct}%"></i></div></div>
  <div class="card"><h3>Goals</h3><div class="big">${goals.length}</div>${goals.slice(0,3).map(g=>`<div style="margin-top:8px">${esc(g.title)} <b>${g.pct}%</b></div>`).join('')}</div></div>
  <div class="card" style="margin-top:16px"><h3>Quick actions</h3><div class="quick"><a class="btn" href="#tasks">+ Task</a><a class="btn" href="#goals">+ Goal</a><a class="btn" href="#athlete">+ Training</a></div></div>`;
  const clk=el.querySelector('#clk'),tick=()=>{if(clk.isConnected)clk.textContent=new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})};tick();setInterval(tick,1000*20);}};
