// Reader: rend la liste sur index.html
(function(){
  if(!document.getElementById('posts') && !document.getElementById('article')) return;
  const posts = readPosts().filter(p=>p.published).sort((a,b)=>b.createdAt-a.createdAt);

  // page liste
  const listEl = document.getElementById('posts');
  if(listEl){
    if(posts.length===0){ listEl.innerHTML = '<p class="small">Aucun article pour l\'instant. Sois le premier à publier !</p>'; return }
    listEl.innerHTML = '';
    posts.forEach(p=>{
      const div = document.createElement('article'); div.className='card';
      const img = p.image? `<img src="${p.image}" alt="couverture">` : '';
      div.innerHTML = `
        ${img}
        <h3>${p.title}</h3>
        <p>${excerpt(p.content, 120)}</p>
        <div class="meta">
          <span>${formatDate(p.createdAt)}</span>
          <a class="btn" href="post.html?id=${p.id}">Lire</a>
        </div>`;
      listEl.appendChild(div);
    })
  }

  // page article unique
  const artEl = document.getElementById('article');
  if(artEl){
    const params = new URLSearchParams(location.search);
    const id = params.get('id');
    const post = getPostById(id);
    if(!post){ artEl.innerHTML = '<p class="small">Article introuvable.</p>'; return }
    artEl.innerHTML = `
      ${post.image? `<img src="${post.image}" alt="couverture">` : ''}
      <h1>${post.title}</h1>
      <div class="date">Publié le ${formatDate(post.createdAt)}</div>
      <div>${post.content}</div>
    `;
  }
})();

