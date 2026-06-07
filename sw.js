// Nome da versão do cache (altere quando quiser forçar atualização)
const CACHE_NAME = 'financeai-v1';

// Arquivos que serão armazenados para uso offline
const urlsToCache = [
  '.',              // Página inicial
  'index.html',     // O próprio HTML
  'manifest.json'   // Manifesto do PWA
];

// Instalação: baixa e guarda os arquivos no cache
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Service Worker: Cacheando arquivos');
        return cache.addAll(urlsToCache);
      })
      .catch(err => console.log('Falha ao cachear:', err))
  );
});

// Ativação: limpa caches antigos
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log('Service Worker: Removendo cache antigo', cache);
            return caches.delete(cache);
          }
        })
      );
    })
  );
});

// Intercepta as requisições de rede
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Retorna do cache se encontrado, senão busca na rede
        return response || fetch(event.request);
      })
      .catch(() => {
        // Se falhar (offline e não estiver em cache), retorna página de fallback
        console.log('Service Worker: Offline - recurso não disponível');
      })
  );
});