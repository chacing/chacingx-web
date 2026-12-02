# OmeiroX Batch Cek Resi Web

Mobile-friendly batch tracking web for up to 1,000 AWBs using BinderByte.

## Deploy to Render
1. Connect this GitHub repository to Render as a Web Service.
2. Render detects `render.yaml`; use Node runtime, `npm install`, `npm start`.
3. Add secret environment variable `BINDERBYTE_API_KEY` in Render dashboard.
4. Deploy and open the generated HTTPS URL from Chrome on Android.

## Features
- J&T Express (`jnt`), GTL (`gtl`), J&T Cargo (`jnt_cargo`).
- Tracking numbers beginning with `57` are routed to J&T Cargo.
- Up to 1,000 unique AWBs, duplicate filtering, 5 concurrent requests.
- Progress states, quota check, CSV export.
- API key stays on the server; never commit it to GitHub.

Each AWB makes an individual BinderByte tracking request. Confirm your quota before a 1,000-AWB batch.
