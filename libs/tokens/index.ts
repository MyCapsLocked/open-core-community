export interface TokenStore {
  get(name: string): string | undefined;
}

export function readToken(store: TokenStore, name: string) {
  const value = store.get(name);
  if (value === undefined) throw new Error(`Unknown token: ${name}`);
  return { name, value };
}
