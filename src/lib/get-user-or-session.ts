import { type ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";


export function getUserOrSessionFromStore(store: ReadonlyRequestCookies) {
  const userId = store.get("userId")?.value ?? null;
  let sessionId = store.get("sessionId")?.value ?? null;

  if (!sessionId) {
    sessionId = crypto.randomUUID();
  }

  return { userId, sessionId };
}
