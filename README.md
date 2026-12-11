![alt text](image.png)# Saint François Business Group

Official website, service portal, backend API, and database for **Saint François Business Group**, integrating:

1. **Papeterie Saint François Co Ltd** (Stationery, school & office supplies, IT & printers, computer training, photography, and administrative services).
2. **Joyful Advisor Ltd** (Accounting & finance consultancy, bankable project proposals, project implementation & M&E, and entrepreneurship training).
3. **Publication**: *"Customer Care to Improve Sales Volume"* by **Munyampundu Vedaste**.
4. **Backend REST API & Database System**: Node.js/Express server with persistent database storage, customer inquiry tracker, community ideas engine, and Supabase PostgreSQL schema with Row Level Security.

---

## Improvement Documentation

Practical guides and checklists for improving the website are in [docs/README.md](./docs/README.md):

- [Website assessment](./docs/website-assessment.md)
- [Launch checklist](./docs/launch-checklist.md)
- [Content and trust guide](./docs/content-and-trust.md)
- [SEO and analytics guide](./docs/seo-and-analytics.md)
- [Quotation and ordering guide](./docs/quotation-and-ordering.md)
- [Administration and operations guide](./docs/administration-and-operations.md)
- [30-day implementation plan](./docs/30-day-plan.md)

## 🚀 Quick Start: Running on Localhost

You can run both the Frontend and Backend simultaneously on your local machine:

### 1. Install Dependencies
Open PowerShell or Command Prompt in this folder:
```bash
cd "c:\Users\user\Desktop\papeteria st francois"
npm install
```

### 2. Start the Backend API & Database
```bash
npm run server
```
* **Backend URL**: `http://localhost:5000`
* **Local Database File**: `server/data/database.json`
* **Health Check**: `http://127.0.0.1:5000/api/health`
* The admin catalog manager requires the local backend to be running.
* Keep this command running in its own terminal while using the admin page; restart it after changing backend environment variables in `.env`.

### 3. Start the Frontend Application
In a second terminal window:
```bash
npm run dev
```
* **Frontend URL**: `http://localhost:3000`

### 4. Or Run Both Together
```bash
npm run dev:all
```

---

## ✍️ Where to Edit Website Content

The live website is the Vite + React app. `index.html` is only its startup shell; the visible page is rendered from `src/main.tsx` and `src/App.tsx`. Do not add page text to `index.html`.

* **Public-page interface text in English and Kinyarwanda**: edit the matching `EN` and `RW` entries in `src/i18n/translations.ts`.
* **Products and services during local development**: manage them at `/admin`; records are saved to `server/data/database.json` and loaded on the public pages when the local backend is running. Existing image URLs are kept when the initial service catalog is copied into the local database.
* **Product and service pictures**: upload the image to the Supabase Storage `business-image` bucket, then paste its public URL into the item's Image URL field in `/admin`.
* **Default/offline catalog content and publication data**: edit `src/data/businessData.ts`.
* **Page layout and behavior**: edit the relevant files in `src/pages/` and `src/components/`.
* **Public website background**: the soft blue-and-white abstract gradient is defined by `.sf-site-background` in `src/index.css` and applied in `src/App.tsx`; the admin dashboard keeps its own background.
* **Development preview**: run `npm run dev`, then open `http://localhost:3000`. Opening `index.html` directly will not run the app.

The `src/app/` folder contains an inactive Next.js implementation. This project is currently configured and served as a Vite + React app, so changes there will not appear on the website.

---

## 🗄️ Backend & Database Architecture

The project includes dual-mode database support:

### Mode A: Local Persistent Database (Included & Active)
* **Engine**: Node.js + Express REST API (`server/server.js`)
* **Storage File**: `server/data/database.json`
* **Features**:
  * Auto-created on first run with complete Rwandan seed data.
  * JSON-file persistence for products, services, customer inquiries, and idea submissions.
  * Authenticated create, edit, and delete operations for products and services.
  * CORS-enabled for local Vite frontend.
* **REST API Endpoints**:
  * `GET /api/health` - Server health status
  * `GET /api/products?category=school&search=paper` - Filter & search catalog
  * `POST`, `PATCH`, `DELETE /api/products` - Manage products (admin token required)
  * `GET /api/services` - Read public service catalog
  * `POST`, `PATCH`, `DELETE /api/services` - Manage services (admin token required)
  * `GET /api/inquiries` - List customer inquiries & orders (admin token required)
  * `DELETE /api/inquiries/:id` - Delete an inquiry (admin token required)
  * `POST /api/inquiries` - Submit new inquiry from website
  * `PATCH /api/inquiries/:id/status` - Update status (`new`, `in_progress`, `resolved`; admin token required)
  * `GET /api/ideas` - List community suggestions & feedback (admin token required)
  * `DELETE /api/ideas/:id` - Delete a community idea (admin token required)
  * `POST /api/ideas` - Submit idea/suggestion
  * `GET /api/admin/stats` - Total products, inquiries, and pending actions (Supabase Auth + verified TOTP required)

### Mode B: Cloud PostgreSQL Database (Supabase Production Ready)
* **Schema File**: `supabase/schema.sql`
* **Tables**:
  1. `businesses` - Parent and subsidiary company profiles
  2. `profiles` - Owner and staff authentication & roles
  3. `categories` - Product and service taxonomy
  4. `products` - Papeterie Saint François inventory (dual currency: RWF & USD)
  5. `services` - Service offerings with deliverables & institutional partners
  6. `inquiries` - Customer leads, proforma requests, and booking tickets
  7. `idea_submissions` - Suggestions & feedback from users
  8. `site_content` - Bilingual CMS entries
  9. `audit_logs` - Owner security tracking
* **Row Level Security (RLS)**: Public read for published products/services; authenticated staff access for inquiries; strict owner control.
* **Deployment**: Simply copy and paste the contents of `supabase/schema.sql` into the Supabase SQL Editor and configure your credentials in `.env`.

## 🚀 Production Deployment

The production setup uses **Vercel** for the Vite frontend, **Render** for the Express API, and **Supabase** for authentication, storage, and persistent application data. `vercel.json` provides client-side route fallback, and `render.yaml` defines the API service and its required server-only secrets.

1. **Prepare Supabase**
   - Create a Supabase project and run `supabase/schema.sql` in its SQL Editor. This creates the server-only `app_state` table used by the API.
   - Create a public Storage bucket named `business-image` for product images.
   - Create the owner account in Supabase Auth and enable TOTP MFA. Set `ADMIN_EMAIL` to this account's email.
2. **Connect the frontend to Vercel**
   - Import this repository into Vercel to get its production domain. Use `npm run build` as the build command and `dist` as the output directory.
3. **Deploy the API to Render**
   - Connect this repository to Render and deploy the `render.yaml` Blueprint.
   - Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_EMAIL`, and `FRONTEND_ORIGIN` in the Render service environment. Set `FRONTEND_ORIGIN` to the exact Vercel production origin (including `https://`, without a trailing slash). The service-role key must only be entered in Render; never use it in a `VITE_` variable.
   - Confirm the Render health check at `/api/health` reports `status: "ok"`.
4. **Configure and deploy the frontend**
   - Add these Vercel build environment variables: `VITE_LOCAL_API_URL` set to the Render API origin plus `/api`, `VITE_SUPABASE_URL`, and `VITE_SUPABASE_ANON_KEY`. The anon key is intended for browser use; never add the service-role key to Vercel.
   - Deploy or redeploy after setting the variables. If you add a custom domain, update Render's `FRONTEND_ORIGIN` to that exact origin and redeploy the API.
5. **Provision and verify admin access**
   - Provision the Supabase owner account using `npm run provision-admin` from a trusted local environment with `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_EMAIL`, and a temporary `ADMIN_PASSWORD` set. Remove the temporary password after provisioning.
   - Test public product/service loading and inquiry/idea submissions, then sign in at `/admin` and test MFA and catalog management.

The API persists catalog and form data in Supabase `app_state`; local JSON storage is for development only. On the first API startup with an empty Supabase `app_state`, the server seeds it from `server/data/database.json` if that file exists, otherwise from its built-in initial data. Review the local file before deploying and only migrate records you intend to store in production; it may contain inquiry or idea submissions. Don't use the local JSON file as the ongoing production data store.

---

## 🛡️ Owner Admin Management Console

Access the Owner Management Portal to review inquiries, update order statuses, and evaluate community suggestions:
* **In Vite App**: Navigate to `http://localhost:3000/admin` (or click "Owner Admin Console" in the footer).
* **Catalog management**: Use the Products and Services tabs to add, edit, or delete entries. Changes are saved to `server/data/database.json` and appear on the corresponding public pages while the local backend is running.
* **Create the admin account**: Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the local `.env`, then run `npm run provision-admin`. This creates or updates the owner user in Supabase Auth. Remove `ADMIN_PASSWORD` from `.env` after provisioning. `ADMIN_EMAIL` must match the owner account on the Node/Express API server. Disable public sign-ups so only the owner account is provisioned.
* **Enable two-factor sign-in**: Admins sign in with their Supabase Auth email and password. On first sign-in, the portal displays a QR code to enroll an authenticator app; the app then generates a code for each login. This is free TOTP MFA and does not send SMS.
* **Frontend environment**: For local development, copy `.env.example` to `.env`, replace `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` with the Project URL and anon/publishable key from Supabase Project Settings → API, then restart Vite. For production, set those `VITE_` variables and `VITE_LOCAL_API_URL` in the frontend host's build environment and rebuild/redeploy. Supabase Edge Function secrets are not injected into Vite builds. The anon key is meant for browser use; never put the service-role key in a `VITE_` variable.
* **Node/Express server environment**: Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `ADMIN_EMAIL` on the Node host (or in the root `.env` for local development). Supabase Edge Function secrets are not automatically available to `server/server.js`; the Express server must run on a Node.js host.
* **Protect server secrets**: Keep `SUPABASE_SERVICE_ROLE_KEY` private and remove the old `ADMIN_PASSWORD` from the server environment. Admin API routes reject requests without a valid Supabase user token at MFA assurance level 2 (AAL2).
* **If sign-in cannot reach the server**: start `npm run server` in a separate terminal and verify `http://127.0.0.1:5000/api/health` opens before trying again.

---

## 📱 WhatsApp Rwandan Commerce Flow

In Rwanda, customer purchases and corporate inquiries occur directly via WhatsApp. Every product card, service offering, and publication order has pre-filled WhatsApp links formatted with:
* The exact product or service name.
* The requested quantity and calculated total (in RWF and USD).
* Customer contact greeting in the selected language (English or Ikinyarwanda).

To update the receiving business WhatsApp number, edit `defaultWhatsApp` in:
* `src/lib/whatsapp.ts`
* `server/server.js`

---

## 📂 Project Directory Structure

```text
c:\Users\user\Desktop\papeteria st francois\
├── index.html                    # Minimal Vite startup shell
├── package.json                  # Dependencies (React, Express, Supabase, Tailwind, etc.)
├── vite.config.ts                # Vite config with '@' path alias
├── tailwind.config.js            # Royal blue theme styling
├── .env                          # Supabase and environment variables
├── .env.example                  # Environment configuration template
│
├── server/                       # LOCAL BACKEND & DATABASE
│   ├── server.js                 # Express REST API server
│   └── data/
│       └── database.json         # Local persistent JSON database
│
├── supabase/                     # CLOUD DATABASE
│   └── schema.sql                # Production PostgreSQL migration with RLS
│
└── src/                          # REACT FRONTEND SPA
    ├── main.tsx                  # React DOM mount point
    ├── App.tsx                   # Top-level routing & layout
    ├── index.css                 # Tailwind CSS styles
    ├── types/                    # TypeScript interfaces
    ├── data/
    │   └── businessData.ts       # Central data for products & services
    ├── i18n/
    │   └── translations.ts       # Full English & Kinyarwanda dictionary
    ├── context/
    │   └── LanguageContext.tsx   # React language state provider
    ├── services/
    │   └── api.ts                # API client (syncs with backend or localStorage)
    ├── lib/
    │   ├── supabase.ts           # Supabase client configuration
    │   ├── utils.ts              # Currency formatting (RWF & USD)
    │   └── whatsapp.ts           # WhatsApp pre-filled link generator
    ├── components/
    │   ├── Header.tsx            # -style navbar with tab underlines & EN/RW switcher
    │   ├── Footer.tsx            # Group footer with admin link
    │   ├── ProductDetailModal.tsx# Quantity calculator & WhatsApp order modal
    │   └── IdeaSubmissionModal.tsx# Community suggestions modal
    └── pages/
        ├── WhoWeArePage.tsx      # Group overview, mission, and company cards
        ├── PapeteriePage.tsx     # Products (School/Office/IT) vs Services
        ├── JoyfulAdvisorPage.tsx # Accounting, Proposals, Management, Training
        ├── PublicationPage.tsx   # Munyampundu Vedaste book overview & order
        ├── ContactPage.tsx       # Location desk & interactive inquiry form
        └── admin/
            └── AdminDashboard.tsx# Protected owner dashboard
```
