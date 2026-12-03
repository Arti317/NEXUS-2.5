const Auth={
  signup:false,
  MSG:{'auth/invalid-credential':'Email ou mot de passe incorrect.','auth/invalid-email':'Adresse email invalide.','auth/email-already-in-use':'Un compte existe déjà avec cet email.','auth/weak-password':'Mot de passe trop court (6 caractères minimum).','auth/too-many-requests':'Trop de tentatives. Réessaie plus tard.','auth/network-request-failed':'Connexion impossible. Vérifie ta connexion.'},
  build(){
    const b=this.box=document.createElement('div');b.id='au';b.hidden=true;
    b.innerHTML=`<form class="abox" id="af"><div class="brand">NEXUS</div><h2 id="at"></h2><input id="an" placeholder="Prénom" autocomplete="given-name" maxlength="40"><input id="ae" type="email" placeholder="Email" autocomplete="email" required><input id="ap" type="password" placeholder="Mot de passe" autocomplete="current-password" required minlength="6"><p id="aerr" role="alert"></p>
    <button class="btn" id="ab"></button><button type="button" class="btn ghost" id="asw"></button><button type="button" class="linkbtn" id="afg">Mot de passe oublié</button><button type="button" class="linkbtn" id="aloc">Continuer sans compte</button></form>`;
    document.body.appendChild(b);
    const q=s=>b.querySelector(s),err=m=>q('#aerr').textContent=m;
    const mode=()=>{q('#at').textContent=this.signup?'Créer un compte':'Connexion';q('#an').hidden=!this.signup;q('#ab').textContent=this.signup?'Create account':'Sign in';q('#asw').textContent=this.signup?'J’ai déjà un compte':'Créer un compte';q('#ap').autocomplete=this.signup?'new-password':'current-password';err('')};
    mode();
    q('#asw').onclick=()=>{this.signup=!this.signup;mode()};
    q('#aloc').onclick=()=>{localStorage.setItem('nx.mode','local');this.hide();this.render()};
    q('#afg').onclick=async()=>{const e=q('#ae').value.trim();if(!e)return err('Entre ton email ci-dessus.');
      try{await Sync.auth.sendPasswordResetEmail(e);err('Email de réinitialisation envoyé.')}catch(x){err(this.MSG[x.code]||'Erreur : '+x.code)}};
    q('#af').onsubmit=async ev=>{ev.preventDefault();err('');const e=q('#ae').value.trim(),p=q('#ap').value,n=q('#an').value.trim();
      try{
        if(this.signup){const c=await Sync.auth.createUserWithEmailAndPassword(e,p);if(n){await c.user.updateProfile({displayName:n});Store.set('settings',{...Store.get('settings',{}),name:n})}}
        else await Sync.auth.signInWithEmailAndPassword(e,p);
        localStorage.removeItem('nx.mode');
      }catch(x){err(this.MSG[x.code]||'Erreur : '+x.code)}};
  },
  show(){if(this.box)this.box.hidden=false},
  hide(){if(this.box)this.box.hidden=true},
  render(){
    const u=Sync.user,s=Store.get('settings',{}),el=document.getElementById('user');
    el.innerHTML=u?`<div>${esc(s.name||u.displayName||'Arthur')}</div><small>${esc(u.email)}</small><div><button class="btn ghost" id="lo" style="margin-top:8px">Logout</button></div>`
      :`<div>${esc(s.name||'Arthur')}</div><small>Mode local</small>${Sync.enabled?'<div><button class="btn ghost" id="li" style="margin-top:8px">Sign in</button></div>':''}`;
    const lo=el.querySelector('#lo'),li=el.querySelector('#li');
    if(lo)lo.onclick=()=>Sync.logout();
    if(li)li.onclick=()=>{localStorage.removeItem('nx.mode');this.show()};
  }
};
