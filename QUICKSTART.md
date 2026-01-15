# UPSC Mock Results Demo Website - Quick Start Guide

## 🚀 Getting Started

### 1. Run Local Server
Open a terminal in the project directory and run:
```bash
python3 -m http.server 8080
```
Or use any other local web server.

### 2. Setup Sample Data
Navigate to: `http://localhost:8080/setup.html`
- Click "Create Sample Data" to add 3 mock exams for testing
- Click "Go to Login"

---

## 📝 Login Credentials

**Candidate Login:**
- **Roll Number**: `2026UPSC011`
- **Name**: SHIVAM KRISHANA
- **Password**: `9469151600`
- **Role**: Select "Candidate"

**Admin Login:**
- **Username**: `admin`
- **Password**: `9469151600`
- **Role**: Select "Admin"

---

## 👤 As a Candidate

After logging in, you can view published results in three separate formats:

### 1. **Prelims Result**
- Shows CSAT 1 (General Studies) and CSAT 2 (Aptitude) separately
- Displays individual and total marks
- Shows qualifying status for each paper
- **Format**: White background, tabular, printable
- **Result**: "Qualified for Mains" or "Not Qualified"

### 2. **Mains Result**
- Shows all written papers with individual marks
- Distinguishes between:
  - **Counted Papers**: Included in total (Essay + GS Papers + Optional)
  - **Qualifying Papers**: Must pass but not counted (Language paper)
- **Format**: Yellow background, tabular, printable
- **Result**: "Qualified for Interview" or "Not Qualified"

### 3. **Final Result**
- Shows if selected based on **Mains + Interview Total ≥ 1000**
- Lists roll number and name if selected
- Provides detailed marks breakdown
- **Format**: PDF-style list, downloadable
- **Result**: "SELECTED" or "NOT SELECTED"

---

## 🛠️ As an Admin

### Create New Mock Exam

1. **Exam Name**: e.g., "Mock Cycle 4"

2. **Prelims Section**:
   - Paper 1 (CSAT 1 - General Studies):
     - Score Obtained
     - Out of Total (default: 200)
     - Qualifying Marks
   - Paper 2 (CSAT 2 - Aptitude):
     - Score Obtained
     - Out of Total (default: 200)
     - Qualifying Marks

3. **Mains Section** (Pre-filled with standard papers):
   - Paper A - Essay (250 marks)
   - Papers I-IV - General Studies (250 marks each)
   - Papers V-VI - Optional Subject (250 marks each)
   - Language Paper (300 marks - Qualifying only)
   
   For each paper:
   - Enter Score Obtained
   - Set Total Marks
   - Mark if "Qualifying Paper" (not counted in total)
   - Add/Remove papers as needed

4. **Interview Section**:
   - Score Obtained
   - Out of Total (default: 275)
   - No qualifying marks (final based on total)

5. Click "Create Exam"

### Publish Results

Admin can publish each stage separately:
- **Publish Prelims**: Makes prelims result visible to candidate
- **Publish Mains**: Makes mains result visible to candidate
- **Publish Final**: Makes final result visible to candidate

This allows controlled release of results at different stages.

---

## 📊 UPSC Examination Structure

### **Total Marks: 1750**

#### Prelims (Qualifying Only - Not counted in final)
- Paper I: General Studies (200 marks)
- Paper II: Aptitude/CSAT (200 marks)
- **Must pass both papers to proceed to Mains**

#### Mains (Counted Papers: 1475 marks)
- Essay: 250 marks
- General Studies I: 250 marks
- General Studies II: 250 marks
- General Studies III: 250 marks
- General Studies IV: 250 marks
- Optional Subject Paper 1: 250 marks
- Optional Subject Paper 2: 250 marks
- **Total Mains: 1475 marks**

**Plus Qualifying Paper** (Not counted):
- Language Paper: 300 marks (Must pass minimum)

#### Interview (275 marks)
- Personality Test: 275 marks
- No qualifying requirement

#### **Final Selection**
- **Mains (1475) + Interview (275) ≥ 1000**
- Must have passed Prelims and all Mains qualifying papers

---

## 🎯 Sample Data Scenarios

The setup creates 3 scenarios:

### Scenario 1: **All Passed - Selected**
- Prelims: Qualified (125 + 105 = 230/400)
- Mains: Qualified (1085/1475)
- Interview: 180/275
- **Total: 1265/1750 ✓ SELECTED**

### Scenario 2: **Failed Qualifying Paper**
- Prelims: Qualified
- Mains: Failed Language Paper (65 < 75)
- **Result: NOT QUALIFIED**

### Scenario 3: **Passed All but Total < 1000**
- Prelims: Qualified
- Mains: Qualified (835/1475)
- Interview: 130/275
- **Total: 965/1750 ✗ NOT SELECTED** (< 1000)

---

## 🎨 Result Page Features

### Prelims Result Page
✅ Tabular format  
✅ Shows both CSAT papers separately  
✅ Qualifying status for each paper  
✅ Printable (browser print)  
✅ Clean UPSC-style formatting  

### Mains Result Page
✅ Yellow background (authentic UPSC style)  
✅ Distinguishes qualifying vs counted papers  
✅ Shows which papers contribute to total  
✅ Detailed qualification status  
✅ Printable  

### Final Result Page
✅ PDF list format  
✅ Shows selected candidates with roll number  
✅ Downloadable as PDF  
✅ Detailed marks breakdown  
✅ Grand total calculation shown  

---

## 🔧 Admin Features

### Flexible Paper Management
- Add/Remove mains papers dynamically
- Mark any paper as "Qualifying Only"
- Set individual totals and qualifying marks
- Default papers pre-filled for convenience

### Stage-wise Publishing
- Control visibility of each result stage
- Publish Prelims → Mains → Final sequentially
- Unpublish to hide results
- Delete entire exam cycles

### Result Preview
- See calculated results immediately
- View status of all three stages
- Check qualifying criteria met
- Total marks calculation displayed

---

## 📱 Browser Compatibility

Works on all modern browsers:
- Chrome / Edge (Recommended)
- Firefox
- Safari
- Opera

Requires JavaScript enabled and localStorage support.

---

## 🚨 Important Notes

1. **Roll Number Based Login**: Candidates log in with roll number, not name
2. **Three Separate Result Pages**: Prelims, Mains, and Final are distinct
3. **1000 Marks Minimum**: Final selection requires Mains + Interview ≥ 1000
4. **Qualifying Papers**: Must pass but not counted in total
5. **Stage-wise Publishing**: Admin controls when each result is visible
6. **Data Stored Locally**: Browser localStorage (no backend)

---

## 📧 New Credentials

**Candidate Access:**
- Roll Number: `2026UPSC011`
- Name: SHIVAM KRISHANA
- Password: `9469151600`

This matches the actual UPSC format where candidates use roll numbers for login.

---

**Happy Testing! 🚀**

For more details, see `README.md` and `VISUAL_GUIDE.md`.
