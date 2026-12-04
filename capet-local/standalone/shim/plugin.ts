// "@getpaseo/plugin" hors de Paseo : côté serveur, le plugin n'en utilise que les définitions.
// Mêmes contrôles que le SDK 0.11.4 (dist/settings.js), pour échouer pareil sur une erreur.
export function defineRpc<T>(contract: T): T {
  return contract;
}

export function defineSettings<T extends { id: string; scope: string; version: number }>(definition: T): T {
  if (!/^[a-z][a-z0-9_-]*$/.test(definition.id)) throw new Error("Invalid settings ID");
  if (definition.scope !== "host") throw new Error("Only host-scoped settings are supported");
  if (!Number.isSafeInteger(definition.version) || definition.version < 1) throw new Error("Invalid settings version");
  return definition;
}
