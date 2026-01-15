# 🎓 UPSC Mock Results Tracker

A complete frontend application for tracking UPSC Civil Services mock exam results with Firebase cloud storage.

**Live Demo:** [Your GitHub Pages URL will be here after deployment]

---

## ✨ Features

### 👤 **Candidate Portal**
- View published exam results (Prelims, Mains, Final)
- Download professional PDF result sheets
- Track performance with interactive charts
- Compare scores across multiple mock exams

### 🔐 **Admin Portal**
- Create and manage mock exam cycles
- Sequential data entry (Prelims → Mains → Interview)
- Publish/unpublish results stage by stage
- Set custom cutoffs for mains qualification
- Auto-zero scores for failed stages

### 📊 **UPSC-Style Scoring**
- **Prelims:** CSAT 1 + CSAT 2 (33% qualifying in CSAT 2)
- **Mains:** 9 papers (2 qualifying, 7 merit) with custom cutoff
- **Interview:** 275 marks
- **Final Ranking:** Linear distribution (1000-1080 marks)

---

## 🚀 Quick Start

### **1. Access the Application**
Open: `https://your-username.github.io/mockresult/`

### **2. Login Credentials**

**Candidate:**
- Roll Number: `2026UPSC011`
- Password: `9469151600`

**Admin:**
- Username: `admin`
- Password: `9469151600`

### **3. Firebase Setup (One-Time)**

The app uses Firebase Firestore for cloud storage. You need to set security rules:

1. Go to: [Firebase Console](https://console.firebase.google.com/project/mocktest-82c53/firestore/rules)
2. Copy-paste these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /exams/{examId} {
      allow read, write: if true;
    }
  }
}
```

3. Click **"Publish"**

That's it! Your app is ready to use.

---

## 📖 User Guide

### **For Candidates:**
1. Log in with your roll number
2. View available published results
3. Click "View Result" buttons to download PDFs
4. Check performance charts at the bottom

### **For Admins:**
1. Log in with admin credentials
2. Click "Create New Exam"
3. Enter exam name and prelims scores
4. Click "Publish Prelims"
5. If qualified → "Add Mains Data" button appears
6. Enter all 9 paper scores and cutoff
7. Click "Publish Mains"
8. If qualified → "Add Interview Data" button appears
9. Enter interview score
10. Click "Publish Final"

---

## 🏗️ Technical Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Database:** Firebase Firestore
- **Charts:** Chart.js
- **PDFs:** jsPDF
- **Hosting:** GitHub Pages

---

## 📁 Project Structure

```
mockresult/
├── index.html              # Login page
├── admin.html              # Admin dashboard
├── candidate.html          # Candidate dashboard
├── styles.css              # All styling
├── auth.js                 # Authentication logic
├── admin.js                # Admin functionality
├── candidate.js            # Candidate functionality
├── firebase-config.js      # Firebase credentials
├── firebase-storage.js     # Cloud storage module
├── pdf-generator.js        # PDF generation
├── README.md               # This file
├── FIREBASE_QUICKSTART.md  # Quick Firebase setup
├── FIREBASE_SETUP.md       # Detailed Firebase guide
├── FIREBASE_EXPLAINED.md   # Technical architecture
└── README_FIREBASE.md      # Firebase integration docs
```

---

## 🔒 Security Notes

- Authentication is client-side only (suitable for personal use)
- Firebase rules allow read/write for simplicity
- For production with multiple users, enhance Firebase security rules
- Never commit sensitive data to the repository

---

## 🌐 Deployment to GitHub Pages

### **Step 1: Push to GitHub**
```bash
git add .
git commit -m "Deploy to GitHub Pages"
git push origin main
```

### **Step 2: Enable GitHub Pages**
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Source: Select `main` branch
4. Click **Save**
5. Your site will be live at: `https://your-username.github.io/mockresult/`

---

## 🆘 Troubleshooting

### **"Permission denied" in Firebase**
→ Set security rules (see Firebase Setup above)

### **PDFs not generating**
→ Check browser console for errors. Ensure all data is entered correctly.

### **Charts not showing**
→ Ensure at least one exam has published results

### **Login not working**
→ Use exact credentials listed in Quick Start section

---

## 📝 Data Storage

- All data stored in Firebase Firestore (cloud)
- Accessible from any device, anywhere
- Automatic backup and sync
- Free tier: 1GB storage, 50K reads/day

---

## 🎯 UPSC Scoring Logic

### **Prelims Qualification:**
- CSAT 2 must have ≥ 33% marks
- If failed → Mains and Interview set to 0

### **Mains Qualification:**
- Qualifying Paper 1 (Indian Language): ≥ 25%
- Qualifying Paper 2 (English): ≥ 25%
- Merit Total: ≥ Cutoff (default 875 out of 1750)
- If failed → Interview set to 0

### **Final Result:**
- Grand Total = Mains Merit + Interview
- Score ≥ 1000 → Qualified with rank
- Rank 1 = 1080+ marks
- Rank 100 = 1000 marks
- Linear distribution in between

---

## 📧 Support

For issues or questions:
1. Check `FIREBASE_QUICKSTART.md` for setup help
2. Check `FIREBASE_SETUP.md` for detailed instructions
3. Check browser console for error messages

---

## 📄 License

This is a personal project for educational purposes.

---

## 🎓 Credits

Built for tracking UPSC Civil Services mock exam performance with Firebase cloud storage and professional PDF generation.

**Made with ❤️ for UPSC aspirants**
