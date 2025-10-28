// worker.js
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/status") {
      let value = await env.COUNTER.get("count") || "0";
      return new Response(JSON.stringify({ count: parseInt(value) }));
    }

    if (url.pathname === "/add") {
      let value = parseInt(await env.COUNTER.get("count") || "0");
      value++;
      await env.COUNTER.put("count", value.toString());
      return new Response("OK");
    }

    if (url.pathname === "/subtract") {
      let value = parseInt(await env.COUNTER.get("count") || "0");
      value--;
      await env.COUNTER.put("count", value.toString());
      return new Response("OK");
    }

    if (url.pathname === "/reset") {
      await env.COUNTER.put("count", "0");
      return new Response("OK");
    }

    return env.ASSETS.fetch(request);
  }
};
