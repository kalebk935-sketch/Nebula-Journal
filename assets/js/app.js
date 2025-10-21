/* Logique partagée : stockage simple dans localStorage
Structure d'un post:
{
  id: 'uuid',
  title: 'Titre',
  content: 'HTML ou texte',
  image: 'data:image/png;base64,...' OR null,
  published: true/false,
  createdAt: 167xxx,
  updatedAt: 167xxx
}
*/

const STORAGE_KEY = 'nebula_posts_v1';

function readPosts(){
  const raw = localStorage.getItem(STORAGE_KEY);
  if(!raw) return [];
  try{ return JSON.parse(raw) }catch(e){ console.error('parse error',e); return [] }
}

function savePosts(posts){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,8) }

function getPostById(id){ return readPosts().find(p=>p.id===id) }

function formatDate(ts){
  const d=new Date(ts);
  return d.toLocaleString('fr-FR');
}

// small util to convert file to base64
function fileToDataURL(file){
  return new Promise((res,rej)=>{
    const reader = new FileReader();
    reader.onload = ()=>res(reader.result);
    reader.onerror = ()=>rej(reader.error);
    reader.readAsDataURL(file);
  })
}

// Render excerpt for cards
function excerpt(str, n=140){
  if(!str) return '';
  const s = str.replace(/<[^>]*>?/gm,'');
  return s.length>n? s.slice(0,n).trim()+'...': s;
}

// Simple router helpers
function qs(sel){ return document.querySelector(sel) }
function qsa(sel){ return document.querySelectorAll(sel) }

