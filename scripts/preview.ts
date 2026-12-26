const DEFAULT_PORT = 4173;
const COMPRESSIBLE = /^(text\/|application\/javascript)/;

const server = Bun.serve({
  port: Number(process.env.PORT ?? DEFAULT_PORT),
  async fetch(request) {
    const { pathname } = new URL(request.url);
    const file = Bun.file(`dist${pathname === "/" ? "/index.html" : pathname}`);
    if (!(await file.exists())) {
      return new Response("Not found", { status: 404 });
    }
    if (!COMPRESSIBLE.test(file.type)) return new Response(file);
    // Compressed like the host does, so local Lighthouse numbers are honest.
    return new Response(Bun.gzipSync(await file.bytes()), {
      headers: { "Content-Type": file.type, "Content-Encoding": "gzip" },
    });
  },
});

console.log(`Serving dist at ${server.url}`);
