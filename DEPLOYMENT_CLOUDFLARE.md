# Cloudflare Pages Deployment Playbook

Deploy the **public website** (`rodworkapp.com`) and **admin SPA** (`admin.rodworkapp.com`) to Cloudflare Pages. Do not create production projects until the PO starts the live window.

---

## Shared prerequisites

- Cloudflare account with `rodworkapp.com` zone active
- GitHub/GitLab access to the Rodwork repos (or upload via Wrangler)
- Production API live at `https://api.rodworkapp.com` (or staging URL for dry runs)
- No real secrets in Pages env vars beyond public API base URL

---

## Website — `rodworkapp.com`

### Project settings

| Setting | Value |
|---------|--------|
| Root directory | `website` |
| Framework preset | Vite |
| Build command | `npm ci && npm run build` |
| Build output directory | `dist` |
| Node version | 20.x (or current LTS) |

### Environment variables

```bash
# Optional public config if the marketing site calls the API
VITE_API_BASE_URL=https://api.rodworkapp.com
```

### Custom domain

1. Pages → project → **Custom domains** → Add `rodworkapp.com` and `www.rodworkapp.com`
2. Cloudflare auto-creates DNS records; confirm:
   - `rodworkapp.com` → Pages
   - `www` → CNAME to the Pages hostname (or redirect www → apex)
3. SSL is managed by Cloudflare (Flexible/Full — prefer **Full** if origin exists; for Pages-only sites Cloudflare terminates TLS)

### Local verify before ship

```bash
cd website
npm ci
npm run build
npm run preview
```

### Smoke checklist

- [ ] Home, About, For Artisans, FAQ, Contact load
- [ ] Privacy + Terms routes load
- [ ] Mobile 375px layout OK
- [ ] Get App CTA shows Coming Soon (or store URL when ready)

---

## Admin — `admin.rodworkapp.com`

### Project settings

| Setting | Value |
|---------|--------|
| Root directory | `admin` |
| Framework preset | Vite |
| Build command | `npm ci && npm run build` |
| Build output directory | `dist` |
| Node version | 20.x |

### Environment variables

```bash
VITE_API_BASE_URL=https://api.rodworkapp.com
```

> The admin app must call the absolute API origin in production (no localhost proxy). Confirm the Axios/fetch client reads `import.meta.env.VITE_API_BASE_URL`.

### Custom domain

1. Pages → admin project → Add `admin.rodworkapp.com`
2. DNS: **CNAME** `admin` → `<project>.pages.dev` (proxied)
3. CORS / Sanctum: ensure backend `SANCTUM_STATEFUL_DOMAINS` includes `admin.rodworkapp.com` and `APP_URL` is `https://api.rodworkapp.com`

### Local verify

```bash
cd admin
npm ci
VITE_API_BASE_URL=https://api.rodworkapp.com npm run build
npm run preview
```

### Smoke checklist

- [ ] Super Admin login works against production API
- [ ] Dashboard loads stats
- [ ] Closures / reports / taxonomy reachable
- [ ] No mixed-content warnings (HTTPS only)

---

## Deploy flow (each release)

1. Merge to the branch connected to Pages (usually `main`)
2. Wait for Pages build success
3. Hard-refresh admin/website and re-check smoke list
4. If API moved hosts, update `VITE_API_BASE_URL` and **Retry deployment**

---

## Rollback

- Pages → Deployments → promote previous successful deployment
- Or revert the git commit and let CI rebuild

---

## Notes

- Do **not** put Paystack secret keys, DB passwords, or Firebase private keys in Pages env
- Admin auth tokens stay in the browser; API secrets stay on Lightsail only
