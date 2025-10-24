// ===============================
// Sistema de "Me gusta" persistente
// ===============================
let likes = parseInt(localStorage.getItem('likes')) || 0;
let liked = localStorage.getItem('liked') === 'true';

// Inicializar valores al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('likes').textContent = likes;
  document.getElementById('likeBtn').textContent = liked ? '❤️ Me gusta' : '🤍 Me gusta';
});

// Función para dar/quitar "me gusta"
function like() {
  liked = !liked;
  likes += liked ? 1 : -1;
  document.getElementById('likes').textContent = likes;
  document.getElementById('likeBtn').textContent = liked ? '❤️ Me gusta' : '🤍 Me gusta';
  localStorage.setItem('likes', likes);
  localStorage.setItem('liked', liked);
}

// ===============================
// Cambiar imagen principal
// ===============================
function swap(img) {
  document.querySelectorAll('#thumbs img').forEach(i => i.classList.remove('selected'));
  img.classList.add('selected');
  document.getElementById('mainImg').src = img.src + '&auto=format';
  document.getElementById('modelTitle').textContent = 'Nike Champions — ' + (img.alt || 'Modelo');
}

// ===============================
// Mostrar / ocultar detalles
// ===============================
function toggleDetails() {
  const d = document.getElementById('details');
  d.style.display = d.style.display === 'none' ? 'block' : 'none';
}

// ===============================
// Búsqueda simulada
// ===============================
function searchModel() {
  const q = document.getElementById('searchInput').value.trim();
  if (!q) return alert('Escribe el nombre del modelo a buscar');
  document.getElementById('modelTitle').textContent = 'Resultados: ' + q;
  alert('Búsqueda simulada: ' + q);
}

// ===============================
// Marcar como publicada
// ===============================
function markPublished() {
  const el = document.getElementById('publishIndicator');
  el.classList.remove('miss');
  el.classList.add('ok');
  el.querySelector('div strong').textContent = 'Publicada en GitHub Pages';
  el.querySelector('div div').textContent = 'index.html subido y Pages activado.';
  alert('Marca como publicada.');
}

// ===============================
// Restablecer todo el estado
// ===============================
function resetState() {
  likes = 0;
  liked = false;
  localStorage.removeItem('likes');
  localStorage.removeItem('liked');

  document.getElementById('likes').textContent = likes;
  document.getElementById('likeBtn').textContent = '🤍 Me gusta';
  document.getElementById('modelTitle').textContent = 'Nike Champions — Air Classic';
  document.getElementById('mainImg').src = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&q=80';
  document.getElementById('details').style.display = 'none';
  
  document.querySelectorAll('#thumbs img').forEach((i, idx) => {
    i.classList.toggle('selected', idx === 0);
  });
  
  const el = document.getElementById('publishIndicator');
  el.classList.remove('ok');
  el.classList.add('miss');
  el.querySelector('div strong').textContent = 'Publicar en GitHub Pages';
  el.querySelector('div div').textContent = 'Pendiente: subir index.html al repositorio.';
}

// ===============================
// Cambiar tema (oscuro / claro)
// ===============================
function toggleTheme() {
  const root = document.documentElement.style;
  if (root.getPropertyValue('--bg') === '#0f1724') {
    // Modo claro
    root.setProperty('--bg', '#f7f9fb');
    root.setProperty('--card', '#ffffff');
    root.setProperty('--accent', '#0ea5e9');
    root.setProperty('--muted', '#4b5563');
    document.body.style.color = '#041423';
  } else {
    // Modo oscuro
    root.setProperty('--bg', '#0f1724');
    root.setProperty('--card', '#0b1120');
    root.setProperty('--accent', '#ffdd57');
    root.setProperty('--muted', '#9aa4b2');
    document.body.style.color = '#e6eef6';
  }
}
