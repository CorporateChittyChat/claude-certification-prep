// Lets plain Node load src/index.mjs: stands in for the runtime's "cloudflare:workers" module in the tests only.
import { registerHooks } from "node:module";

const STUB = "export class WorkerEntrypoint { constructor(ctx, env) { this.ctx = ctx; this.env = env; } }";

registerHooks({
  resolve(spec, context, next) {
    if (spec === "cloudflare:workers") return { url: "data:text/javascript," + encodeURIComponent(STUB), shortCircuit: true };
    return next(spec, context);
  },
});
