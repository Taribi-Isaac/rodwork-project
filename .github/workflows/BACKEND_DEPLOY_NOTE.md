# Backend production deploy workflow

The production Lightsail deploy workflow lives in the **rodwork-backend** repository:

`rodwork-backend/.github/workflows/backend-deploy.yml`

Reason: this website/docs repo gitignores `backend/`; a path filter on `backend/**` here would never run against API code. Configure GitHub Secrets (`LIGHTSAIL_*`) on **rodwork-backend**.
