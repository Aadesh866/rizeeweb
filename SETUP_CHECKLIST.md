# ✅ HIRING SYSTEM SETUP CHECKLIST

Use this checklist to ensure everything is set up correctly!

---

## 📋 Setup Tasks

### 1. Install Dependencies
- [ ] Run `npm install` in terminal
- [ ] Verify no errors

### 2. Supabase Database
- [ ] Open Supabase SQL Editor
- [ ] Copy SQL from `supabase-setup.sql`
- [ ] Paste and run in SQL Editor
- [ ] See "Success" message

### 3. Supabase Storage
- [ ] Go to Storage in Supabase
- [ ] Create bucket named `resumes`
- [ ] Set to **PUBLIC**
- [ ] Verify bucket appears in list

### 4. Supabase Keys
- [ ] Go to Supabase → Settings → API
- [ ] **Reset** the service_role key (security!)
- [ ] Copy the NEW secret key
- [ ] Paste into `.env.local` as `SUPABASE_SERVICE_ROLE_KEY`

### 5. Resend Email Setup
- [ ] Sign up at https://resend.com
- [ ] Create API key
- [ ] Copy API key
- [ ] Paste into `.env.local` as `RESEND_API_KEY`
- [ ] (Optional) Add domain in Resend or use sandbox email

### 6. Environment Variables
- [ ] Open `.env.local`
- [ ] Verify `NEXT_PUBLIC_SUPABASE_URL` is correct
- [ ] Verify `NEXT_PUBLIC_SUPABASE_ANON_KEY` is correct
- [ ] Add NEW `SUPABASE_SERVICE_ROLE_KEY`
- [ ] Add `RESEND_API_KEY`
- [ ] Update `EMAIL_FROM` if using custom domain
- [ ] Verify `EMAIL_TO` is your email

### 7. Local Testing
- [ ] Run `npm run dev`
- [ ] Visit http://localhost:3000
- [ ] Click "Careers" in navigation
- [ ] See hiring page load
- [ ] Fill out application form (test)
- [ ] Upload a PDF resume
- [ ] Submit form
- [ ] See success message
- [ ] Check your email for notification

### 8. Admin Dashboard Testing
- [ ] Visit http://localhost:3000/admin/applications
- [ ] Enter password: `rizeeweb2024`
- [ ] See admin dashboard
- [ ] See your test application
- [ ] Click on application to view details
- [ ] Try changing status
- [ ] Try downloading resume

### 9. Deploy to Vercel
- [ ] Commit all changes: `git add .`
- [ ] Commit: `git commit -m "Add hiring system"`
- [ ] Push: `git push`
- [ ] Wait for Vercel auto-deploy

### 10. Vercel Environment Variables
Go to Vercel → Project → Settings → Environment Variables

Add these:
- [ ] `NEXT_PUBLIC_SUPABASE_URL`
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] `SUPABASE_SERVICE_ROLE_KEY`
- [ ] `RESEND_API_KEY`
- [ ] `EMAIL_FROM`
- [ ] `EMAIL_TO`
- [ ] `ADMIN_PASSWORD`
- [ ] `NEXT_PUBLIC_ADMIN_PASSWORD`
- [ ] `NEXT_PUBLIC_SITE_URL`

- [ ] Redeploy after adding env vars

### 11. Production Testing
- [ ] Visit https://rizeeweb.com/hiring
- [ ] Verify page loads correctly
- [ ] Submit a test application
- [ ] Check email arrives
- [ ] Visit https://rizeeweb.com/admin/applications
- [ ] Login and verify test application appears

### 12. Analytics Verification
- [ ] Submit test application
- [ ] Wait 24 hours
- [ ] Check Google Analytics
- [ ] Verify `application_submitted` event appears

---

## 🎉 All Done?

If all checkboxes are checked, you're READY TO HIRE! 🚀

Share the link: **https://rizeeweb.com/hiring**

---

## 🆘 Need Help?

Check `HIRING_SYSTEM_SETUP.md` for detailed instructions and troubleshooting!
