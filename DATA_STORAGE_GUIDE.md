# 📁 Data Storage Guide - UPSC Mock Results

## 🗄️ Where Is Your Data Stored?

### **Storage Location: Browser's Local Storage**

All your data is stored in your **browser's localStorage** - this is a built-in browser feature that stores data directly on your computer.

---

## 🔍 **Technical Details**

### **Storage Key:**
```
upsc_exams
```

### **Storage Type:**
- **Technology:** HTML5 localStorage API
- **Format:** JSON (JavaScript Object Notation)
- **Location:** Your browser's local storage database
- **Size Limit:** Typically 5-10 MB per domain
- **Persistence:** Permanent (until manually cleared)

### **Physical Location on Your Computer:**

#### **macOS (Chrome/Edge):**
```
~/Library/Application Support/Google/Chrome/Default/Local Storage/leveldb/
```

#### **macOS (Safari):**
```
~/Library/Safari/LocalStorage/
```

#### **Windows (Chrome/Edge):**
```
C:\Users\[YourName]\AppData\Local\Google\Chrome\User Data\Default\Local Storage\leveldb\
```

#### **Linux (Chrome):**
```
~/.config/google-chrome/Default/Local Storage/leveldb/
```

---

## 📊 **What Data Is Stored?**

### **1. Exam Data (`upsc_exams`)**

Each exam cycle contains:
```javascript
{
  id: "1705234567890",           // Unique ID
  name: "Mock Cycle 4",           // Exam name
  createdAt: "2024-01-14T10:30:00Z",
  stage: "final",                 // Current stage
  
  // Prelims Data
  prelims: {
    paper1: {
      name: "General Studies (CSAT 1)",
      score: 125,
      total: 200,
      qualifying: 82
    },
    paper2: {
      name: "Aptitude (CSAT 2)",
      score: 105,
      total: 200,
      qualifying: 66
    }
  },
  
  // Mains Data
  mains: {
    papers: [
      {
        name: "Paper A - Indian Language",
        score: 180,
        total: 300,
        qualifying: 75,
        isQualifying: true
      },
      // ... 8 more papers
    ]
  },
  
  // Interview Data
  interview: {
    score: 180,
    total: 275
  },
  
  // Publishing Status
  published: {
    prelims: true,
    mains: true,
    final: true
  }
}
```

### **2. User Session Data (`upsc_user`)**

```javascript
{
  rollNumber: "2026UPSC011",
  name: "SHIVAM KRISHANA",
  role: "candidate"  // or "admin"
}
```

---

## 🔐 **Security & Privacy**

### **Is It Secure?**
- ✅ **Stored locally** on your computer only
- ✅ **Not sent to any server** (frontend-only app)
- ✅ **No internet connection** required after loading
- ✅ **Not accessible** by other websites
- ⚠️ **Not encrypted** (plain text in browser database)
- ⚠️ **Anyone with access** to your computer can view it

### **Privacy Features:**
- No external database
- No cloud storage
- No API calls
- No data transmission
- 100% offline after first load

### **Limitations:**
- ❌ Data is **not backed up**
- ❌ **Clearing browser data** will delete everything
- ❌ Data is **browser-specific** (Chrome data ≠ Firefox data)
- ❌ Data is **device-specific** (not synced across devices)
- ❌ **No recovery** if localStorage is cleared

---

## 👀 **How to View Your Stored Data**

### **Method 1: Browser DevTools**

1. **Open the website** (`http://localhost:8080`)

2. **Press F12** (or Right-click → Inspect)

3. **Go to "Application" tab** (Chrome/Edge) or "Storage" tab (Firefox)

4. **Navigate to:**
   ```
   Storage → Local Storage → http://localhost:8080
   ```

5. **Look for keys:**
   - `upsc_exams` - All your exam data
   - `upsc_user` - Current logged-in user

6. **Click on `upsc_exams`** to see the JSON data

### **Method 2: Browser Console**

1. **Press F12** → Go to "Console" tab

2. **Type:**
   ```javascript
   localStorage.getItem('upsc_exams')
   ```

3. **Press Enter** - see raw JSON string

4. **For pretty format:**
   ```javascript
   JSON.parse(localStorage.getItem('upsc_exams'))
   ```

---

## 💾 **Backup & Export Your Data**

### **Manual Backup (Copy-Paste Method):**

1. Open browser console (F12)
2. Run:
   ```javascript
   // Export all data
   const backup = {
     exams: localStorage.getItem('upsc_exams'),
     user: localStorage.getItem('upsc_user'),
     backupDate: new Date().toISOString()
   };
   console.log(JSON.stringify(backup, null, 2));
   ```
3. Copy the output
4. Save to a text file: `upsc_backup_2024-01-14.json`

### **Restore from Backup:**

1. Open browser console
2. Paste your backup JSON
3. Run:
   ```javascript
   const backup = { /* paste your backup here */ };
   localStorage.setItem('upsc_exams', backup.exams);
   localStorage.setItem('upsc_user', backup.user);
   location.reload(); // Refresh page
   ```

---

## 🗑️ **Clear Data**

### **Clear All Data:**

**Method 1: Using setup.html**
```
http://localhost:8080/setup.html
→ Click "Clear All Old Data"
```

**Method 2: Browser Console**
```javascript
localStorage.clear();
location.reload();
```

**Method 3: Browser Settings**
```
Settings → Privacy → Clear browsing data
→ Select "Cookies and site data"
→ Choose "localhost"
```

### **Clear Only Exams (Keep User):**
```javascript
localStorage.removeItem('upsc_exams');
location.reload();
```

---

## 📈 **Data Size**

### **Typical Storage Usage:**

| Data Type | Size per Exam | 10 Exams | 100 Exams |
|-----------|--------------|----------|-----------|
| Prelims only | ~500 bytes | 5 KB | 50 KB |
| Full exam (P+M+I) | ~2 KB | 20 KB | 200 KB |
| User data | ~100 bytes | - | - |

### **Check Current Usage:**
```javascript
// Get size of stored data
const examsData = localStorage.getItem('upsc_exams');
const sizeInBytes = new Blob([examsData]).size;
const sizeInKB = (sizeInBytes / 1024).toFixed(2);
console.log(`Current data size: ${sizeInKB} KB`);
```

---

## ⚠️ **Important Warnings**

### **Data Will Be Lost If:**
1. You clear browser cache/cookies
2. You uninstall the browser
3. You use browser's "Clear site data" option
4. You switch to a different browser
5. You use Incognito/Private mode (after closing)
6. Browser storage quota is exceeded
7. Operating system reinstallation

### **Data Will NOT Be Lost If:**
1. You close the browser normally
2. You restart your computer
3. You close the tab
4. Internet connection is lost
5. You log out from the app

---

## 🔄 **Migration to Different Browser/Computer**

### **To Move Your Data:**

1. **Export from Source:**
   - Open old browser/computer
   - Run backup command (see Backup section)
   - Copy the JSON output

2. **Import to Destination:**
   - Open new browser/computer
   - Load the website
   - Open console
   - Paste and run restore command

---

## 🆚 **localStorage vs Other Options**

### **Why localStorage?**
✅ Simple and reliable
✅ No server/database needed
✅ Fast access
✅ Works offline
✅ Browser built-in
✅ Free

### **Alternatives (Not Used):**
❌ **Cookies** - Size limit too small (4KB)
❌ **SessionStorage** - Lost when tab closes
❌ **IndexedDB** - Too complex for simple data
❌ **Backend Database** - Requires server ($$$)
❌ **Cloud Storage** - Requires authentication

---

## 📝 **Summary**

**Where:** Browser's localStorage on your local computer
**Format:** JSON
**Key:** `upsc_exams`
**Size:** ~2 KB per full exam
**Backup:** Manual (copy-paste JSON)
**Security:** Local only, not encrypted
**Persistence:** Permanent (until manually cleared)

**⚠️ REMEMBER:** Always backup your data before clearing browser cache!

---

**Last Updated:** ${new Date().toLocaleDateString('en-IN')}
**Your Current Location:** `http://localhost:8080`
