# MelbSync

University study community and timetable tools, deployed as a Cloudflare Worker.

## Setup

Install Node.js and Wrangler. Configure the D1 database ID in wrangler.json and create the R2 buckets listed there. Configure the secrets MELBSYNC_MASTER_KEY and RESEND_API_KEY using Wrangler secret put. Never commit secrets or backups.

Run `npx wrangler dev` locally or `npx wrangler deploy` to deploy after configuring the bindings. The Worker includes the web interface as embedded assets.

The included backup and restore scripts handle sensitive data. Keep their output outside this repository.
