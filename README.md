# Venikit Official Website

Official website for **Venikit (베니킷)** — an independent mobile app studio.

## 🌐 Live Site
[https://venikit.com](https://venikit.com)

---

## 📁 Structure

```
/
├── index.html        ← Main single-page website
├── CNAME             ← Custom domain for GitHub Pages
├── _config.yml       ← GitHub Pages config
└── README.md
```

---

## 🚀 Deployment: GitHub Pages + Firebase / Custom Domain

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial Venikit website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/venikit-site.git
git push -u origin main
```

### Step 2 — Enable GitHub Pages
1. Go to your repository on GitHub
2. Settings → Pages
3. Source: **Deploy from a branch** → `main` / `/ (root)`
4. Save

### Step 3 — Connect Custom Domain (Firebase / Freenom / etc.)
1. In your DNS provider (Firebase Hosting or other), add these records:
   - **A records** pointing to GitHub Pages IPs:
     ```
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```
   - **CNAME record**: `www` → `YOUR_USERNAME.github.io`
2. In GitHub Pages settings, enter your custom domain: `venikit.com`
3. Enable **Enforce HTTPS** ✓

---

## 📋 Google Play Developer Account Checklist

This website includes all required elements for Google Play Store developer account verification:

- [x] Company name & description (Venikit / 베니킷)
- [x] Business registration country (Republic of Korea)
- [x] Privacy Policy (accessible at `/#privacy`)
- [x] Terms of Service (accessible at `/#terms`)
- [x] Contact email addresses (hello, support, privacy, legal)
- [x] App portfolio section
- [x] Professional domain-based email expected

---

## 📧 Email Setup (Recommended)

Set up domain-based email addresses before submitting to Google Play:
- `hello@venikit.com` — General inquiries
- `support@venikit.com` — App support
- `privacy@venikit.com` — Privacy/data requests
- `legal@venikit.com` — Legal matters

Use Google Workspace, Zoho Mail, or Namecheap Private Email.

---

## ✏️ Customization

When your first app is ready:
1. Update the **Apps** section in `index.html` with real app name, description, and Google Play badge link
2. Update the **Effective Date** in Privacy Policy and Terms of Service
3. Add a real address if required by Google Play

---

© 2025 Venikit. Republic of Korea.
