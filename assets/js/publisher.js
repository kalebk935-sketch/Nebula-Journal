// Publisher logic
(function(){
  if(!document.getElementById('editor') && !document.getElementById('auth')) return;

  const DEFAULT_PASS = '1234'; // change-le si tu veux
  const authCard = document.getElementById('auth');
  const editor = document.getElementById('editor');
  const pwd = document.getElementById('pwd');
  const loginBtn = document.getElementById('loginBtn');

  const titleInput = document.getElementById('title');
  const coverInput = document.getElementById('cover');
  const contentInput = document.getElementById('content');
  const publishBtn = document.getElementById('publish');
  const saveDraftBtn = document.getElementById('saveDraft');
  const clearAllBtn = document.getElementById('clearAll');
  const manageList = document.getElementById('manageList');

  // login
  loginBtn.addEventListener('click', ()=>{
    if(pwd.value === DEFAULT_PASS){
      authCard.style.display='none'; editor.style.display='block'; renderManage();
    } else { alert('Mot de passe incorrect') }
  });

  // publish
  publishBtn.addEventListener('click', async ()=>{
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    if(!title || !content){ alert('Titre et contenu requis'); return }
    let img = null;
    if(coverInput.files && coverInput.files[0]) img = await fileToDataURL(coverInput.files[0]);
    const posts = readPosts();
    const newPost = { id: uid(), title, content, image: img, published: true, createdAt: Date.now(), updatedAt: Date.now() };
    posts.push(newPost); savePosts(posts); alert('Publié !'); renderManage();
  });

  saveDraftBtn.addEventListener('click', async ()=>{
    const title = titleInput.value.trim() || 'Sans titre';
    const content = contentInput.value.trim() || '';
    let img = null;
    if(coverInput.files && coverInput.files[0]) img = await fileToDataURL(coverInput.files[0]);
    const posts = readPosts();
    const newPost = { id: uid(), title, content, image: img, published: false, createdAt: Date.now(), updatedAt: Date.now() };
    posts.push(newPost); savePosts(posts); alert('Brouillon sauvegardé'); renderManage();
  });

  clearAllBtn.addEventListener('click', ()=>{
    if(confirm('Supprimer tous les articles du stockage local ?')){ localStorage.removeItem(STORAGE_KEY); renderManage(); }
  });

  function renderManage(){
    const posts = readPosts().sort((a,b)=>b.createdAt-a.createdAt);
    if(posts.length===0){ manageList.innerHTML='<p class="small">Aucun article</p>'; return }
    manageList.innerHTML='';
    posts.forEach(p=>{
      const el = document.createElement('div'); el.className='card';
      el.style.marginBottom='10px';
      el.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <strong>${p.title}</strong>
            <div class="small">${formatDate(p.createdAt)} • ${p.published? 'Publié' : 'Brouillon'}</div>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn edit">Éditer</button>
            <button class="btn ghost toggle">${p.published? 'Dépublier' : 'Publier'}</button>
            <button class="btn ghost del">Supprimer</button>
          </div>
        </div>
      `;
      manageList.appendChild(el);

      el.querySelector('.del').addEventListener('click', ()=>{
        if(confirm('Supprimer cet article ?')){
          const next = readPosts().filter(x=>x.id!==p.id); savePosts(next); renderManage();
        }
      });

      el.querySelector('.toggle').addEventListener('click', ()=>{
        const all = readPosts().map(x=> x.id===p.id? {...x, published: !x.published, updatedAt: Date.now() } : x );
        savePosts(all); renderManage();
      });

      el.querySelector('.edit').addEventListener('click', ()=>{
        // charger dans l'éditeur (édition basique : suppression de l'ancien et création d'un nouveau à la publication)
        titleInput.value = p.title; contentInput.value = p.content; // cover non rechargée
        // supprimer l'ancien pour éviter doublons si on publie
        const remaining = readPosts().filter(x=>x.id!==p.id); savePosts(remaining);
        renderManage();
        window.scrollTo({top:0,behavior:'smooth'});
      });
    });
  }

})();

