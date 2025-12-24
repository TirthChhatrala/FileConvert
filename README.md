# 📄 FileConvert — Browser-Based File Converter

FileConvert is a **modern, frontend-only web application.**
It allows users to **upload, convert, and manage files directly in the browser**, including **Google Drive integration**, without requiring any backend server.

> 🔐 Privacy-first • Frontend-only • Free-tier friendly

---

## 🚀 Features

### 📂 File Upload Sources
- ✅ Local file upload (Browse / Drag & Drop)
- ✅ Google Drive upload (OAuth + Picker API)
- ❌ No backend upload
- ❌ No server-side file storage

---

###  File Tools (Extensible)
- Merge PDF
- Split PDF
- Compress PDF
- Remove pages
- Extract pages
- Organize PDF
- Repair PDF
- OCR PDF (browser-based / optional)

> All processing happens **locally in the browser whenever possible**

---

## 🔐 Privacy & Security

- Files never leave the user’s device
- Google Drive access is **read-only**
- No file content is stored or logged
- No backend, database, or cloud storage

---

## 🧠 Google Drive Integration

- Google OAuth 2.0 (Google Identity Services)
- Google Drive Picker API
- Minimal scope:
- Users explicitly select files
- Files are loaded into browser memory only

---

## 🛠 Tech Stack

| Technology | Purpose |
|----------|--------|
| React + TypeScript | Frontend |
| Vite | Build tool |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| react-dropzone | Local file upload |
| Google Drive API | Drive access |
| Google Picker API | File picker UI |
| Google OAuth (GIS) | Authentication |
| Vercel | Deployment |

---

## 📁 Project Structure

```bash
file-friend/
├── public/
├── src/
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── vite-env.d.ts
│   ├── components/
│   │   ├── NavLink.tsx
│   │   ├── common/
│   │   │   ├── FilePreview.tsx
│   │   │   ├── FileUpload.tsx
│   │   │   ├── FormatSelector.tsx
│   │   │   └── ToolCard.tsx
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   ├── Header.tsx
│   │   │   └── Layout.tsx
│   │   └── ui/
│   ├── hooks/
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   ├── lib/
│   │   ├── fileFormats.ts
│   │   ├── pdfTools.ts
│   │   ├── pdfUtils.ts
│   │   └── utils.ts
│   └── pages/
│       ├── About.tsx
│       ├── AllTools.tsx
│       ├── Contact.tsx
│       ├── ConvertPage.tsx
│       ├── Index.tsx
│       ├── NotFound.tsx
│       ├── PDFTools.tsx
│       ├── Privacy.tsx
│       ├── Terms.tsx
│       └── ToolPage.tsx
├── tailwind.config.ts
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── .env
├── components.json
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── postcss.config.js
├── README.md
└── vite.config.ts
```

## 🔐 Environment Variables
This project uses Vite environment variables.

```.env``` (DO NOT COMMIT)
```bash
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_GOOGLE_API_KEY=your_google_api_key
VITE_GOOGLE_DRIVE_SCOPE=https://www.googleapis.com/auth/drive.readonly
```

## ⚙️ Google Cloud Configuration

### Required APIs

- Google Drive API
- Google Picker API

### OAuth Client

- Type: Web application
- Authorized JavaScript origins:

```bash
http://localhost:8080
https://your-project.vercel.app
```
- Authorized redirect URIs:
```bash
http://localhost:8080
https://your-project.vercel.app
```
### API Key

- Application restriction: HTTP referrers
- Allowed referrers:
```bash
http://localhost:8080/*
https://your-project.vercel.app/*
```

### API restriction:

- Google Drive API
- Google Picker API

## ▶️ Local Development

```bash
npm install
npm run dev
```

### Application runs on:
```bash
http://localhost:8080
```

### ☁️ Deployment (Vercel)

1. Push project to GitHub
2. Import repository into Vercel
3. Add environment variables in Vercel
4. Redeploy project

✔ No Google Cloud billing required

✔ Uses free Google API limits

## 💰 Cost

| Service           | Cost |
| ----------------- | ---- |
| Google Drive API  | Free |
| Google Picker API | Free |
| OAuth             | Free |
| Vercel (Hobby)    | Free |

## ⚠️ Important Notes

❌ Never use client_secret in frontend

✔ API keys must be restricted

✔ drive.readonly is the safest Drive scope

✔ Google verification is optional (warning screen may appear)



##  License

MIT License

##  Author

### Tirth Chhatrala
#### Frontend & Full-Stack Developer