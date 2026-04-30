# ✅ Customization Checklist

## 🎯 Your Portfolio Setup Checklist

Complete these steps in order. Estimated time: **60 minutes**

---

## Phase 1: Preparation (5 min)

### System Setup
- [ ] Check Node.js version: `node --version`
- [ ] If < 20.9.0, upgrade from https://nodejs.org
- [ ] Navigate to project: `cd /Users/matthewalden/Developer/boilerplate-saas`
- [ ] Install dependencies: `npm install`
- [ ] Start dev server: `npm run dev`
- [ ] Visit http://localhost:3000 (should load)

---

## Phase 2: Branding (5 min)

### Update Your Identity
**File:** `src/components/Navigation.tsx`

- [ ] Change line 22: Replace "Portfolio" with your name
  - Before: `<Link ... >Portfolio</Link>`
  - After: `<Link ... >John Doe</Link>`

- [ ] Optional: Update "Hire Me" button text if desired

**File:** `src/app/layout.tsx`

- [ ] Update page title in metadata
- [ ] Update page description
- [ ] Update keywords for SEO

---

## Phase 3: Hero Section (10 min)

**File:** `src/components/Hero.tsx`

- [ ] Lines 43-44: Update main headline
  - From: "I Build"
  - To: "Your headline here"

- [ ] Lines 45-48: Update the gradient text
  - From: "Digital Experiences"
  - To: "Your subtitle"

- [ ] Lines 50-53: Update description paragraph
  - Make it 2-3 sentences
  - Include your main value proposition
  - Keep it professional but friendly

---

## Phase 4: Projects (15 min)

**File:** `src/components/Projects.tsx`

For each project (6 total):

- [ ] **Project 1**
  - [ ] Line 8: Update `id: 1`
  - [ ] Line 9: Update `title: 'Your Project Name'`
  - [ ] Line 10: Update `description:` (2-3 sentences)
  - [ ] Line 11: Update `image:` (URL to screenshot)
  - [ ] Line 12: Update `tags:` (technologies used)
  - [ ] Line 13: Update `live:` (live URL or remove)
  - [ ] Line 14: Update `github:` (GitHub URL or remove)

- [ ] **Project 2** (lines 16-22)
  - Repeat above for project 2

- [ ] **Project 3** (lines 24-30)
  - Repeat above for project 3

- [ ] **Project 4** (lines 32-38)
  - Repeat above for project 4

- [ ] **Project 5** (lines 40-46)
  - Repeat above for project 5

- [ ] **Project 6** (lines 48-54)
  - Repeat above for project 6

**Pro Tip:** Use high-quality screenshots (600x400px) for best results

---

## Phase 5: About Section (10 min)

**File:** `src/components/About.tsx`

### Update Skills

- [ ] Lines 3-7: Replace `skills` array
  - [ ] Update "Frontend" technologies
  - [ ] Update "Backend" technologies  
  - [ ] Update "Tools" technologies
  - [ ] Keep 3-5 items per category

### Update About Text

- [ ] Lines 34-35: Replace first paragraph
  - Tell your story in 3-4 sentences
  - Include years of experience
  - Mention specializations

- [ ] Lines 36-37: Replace second paragraph
  - What you're passionate about
  - Types of projects you love
  - Your personality/interests

### Update Stats

- [ ] Lines 69-70: Update project count
- [ ] Lines 73-74: Update client count

---

## Phase 6: Testimonials (5 min)

**File:** `src/components/Testimonials.tsx`

- [ ] **Testimonial 1** (lines 7-12)
  - [ ] Update name
  - [ ] Update title (position, company)
  - [ ] Update image URL (client photo)
  - [ ] Update quote (keep 1-2 sentences)
  - [ ] Rating (1-5 stars, usually 5)

- [ ] **Testimonial 2** (lines 13-18)
  - [ ] Repeat for testimonial 2

- [ ] **Testimonial 3** (lines 19-24)
  - [ ] Repeat for testimonial 3

**Pro Tip:** Get permission from clients before using their testimonials

---

## Phase 7: Contact Information (5 min)

**File:** `src/components/Contact.tsx`

- [ ] Line 47: Update email address
  - From: `mailto:hello@example.com`
  - To: `mailto:your-email@gmail.com`

- [ ] Line 54: Update email display text
  - From: `hello@example.com`
  - To: `your-email@gmail.com`

- [ ] Lines 62-65: Update GitHub link
  - From: `href="https://github.com"`
  - To: `href="https://github.com/yourusername"`

- [ ] Lines 71-74: Update LinkedIn link
  - From: `href="https://linkedin.com"`
  - To: `href="https://linkedin.com/in/yourprofile"`

- [ ] Lines 79-82: Update Twitter/X link
  - From: `href="https://twitter.com"`
  - To: `href="https://twitter.com/yourhandle"`

**File:** `src/components/Footer.tsx`

- [ ] Update footer links similarly
- [ ] Update copyright info if needed

---

## Phase 8: Testing (5 min)

### Desktop Browser Testing
- [ ] http://localhost:3000 loads without errors
- [ ] All sections visible (scroll through)
- [ ] Navigation menu works (click each link)
- [ ] Hero buttons work
- [ ] Project images load
- [ ] Contact form appears
- [ ] All external links work

### Mobile Device Testing
- [ ] Open on actual mobile phone or tablet
- [ ] Hamburger menu toggles
- [ ] Text is readable (no horizontal scroll)
- [ ] Images scale properly
- [ ] Buttons are clickable
- [ ] Form is usable on mobile

### Button Testing
- [ ] "View My Work" button scrolls to projects
- [ ] "Get in Touch" button scrolls to contact
- [ ] "Live" links open project URLs
- [ ] "Code" links open GitHub URLs
- [ ] Social media links open in new tabs
- [ ] Contact form submits without errors

---

## Phase 9: Optimization (5 min)

### Image Optimization
- [ ] All project images are < 500KB
- [ ] Images are correct aspect ratio (600x400)
- [ ] Images load quickly (< 2 sec)

### Performance Check
```bash
npm run build
```
- [ ] Build completes without errors
- [ ] No red errors in console

### Content Quality Check
- [ ] No placeholder text remaining
- [ ] No typos or grammatical errors
- [ ] All information is current
- [ ] Links are all active

---

## Phase 10: Deployment (10 min)

### Push to GitHub
```bash
git add .
git commit -m "Portfolio website - ready for launch"
git push origin main
```
- [ ] Command completes successfully
- [ ] No merge conflicts

### Deploy to Vercel

- [ ] Go to https://vercel.com
- [ ] Sign up with GitHub (if not already)
- [ ] Click "New Project"
- [ ] Select your repository
- [ ] Click "Deploy"
- [ ] Wait for deployment to complete
- [ ] Visit your live site URL
- [ ] Portfolio is now live! 🎉

### Verify Live Site
- [ ] Live site loads correctly
- [ ] All pages/sections work
- [ ] Images display properly
- [ ] Links still function
- [ ] No console errors (F12)

---

## Phase 11: Polish (Optional - 5 min)

### Optional Enhancements

- [ ] Set up custom domain (point DNS to Vercel)
- [ ] Add Google Analytics
- [ ] Set up contact form backend (Formspree/EmailJS)
- [ ] Add Open Graph images for social sharing
- [ ] Submit sitemap to Google Search Console
- [ ] Write blog post announcing portfolio

---

## ✅ Final Checklist

Before declaring victory:

- [ ] All placeholder content replaced
- [ ] Portfolio loads on desktop
- [ ] Portfolio loads on mobile
- [ ] All links work
- [ ] Images display properly
- [ ] No console errors
- [ ] Deployed to Vercel
- [ ] Live URL works
- [ ] Proud of the result! 💪

---

## 📋 Quick Reference

| Phase | Time | Status |
|-------|------|--------|
| 1. Preparation | 5 min | ⬜ |
| 2. Branding | 5 min | ⬜ |
| 3. Hero Section | 10 min | ⬜ |
| 4. Projects | 15 min | ⬜ |
| 5. About | 10 min | ⬜ |
| 6. Testimonials | 5 min | ⬜ |
| 7. Contact | 5 min | ⬜ |
| 8. Testing | 5 min | ⬜ |
| 9. Optimization | 5 min | ⬜ |
| 10. Deployment | 10 min | ⬜ |
| 11. Polish | 5 min | ⬜ |
| **TOTAL** | **80 min** | ⬜ |

---

## 💡 Pro Tips

- ✅ Save frequently (Cmd+S)
- ✅ Test after each major change
- ✅ Keep localhost running while editing
- ✅ Use browser DevTools (F12) to debug
- ✅ Check both desktop and mobile
- ✅ Write compelling project descriptions
- ✅ Use high-quality images
- ✅ Get real testimonials from clients

---

## 🆘 Common Issues

**Can't find the line numbers?**
- Use Ctrl+G to go to specific line
- Or Ctrl+F to search for text

**Changes not showing?**
- Save the file (Cmd+S)
- Refresh browser (Cmd+R)
- Restart server if needed

**Images not loading?**
- Check image URL is valid
- Use absolute URLs (https://...)
- Image should be public/accessible

**Site won't build?**
```bash
npm run build
```
- Check for TypeScript errors
- Check for missing imports
- Check browser console (F12)

---

## 🎉 You're Done!

Once all phases are complete, you have a live, professional portfolio ready to impress potential clients!

**Share it with:**
- LinkedIn
- Twitter/X
- GitHub
- Email signature
- Dev communities (Reddit, HN, etc.)

**Good luck! 🚀**

---

## 📞 Need Help?

1. Check `SETUP_GUIDE.md` - Most common questions answered
2. Check `CUSTOMIZATION_EXAMPLES.md` - See real examples
3. Check file comments - Each component has helpful notes
4. Check browser console - F12 for error messages
5. Google your error - Likely someone solved it before

**You've got this! 💪**
