# UPSC Mock Results Demo Website - Quick Start Guide

## 🚀 Getting Started

### 1. Clone or Download
If you haven't already, get the code from the repository.

### 2. Run Local Server
Open a terminal in the project directory and run:
```bash
python3 -m http.server 8080
```
Or use any other local web server.

### 3. Open in Browser
Navigate to: `http://localhost:8080`

---

## 📝 How to Use

### First Time Setup
1. Go to `http://localhost:8080/setup.html`
2. Click "Create Sample Data" to add 3 mock exams for testing
3. Click "Go to Login"

### Login Credentials

**Candidate Login:**
- Username: `SHIVAM KRISHANA`
- Password: `9469151600`
- Role: `Candidate`

**Admin Login:**
- Username: `admin`
- Password: `9469151600`
- Role: `Admin`

---

## 👤 As a Candidate

After logging in as candidate, you can:

1. **View Published Results**
   - See all mock exam results in card format
   - Click any result card to view detailed UPSC-style result page

2. **Check Performance**
   - View qualification status for each stage:
     - Prelims: "Qualified for Mains" or "Not Qualified"
     - Mains: "Qualified for Interview" or "Not Qualified"
     - Final: "Qualified" or "Not Qualified"

3. **Download Results**
   - For passed exams, download PDF certificate
   - Click "Download Result (PDF)" button in the detailed view

4. **Compare Performance**
   - View line chart showing score trends across all mock exams
   - Tracks Prelims, Mains, and Interview scores

---

## 🛠️ As an Admin

After logging in as admin, you can:

### Create New Mock Exam
1. Fill in the form with:
   - **Exam Name** (e.g., "Mock Cycle 4")
   - **Prelims**: Score & Cutoff
   - **Mains**: Score & Cutoff (Optional: Philosophy)
   - **Interview**: Score & Cutoff
2. Click "Create Exam"

### Manage Exams
1. **Publish/Unpublish**: Control candidate visibility
2. **Delete**: Remove unwanted exams
3. View all exam details and results at a glance

---

## 📊 Understanding Results

### Qualification Logic

**Prelims Stage:**
- Pass: Score ≥ Cutoff → "Qualified for Mains"
- Fail: Score < Cutoff → "Not Qualified"

**Mains Stage:**
- Pass: Score ≥ Cutoff → "Qualified for Interview"
- Fail: Score < Cutoff → "Not Qualified"

**Final Result:**
- Must pass ALL three stages to get "QUALIFIED" status
- Failing any stage results in "NOT QUALIFIED"

---

## 🎨 Features

✅ **No Backend Required** - Pure frontend application  
✅ **Persistent Storage** - Uses browser localStorage  
✅ **Responsive Design** - Works on mobile and desktop  
✅ **UPSC-Style UI** - Minimal, professional result pages  
✅ **PDF Export** - Download passing results  
✅ **Performance Charts** - Visual progress tracking  
✅ **Role-Based Access** - Separate admin and candidate portals  

---

## 🗂️ Project Structure

```
mockresult/
├── index.html          # Login page
├── admin.html          # Admin dashboard
├── candidate.html      # Candidate dashboard
├── setup.html          # Data setup utility
├── styles.css          # All styling
├── auth.js            # Authentication logic
├── storage.js         # Data management utilities
├── admin.js           # Admin functionality
├── candidate.js       # Candidate functionality
└── README.md          # Documentation
```

---

## 💾 Data Management

### Clear All Data
Go to `setup.html` and click "Clear All Data"

### Create Sample Data
Go to `setup.html` and click "Create Sample Data"

### Manual Data Entry
Login as admin and create exams through the form

---

## 🔧 Troubleshooting

### No Results Showing
- Make sure exams are **published** (admin panel)
- Check if data exists: Go to `setup.html` and create sample data

### Login Not Working
- Ensure credentials are typed exactly as shown
- Username is case-sensitive: `SHIVAM KRISHANA` (all caps)
- Select the correct role from dropdown

### Charts Not Loading
- Ensure there are published exams
- Refresh the page
- Check browser console for errors

---

## 📱 Browser Compatibility

Works on all modern browsers:
- Chrome / Edge (Recommended)
- Firefox
- Safari
- Opera

Requires JavaScript enabled and localStorage support.

---

## 🎯 Demo Scenarios

### Scenario 1: All Passed
```
Prelims: 95/90 ✓
Mains: 875/800 ✓
Interview: 180/150 ✓
Result: QUALIFIED 🎉
```

### Scenario 2: Failed at Mains
```
Prelims: 88/85 ✓
Mains: 750/800 ✗
Interview: 140/150 ✗
Result: NOT QUALIFIED
```

### Scenario 3: Failed at Interview
```
Prelims: 92/85 ✓
Mains: 850/800 ✓
Interview: 145/150 ✗
Result: NOT QUALIFIED
```

---

## 🚨 Important Notes

1. **Data is stored locally** in your browser
2. **Clearing browser data** will delete all exams
3. **No real backend** - authentication is client-side only
4. **For demo purposes only** - not production-ready security
5. **Logout** when switching between admin and candidate roles

---

## 📧 Support

For issues or questions about this demo:
- Check the main README.md
- Review the code comments
- Inspect browser console for errors

---

## 🎓 Learning Outcomes

This project demonstrates:
- Frontend-only web application
- localStorage for data persistence
- Role-based UI/UX
- Chart.js for data visualization
- html2pdf for document generation
- Responsive CSS design
- Client-side routing

---

**Happy Testing! 🚀**
