const liveMap = document.getElementById('liveMap');
document.getElementById('refreshBtn').addEventListener('click', () => {
  // Reload the official transport map; it is the source of vehicle positions.
  const current = liveMap.src;
  liveMap.src = 'about:blank';
  requestAnimationFrame(() => { liveMap.src = current; });
  document.getElementById('updatedAt').textContent = 'Карта перезагружена: ' + new Date().toLocaleTimeString('ru-RU', {hour:'2-digit', minute:'2-digit'});
});
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
