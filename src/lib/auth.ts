import { cookies } from "next/headers";
import { readSessionToken, SESSION_COOKIE } from "@/lib/session";

export {
  createSessionToken,
  readSessionToken,
  SESSION_COOKIE,
  sessionCookieOptions,
} from "@/lib/session";

export async function getSession() {
  const store = await cookies();
  return readSessionToken(store.get(SESSION_COOKIE)?.value);
}
