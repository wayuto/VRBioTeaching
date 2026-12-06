import { serveDir } from "jsr:@std/http@1/file-server";

const port = 8000;
const root = new URL(".", import.meta.url).pathname;

Deno.serve({ port }, (req) => {
  return serveDir(req, { fsPath: root, showIndex: true });
});

console.log(`全景服务器已启动: http://localhost:${port}`);
