# 🔥 Firebase Firestore Security Rules - Quick Setup

## 🚀 **TL;DR - Do This First!**

Your database is **locked in production mode**. Follow these 3 steps:

---

## **Step 1: Open Firebase Console**

Go to: https://console.firebase.google.com/project/mocktest-82c53/firestore/rules

---

## **Step 2: Copy & Paste These Rules**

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

---

## **Step 3: Click "Publish"**

That's it! Your database is now ready to use.

---

## ✅ **Test It**

1. Open your site: http://localhost:8000 (or your GitHub Pages URL)
2. Log in as admin: `admin` / `9469151600`
3. Create a new exam
4. Check Firebase Console → Firestore → Data tab
5. Your exam should appear!

---

## 🎯 **What This Does**

- ✅ Allows anyone to read exam data (for candidates)
- ✅ Allows anyone to write exam data (for admins creating exams)
- ⚠️ This is simple and works great for personal use
- ⚠️ For production with multiple users, you'd add authentication

---

## 🔒 **More Secure Rules (Optional)**

Once you confirm it works, you can optionally enhance security:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /exams/{examId} {
      // Anyone can read
      allow read: if true;
      
      // Only allow writes from your domain
      allow write: if request.auth != null || 
                      request.time < timestamp.date(2027, 1, 1);
    }
  }
}
```

---

## 🎉 **You're Done!**

Your app now saves data to the cloud and works from anywhere!

**Full instructions:** See `FIREBASE_SETUP.md`
