# 🚀 Quick Start Command Reference

## ⚡ Essential Commands

### Development
```bash
# Start development server
npm run dev
# Visit: http://localhost:3000

# Check for errors
npm run lint

# Build for production
npm run build

# Run production build locally
npm start
```

### Project Management
```bash
# Install dependencies
npm install

# Add new package
npm install package-name

# Update all packages
npm update

# Clean install
rm -rf node_modules package-lock.json
npm install
```

---

## 📝 Files to Edit (In Order)

### 1. Setup Personal Info (10 min)
```
✏️  src/components/Navigation.tsx     → Line 22 (change logo/name)
✏️  src/app/layout.tsx                → Update metadata (SEO)
```

### 2. Hero Section (5 min)
```
✏️  src/components/Hero.tsx           → Lines 43-48 (headline + description)
```

### 3. Add Your Projects (20 min)
```
✏️  src/components/Projects.tsx       → Lines 5-51 (projects array)
      Replace all 6 project objects with your projects
```

### 4. Update About/Skills (10 min)
```
✏️  src/components/About.tsx          → Lines 3-7 (skills)
                                       → Lines 34-40 (about text)
```

### 5. Testimonials (5 min)
```
✏️  src/components/Testimonials.tsx  → Lines 5-27 (replace 3 testimonials)
```

### 6. Contact Info (5 min)
```
✏️  src/components/Contact.tsx        → Line 47 (email)
                                       → Lines 62-80 (social links)
✏️  src/components/Footer.tsx         → Update contact info
```

**Total Setup Time: ~55 minutes**

---

## 🔍 Key Code Locations

### Update Headline
```
📂 src/components/Hero.tsx, Line 43
```

### Add Projects
```
📂 src/components/Projects.tsx, Lines 5-51
const projects = [ ... ]
```

### Edit Skills
```
📂 src/components/About.tsx, Lines 3-7
const skills = [ ... ]
```

### Change Email
```
📂 src/components/Contact.tsx, Line 47
href="mailto:your-email@gmail.com"
```

### Update Page Title
```
📂 src/app/layout.tsx
export const metadata: Metadata = { ... }
```

---

## 🌐 Deployment Command

### Vercel (1 Command)
```bash
# Push to GitHub (make sure you have a GitHub repo)
git add .
git commit -m "Portfolio website"
git push origin main

# Then go to vercel.com and import your GitHub repo
# Click "Deploy" - done! 🎉
```

### Local Testing Before Deploy
```bash
npm run build
npm start
# Test at http://localhost:3000
```

---

## 🖼️ Project Entry Template

Copy & paste this structure for each project:

```tsx
{
  id: 1,
  title: 'Project Name',
  description: 'Short description of what you built and the impact.',
  image: 'https://your-image-url.com/image.jpg',
  tags: ['React', 'Node.js', 'PostgreSQL'],
  live: 'https://project-live-url.com',
  github: 'https://github.com/yourname/project',
},
```

**Where to get images:**
- Screenshots of your projects
- Design mockups
- Or placeholder: Unsplash.com, Pexels.com

---

## 💻 Troubleshooting Commands

### Server won't start?
```bash
npm install
npm run dev
```

### Get stuck on port 3000?
```bash
npm run dev -- -p 3001
```

### Clear cache/rebuild
```bash
rm -rf .next
npm run build
```

### Check TypeScript errors
```bash
npx tsc --noEmit
```

---

## 📋 Project Structure

```
Your portfolio has these custom components:
src/components/
  ├── Navigation.tsx    (Header with menu)
  ├── Hero.tsx         (Landing section)
  ├── Projects.tsx     (Your projects grid)
  ├── About.tsx        (About + skills)
  ├── Testimonials.tsx (Client reviews)
  ├── Contact.tsx      (Contact form)
  └── Footer.tsx       (Footer)
```

Each file is independent and easy to customize!

---

## 🎯 Customization Cheatsheet

| Want to change... | Go to... | Look for... |
|---|---|---|
| Your name | Navigation.tsx | "Portfolio" text |
| Hero title | Hero.tsx | "I Build" h1 |
| Project list | Projects.tsx | `const projects = [...]` |
| Skills | About.tsx | `const skills = [...]` |
| About me text | About.tsx | Long paragraph text |
| Testimonials | Testimonials.tsx | `const testimonials = [...]` |
| Email | Contact.tsx | `mailto:` link |
| Colors | Any .tsx file | `bg-blue-` or `text-` classes |
| Social links | Contact.tsx | `href="https://..."` |

---

## ✅ Pre-Launch Checklist

```
□ Update your name/branding
□ Add 6 real projects with images
□ Update skills section
□ Add client testimonials (or use placeholders)
□ Change email address
□ Update social media links
□ Test on mobile device
□ Test all buttons/links work
□ Build successfully: npm run build
□ Ready to deploy to Vercel
```

---

## 🚀 Launch Steps

1. **Customize** everything (use file list above)
2. **Test locally:** `npm run dev`
3. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Portfolio ready"
   git push origin main
   ```
4. **Deploy on Vercel:**
   - Visit vercel.com
   - Click "New Project"
   - Import GitHub repo
   - Click "Deploy"
5. **Share your portfolio!** 🎉

---

## 📞 Support

- Next.js Docs: https://nextjs.org/docs
- Tailwind Docs: https://tailwindcss.com/docs
- Stack Overflow: Search "nextjs tailwind react"

---

## 🎓 What You Have

✅ Complete Next.js app
✅ 7 professional components
✅ Mobile responsive
✅ Dark theme
✅ Contact form
✅ SEO ready
✅ Performance optimized
✅ Ready to deploy

**You're ready to impress clients!** 💪
