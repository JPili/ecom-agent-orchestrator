import coreWorker from "./core.js";

/**
 * Cloudflare Worker entrypoint.
 * Keeps only a default ExportedHandler so workerd never inspects helper constants as RPC entrypoints.
 */
export default {
  async fetch(request, env, ctx) {
    return coreWorker.fetch(request, env, ctx);
  }
};
