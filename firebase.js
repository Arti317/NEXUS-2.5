// Synchronisation cloud : chaque clé du Store devient un document users/{uid}/data/{clé}.
const Sync={
  user:null,enabled:false,col:null,unsub:null,
  init(){
    const c=typeof FIREBASE_CONFIG!=='undefined'&&FIREBASE_CONFIG;
    if(!window.firebase||!c||!c.apiKey){Auth.render();return}
    this.enabled=true;
    firebase.initializeApp(c);this.auth=firebase.auth();this.db=firebase.firestore();
    this.db.enablePersistence({synchronizeTabs:true}).catch(()=>{});
    Auth.build();Auth.render();
    this.auth.onAuthStateChanged(u=>{
      if(u)this.start(u);
      else{this.stop();if(localStorage.getItem('nx.mode')!=='local')Auth.show()}
    });
  },
  wipe(){Object.keys(localStorage).filter(k=>k.startsWith('nexus_')).forEach(k=>localStorage.removeItem(k))},
  start(u){
    const prev=localStorage.getItem('nx.uid');
    if(prev&&prev!==u.uid)this.wipe();
    localStorage.setItem('nx.uid',u.uid);this.user=u;Auth.hide();Auth.render();
    this.col=this.db.collection('users').doc(u.uid).collection('data');
    let seeded=false;
    this.unsub=this.col.onSnapshot(snap=>{
      if(snap.empty&&snap.metadata.fromCache)return;
      if(!seeded){seeded=true;
        if(snap.empty){Object.keys(localStorage).filter(k=>k.startsWith('nexus_')).forEach(k=>{try{this.put(k.slice(6),JSON.parse(localStorage.getItem(k)))}catch{}});return}}
      let changed=false;
      snap.docChanges().forEach(c=>{
        if(c.type==='removed'||c.doc.metadata.hasPendingWrites)return;
        localStorage.setItem('nexus_'+c.doc.id,c.doc.data().v);changed=true});
      if(changed){applyTheme();Auth.render();Notifs.refresh();clearTimeout(this.t);
        this.t=setTimeout(()=>{if(!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))go()},200)}
    },e=>console.warn('NEXUS sync:',e.code));
  },
  stop(){if(this.unsub)this.unsub();this.unsub=null;this.user=null;this.col=null;Auth.render()},
  put(k,v){if(this.col)this.col.doc(k).set({v:JSON.stringify(v),t:Date.now()}).catch(e=>console.warn('NEXUS sync:',e.code))},
  push(k,v){if(this.user)this.put(k,v)},
  async logout(){await this.auth.signOut();this.wipe();localStorage.removeItem('nx.uid');location.reload()}
};
