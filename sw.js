const prefix="nakil-rehber-v", version="nakil-rehber-vrelease-1fd7cb975da16bd382e3";
const shell=["./","index.html","manifest.json","icon.svg","icon-192.png","icon-512.png","fonts.css","ortak.css","ortak.js","atkinson-hyperlegible-mono-latin-400-normal.woff2","atkinson-hyperlegible-mono-latin-600-normal.woff2","atkinson-hyperlegible-mono-latin-ext-400-normal.woff2","atkinson-hyperlegible-mono-latin-ext-600-normal.woff2","atkinson-hyperlegible-next-latin-400-normal.woff2","atkinson-hyperlegible-next-latin-500-normal.woff2","atkinson-hyperlegible-next-latin-700-normal.woff2","atkinson-hyperlegible-next-latin-800-normal.woff2","atkinson-hyperlegible-next-latin-ext-400-normal.woff2","atkinson-hyperlegible-next-latin-ext-500-normal.woff2","atkinson-hyperlegible-next-latin-ext-700-normal.woff2","atkinson-hyperlegible-next-latin-ext-800-normal.woff2","icon-maskable-512.png","apple-touch-icon.png","disaktar.js","hareket.js","hareket.css"];
const integrity={"apple-touch-icon.png":"sha256-5GRkwFwzUtmkh7U7mZdN/Ae9BvBWzudcld9ToqMObD0=","atkinson-hyperlegible-mono-latin-400-normal.woff2":"sha256-h7W5TBgCVyn8btTowlIhreN0bchyE5Q/pN5J8fDyZ4c=","atkinson-hyperlegible-mono-latin-600-normal.woff2":"sha256-pSwTlrPMG3x+UtyzntntKusbew/zVyvKB25EGqfZBvY=","atkinson-hyperlegible-mono-latin-ext-400-normal.woff2":"sha256-GWBgj/bxxsRQrbfGzk49BafgXd5hRJufiK4tFN5446E=","atkinson-hyperlegible-mono-latin-ext-600-normal.woff2":"sha256-MMK4mAA/X3XOI5QBNAiwz1sGZ8f/gmsoBo0DjPNnFnU=","atkinson-hyperlegible-next-latin-400-normal.woff2":"sha256-XLJApNmat+b8Ok1ObRHYl4n9/+nIaoOEAA1mLFMoP28=","atkinson-hyperlegible-next-latin-500-normal.woff2":"sha256-9SQ7gPvKvGdWpPZ6KEOlgSFuy4kBmniTNbhckk8FcC4=","atkinson-hyperlegible-next-latin-700-normal.woff2":"sha256-Db4H7XZ5QH252Q90fVyjvRsrt8y8vkHIJGz8bSx7w7w=","atkinson-hyperlegible-next-latin-800-normal.woff2":"sha256-N31sMtgM3Cwle0i04CpkN/8QGcd+ScFg7ejr1kU74GE=","atkinson-hyperlegible-next-latin-ext-400-normal.woff2":"sha256-D55EIYS1iZIROpsmwLhcOAQQpg5fjz3cA8VP6A+Bu+g=","atkinson-hyperlegible-next-latin-ext-500-normal.woff2":"sha256-Czpy50+RUSTHMEjTppcEY8nS8U04d8yx8s0NfjPgxdY=","atkinson-hyperlegible-next-latin-ext-700-normal.woff2":"sha256-rNXQdxZQzt2vor6xctx62kVYH3ZB2wOnD0oTZ3znmdE=","atkinson-hyperlegible-next-latin-ext-800-normal.woff2":"sha256-yI/xsMWki3zUgVeo70fA2KN169SqZuV0rWZVq90lN7w=","disaktar.js":"sha256-5MtXymVWG/YXNL6smSUQuLI3FFz8bPBXKxNuiNgg+xM=","fonts.css":"sha256-Tw4rK+y3M1NqlBQy/Ao/eukPCzvUBUUIGsn52r6VIOg=","hareket.css":"sha256-g+OnVRUpLAS5yWgjrZppnGW+gasQCVKIDJ7E3BbsqhA=","hareket.js":"sha256-4wiZFVVPXQ7UUjIo8bAxHIyjzTCIFnmXwFBYDwaYP3Y=","icon-192.png":"sha256-BKdX9GgtLnR7+ohz0cSc63o+krfqUeCZNBE6TOUBHWA=","icon-512.png":"sha256-K+Am4Txghbqta9bk4us2QJigb+8t2nmsUyFY0XiTjgQ=","icon-maskable-512.png":"sha256-83hfMK+xxcEOUz/JYe0bIsXNDgA/B5fDOaJG6+2eDWQ=","icon.svg":"sha256-EvDAK/WZo0w8yNvnMLE9PlpqbawO01w65n/+aKMqZcg=","index.html":"sha256-8BUHSjxY7EMEqpymrtF0Q4u8QK5KqCIfZAgXJoG6I+o=","manifest.json":"sha256-Nz29FyUdm0hXeU95sK1Ma8dt+D0YVuop8YRCxVq4LPc=","ortak.css":"sha256-ObQX/EyfpW2XZR+botje06sayKKCUL1E111QZ+Oxb/U=","ortak.js":"sha256-pV8i22HnsgPPktEt30C79SCnRRKZ3O3rLSc55ksNt+o="};
// Only this application's declared shell may enter its own cache.
const root = new URL('./', self.location.href);
const allowed = new Set(shell.filter(p=>p!=="./").map(p => new URL(p,root).href));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(version).then(cache=>cache.addAll([...allowed].map(url=>new Request(url,{cache:'reload',redirect:'error',integrity:integrity[new URL(url).pathname.split('/').pop()]})))));
});
self.addEventListener('message',event=>{if(event.data==='skip')event.waitUntil(self.skipWaiting())});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const names=await caches.keys();
    await Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==version).map(n=>caches.delete(n)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  url.search='';url.hash='';
  if(url.href===root.href)url.href=new URL('index.html',root).href;
  if(!allowed.has(url.href))return;
  const index=new URL('index.html',root).href;
  const nav=req.mode==='navigate'&&(url.href===root.href||url.href===index);
  event.respondWith((async()=>{
    const cache=await caches.open(version);
    // Serve HTML and its dependencies from one installed revision.
    if(nav)return (await cache.match(index))||fetch(req);
    return (await cache.match(url.href))||fetch(req);
  })());
});
