let count = 0;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/add") {
      count++;
      return new Response("OK");
    }
    if (url.pathname === "/subtract") {
      count--;
      return new Response("OK");
    }
    if (url.pathname === "/reset") {
      count = 0;
      return new Response("OK");
    }
    if (url.pathname === "/status") {
      return Response.json({ count });
    }

    // Servir el HTML desde /public
    return env.ASSETS.fetch(request);
  }
};
