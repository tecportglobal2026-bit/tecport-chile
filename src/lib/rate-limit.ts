// Límites simples anti-spam / anti fuerza bruta, en memoria (la web corre en un solo contenedor).

export function clientIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "desconocida";
}

/** Devuelve una función que registra un intento y dice si la IP pasó el límite. */
export function createRateLimiter(maxPerWindow: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return function rateLimited(ip: string) {
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(ip, recent);
    if (hits.size > 5000) hits.clear();
    return recent.length > maxPerWindow;
  };
}
