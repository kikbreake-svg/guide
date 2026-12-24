/* 온라인이면 항상 최신, 연결이 끊기면 마지막으로 본 화면 */
var C='dmsg-v23';
self.addEventListener('install',function(){ self.skipWaiting(); });
self.addEventListener('activate',function(e){ e.waitUntil(caches.keys().then(function(k){ return Promise.all(k.filter(function(n){return n!==C;}).map(function(n){return caches.delete(n);})); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==location.origin) return;
  var key=u.origin+u.pathname;
  e.respondWith(fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(function(r){ if(r.ok){ var c=r.clone(); caches.open(C).then(function(x){ x.put(key,c); }); } return r; }).catch(function(){ return caches.match(key); }));
});
