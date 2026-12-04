// Hors de Paseo, les imports que Paseo fournit au plugin viennent d'ici : les deux modules du
// SDK par leurs équivalents de shim/, zod par la copie installée dans ce dossier.
import { plugin } from "bun";
import { join } from "node:path";

const here = import.meta.dir;
plugin({
  name: "capet-local-standalone",
  setup(build) {
    build.onResolve({ filter: /^@getpaseo\/plugin\/server$/ }, () => ({ path: join(here, "shim", "plugin-server.ts") }));
    build.onResolve({ filter: /^@getpaseo\/plugin$/ }, () => ({ path: join(here, "shim", "plugin.ts") }));
    build.onResolve({ filter: /^zod$/ }, () => ({ path: Bun.resolveSync("zod", here) }));
  },
});
