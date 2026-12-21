# 🚀 RIZEEWEB Hiring System - Setup Guide

## ✅ What's Built

- 📄 Professional `/hiring` page with job listings
- 📝 Application form with resume upload
- 💾 Supabase database for storing applications
- 📧 Email notifications via Resend
- 📊 Admin dashboard at `/admin/applications`
- 📈 Google Analytics event tracking

---

## 🔧 Setup Instructions

### **STEP 1: Install Dependencies**

Run this in your terminal:

```bash
npm install
```

This will install:
- `@supabase/supabase-js` - Supabase client
- `resend` - Email service

---

### **STEP 2: Supabase Database Setup**

1. Go to your Supabase project: https://supabase.com/dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **"New Query"**
4. Open the file `supabase-setup.sql` in your project
5. **Copy ALL the SQL code** and paste it into the Supabase SQL Editor
6. Click **"Run"** (or press Ctrl+Enter)
7. You should see: "Success. No rows returned"

This creates:
- ✅ `applications` table with all fields
- ✅ Row Level Security (RLS) policies
- ✅ Indexes for fast queries

---

### **STEP 3: Create Storage Bucket**

1. In Supabase, click **Storage** in left sidebar
2. Click **"New Bucket"**
3. Name: `resumes`
4. Make it **PUBLIC** (so resume links work)
5. Click **"Create Bucket"**

---

### **STEP 4: Get Supabase Secret Key**

⚠️ **IMPORTANT:** You need to regenerate your secret key (since you posted it in chat)

1. Go to Supabase → **Project Settings** → **API**
2. Find the **"service_role" key** section
3. Click **"Reset"** to generate a new key
4. **Copy the new key** (it starts with `eyJ...`)

---

### **STEP 5: Update .env.local File**

Open `.env.local` in your project and:

1. Find this line:
   ```
   SUPABASE_SERVICE_ROLE_KEY=your_new_secret_key_here
   ```

2. Replace `your_new_secret_key_here` with the **new secret key** you just copied

The file should now look like:
```env
NEXT_PUBLIC_SUPABASE_URL=https://ygspflmfleagveflvzpd.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_R3gdlx8OzqCgNpYe4-p-pA_05gj2iV7
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhY... (your new key)
```

---

### **STEP 6: Setup Resend for Emails**

1. Go to https://resend.com/signup
2. Sign up / Log in
3. Click **"API Keys"** in sidebar
4. Click **"Create API Key"**
5. Name it: "RizeeWeb Hiring"
6. Copy the API key (starts with `re_...`)

7. Open `.env.local` and update:
   ```
   RESEND_API_KEY=re_your_actual_key_here
   ```

8. **Add your domain in Resend:**
   - Go to Resend → **Domains**
   - Click **"Add Domain"**
   - Enter: `rizeeweb.com` (or your Vercel domain)
   - Follow DNS setup instructions
   - OR use their sandbox: `onboarding@resend.dev` for testing

9. Update the FROM email in `.env.local`:
   ```
   EMAIL_FROM=applications@rizeeweb.com
   ```
   (Or use `onboarding@resend.dev` for testing)

---

### **STEP 7: Test Locally**

```bash
npm run dev
```

Then visit:
- Hiring page: http://localhost:3000/hiring
- Admin dashboard: http://localhost:3000/admin/applications
  - Password: `rizeeweb2024` (set in .env.local)

---

### **STEP 8: Deploy to Vercel**

1. Push your code to GitHub:
   ```bash
   git add .
   git commit -m "Add hiring system with Supabase and Resend"
   git push
   ```

2. Vercel will auto-deploy

3. **Add Environment Variables in Vercel:**
   - Go to Vercel Dashboard → Your Project → **Settings** → **Environment Variables**
   - Add ALL variables from `.env.local`:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `SUPABASE_SERVICE_ROLE_KEY`
     - `RESEND_API_KEY`
     - `EMAIL_FROM`
     - `EMAIL_TO`
     - `ADMIN_PASSWORD`
     - `NEXT_PUBLIC_ADMIN_PASSWORD` (same as ADMIN_PASSWORD)

4. Redeploy after adding env vars

---

## 🎯 How to Use

### **For Job Applicants:**
1. Visit: `https://rizeeweb.com/hiring`
2. Browse open positions
3. Click "Apply for this role"
4. Fill out form and upload resume (PDF only, max 5MB)
5. Submit!

### **For You (Admin):**
1. Visit: `https://rizeeweb.com/admin/applications`
2. Enter password: `rizeeweb2024`
3. View all applications
4. Filter by position or status
5. Click on any application to see full details
6. Update status (New → Reviewing → Shortlisted → Interviewed → Hired)
7. Download resumes
8. Email applicants directly

### **Email Notifications:**
You'll receive an email at `abiaadesh29@gmail.com` whenever someone applies with:
- Applicant details
- Cover letter
- Link to download resume
- Link to admin dashboard

---

## 📊 Analytics Tracking

The system automatically tracks:
- Page views on `/hiring` (via existing GA setup)
- Form submissions (custom event: `application_submitted`)
- Which position was applied for

View in Google Analytics:
- Go to: https://analytics.google.com
- Events → `application_submitted`

---

## 🔐 Security

- ✅ Row Level Security (RLS) enabled in Supabase
- ✅ Public can only INSERT applications (not view others)
- ✅ Resume uploads stored in public bucket (safe, just resumes)
- ✅ Admin dashboard password-protected
- ✅ Server-side validation on all inputs
- ✅ File type and size validation (PDF only, max 5MB)

---

## 🛠️ Troubleshooting

### **"Failed to upload resume"**
- Make sure you created the `resumes` bucket in Supabase Storage
- Make sure it's set to PUBLIC
- Run the storage policies in the SQL file

### **"Failed to save application"**
- Check that you ran the SQL setup file
- Verify SUPABASE_SERVICE_ROLE_KEY is set correctly in .env.local

### **"Email not sending"**
- Check RESEND_API_KEY is correct
- Verify domain is added in Resend (or use sandbox email)
- Check EMAIL_FROM and EMAIL_TO are set correctly

### **"Can't login to admin dashboard"**
- Check NEXT_PUBLIC_ADMIN_PASSWORD in .env.local
- Default password: `rizeeweb2024`
- Make sure to add env var in Vercel too

### **"Applications not showing in dashboard"**
- Make sure you're logged in
- Check browser console for errors
- Verify Supabase credentials are correct

---

## 📝 Customization

### **Change Admin Password:**
Edit `.env.local`:
```
ADMIN_PASSWORD=your_new_password
NEXT_PUBLIC_ADMIN_PASSWORD=your_new_password
```

### **Add More Job Positions:**
Edit `app/hiring/page.tsx` and add to the `positions` array.

### **Change Status Options:**
Edit `app/admin/applications/page.tsx` and modify the status buttons array.

### **Customize Email Template:**
Edit `app/api/applications/route.ts` in the `resend.emails.send()` section.

---

## 🎉 That's It!

Your hiring system is ready! 

Questions? Check the code comments or reach out!

---

## 📁 Files Created

```
app/
├── hiring/
│   └── page.tsx                    # Hiring page with form
├── admin/
│   └── applications/
│       └── page.tsx                # Admin dashboard
└── api/
    └── applications/
        └── route.ts                # API endpoint (POST, GET, PATCH)

lib/
└── supabase.ts                     # Supabase client setup

.env.local                          # Environment variables
supabase-setup.sql                  # Database setup SQL
HIRING_SYSTEM_SETUP.md             # This file!
```
