# Quick Reference: Responsive Testing & Content Replacement

## 🚀 Quick Start Testing

1. **Start the dev server** (if not running):
   ```bash
   npm run dev
   ```

2. **Open in browser**: http://localhost:3000

3. **Test responsive design**:
   - Press `F12` to open DevTools
   - Press `Ctrl+Shift+M` (or Cmd+Shift+M on Mac) for device toolbar
   - Test at: 390px (mobile), 768px (tablet), 1024px+ (desktop)

---

## 📝 Content Template Locations

### Where to Add Your Content

| Section | File | What to Update |
|---------|------|-----------------|
| **Hero Headline** | `src/components/Hero.tsx` (line 9-13) | Replace `[Your Headline Here]` and `[Your Subheadline Here]` |
| **Hero Tagline** | `src/components/Hero.tsx` (line 15-17) | Replace `[Add your tagline or description here]` |
| **Projects** | `src/components/Projects.tsx` (line 17-25) | Fill projects array with your work |
| **About Bio** | `src/components/About.tsx` (line 22-26) | Replace placeholder paragraphs |
| **Skills** | `src/components/About.tsx` (line 7-10) | Add your skills to categories |
| **Achievements** | `src/components/About.tsx` (line 28-40) | Update achievement bullets |
| **Stats** | `src/components/About.tsx` (line 60-68) | Add your numbers and labels |
| **Testimonials** | `src/components/Testimonials.tsx` (line 15-23) | Add client testimonials |
| **Contact Email** | `src/components/Contact.tsx` (line 41-42) | Update email address (2 places) |
| **Social Links** | `src/components/Contact.tsx` (line 66-95) | Update GitHub, LinkedIn, Twitter URLs |
| **Response Time** | `src/components/Contact.tsx` (line 101-103) | Update your response time |
| **Services** | `src/components/Footer.tsx` (line 27-37) | Update service offerings |
| **Contact Info** | `src/components/Footer.tsx` (line 56-61) | Update email and phone |

---

## 📱 Responsive Breakpoints Reference

```
xs:  0-640px   (small phones)
sm:  640px+    (large phones & tablets)
md:  768px+    (tablets & small desktop)
lg:  1024px+   (desktop)
xl:  1280px+   (large desktop)
2xl: 1536px+   (very large desktop)
```

**Usage in Tailwind:**
```tsx
<div className="text-base sm:text-lg md:text-xl lg:text-2xl">
  Responsive text that scales across devices
</div>
```

---

## 🎯 Key Responsive Features Implemented

✅ **Navigation**
- Mobile hamburger menu automatically appears on small screens
- Fixed header with `z-50` to stay on top while scrolling
- Responsive padding: `px-4 sm:px-6 lg:px-8`

✅ **Hero Section**
- Full-viewport height responsive heading
- Text scales: `text-4xl xs:text-5xl sm:text-6xl lg:text-7xl`
- Buttons stack on mobile, side-by-side on desktop

✅ **Projects Grid**
- 1 column on mobile → 2 on tablet → 3 on desktop
- Responsive gap spacing: `gap-6 md:gap-8`

✅ **About Section**
- 2-column on desktop, stacked on mobile with reordering
- Skills wrap and adapt to screen width

✅ **Contact Form**
- 2-column layout on desktop, single column on mobile
- Full-width inputs optimized for touch

✅ **Footer**
- 2 columns on mobile → 4 on desktop
- Responsive text sizing and spacing

---

## 🧪 Testing Checklist

### Mobile (390px)
- [ ] All text readable without horizontal scroll
- [ ] Buttons full-width and easy to tap
- [ ] Images scale properly
- [ ] Navigation hamburger menu works
- [ ] Form inputs are touch-friendly
- [ ] No content cutoff at edges

### Tablet (768px)
- [ ] Content has better spacing
- [ ] 2-column grids appear
- [ ] Images look crisp
- [ ] Buttons side-by-side where appropriate
- [ ] Navigation might still show hamburger or desktop menu

### Desktop (1024px+)
- [ ] Full multi-column layouts visible
- [ ] Max-width container centered (max-w-6xl = 672px)
- [ ] All interactive elements have hover states
- [ ] Text is comfortably readable
- [ ] Images have good aspect ratios

---

## 🔧 Common Customizations

### Change Hero Headline Font Size
In `src/components/Hero.tsx`:
```tsx
// Current:
<h1 className="text-4xl xs:text-5xl sm:text-6xl lg:text-7xl ...">

// Make larger:
<h1 className="text-5xl xs:text-6xl sm:text-7xl lg:text-8xl ...">

// Make smaller:
<h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl ...">
```

### Change Grid Columns
In `src/components/Projects.tsx`:
```tsx
// Current (1 col mobile, 2 tablet, 3 desktop):
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

// Make 2 columns everywhere:
<div className="grid grid-cols-2 lg:grid-cols-3 gap-6">

// Make always 3 columns:
<div className="grid grid-cols-3 gap-6">
```

### Adjust Padding on Small Screens
In any component:
```tsx
// Current:
<div className="px-6 sm:px-8">

// More padding on mobile:
<div className="px-4 sm:px-6 lg:px-8">

// Less padding on mobile:
<div className="px-3 sm:px-6 lg:px-8">
```

---

## 🎨 Color & Theme Reference

All colors use Tailwind's slate palette (dark theme):

- **Background**: `bg-slate-950` (darkest)
- **Sections**: `bg-slate-900` (dark)
- **Cards**: `bg-slate-800/50` (semi-transparent)
- **Text**: `text-white`, `text-slate-300`, `text-slate-400`, `text-slate-500`
- **Accent**: `text-blue-400`, `bg-blue-600`
- **Borders**: `border-slate-700`, `border-slate-800`

---

## 📚 File Organization

```
src/
├── app/
│   ├── layout.tsx       (Tailwind CSS setup)
│   ├── page.tsx         (Main portfolio page)
│   └── globals.css      (Global styles)
├── components/
│   ├── Navigation.tsx   (Header with mobile menu)
│   ├── Hero.tsx         (Landing section)
│   ├── Projects.tsx     (Project showcase)
│   ├── About.tsx        (About + skills)
│   ├── Testimonials.tsx (Client reviews)
│   ├── Contact.tsx      (Contact form)
│   └── Footer.tsx       (Footer)
next.config.ts          (Image domains configured)
tailwind.config.ts      (Tailwind setup)
tsconfig.json           (TypeScript config)
```

---

## 🐛 Troubleshooting

**Issue**: Content looks wrong on mobile
- **Solution**: Check Tailwind classes have breakpoint prefix: `sm:`, `md:`, `lg:`

**Issue**: Images not showing
- **Solution**: Make sure image URLs are in `next.config.ts` `remotePatterns`

**Issue**: Form doesn't feel responsive
- **Solution**: Add `text-base` to inputs to prevent iOS zoom, use `w-full` for full-width

**Issue**: Navigation hamburger menu broken
- **Solution**: Ensure 'use client' directive at top of `Navigation.tsx`

---

## ✨ Performance Tips

- Use Next.js Image component for all images (already done)
- Keep component props minimal
- Use 'use client' only where needed
- Images should be optimized before uploading
- Test with DevTools Lighthouse for performance score

---

## 📞 Need Help?

Check `RESPONSIVE_OPTIMIZATION.md` for detailed responsive design guide.
