# Technical Approach Document
## Wishify Greeting Card Assignment

**Submitted by:** [Your Name]  
**Date:** [Submission Date]

---

## 1. Project Overview

This project is a personalized greeting card web app where users can choose a template and generate a card with their name and profile photo added on top of it. The main goal was to build a clean and simple experience while handling dynamic image overlay in a practical way.

The app currently supports:
- Authentication with Clerk
- Guest entry flow
- Template browsing by category
- Personalized card preview
- Share and download flow

---

## 2. Problem-Solving Approach

The main problem in this assignment was how to place user-specific content, especially the profile photo and display name, on top of different greeting card templates in a consistent way.

My approach was to treat each card as a combination of:
- a background image
- template overlay configuration
- user data

Instead of writing separate rendering logic for every template, I stored an `overlayConfig` object with values like:
- avatar position
- avatar size
- name position
- font size
- font color

This made the system reusable. The rendering logic stays the same, and only the configuration changes from one template to another.

For image generation, I used the HTML Canvas API. The basic flow is:

1. Create a high-resolution canvas.
2. Load and draw the selected background image.
3. Draw a semi-transparent banner near the top.
4. Render the user’s name inside that banner.
5. Load the user’s profile image.
6. Clip the image into a circle and place it in the top-left area.
7. Add a visible border around the avatar.

I chose Canvas because it gives better control for final downloadable output compared to only using HTML/CSS overlays.

---

## 3. Tech Stack

### Frontend
- **Next.js 15**
- **React 19**
- **Tailwind CSS 4**

### Authentication
- **Clerk**

### Database
- **MongoDB**
- **Mongoose**

### Other Libraries / Tools
- **Lucide React** for icons
- **clsx** and **tailwind-merge** for class handling
- **Zustand** for lightweight state support
- **HTML Canvas API** for card generation

---

## 4. Challenges Faced

### 4.1 Overlay Placement
Different templates do not look good with exactly the same avatar and text placement.

**Solution:**  
I used per-template overlay configuration so that the rendering logic stays common, but the positions and styling can be adjusted template by template.

### 4.2 Circular Profile Photo Rendering
The user photo needed to appear as a small circular profile image on the card.

**Solution:**  
I used canvas clipping with `arc()` and `clip()` to crop the image into a circle, then added a separate border stroke to make it visible on different backgrounds.

### 4.3 Guest Personalization
Guest mode originally allowed access, but not meaningful personalization.

**Solution:**  
I added a guest onboarding step where the user enters a name and uploads a profile photo before entering the main app. That information is then reused in the home previews and the detailed card preview page.

### 4.4 Image Handling
Profile photo uploads need to be previewed cleanly and safely.

**Solution:**  
I convert uploaded guest images into a local data URL and crop them into a square before using them in the preview flow. This keeps the avatar display more consistent.

---

## 5. Future Improvements

If this project were extended further, I would improve it in the following ways:

- Add cloud storage for uploaded user/guest profile images instead of relying on browser storage.
- Build an admin dashboard for managing templates and overlay settings.
- Add a visual template editor so overlay positions can be adjusted without code changes.
- Improve image optimization and caching for better performance.
- Move card generation to the server side for more scalable and consistent exports.
- Add a real payment/subscription system for premium templates.

---

## 6. Conclusion

My main focus in this assignment was to keep the solution practical, reusable, and easy to explain. The key idea was separating the template design from the overlay logic through configuration, which made the card generation system more flexible.

At the same time, I tried to keep the product flow simple:
- `/` for entry and authentication
- `/home` for template browsing
- `/card/[id]` for preview and sharing

Overall, this project helped me work across UI, authentication flow, image rendering, and personalization in a way that feels realistic for a product-oriented frontend assignment.
