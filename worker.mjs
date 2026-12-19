import handler from "./api/circuit.js";
import store from "./lib/store.js";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/circuit")
      return new Response("Not found", { status: 404 });
    const headers = Object.fromEntries(request.headers);
    headers.host = url.host;
    const req = {
      headers,
      method: request.method,
      socket: { encrypted: url.protocol === "https:" },
      async *[Symbol.asyncIterator]() {
        if (!request.body) return;
        const decoder = new TextDecoder();
        for await (const chunk of request.body)
          yield decoder.decode(chunk, { stream: true });
        yield decoder.decode();
      },
    };
    const output = new Headers();
    let response;
    const res = {
      setHeader(key, value) {
        output.set(key, value);
      },
      end(body) {
        response = new Response(body, {
          headers: output,
          status: this.statusCode,
        });
      },
    };
    await store.withRequest(() => handler(req, res));
    return response;
  },
};
