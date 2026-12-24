# M. Lakshya Sree — Personal Portfolio Website

A clean, modern, responsive personal portfolio built with **HTML5**, **CSS3**, and **JavaScript** (no frameworks or build tools required). Designed for **M. Lakshya Sree**, a 2nd-year **B.Tech CSE (Artificial Intelligence & Machine Learning)** student at **Kuppam Engineering College**.

---

## Project Structure

```text
my-portfolio/
│
├── index.html          # Main page markup and sections
├── style.css           # Dark navy & lavender theme, light mode, responsive layout
├── script.js           # Theme toggle, animations, filters, cert uploader, form validation
├── README.md           # Documentation, customization & deployment guide
│
└── images/
    ├── profile.jpg               # (Add your own photo here!)
    ├── profile-placeholder.svg   # Automatic fallback until profile.jpg is added
    └── projects/
        ├── project-placeholder-1.svg
        ├── project-placeholder-2.svg
        └── project-placeholder-3.svg
```

---

## Features Included

- **Dark Navy & Lavender Gradient Theme** with a working **Light / Dark Mode toggle** (saved in `localStorage`)
- **Responsive Navigation Menu** with active section highlight and scroll progress bar
- **Entrance & Scroll Animations** (respecting `prefers-reduced-motion`)
- **Honest Skills Section**: Core cards for **Java** and **C Programming** (no fake percentage bars) + an editable **Add Skills As I Learn** area
- **Editable Project Showcase**: 3 clearly labeled sample templates with category filters (`All`, `Java / C`, `Web`, `AI & ML`)
- **Certifications & Achievements Manager**: Categories for Technical Workshops, Online Certifications, NPTEL Courses, Academic Achievements, and Hackathons & Competitions — with **certificate image upload**, **preview lightbox**, and **verification links**
- **Contact Section**: Click-to-copy email, LinkedIn & GitHub links, and a **JavaScript-validated contact form** with a clear note about connecting a backend/form service

---

## How to Customize

### 1. Add Your Profile Photograph
1. Choose a clear, well-lit square or portrait photo (JPG or PNG).
2. Rename it to **`profile.jpg`**.
3. Save it inside the `images/` folder:
   ```text
   my-portfolio/images/profile.jpg
   ```
4. Refresh the website — your photo will automatically replace the `LS` monogram placeholder!

> **Tip:** If your photo is a PNG (e.g., `profile.png`), update `src="images/profile.jpg"` in `index.html` to `src="images/profile.png"`.

---

### 2. Edit Your Education Placeholders
Open `index.html` and search for `Editable Placeholder` inside the `#education` section. Replace the bracketed text (`[Add Year]`, `[Enter College / School Name]`) with your actual Intermediate (12th) and SSC (10th) details, or delete those `<article class="timeline-item">` blocks if you don't want them shown.

---

### 3. Add New Skills Permanently
You can click **+ Add Skill** directly on the webpage to track skills in your browser's `localStorage`.  
To make a skill **visible to every visitor** on GitHub Pages, open `index.html`, find `#customSkillsGrid`, and copy this block:

```html
<div class="future-skill-card">
  <div class="future-skill-top">
    <span class="future-skill-name">Python</span>
    <span class="future-badge">Learning</span>
  </div>
  <p>Scripting, data handling &amp; AI/ML fundamentals.</p>
</div>
```

When you feel confident in a skill, move it into the **Core Programming Languages** section above it!

---

### 4. Add or Update Projects
1. Save your project screenshot inside `images/projects/` (for example, `student-tracker.png`).
2. Open `index.html` and scroll to `<!-- Sample Project Card 1 -->`.
3. Update:
   - `data-category` (`core`, `web`, or `ai`)
   - `<img src="images/projects/student-tracker.png" alt="Screenshot of ..." />`
   - `<span class="project-status-badge">Completed</span>` (or `In Progress`)
   - `<h3 class="project-title">...</h3>`
   - `<p class="project-desc">...</p>`
   - Tech tags inside `<div class="project-tech">`
   - Your actual GitHub repository URL and Live Demo URL (remove the `demo-placeholder` class when adding a real demo link).

To add a 4th project, copy an entire `<article class="project-card card reveal">` block and paste it right below the 3rd card.

---

### 5. Add Certifications Permanently
The **Add Certificate** button on the webpage saves uploaded images and links in your own browser (`localStorage`) so you can organize and preview them right away.  
> Because `localStorage` only lives on your own computer/browser, other visitors on GitHub Pages won't see items uploaded there.

To publish a certificate for **all visitors**, save the certificate image inside `images/` (for example, `images/certificates/nptel-c.jpg`) and add a permanent card in `index.html` or inside the `certs` array in `script.js` using that image path and link.

---

### 6. Make the Contact Form Actually Send Emails
Because GitHub Pages only hosts static files (`HTML`, `CSS`, `JS`), a static contact form cannot send emails by itself. To receive real messages in your inbox:

- **Option A — Formspree (easiest):**
  1. Sign up free at https://formspree.io and create a new form.
  2. Copy your form endpoint URL (e.g., `https://formspree.io/f/yourFormId`).
  3. Add `action="https://formspree.io/f/yourFormId" method="POST"` to `<form id="contactForm">` and submit via `fetch()` in `script.js`.
- **Option B — Web3Forms** (https://web3forms.com) or **EmailJS** (https://www.emailjs.com).

---

## GitHub Setup & Deployment (Step-by-Step)

### Step 1: Create a GitHub Account
Visit [https://github.com](https://github.com) and create an account (or sign in to your existing account `https://github.com/Sreelakshuu`).

### Step 2: Create a New Repository
1. Click the **`+`** icon in the top-right corner and choose **New repository**.
2. Set **Repository name** to: `my-portfolio`
3. Set **Visibility** to: **Public**
4. Leave "Add a README file" unchecked (you already have one!).
5. Click **Create repository**.

### Step 3: Verify Your Project Structure
Make sure your folder looks like this before uploading:
```text
my-portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── profile.jpg
    └── projects/
```

### Step 4: Upload Files Using the GitHub Website (Beginner Method)
1. Open your newly created `my-portfolio` repository.
2. Click **Add file** → **Upload files**.
3. Drag and drop `index.html`, `style.css`, `script.js`, `README.md`, and the `images` folder.
4. Scroll down, enter a commit message like `My first portfolio website`, and click **Commit changes**.

### Step 5: Connect & Push Using Git (Command Line Method)
Open PowerShell, Command Prompt, or VS Code Terminal inside your project folder and run these commands one by one:

```bash
# 1. Start Git tracking inside your project folder
git init

# 2. Stage all files to prepare them for saving (commit)
git add .

# 3. Save a snapshot of your project with a short message
git commit -m "My first portfolio website"

# 4. Rename the default branch to "main" (required by GitHub)
git branch -M main

# 5. Connect your local folder to your remote GitHub repository
#    Replace YOUR-USERNAME with your GitHub username (e.g., Sreelakshuu)
git remote add origin https://github.com/YOUR-USERNAME/my-portfolio.git

# 6. Upload (push) your files to GitHub
git push -u origin main
```

### Step 6: Deploy Using GitHub Pages
1. Open your `my-portfolio` repository on GitHub.
2. Click the **Settings** tab.
3. In the left sidebar, click **Pages**.
4. Under **Build and deployment** → **Source**, select **Deploy from a branch**.
5. Under **Branch**, choose **`main`** and folder **`/(root)`**.
6. Click **Save**.

### Step 7: Visit Your Live Website
Wait 1–3 minutes, then refresh the **Settings → Pages** screen. Your live website URL will be:

```text
https://YOUR-USERNAME.github.io/my-portfolio/
```
*(For your username `Sreelakshuu`, it will be `https://sreelakshuu.github.io/my-portfolio/`)*

**How to verify deployment succeeded:**
- A green banner/link appears under **Settings → Pages** saying *"Your site is live at..."*
- You can also open the **Actions** tab and confirm the **pages build and deployment** workflow shows a **green checkmark**.
- Open the URL on both your phone and laptop to test navigation, dark/light mode, and images.

---

## How to Update Your Website in the Future
Whenever you add a new photo, skill, project, or certificate:
1. Edit the files inside your local folder and test by opening `index.html` in your browser.
2. Run these 3 commands in your terminal:
   ```bash
   git add .
   git commit -m "Update projects and certificates"
   git push
   ```
3. GitHub Pages automatically rebuilds and updates your live website in about 1 minute!

---

## Author
**M. Lakshya Sree**  
B.Tech CSE (AI & ML) • 2nd Year • Kuppam Engineering College  
- Email: [chintulakshya12@gmail.com](mailto:chintulakshya12@gmail.com)
- LinkedIn: [linkedin.com/in/lakshya-m-475a84455](https://www.linkedin.com/in/lakshya-m-475a84455)
- GitHub: [github.com/Sreelakshuu](https://github.com/Sreelakshuu)
