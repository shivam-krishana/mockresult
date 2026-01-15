# UPSC Mock Results - Complete Testing Guide

## 🧪 Testing the New Sequential Workflow

### Step-by-Step Testing Process

---

## Part 1: Admin Creates Exam with Prelims

1. **Login as Admin**
   - Go to: `http://localhost:8080`
   - Username: `admin`
   - Password: `9469151600`
   - Role: `Admin`

2. **Create New Exam**
   - Exam Name: `Test Cycle 1`
   - CSAT 1 Score: `125`
   - CSAT 1 Total: `200`
   - CSAT 1 Qualifying: `82`
   - CSAT 2 Score: `105`
   - CSAT 2 Total: `200`
   - CSAT 2 Qualifying: `66`
   - Click: **"Create Exam (Prelims Only)"**

3. **Verify Exam Created**
   - Should see exam card with 3 stage boxes
   - **Stage 1 (Prelims)**: Blue background, data shows
   - **Stage 2 (Mains)**: Red/Locked - "Publish Prelims first"
   - **Stage 3 (Final)**: Red/Locked - "Publish Prelims first"

4. **Publish Prelims**
   - In Stage 1 box, click: **"Publish Prelims"**
   - Badge changes to "Published"
   - **Stage 2 (Mains)**: Should turn Yellow with "➕ Add Mains Data" button
   - **Stage 3 (Final)**: Still locked

---

## Part 2: Candidate Views Prelims Result

5. **Logout from Admin**
   - Click "Logout"

6. **Login as Candidate**
   - Username/Roll: `2026UPSC011`
   - Password: `9469151600`
   - Role: `Candidate`

7. **View Dashboard**
   - Should see "Test Cycle 1" exam
   - Should see ONE result link: **"📄 Prelims Result"**
   - Status should show: "Qualified for Mains" (green)
   - Marks: 230/400

8. **Click "View Prelims Result"**
   - **IMPORTANT**: Opens in new tab
   - Should show UPSC-style result page
   - Should display:
     - Roll Number: 2026UPSC011
     - Name: SHIVAM KRISHANA
     - Table with 2 papers
     - Paper 1: 125/200 (Qual: 82) - QUALIFIED
     - Paper 2: 105/200 (Qual: 66) - QUALIFIED
     - Total: 230/400
     - Final Status: "QUALIFIED FOR MAINS EXAMINATION"

9. **Test Print**
   - Click "Print Result" button
   - Should open browser print dialog

10. **Go Back**
    - Click "Back to Dashboard"
    - Returns to candidate dashboard

---

## Part 3: Admin Adds Mains Data

11. **Logout & Login as Admin Again**

12. **Add Mains Data**
    - Find "Test Cycle 1" exam
    - In Stage 2 box, click: **"➕ Add Mains Data"**
    - Modal should open with 9 papers pre-listed

13. **Enter Mains Scores**
    - Paper A (Indian Language): `180`
    - Paper B (English): `175`
    - Paper I (Essay): `140`
    - Paper II (GS I): `165`
    - Paper III (GS II): `170`
    - Paper IV (GS III): `155`
    - Paper V (GS IV): `160`
    - Paper VI (Philosophy I): `145`
    - Paper VII (Philosophy II): `150`
    - Click: **"Save Mains Data"**

14. **Verify Mains Added**
    - Modal closes
    - **Stage 2**: Turns Green, shows scores
    - "Publish Mains" button appears
    - **Stage 3**: Still locked - "Publish Mains first"

15. **Publish Mains**
    - Click: **"Publish Mains"**
    - **Stage 3**: Should turn Yellow with "➕ Add Interview Data" button

---

## Part 4: Candidate Views Mains Result

16. **Logout & Login as Candidate**

17. **View Dashboard**
    - Should now see TWO result links:
      - Prelims Result ✓
      - **Mains Result** (new!)
    - Mains should show: "Qualified for Interview" (green)
    - Merit Papers: 1285/1750

18. **Click "View Mains Result"**
    - Opens in new tab
    - **Yellow background page**
    - Should show table with ALL 9 papers
    - Papers A & B marked as "Qualifying" with badge
    - All other papers marked as "COUNTED"
    - Total (Counted Papers): 1285/1750
    - Status: "QUALIFIED FOR PERSONALITY TEST (INTERVIEW)"

---

## Part 5: Admin Adds Interview & Publishes Final

19. **Logout & Login as Admin**

20. **Add Interview Data**
    - Find "Test Cycle 1"
    - In Stage 3, click: **"➕ Add Interview Data"**
    - Modal opens
    - Score: `180`
    - Total: `275`
    - Click: **"Save Interview Data"**

21. **Verify Interview Added**
    - **Stage 3**: Turns Green
    - Shows total: 1465/2025
    - "Publish Final" button appears

22. **Publish Final**
    - Click: **"Publish Final"**
    - All 3 stages now Green/Published

---

## Part 6: Candidate Views Final Result

23. **Logout & Login as Candidate**

24. **View Dashboard**
    - Should see THREE result links now:
      - Prelims Result ✓
      - Mains Result ✓
      - **Final Result** (new!)
    - Final shows: "QUALIFIED" (green)
    - Total: 1465/2025

25. **Click "View Final Result"**
    - Opens in new tab
    - White background
    - Shows table with roll number and name
    - "SELECTED" status
    - Detailed marks breakdown:
      - Written: 1285/1750
      - Interview: 180/275
      - Grand Total: 1465/2025
    - Congratulations message
    - "Download as PDF" button available

26. **Test PDF Download**
    - Click "Download as PDF"
    - Should download: `UPSC_Final_Result_2026UPSC011.pdf`

---

## Part 7: Check Performance Charts

27. **Go Back to Candidate Dashboard**

28. **Scroll Down to Charts**
    - Should see 2 charts

29. **Chart 1: Prelims Performance**
    - 2 lines (CSAT 1 & CSAT 2)
    - Shows 1 data point (Test Cycle 1)

30. **Chart 2: Overall Performance**
    - 3 lines (Mains, Interview, Grand Total)
    - Shows 1 data point
    - Mains: 1285
    - Interview: 180
    - Total: 1465

---

## 🧪 Test Scenario 2: Failed Prelims

31. **Login as Admin**

32. **Create Another Exam**
    - Name: `Test Cycle 2`
    - CSAT 1: `75` (below qualifying 82) ❌
    - CSAT 2: `70`
    - Qualifying same as before
    - Create exam

33. **Publish Prelims**

34. **Check Stage 2**
    - Should be **RED/Locked**
    - Message: "Candidate did not qualify Prelims"
    - NO "Add Mains Data" button

35. **Login as Candidate**
    - View "Test Cycle 2"
    - Should show: "Not Qualified" (red)
    - Only Prelims result link visible
    - Mains/Final show: "Not Eligible - Did not qualify Prelims"

---

## 🐛 Troubleshooting Guide

### Issue: "View Prelims Result" button not working

**Possible Causes:**
1. Old data structure incompatible with new system
2. Browser cache issues
3. JavaScript errors

**Solutions:**
1. **Clear All Data**
   - Go to: `http://localhost:8080/setup.html`
   - Click "Clear All Old Data"
   - Confirm

2. **Clear Browser Cache**
   - Press: `Ctrl+Shift+Delete` (or `Cmd+Shift+Delete` on Mac)
   - Clear cached images and files
   - Reload page: `Ctrl+F5` (or `Cmd+Shift+R`)

3. **Check Browser Console**
   - Press: `F12`
   - Go to "Console" tab
   - Look for any red error messages
   - Share errors for debugging

4. **Verify Data Structure**
   - Press: `F12`
   - Go to "Application" tab
   - Click "Local Storage" → `http://localhost:8080`
   - Check `upsc_exams` key
   - Should have structure with `stage`, `prelims`, `mains`, `interview` fields

---

## ✅ Expected Behavior Checklist

### Admin Side:
- [ ] Can create exam with only Prelims data
- [ ] Cannot add Mains until Prelims published
- [ ] Cannot add Interview until Mains published  
- [ ] If candidate fails, subsequent stages locked
- [ ] Stage boxes show correct colors (Blue→Yellow→Green)
- [ ] Modals open/close properly
- [ ] All buttons work as expected

### Candidate Side:
- [ ] Can view published Prelims result
- [ ] Prelims result page displays correctly
- [ ] Can view Mains result (after published)
- [ ] Mains result shows yellow background
- [ ] Can view Final result (after published)
- [ ] PDF download works
- [ ] Charts display correctly
- [ ] Print functions work
- [ ] "Not Eligible" shown if failed previous stage

---

## 🔍 Debugging Commands

If issues persist, run these in browser console (`F12`):

```javascript
// Check if user is logged in
Auth.getUser()

// Check all exams
Storage.getAllExams()

// Check specific exam structure
const exams = Storage.getAllExams();
console.log(exams[0]);

// Clear and reset
Storage.clearAll();
location.reload();
```

---

## 📞 Support

If you encounter issues:
1. Clear all data via setup page
2. Clear browser cache
3. Create fresh exam following exact steps above
4. Check browser console for errors
5. Verify localStorage structure

The new system requires clean data - old format will NOT work!
