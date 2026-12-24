# M. Lakshya Sree — Personal Portfolio

A clean, modern, responsive student portfolio built with **HTML5**, **CSS3**, and **vanilla JavaScript**.

- **Name:** M. Lakshya Sree
- **College:** Kuppam Engineering College
- **Degree:** B.Tech — Computer Science and Engineering (AI & ML), 2nd Year
- **Tagline:** Learning Today, Building Tomorrow.
- **Email:** chintulakshya12@gmail.com

---

## Project Folder Structure

```text
my-portfolio/
├── index.html                    # Semantic HTML5 structure (all 9 sections)
├── style.css                     # Light/Dark themes, layout, animations & responsive CSS3
├── script.js                     # Theme toggle, mobile menu, scroll reveal & form validation
├── assets/
│   ├── profile-placeholder.svg   # Automatic fallback until you add profile.jpg
│   ├── README-ASSETS.txt         # Quick reminder for adding profile.jpg & resume.pdf
│   ├── profile.jpg               # (Add your real photo here)
│   └── resume.pdf                # (Add your real resume PDF here)
└── README.md                     # Documentation and setup instructions
```

---

## How to Run Locally

1. Open the `my-portfolio` folder in **VS Code**.
2. Option A (Simplest): Double-click `index.html` to open it in your browser.
3. Option B (Recommended): Install the **Live Server** extension in VS Code, right-click `index.html`, and click **Open with Live Server**.

---

## How to Customize Placeholders

1. **Profile Photo:** Save your photo as `assets/profile.jpg`. It replaces `profile-placeholder.svg` automatically.
2. **Resume PDF:** Export your resume as PDF and save it as `assets/resume.pdf`.
3. **Education:** Update or remove the Intermediate (12th) and SSC (10th) placeholder cards inside `#education` in `index.html`.
4. **Projects:** Keep **StoneMate** marked as **In Progress** until finished. Update its description, tech tags, and links as you progress.
5. **Certifications:** Replace the placeholder cards in `#certifications` with real certificates you earn.
6. **GitHub & LinkedIn URLs:** Search `index.html` for `YOUR-USERNAME` and `YOUR-LINKEDIN-HANDLE` and replace them with your real profile links.

---

## How to Make the Contact Form Send Real Emails (Free)

Because HTML, CSS, and JavaScript run only in the visitor's browser, they **cannot send emails on their own**. To receive real emails for free:

1. Create a free account on **Formspree** (`https://formspree.io`) or **Web3Forms** (`https://web3forms.com`).
2. Create a new form using `chintulakshya12@gmail.com` to get your form endpoint URL.
3. In `index.html`, update `<form id="contactForm" ...>` to:
   ```html
   <form id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
4. In `script.js`, only call `event.preventDefault()` when validation fails (`if (!allValid)`), so valid submissions are sent to Formspree!

---

## Deployment

Full step-by-step **Git**, **GitHub**, and **GitHub Pages** instructions will be walked through in Stage 2 after you review and confirm this website.
