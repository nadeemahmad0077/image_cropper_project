# 📸 Image Cropper Project (CamScanner-Style)

A client-side **Document Scanner / Image Cropper Web App** built as a full-stack intern assignment.
This project mimics the core workflow of apps like **CamScanner** — upload an image/PDF, detect the document area, auto-crop it, fix perspective, and download the scanned output.

The app focuses on **open-source computer vision**, a clean UI, and **secure per-user scan history**, without using paid APIs.

---

## ✨ Features

### 🔐 Authentication
- Email/Password authentication using **Firebase Auth**
- Each user can access only their own scan history

### 📤 Upload Support
- Image formats: **PNG / JPG / JPEG**
- **PDF support** (first page is extracted and processed)
- Drag-and-drop upload
- Multiple file uploads supported using a queue (processed one by one)

### ✂️ Auto-Crop & Perspective Correction
- Detects the dominant document-like region
- Finds a rectangular contour (4 corners)
- Applies perspective correction using **OpenCV.js**
- Fallback to original image if detection fails (fail-safe behavior)

### 👀 Before / After Preview
- Side-by-side preview of:
  - Original image
  - Cropped & corrected output
- Download scanned output instantly

### 💾 Persistence (Metadata Only)
Scan sessions are stored in **Firestore** as metadata:
- `userId`
- `filename`
- `createdAt`
- `status`
- `autoCrop`

⚠️ Images are NOT stored in Firestore (they remain on the user's device).

### 🗂 Scan History (Gallery)
- Shows all previous scans for the logged-in user
- Sorted by latest scans first

---

## 🧠 How Auto-Crop Works (High Level)

1. Load image (or first PDF page) into an HTML canvas
2. Convert to grayscale
3. Apply Canny edge detection
4. Find contours and select the largest rectangle-like contour
5. Warp perspective to generate a clean scanned output
6. If no valid contour is found → fallback to original image

---

## 🏗 Architecture

User (Browser)
   │
   ├── Upload Image / PDF
   │
   ├── OpenCV.js (Client-Side)
   │     └── Edge detection + perspective correction
   │
   ├── Before / After Preview
   │
   ├── Download Output
   │
   └── Firebase
         ├── Authentication
         └── Firestore (scan metadata)

### ✅ Why Client-Side Processing?
- No paid API dependency
- Faster processing (low latency)
- Better privacy (images never leave the device)
- No cloud storage cost

---

## 🔐 Security
- Firebase Authentication ensures only signed-in users can access features
- Firestore rules restrict scan metadata access by `userId`
- Each scan belongs strictly to one authenticated user

---

## 🧰 Tech Stack

### Frontend
- React (Vite)
- OpenCV.js
- pdf.js (`pdfjs-dist`)
- Vanilla CSS

### Backend / Platform
- Firebase Authentication
- Firebase Firestore
- Firebase Hosting

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository
```bash
git clone https://github.com/nadeemahmad0077/image-cropper-project.git
cd image-cropper-project
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Add Firebase Config

Create a file: `src/firebase.js`

```js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
```

### 4️⃣ Run Locally
```bash
npm run dev
```

---

## ⚖️ Design Decisions

### Client-Side Image Processing
- Improves privacy
- Reduces backend complexity
- Avoids paid APIs
- Easier deployment

### Metadata-Only Storage
- Firestore stores only scan history (not images)
- Keeps the app lightweight and cost-effective

### Single Document Detection
- Detects the most prominent document in the image
- Multi-document scanning can be added later

---

## 🚧 Future Improvements
- Multi-document detection
- Manual crop adjustment UI
- Zoom / rotate preview controls
- Better document edge scoring
- Optional backend processing with Cloud Functions

---

## 📊 Requirement Coverage

| Requirement | Status |
|-----------|--------|
| Auth | ✅ |
| Image Upload | ✅ |
| PDF First Page Support | ✅ |
| Auto Crop + Perspective Fix | ✅ |
| Before/After Preview | ✅ |
| Persistence | ✅ (Metadata Only) |
| Per-User Gallery | ✅ |
| Fail-Safe Behavior | ✅ |
| Bonus Features | ⚠️ Partial |

---

## 👨‍💻 Author

Name: Ahmad Nadeem  
GitHub: https://github.com/nadeemahmad0077

---

## 📌 Note
This project demonstrates:
- Practical computer vision in the browser
- Clean React component structure
- Secure Firebase integration
- Real engineering trade-offs (privacy + cost + simplicity)