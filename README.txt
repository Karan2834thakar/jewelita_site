
Jewelita - Starter full-stack (React + Tailwind frontend, Express backend)
-----------------------------------------------------------------------

This is a scaffold for the Jewelita imitation jewellery store using the SnapX-inspired design.

How to run (in VSCode terminal):

1) Backend:
   cd jewelita_site/backend
   npm install
   # (optional) set ADMIN_PASS and JWT_SECRET env vars, e.g.
   # Linux/Mac: export ADMIN_PASS=yourpass; export JWT_SECRET=yourjwt
   npm run dev
   # Backend will start on http://localhost:5000

2) Frontend:
   Open another terminal
   cd jewelita_site/frontend
   npm install
   npm run dev
   # Frontend runs on http://localhost:3000

Notes:
- Admin login username is 'admin' and password defaults to 'admin123' (change ADMIN_PASS in backend env for production).
- Product images are in frontend/public/images (pre-populated from the photos you provided).
- Checkout is a mock that saves orders to backend/db.json. No real payment integration included in this starter.
- You can add products from Admin page after login (use /images/productX.png or external URLs).
