# Vemula Foods - Premium FMCG E-commerce Website

A complete, production-ready website for **Vemula Foods**, an Indian FMCG company specializing in unpolished agricultural staples: Rice, Pulses, Grains, Millets, and Flours.

Built with **Next.js 15 (App Router)**, **TypeScript**, **TailwindCSS**, **Framer Motion**, and **Prisma ORM**.

---

## 🚀 Key Features

1. **Dual-Mode Data Layer**:
   - **Local DB Fallback (Default)**: If `DATABASE_URL` is not specified, the system reads/writes to structured JSON files in `src/data/db/`. This allows testing CRUD operations, CMS configurations, form submissions, and logging immediately without database setup.
   - **PostgreSQL Mode**: Configure `DATABASE_URL` in `.env` to connect to a live database.
2. **Interactive Admin CMS Dashboard**:
   - Manage inventory products (CRUD).
   - Create, edit, and delete recipe journals/blogs (CRUD).
   - Upload gallery photos with automated file storage fallback.
   - Manage partner inquiries (Dealers & Distributors) and approve/reject applications.
   - Live CMS controls for Hero taglines and process steps.
3. **Multilingual Support**: English, Telugu, and Hindi translations supported natively.
4. **Product Comparison Matrix**: Compare up to 3 products side-by-side (nutrition, sizes, sourcing benefits).
5. **Interactive Lightbox Media Gallery**: Filter photos by processing factory, farms, and logistics.
6. **Robust Contact & Application Portals**: Fully validated forms with automated email confirmations (Resend service).
7. **SEO & Accessibility**: WCAG compliant, JSON-LD structured schema markup (LocalBusiness, Product, Breadcrumbs, Article) loaded dynamically.

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS (v4)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms & Validation**: React Hook Form + Zod
- **Database**: PostgreSQL + Prisma ORM
- **Authentication**: NextAuth (Credentials Provider)
- **Email**: Resend API Client
- **Image Sourcing**: Cloudinary API Client (falls back to `/public/uploads/`)

---

## 📦 Installation & Local Setup

### 1. Clone Sourcing Code
Ensure you are in the workspace root directory.

### 2. Install Packages
```bash
npm install --legacy-peer-deps
```

### 3. Setup Environment Variables
Copy the `.env.example` file to `.env`:
```bash
cp .env.example .env
```
Default credentials configured in `.env` for local testing out-of-the-box:
- **Admin Email**: `admin@vemulafoods.com`
- **Admin Password**: `VemulaAdmin2026!`

### 4. Create Asset Placeholders
Run the node script to generate vector placeholders for all crop products and gallery pages:
```bash
node scripts/create-placeholders.js
```

### 5. Launch Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗄️ Database Integration (PostgreSQL)

When ready to deploy to production with a real PostgreSQL database:

1. Configure your database connection string in `.env`:
   ```env
   DATABASE_URL="postgresql://username:password@hostname:5432/db_name?schema=public"
   ```
2. Push your schema migrations to the database:
   ```bash
   npx prisma db push
   ```
3. Run the database seed script to populate default categories, initial products, and the administrator account:
   ```bash
   # Add seed scripts when ready or use the dashboard to register products
   ```

---

## ☁️ Deployment Guide (Vercel)

1. Push your code repository to GitHub, GitLab, or Bitbucket.
2. Link your repository in the **Vercel Dashboard**.
3. Configure the following environment variables:
   - `NEXTAUTH_SECRET` (generate a base64 string using `openssl rand -base64 32`)
   - `NEXTAUTH_URL` (your production URL, e.g. `https://vemulafoods.com`)
   - `DATABASE_URL` (your PostgreSQL connection string)
   - `ADMIN_EMAIL` & `ADMIN_PASSWORD` (for panel login)
   - `RESEND_API_KEY` (for email dispatches)
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` (for image uploads)
4. Click **Deploy**. Vercel will automatically compile the Next.js production build.
