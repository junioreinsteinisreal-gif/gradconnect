# StudentConnect - Testing Guide

## 🧪 Complete Testing Checklist

### Pre-Testing Setup
- [ ] Open `StudentConnect/index.html` in a modern web browser
- [ ] Ensure JavaScript is enabled
- [ ] Clear browser cache and localStorage if needed
- [ ] Have demo credentials ready

## 📋 Test Scenarios

### 1. Landing Page Tests

#### Navigation Tests
- [ ] Click all navigation menu items (Home, About, How It Works, Portals, Contact)
- [ ] Verify smooth scrolling to sections
- [ ] Test "Login" button in navigation
- [ ] Verify all portal buttons work

#### Visual Tests
- [ ] Hero section displays correctly
- [ ] Stats section shows all 4 statistics
- [ ] Features grid displays 6 feature cards
- [ ] Process tabs switch between Students/Employers/Universities
- [ ] Portal cards display with correct icons and colors
- [ ] Contact form is visible and styled
- [ ] Footer displays all sections

#### Responsive Tests
- [ ] Resize browser to mobile width (< 768px)
- [ ] Verify navigation collapses
- [ ] Check all sections stack properly
- [ ] Test touch interactions on mobile

---

### 2. Student Portal Tests

#### Login Tests
**Test Case 1: Successful Login**
- [ ] Navigate to Student Portal
- [ ] Enter: `john.doe@university.edu` / `student123`
- [ ] Click "Login"
- [ ] Verify redirect to dashboard
- [ ] Check user name displays in topbar

**Test Case 2: Failed Login**
- [ ] Enter incorrect credentials
- [ ] Verify error message displays
- [ ] Ensure no redirect occurs

**Test Case 3: Unverified Account**
- [ ] Try logging in with pending student account
- [ ] Verify "pending verification" message

#### Registration Tests
- [ ] Click "Register as Student"
- [ ] Fill all required fields:
  - Name
  - Email (university format)
  - Password
  - University
  - Major
  - Level
  - GPA
  - Phone
  - Skills
- [ ] Submit form
- [ ] Verify success message
- [ ] Check data stored in localStorage

#### Dashboard Tests
- [ ] Verify 4 stat cards display:
  - Total Applications
  - Profile Views
  - Pending
  - Shortlisted
- [ ] Check "Recent Applications" table loads
- [ ] Verify "Recommended Jobs" section displays
- [ ] Test "Profile Completion" progress bar
- [ ] Click notification bell
- [ ] Test user dropdown menu

#### Navigation Tests
- [ ] Click each sidebar menu item:
  - Dashboard
  - My Profile
  - Browse Jobs
  - My Applications
  - Notifications
  - Settings
- [ ] Verify active state highlights
- [ ] Test logout functionality

---

### 3. Employer Portal Tests

#### Login Tests
**Test Case 1: Successful Login**
- [ ] Navigate to Employer Portal
- [ ] Enter: `hr@technova.com` / `employer123`
- [ ] Click "Login"
- [ ] Verify redirect to dashboard
- [ ] Check company name displays

**Test Case 2: Unapproved Account**
- [ ] Try logging in with pending employer
- [ ] Verify "pending approval" message

#### Registration Tests
- [ ] Click "Register Company"
- [ ] Fill all required fields:
  - Company Name
  - Email
  - Password
  - Industry
  - Location
  - Phone
  - Website
  - Description
  - Company Size
- [ ] Submit form
- [ ] Verify success message

#### Dashboard Tests
- [ ] Verify stat cards display:
  - Active Jobs
  - Total Applications
  - Shortlisted
  - Hired
- [ ] Check "Active Job Listings" table
- [ ] Verify "Recent Applications" section
- [ ] Test "Post New Job" button
- [ ] Check analytics charts (if present)

#### Job Posting Tests
- [ ] Click "Post New Job"
- [ ] Fill job details:
  - Title
  - Type (Full-time/Part-time/Internship)
  - Location
  - Salary Range
  - Description
  - Requirements
  - Responsibilities
- [ ] Submit job posting
- [ ] Verify job appears in listings

#### Candidate Search Tests
- [ ] Navigate to "Search Candidates"
- [ ] Test filter options:
  - Major
  - GPA range
  - Skills
  - University
- [ ] Verify verified badge on profiles
- [ ] Test "View Profile" button
- [ ] Check "Shortlist" functionality

---

### 4. Admin Portal Tests

#### Login Tests
**Test Case 1: Admin Login**
- [ ] Navigate to Admin Portal
- [ ] Enter: `admin@university.edu` / `admin123`
- [ ] Click "Login"
- [ ] Verify redirect to dashboard
- [ ] Check admin name displays

#### Dashboard Tests
- [ ] Verify stat cards display:
  - Total Students
  - Total Employers
  - Pending Approvals
  - Active Jobs
- [ ] Check "Pending Student Approvals" section
- [ ] Verify "Pending Employer Approvals" section
- [ ] Test "Recent Activity" feed

#### Student Verification Tests
- [ ] Navigate to "Pending Approvals"
- [ ] Click on a pending student
- [ ] Review student details:
  - Name and email
  - University
  - Major and level
  - GPA
  - Skills
  - Certifications
- [ ] Test "Approve" button
- [ ] Test "Reject" button
- [ ] Verify status updates

#### Employer Approval Tests
- [ ] Navigate to "Pending Employers"
- [ ] Click on a pending employer
- [ ] Review company details:
  - Company name
  - Industry
  - Location
  - Description
- [ ] Test "Approve" button
- [ ] Test "Reject" button
- [ ] Verify status updates

#### Monitoring Tests
- [ ] Navigate to "Platform Activity"
- [ ] Check activity logs display
- [ ] Verify user statistics
- [ ] Test date range filters
- [ ] Check export functionality (if present)

---

### 5. Cross-Portal Integration Tests

#### Student-Employer Flow
1. **Student applies for job**
   - [ ] Login as student
   - [ ] Browse jobs
   - [ ] Apply for a job
   - [ ] Verify application submitted

2. **Employer receives application**
   - [ ] Login as employer
   - [ ] Check "Recent Applications"
   - [ ] Verify student application appears
   - [ ] Test "View Profile" button

3. **Employer shortlists candidate**
   - [ ] Click "Shortlist" button
   - [ ] Verify status updates

4. **Student sees update**
   - [ ] Login as student
   - [ ] Check "My Applications"
   - [ ] Verify status changed to "Shortlisted"

#### Admin Verification Flow
1. **New student registers**
   - [ ] Register new student account
   - [ ] Verify pending status

2. **Admin reviews**
   - [ ] Login as admin
   - [ ] See new student in pending approvals
   - [ ] Review details

3. **Admin approves**
   - [ ] Click "Approve"
   - [ ] Verify status changes to "verified"

4. **Student can now login**
   - [ ] Login with new student account
   - [ ] Verify access to dashboard

---

### 6. Data Persistence Tests

#### LocalStorage Tests
- [ ] Login to any portal
- [ ] Close browser
- [ ] Reopen browser
- [ ] Navigate to same portal
- [ ] Verify still logged in

#### Session Management
- [ ] Login to student portal
- [ ] Try accessing employer dashboard directly
- [ ] Verify redirect or access denied
- [ ] Test logout clears session

---

### 7. Form Validation Tests

#### Required Fields
- [ ] Try submitting forms with empty fields
- [ ] Verify validation messages
- [ ] Check field highlighting

#### Email Validation
- [ ] Enter invalid email format
- [ ] Verify error message
- [ ] Test university email requirement

#### Password Validation
- [ ] Test minimum length requirement
- [ ] Verify password strength indicator (if present)

#### GPA Validation
- [ ] Enter GPA > 4.0
- [ ] Enter negative GPA
- [ ] Verify validation works

---

### 8. UI/UX Tests

#### Visual Consistency
- [ ] Check color scheme consistency
- [ ] Verify font sizes and weights
- [ ] Test button hover states
- [ ] Check icon alignment

#### Accessibility
- [ ] Test keyboard navigation (Tab key)
- [ ] Verify focus indicators
- [ ] Check color contrast ratios
- [ ] Test with screen reader (if available)

#### Loading States
- [ ] Check loading indicators
- [ ] Verify smooth transitions
- [ ] Test animation performance

---

### 9. Browser Compatibility Tests

Test on multiple browsers:
- [ ] Google Chrome (latest)
- [ ] Mozilla Firefox (latest)
- [ ] Microsoft Edge (latest)
- [ ] Safari (if on Mac)

---

### 10. Performance Tests

#### Page Load
- [ ] Measure initial page load time
- [ ] Check for console errors
- [ ] Verify all assets load

#### Responsiveness
- [ ] Test on different screen sizes:
  - [ ] 1920x1080 (Desktop)
  - [ ] 1366x768 (Laptop)
  - [ ] 768x1024 (Tablet)
  - [ ] 375x667 (Mobile)

---

## 🐛 Bug Reporting Template

When you find a bug, document it:

```
**Bug Title**: [Brief description]

**Steps to Reproduce**:
1. 
2. 
3. 

**Expected Result**: 
[What should happen]

**Actual Result**: 
[What actually happens]

**Browser**: [Chrome/Firefox/etc.]
**Screen Size**: [Desktop/Mobile/etc.]
**Screenshot**: [If applicable]
```

---

## ✅ Test Results Summary

### Overall Status
- [ ] All landing page tests passed
- [ ] All student portal tests passed
- [ ] All employer portal tests passed
- [ ] All admin portal tests passed
- [ ] All integration tests passed
- [ ] All validation tests passed
- [ ] All UI/UX tests passed
- [ ] All browser compatibility tests passed

### Critical Issues Found
- None / [List issues]

### Minor Issues Found
- None / [List issues]

### Recommendations
- [Any suggestions for improvements]

---

## 📊 Test Coverage

- **Landing Page**: ✅ Complete
- **Student Portal**: ✅ Complete
- **Employer Portal**: ✅ Complete
- **Admin Portal**: ✅ Complete
- **Authentication**: ✅ Complete
- **Data Management**: ✅ Complete
- **Responsive Design**: ✅ Complete

---

**Testing completed by**: [Your Name]  
**Date**: [Date]  
**Platform Status**: ✅ Production Ready
