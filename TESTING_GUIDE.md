# Portfolio Website Manual Testing Guide

## ✅ Development Server Status
**Status:** Running successfully on `http://localhost:3000`

Since automated browser testing is unavailable, please follow this comprehensive manual testing checklist.

---

## 🧪 Manual Testing Checklist

### 1. Initial Load Test
- [ ] Open `http://localhost:3000` in your browser
- [ ] Page should load without errors
- [ ] Check browser console (F12) for any errors
- [ ] Verify no red text/error boundaries appear

### 2. Hero Section (Top of Page)
- [ ] "Your Name" displays correctly
- [ ] "Physics Student & Developer" typing animation works
- [ ] Profile image placeholder displays (or gradient fallback)
- [ ] All 3 CTA buttons are visible:
  - View Projects
  - Download Resume
  - Contact Me
- [ ] Social media icons (4) display at bottom
- [ ] Animated background gradients are visible
- [ ] "Scroll Down" indicator appears at bottom

### 3. Navigation Bar
- [ ] Sticky navbar stays at top when scrolling
- [ ] "Portfolio" logo visible on left
- [ ] All navigation links visible:
  - Home, About, Skills, Projects, Experience, Resume, Blog, Contact
- [ ] Theme toggle button (sun/moon icon) works
- [ ] Mobile menu (hamburger icon) appears on small screens

**Test Navigation:**
- [ ] Click "About" - should smooth scroll to About section
- [ ] Click "Skills" - should smooth scroll to Skills section  
- [ ] Click "Projects" - should smooth scroll to Projects section
- [ ] Click "Experience" - should smooth scroll to Experience section
- [ ] Click "Resume" - should smooth scroll to Resume section
- [ ] Click "Blog" - should smooth scroll to Blog section
- [ ] Click "Contact" - should smooth scroll to Contact section
- [ ] Active link should be highlighted as you scroll

### 4. Theme Toggle
- [ ] Click theme toggle button
- [ ] Background should switch between dark and light
- [ ] Text colors should adjust for readability
- [ ] Theme preference should persist on page reload

### 5. About Section
- [ ] Section heading "About Me" visible
- [ ] Profile image/gradient displays
- [ ] Name and title shown
- [ ] "My Journey" content displays
- [ ] Education card shows degree and institution
- [ ] Research interests pills display
- [ ] Career goals list visible
- [ ] Section has light gray/dark background

### 6. Skills Section
- [ ] Section heading "My Skills" visible
- [ ] Four skill categories display:
  1. Programming
  2. Technologies
  3. Tools
  4. Hardware/IoT
- [ ] Each skill shows:
  - Skill name
  - Proficiency percentage
  - Animated progress bar
- [ ] Progress bars animate when scrolling into view

### 7. Projects Section
- [ ] Section heading "Featured Projects" visible
- [ ] Filter buttons display at top (starting with "All")
- [ ] If no Firebase data:
  - Should show "No projects available yet" message
  - This is NORMAL without Firebase setup
- [ ] If you add Firebase data, projects should display in grid

### 8. Experience Section
- [ ] Section heading "My Experience" visible
- [ ] Four tabs display:
  - Internships
  - Summer/Winter Schools
  - Workshops
  - Online Lectures
- [ ] Click each tab - should switch content
- [ ] If no Firebase data:
  - Should show "No [type] experiences available" message
  - This is NORMAL without Firebase setup
- [ ] Active tab should be highlighted

### 9. Resume Section
- [ ] Section heading "My Resume" visible
- [ ] Resume preview placeholder displays
- [ ] Two buttons visible:
  - "Download Resume"
  - "View in New Tab"
- [ ] Last updated date displays

### 10. Blog Section
- [ ] Section heading "Latest Blog Posts" visible
- [ ] If no Firebase data:
  - Should show "No blog posts available yet" message
  - This is NORMAL without Firebase setup
- [ ] "View All Posts" button displays

### 11. Contact Section
- [ ] Section heading "Get in Touch" visible
- [ ] Contact information displays on left:
  - Email
  - Location
- [ ] Social media icons (4) display
- [ ] "Let's Collaborate!" card displays
- [ ] Contact form visible on right with fields:
  - Name
  - Email
  - Subject
  - Message
  - Send Message button

**Test Contact Form:**
- [ ] Try submitting empty form - should show validation
- [ ] Fill in all fields
- [ ] Click "Send Message"
- [ ] Without Firebase: will show error (expected)
- [ ] With Firebase: should show success message

### 12. Footer
- [ ] Footer displays at bottom of page
- [ ] "Portfolio" heading visible
- [ ] Description text displays
- [ ] Quick Links section shows:
  - About, Projects, Blog, Contact
- [ ] Social media icons (4) display
- [ ] Copyright year displays correctly (2026)

### 13. Responsive Design Test

**Desktop (1920px):**
- [ ] All sections display in full width
- [ ] Navigation shows all links horizontally
- [ ] Content is centered and max-width
- [ ] Images and text are appropriately sized

**Tablet (768px):**
- [ ] Resize browser to tablet width
- [ ] Navigation collapses to hamburger menu
- [ ] Grid layouts adjust (3 cols → 2 cols)
- [ ] Text remains readable

**Mobile (375px):**
- [ ] Resize browser to mobile width
- [ ] Hamburger menu appears
- [ ] Click hamburger - menu slides out
- [ ] All sections stack vertically
- [ ] Grid layouts become single column
- [ ] Buttons are touch-friendly
- [ ] Text is readable without zooming

### 14. Animations Test
- [ ] Scroll slowly through the page
- [ ] Sections should fade/slide in as you scroll
- [ ] Hero section has typing animation
- [ ] Skill bars animate when visible
- [ ] Hover over buttons - should have scale/color effects
- [ ] Hover over project cards - should lift up
- [ ] Navigation links have smooth transitions

### 15. Performance Check
- [ ] Page loads quickly (< 3 seconds)
- [ ] Scrolling is smooth, no lag
- [ ] No flickering or layout shifts
- [ ] Images load progressively
- [ ] Animations are smooth (60fps)

### 16. Console Errors Check
Open browser console (F12 → Console tab):
- [ ] No red errors on initial load
- [ ] Firebase warnings are OK (if no env vars set)
- [ ] No JavaScript errors when clicking buttons
- [ ] No errors when scrolling
- [ ] No errors when toggling theme

---

## ⚠️ Expected Warnings (Normal)

**These are EXPECTED and OK:**

1. **Firebase Warnings:**
   ```
   Firebase: No Firebase App '[DEFAULT]' has been created
   ```
   This is NORMAL without Firebase credentials in `.env.local`

2. **Image 404 Errors:**
   ```
   GET http://localhost:3000/images/profile.jpg 404
   ```
   This is NORMAL - add your own profile image later

3. **Resume 404:**
   ```
   GET http://localhost:3000/resume.pdf 404
   ```
   This is NORMAL - add your resume PDF later

---

## 🐛 Common Issues & Fixes

### Issue: Page shows white screen
**Fix:** Check browser console for errors. Likely React hydration error. Refresh page.

### Issue: Theme toggle doesn't work
**Fix:** Clear localStorage, refresh page.

### Issue: Navigation doesn't scroll
**Fix:** Ensure all section IDs match nav hrefs (home, about, skills, etc.)

### Issue: Projects/Blog/Experience show "No data"
**Fix:** This is normal! Add Firebase credentials to load dynamic data.

### Issue: Styles look broken
**Fix:** Ensure dev server is running. Hard refresh (Ctrl+Shift+R).

---

## ✅ Quick Test (30 seconds)

If you don't have time for full testing:

1. Load `http://localhost:3000`
2. Scroll through entire page (should see all 8 sections)
3. Click theme toggle (should switch dark/light)
4. Click 2-3 navigation links (should smooth scroll)
5. Check console for red errors
6. Resize to mobile width (~375px)
7. Click hamburger menu (should open)

If all above work → **Website is functioning correctly!**

---

## 🎯 What Should Work NOW

✅ All page sections render  
✅ Navigation and smooth scrolling  
✅ Dark/light theme toggle  
✅ Responsive design (mobile/tablet/desktop)  
✅ Animations and transitions  
✅ Contact form UI (submission needs Firebase)  
✅ All static content displays  

## 🔄 What Needs Firebase Setup

⚠️ Projects loading from database  
⚠️ Experience loading from database  
⚠️ Blog posts loading from database  
⚠️ Contact form submission  
⚠️ Resume download (from Storage)  

---

## 📝 Test Results Template

```
TESTING COMPLETED: [DATE/TIME]

✅ WORKING:
- [List what works]

❌ ISSUES FOUND:
- [List any issues]

📊 BROWSER TESTED:
- [Chrome/Firefox/Safari/Edge]

📱 DEVICES TESTED:
- Desktop: [Resolution]
- Tablet: [Resolution]  
- Mobile: [Resolution]

OVERALL STATUS: [PASS/FAIL/PARTIAL]
```

---

## 🚀 Next Steps After Testing

1. If tests pass → Add Firebase credentials
2. Add personal content (name, bio, images)
3. Upload projects, experiences, blogs to Firebase
4. Test again with real data
5. Deploy to Vercel

---

**Happy Testing! 🎉**

Report any issues found and I'll fix them immediately.
