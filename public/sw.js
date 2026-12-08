// Navigation requires the private Site sign-in. Never cache reports, credentials or chats.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) =>
  event.waitUntil(self.clients.claim()),
);
self.addEventListener("fetch", (event) => {
  if (event.request.mode === "navigate")
    event.respondWith(
      fetch(event.request).catch(
        () =>
          new Response(
            '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><title>杰克想知道</title><main style="font:20px system-ui;padding:2rem;color:#191e26;background:#f7f5ef"><h1>当前离线</h1><p>恢复网络后重新打开，即可读取已保存的资料。</p></main>',
            {
              headers: {
                "Content-Type": "text/html; charset=utf-8",
                "Cache-Control": "no-store",
              },
            },
          ),
      ),
    );
});
