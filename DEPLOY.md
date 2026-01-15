# 🚀 GitHub Pages Deployment Guide

Simple guide to deploy your UPSC Mock Results app to GitHub Pages.

---

## 📋 Prerequisites

- GitHub account
- Git installed on your computer
- Firebase security rules set (see FIREBASE_QUICKSTART.md)

---

## 🎯 Deployment Steps

### **Step 1: Commit All Changes**

```bash
cd /Users/krishas1/Desktop/mockresult
git add .
git commit -m "Ready for GitHub Pages deployment"
```

### **Step 2: Push to GitHub**

You'll need to authenticate. Choose one method:

#### **Method A: Using GitHub CLI (Recommended)**
```bash
# Install GitHub CLI if not installed
brew install gh

# Login
gh auth login

# Push
git push origin main
```

#### **Method B: Using Personal Access Token**
1. Go to GitHub.com → Settings → Developer settings → Personal access tokens
2. Generate new token (classic) with `repo` scope
3. Copy the token
4. When prompted for password, paste the token

```bash
git push origin main
# Username: your-github-username
# Password: paste-your-token-here
```

#### **Method C: Using SSH**
```bash
# Set SSH remote
git remote set-url origin git@github.com:shivam-krishana/mockresult.git

# Push
git push origin main
```

### **Step 3: Enable GitHub Pages**

1. Go to: https://github.com/shivam-krishana/mockresult
2. Click **Settings** tab
3. Scroll to **Pages** section (left sidebar)
4. Under "Source":
   - Branch: Select `main`
   - Folder: Select `/ (root)`
5. Click **Save**

### **Step 4: Wait for Deployment**

- GitHub will build your site (takes 1-2 minutes)
- Refresh the Pages settings page
- You'll see: "Your site is live at https://shivam-krishana.github.io/mockresult/"

---

## ✅ Verify Deployment

1. **Open your site:** https://shivam-krishana.github.io/mockresult/
2. **Test login** with candidate credentials
3. **Check Firebase** - If you see "Permission denied", set security rules
4. **Test creating exam** as admin
5. **Generate PDFs** as candidate

---

## 🔥 Firebase Setup (If Not Done)

Your app is deployed but needs Firebase configured:

1. Go to: https://console.firebase.google.com/project/mocktest-82c53/firestore/rules
2. Paste these rules:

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

---

## 🎯 Your Live URLs

After deployment, your app will be accessible at:

- **Main Site:** https://shivam-krishana.github.io/mockresult/
- **Login Page:** https://shivam-krishana.github.io/mockresult/index.html
- **Admin Portal:** https://shivam-krishana.github.io/mockresult/admin.html
- **Candidate Portal:** https://shivam-krishana.github.io/mockresult/candidate.html

---

## 🔄 Updating Your Site

Whenever you make changes:

```bash
git add .
git commit -m "Describe your changes"
git push origin main
```

GitHub Pages will auto-deploy the changes in 1-2 minutes.

---

## 🐛 Troubleshooting

### **"Permission denied" when pushing**
→ Set up authentication (see Step 2 methods)

### **Site shows 404**
→ Wait 2-3 minutes after enabling Pages, then refresh

### **Firebase errors on live site**
→ Set security rules (see Firebase Setup section above)

### **Charts not loading**
→ Check browser console. Ensure Firebase is connected.

### **PDFs not generating**
→ CDN links for jsPDF and Chart.js should work on GitHub Pages

---

## 📱 Share Your App

Once deployed, share this URL with others:

**https://shivam-krishana.github.io/mockresult/**

They can:
- ✅ Log in as candidates
- ✅ View published results
- ✅ Download PDFs
- ✅ See performance charts

**Note:** They'll see the SAME data (shared Firebase database)

---

## 🎉 You're Live!

Your UPSC Mock Results app is now:
- 🌐 Accessible from anywhere
- 📱 Works on mobile devices
- ☁️ Data stored in Firebase cloud
- 🔄 Auto-syncs across all users
- 🆓 Hosted for free on GitHub Pages

**Happy tracking!** 🎓
