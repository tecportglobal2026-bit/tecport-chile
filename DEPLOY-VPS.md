# Despliegue de tecport.cl en la VPS de TECPORT

Mismo esquema que `tecport-peru` (VPS 75.119.154.251, usuario `devacademy`, Caddy de tecport-academy en la red `tecport-edge`). Este proyecto tiene **base de datos PostgreSQL propia**, en su propio contenedor y en una red privada que solo ve la web.

## Datos del proyecto

| Dato | Valor |
| --- | --- |
| `name:` de compose | `tecport-chile` |
| Repo | `tecportglobal2026-bit/tecport-chile` (privado) |
| Carpeta en la VPS | `~/tecport-chile` |
| Alias en `tecport-edge` | `chile-web` |
| Puerto interno | `3000` (Next.js standalone, usuario `node`, sin root) |
| Archivo de sitio | `/srv/edge/sites/chile.caddy` (copia de `deploy/chile.caddy`) |
| Dominios | `www.tecport.cl` (oficial) y `tecport.cl` (redirige a www) |
| Base de datos | `postgres:17-alpine`, base y usuario `tecport_chile`, volumen `tecport-chile_db` |
| Límites | web `384m` / `0.5` CPU · base `256m` / `0.5` CPU |

Contenedores:

| Servicio | Qué hace |
| --- | --- |
| `db` | PostgreSQL. Solo está en la red `internal` (sin salida a internet, sin puertos publicados). |
| `migrate` | Se ejecuta en cada `up` y termina: aplica migraciones (`prisma migrate deploy`) y crea/actualiza el usuario admin con `ADMIN_EMAIL`/`ADMIN_PASSWORD`. |
| `web` | La web. Arranca solo si `migrate` terminó bien. Está en `internal` (para hablar con `db`) y en `tecport-edge` (para Caddy y para enviar correo por Microsoft 365). |

Secretos: solo en `~/tecport-chile/.env` (`chmod 600`). Ver `.env.example`.

## Web anterior (lo que se reemplaza)

- Sitio en PHP en el hosting de GoDaddy `23.229.200.200` (el mismo que tenía tecport.pe), **sin HTTPS** y sin sitemap.
- Sus 12 páginas `.php` redirigen (308) a las nuevas: ver `src/lib/legacy-redirects.ts`.
- Correo `@tecport.cl`: Microsoft 365 (mismo tenant que tecport.pe, tecportla y tecportglobal). **No depende del hosting.**

## Primera instalación

1. Deploy key (solo lectura):

   ```bash
   ssh-keygen -t ed25519 -N "" -C "tecport-chile@vps" -f ~/.ssh/github_tecport-chile
   cat ~/.ssh/github_tecport-chile.pub
   ```

   GitHub → repo `tecport-chile` → Settings → Deploy keys → Add deploy key, **sin** «Allow write access». Luego:

   ```bash
   cat >> ~/.ssh/config <<'EOF'

   Host github-chile
     HostName github.com
     User git
     IdentityFile ~/.ssh/github_tecport-chile
     IdentitiesOnly yes
   EOF
   ```

2. Clonar y crear `.env` con claves nuevas generadas en la VPS:

   ```bash
   git clone git@github-chile:tecportglobal2026-bit/tecport-chile.git ~/tecport-chile
   cd ~/tecport-chile
   cp .env.example .env && chmod 600 .env
   sed -i "s|^POSTGRES_PASSWORD=.*|POSTGRES_PASSWORD=$(openssl rand -hex 24)|" .env
   sed -i "s|^SESSION_SECRET=.*|SESSION_SECRET=$(openssl rand -hex 32)|" .env
   ```

   Credenciales de Microsoft 365: las **mismas** que usa tecport-peru (app "tecport-web-formularios"). Se copian sin mostrarlas:

   ```bash
   sed -i '/^MS_TENANT_ID=/d;/^MS_CLIENT_ID=/d;/^MS_CLIENT_SECRET=/d' .env
   grep -E '^(MS_TENANT_ID|MS_CLIENT_ID|MS_CLIENT_SECRET)=' ~/tecport-peru/.env >> .env
   grep -cE '^MS_(TENANT_ID|CLIENT_ID|CLIENT_SECRET)=.+' .env   # debe decir 3
   ```

   Luego `nano .env` y revisar:
   - `ADMIN_PASSWORD`: clave fuerte, distinta a la local.
   - `MAIL_NOTIFY_TO`: a quién llegan los mensajes de contacto (por defecto `sales@tecportglobal.com`; se puede cambiar cuando quieras, ver "Cambiar a quién llegan los avisos").
   - `MAIL_COMPLAINTS_TO`: a quién llegan las denuncias. **Vacío = no se envía correo** (quedan solo en `/admin`).

3. Compilar y arrancar (un solo build a la vez en la VPS):

   ```bash
   sudo docker compose build
   sudo docker compose up -d
   sudo docker compose ps -a
   sudo docker compose logs migrate
   ```

   Esperado: `db` y `web` en `healthy`; `migrate` en `Exited (0)` y en su log `All migrations have been successfully applied` (o `No pending migrations`).

4. Probar que Caddy llega a la web:

   ```bash
   sudo docker exec tecport-academy-caddy-1 wget -qSO /dev/null http://chile-web:3000/ 2>&1 | head -1
   ```

5. Vista previa antes del cambio de DNS (desde tu PC):

   ```bash
   sudo docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}} {{end}}' tecport-chile-web-1
   ```

   En **PowerShell de tu PC** (no dentro de la VPS): `ssh -L 8093:<IP-de-tecport-edge>:3000 devacademy@75.119.154.251` y abrir `http://localhost:8093`.
   Probar: páginas, `/admin/login` con la clave nueva y **un envío del formulario de contacto** (debe llegar a `MAIL_NOTIFY_TO`).

## Día del cambio (DNS en GoDaddy)

1. Un día antes: GoDaddy → tecport.cl → DNS → registro `A @` → TTL a **600 segundos** (hoy está en 10800).
2. Cambiar **solo** `A @` de `23.229.200.200` a **`75.119.154.251`**. `www` es un CNAME a `tecport.cl` y sigue solo.
   **No tocar** MX, TXT (SPF), `autodiscover`, `enterpriseregistration`, `enterpriseenrollment` ni otros registros de Microsoft 365.
3. Activar el sitio en Caddy:

   ```bash
   sudo cp ~/tecport-chile/deploy/chile.caddy /srv/edge/sites/chile.caddy
   sudo docker exec tecport-academy-caddy-1 caddy validate --config /etc/caddy/Caddyfile
   sudo docker exec tecport-academy-caddy-1 caddy reload --config /etc/caddy/Caddyfile
   ```

4. Comprobar (cuando el DNS ya apunte a la VPS):

   ```bash
   curl -sI https://www.tecport.cl | head -1                              # 200
   curl -sI https://tecport.cl | grep -i location                         # https://www.tecport.cl/
   curl -sI https://www.tecport.cl/servicios.php | grep -i location       # /servicios
   curl -sI https://www.tecport.cl/compania-acerca-de-tecport-chile.php | grep -i location   # /compania/acerca-de
   curl -s https://www.tecport.cl/robots.txt
   ```

   Y enviar un correo de prueba a una cuenta @tecport.cl.
5. Google Search Console: verificar `tecport.cl` y enviar `https://www.tecport.cl/sitemap.xml`.
6. Volver atrás (si hiciera falta): `A @` otra vez a `23.229.200.200`, mientras el hosting antiguo siga activo.
7. Mantener el hosting antiguo de GoDaddy al menos 1–2 semanas; después darlo de baja, revisar el registro `mail` (apunta al hosting) y activar HSTS en `deploy/chile.caddy`.

## Actualizar

```bash
cd ~/tecport-chile
git pull
sudo docker compose build
sudo docker compose up -d
sudo docker image prune -f
```

Las sesiones del admin se mantienen tras actualizar (van firmadas en la cookie). Los mensajes están en la base de datos (volumen `tecport-chile_db`) y no se tocan.

## Respaldo

```bash
cd ~/tecport-chile
sudo docker compose exec -T db pg_dump -U tecport_chile -d tecport_chile | gzip > ~/backup-tecport-chile-$(date +%F).sql.gz
```

Restaurar (sobre una base vacía):

```bash
gunzip -c ~/backup-tecport-chile-FECHA.sql.gz | sudo docker compose exec -T db psql -U tecport_chile -d tecport_chile
```

## Correo de los formularios (Microsoft 365)

Igual que tecport.pe, tecportla.com y tecportglobal.com: Microsoft Graph con la app de Entra "tecport-web-formularios", desde `noreply@tecportglobal.com` (buzón compartido "Tecport Web").

- Contacto → `MAIL_NOTIFY_TO`.
- Denuncias y denuncias internas → `MAIL_COMPLAINTS_TO` (si está vacío, no se envía correo). Las denuncias anónimas no incluyen ningún dato de la persona y la IP no se guarda.

El secreto vence el **2028-12-02**: al renovarlo hay que actualizar `MS_CLIENT_SECRET` en todas las webs.

Si no llega el aviso: `sudo docker compose logs --tail 50 web | grep graph-mail`.

## Cambiar a quién llegan los avisos

No hace falta tocar el código ni volver a compilar. En la VPS:

```bash
cd ~/tecport-chile
nano .env                      # cambiar MAIL_NOTIFY_TO y/o MAIL_COMPLAINTS_TO (varios correos: separados por comas)
sudo docker compose up -d      # recrea la web con los valores nuevos (unos segundos)
```
