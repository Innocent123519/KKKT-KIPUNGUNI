# Church Management System - Authentication & Permissions Guide

## Login Credentials

### Admin User
- **Email:** `selestineanley147@gmail.com`
- **Password:** `jaysen4831`
- **Role:** Administrator
- **Permissions:** Full access to all CRUD operations and system settings

### Mzee wa Kanisa (Church Elder)
- **Email:** `mzee@church.com`
- **Password:** `mzee2024`
- **Role:** Elder
- **Permissions:** Limited access to members and events

### Mchungaji (Pastor)
- **Email:** `mchungaji@church.com`
- **Password:** `mchungaji2024`
- **Role:** Pastor
- **Permissions:** CRUD operations for members, finance, and matoleo (contributions)

---

## Permission Matrix

### Admin Permissions
| Resource | Create | Read | Update | Delete |
|----------|--------|------|--------|--------|
| Members | ✅ | ✅ | ✅ | ✅ |
| Finance | ✅ | ✅ | ✅ | ✅ |
| Events | ✅ | ✅ | ✅ | ✅ |
| Settings | ✅ | ✅ | ✅ | ✅ |
| Reports | ✅ | ✅ | ✅ | ✅ |
| Matoleo | ✅ | ✅ | ✅ | ✅ |

**Additional Admin Features:**
- System Settings Management
- User Management
- Database Backup & Restore
- Generate Reports for Matoleo (Contributions/Finance Records)

---

### Mchungaji (Pastor) Permissions
| Resource | Create | Read | Update | Delete |
|----------|--------|------|--------|--------|
| Members | ✅ | ✅ | ✅ | ❌ |
| Finance | ✅ | ✅ | ✅ | ❌ |
| Events | ✅ | ✅ | ✅ | ✅ |
| Reports | ✅ | ✅ | ❌ | ❌ |
| Matoleo | ✅ | ✅ | ✅ | ✅ |

**Mchungaji Features:**
- Complete CRUD for Matoleo (Contributions/Pledges)
- Generate Reports for Matoleo
- Manage Members and Finance Records
- Create and Manage Events

---

### Mzee wa Kanisa (Elder) Permissions
| Resource | Create | Read | Update | Delete |
|----------|--------|------|--------|--------|
| Members | ❌ | ✅ | ✅ | ❌ |
| Finance | ❌ | ✅ | ❌ | ❌ |
| Events | ✅ | ✅ | ✅ | ❌ |
| Reports | ❌ | ✅ | ❌ | ❌ |

**Mzee Features:**
- View Member Information
- Create and Manage Events
- View Financial Reports
- Limited Member Updates

---

## Features by Role

### Admin Dashboard Features
1. **User Management**
   - Add/Edit/Delete members
   - View all users in the system

2. **Finance Management**
   - Add/Edit/Delete finance records
   - Track all contributions (Matoleo)

3. **System Settings**
   - Configure church name and diocese
   - Set financial year
   - Configure default pledge types
   - Enable/disable auto backup
   - Manage notification settings

4. **Reports**
   - Generate monthly contribution reports
   - Generate annual growth reports
   - Create complete financial statements
   - Export reports to PDF/Excel

5. **Database Management**
   - Create backups
   - Restore from backups
   - View system logs

---

### Mchungaji Dashboard Features
1. **Members Management**
   - Add new members
   - View member list
   - Update member information

2. **Matoleo (Contributions) Management**
   - Record new contributions
   - Update contribution records
   - Delete contribution entries
   - Track contribution trends

3. **Events Management**
   - Create events
   - Edit events
   - Delete events
   - Manage event schedules

4. **Financial Reports**
   - Monthly contribution reports
   - Growth analysis
   - Per-member contribution statements
   - Detailed financial analysis

---

### Mzee wa Kanisa Dashboard Features
1. **Members Overview**
   - View all members
   - Update member information
   - Monitor member activities

2. **Events Management**
   - Create events
   - Update events
   - View upcoming events

3. **Financial Overview**
   - View contribution summaries
   - Monitor church financial health

---

## How to Use

### To Login:
1. Navigate to the login page
2. Enter the email and password for your role
3. Click "Ingia" (Login)
4. You will be redirected to your role-specific dashboard

### Demo Login Buttons:
The login page includes quick demo buttons for each role:
- **Admin** - Single button to quickly populate admin credentials
- **Mzee wa Kanisa** - Quick access to elder credentials
- **Mchungaji** - Quick access to pastor credentials

---

## Mobile Responsive
All dashboards are fully responsive and work on:
- Desktop computers
- Tablets
- Mobile phones

---

## Language
The system is built entirely in **Swahili** for better accessibility in Tanzania.

---

## Notes
- All credentials are case-sensitive
- Passwords must be entered exactly as specified
- Admin has the highest privilege level
- Mchungaji can perform most operations but cannot delete members
- Mzee has read-only access to most features except events and member updates

---

## Support
For issues or questions about permissions and access, contact your system administrator.
