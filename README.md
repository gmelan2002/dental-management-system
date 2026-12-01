<div align="center">

# 🦷 Dental Management System

### Run every dental branch from one screen.

A web-based practice and multi-branch management platform for dental studios — appointments, 3D clinical notes, aligner tracking, billing, lab cases and a full HQ view.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=three.js&logoColor=white)
![localStorage](https://img.shields.io/badge/localStorage-Demo_DB-004d6a?style=flat-square)
![Firebase](https://img.shields.io/badge/Firebase-Original_Clinic-FFCA28?style=flat-square&logo=firebase&logoColor=black)

💼 **Freelance project &amp; local portfolio demo** — built by [@gmelan2002](https://github.com/gmelan2002).

[Overview](#-overview) · [Screenshots](#-screenshots) · [Modules](#-modules) · [Setup](#-setup)

</div>

---

## 🦷 Overview

This system is built for dental studios that work across **more than one branch**. Front-desk staff, doctors and the head office each get the screens they need:

- **At the clinic** — book appointments, write clinical notes on an interactive 3D jaw model, track clear-aligner progress, bill patients, log expenses and mark staff attendance.
- **At HQ** — see leads, lab orders, inventory, doctors, patients and daily summaries across every branch in one place.

It is a static web app (HTML + Tailwind CSS + vanilla JavaScript). **This repository is a standalone demo version** built as a **freelance project** and adapted for portfolio showcase using browser **`localStorage`** (`demo-db.js`) as a mock database layer so it runs locally without external backend dependencies. The original production deployment with live **Firebase Authentication and Cloud Firestore** belongs to and remains with the client clinic.

> 💼 **About this project:** this system was built as a **freelance project**, and this GitHub version is a **local demo** using `localStorage` (`demo-db.js`). The original project with live clinic data/backend remains with the clinic.

---

## 🖼 Screenshots

### Dashboard
![Dashboard](docs/screenshots/dashboard1.png)
![Dashboard](docs/screenshots/dashboard2.png)
### 3D clinical notes (odontogram)
![Clinical notes with 3D jaw model](docs/screenshots/clinical-notes.png)

| Appointments | Aligner Tracker |
| :----------: | :-------------: |
| ![Calendar](docs/screenshots/calendar.png) | ![Aligner tracker](docs/screenshots/aligner.png) |

| Billing | Expenses |
| :-----: | :------: |
| ![Billing](docs/screenshots/billing.png) | ![Expenses](docs/screenshots/expenses.png) |

### HQ view
![HQ](docs/screenshots/hq.png)

---

## 🧩 Modules

### 🏥 Branch workspace

| Module | What it does |
| ------ | ------------ |
| **Dashboard** | Patients and appointments for Today, Yesterday, Tomorrow or any custom date, plus stock alerts, daily revenue, reminders and quick actions |
| **Appointments** | Book, reschedule and cancel; filter by date, branch or patient; send WhatsApp reminders |
| **Clinical Notes & 3D Odontogram** | Medical history, chief complaint, intraoral / extraoral findings, RVG / OPG notes and treatment plans — with an interactive 3D jaw model built on Three.js |
| **Aligner Tracker** | Upper and lower trays, current tray progress, 14-day change dates and due alerts |
| **Billing** | Multi-service invoices with live totals, branch-filtered history and printable receipts |
| **Expenses** | Log, filter, delete and print expenses by date, branch and category |
| **Attendance** | Daily staff attendance and permissions, shareable over WhatsApp or SMS |
| **CDL Case Submission** | Dental-lab case form with clinic and patient details, treatment options, file or WeTransfer attachments |

### 🏢 HQ views

| Page | Purpose |
| ---- | ------- |
| `hq_leads.html` | Master CRM for leads |
| `hq_lab_orders.html` | Master lab orders across branches |
| `hq_inventory.html` | Global inventory |
| `hq_doctors.html` | Master doctor list |
| `hq_daily_summaries.html` | Daily summaries from every branch |
| `hq_patient_view.html` | Patient view for head office |

### 🔑 Account & support pages
Login, sign-up, forgot password, contact, FAQ, privacy policy and a custom 404 page.

---

## 🧱 Tech Stack

| Area | Technology |
| ---- | ---------- |
| Frontend | HTML5, CSS3, JavaScript |
| Styling | Tailwind CSS, Manrope (Google Fonts), Material Symbols |
| 3D | Three.js with `GLTFLoader` and `OrbitControls` |
| Local Demo Storage | Browser `localStorage` mock layer (`demo-db.js`) |
| Original Clinic Backend | Firebase Authentication, Cloud Firestore (retained by clinic) |
| Forms | Web3Forms API (original clinic setup; local demo stores locally) |

---

## 📁 Project Structure

```
dental-management-system/
├── index.html                  Landing page
├── login.html · sign_up.html · forgot_password.html
├── dashboard.html              Branch dashboard
├── calendar.html               Appointments
├── patient_registration.html · patient_search.html · patient_view.html
├── clinical_notes.html         Notes + 3D odontogram
├── aligner.html                Aligner tracker
├── treatments.html · prescription.html
├── billing.html · expenses.html · inventory.html
├── attendance.html · staff.html · staff_workspace.html · staff_daily_summary.html
├── lab_orders.html · cdl_submission.html · lia_submission.html
├── leads.html · marketing.html · webhook-receiver.html
├── reports.html · month_summary.html
├── settings.html
├── superadmin_dashboard.html
├── hq_*.html                   HQ views (leads, lab orders, inventory, doctors, ...)
├── contact.html · faq.html · privacy.html · 404.html
├── demo-db.js                  LocalStorage mock DB layer for demo mode
└── jaw_model.glb               3D jaw model for the odontogram
```

---

## 🚀 Setup

**1. Clone the repository**

```bash
git clone [https://github.com/gmelan2002/dental-management-system.git](https://github.com/gmelan2002/dental-management-system.git)
cd dental-management-system
```

**2. Local demo storage (`localStorage`)**

This demo runs directly in the browser using `demo-db.js` and `localStorage` (`VJ_DMS_LOCAL_DEMO_V1`) — no Firebase keys or external database setup is needed to test the portfolio demo. (In the original clinic project, Firebase Authentication and Cloud Firestore were used and remain with the clinic.)

**3. Optional backend / form wiring (if deploying a new live instance)**

Create a project in the [Firebase Console](https://console.firebase.google.com/) for Authentication/Firestore and configure a [Web3Forms](https://web3forms.com/) access key only if wiring a separate live deployment.

**4. Run it over HTTP**

The 3D jaw model is loaded with `GLTFLoader`, which does not work when a page is opened straight from the file system. Serve the folder with a static server such as VS Code **Live Server**, then open `index.html`.

> 🔒 This repository is a portfolio demo using local mock/sample data. Do not place real patient information in local demo environments.

---

## 📄 Legal

See the in-app [Privacy Policy](privacy.html). Built as a freelance project; the original clinic deployment remains with the clinic.

---

<div align="center">

Developed as a freelance project by [@gmelan2002](https://github.com/gmelan2002) (Local Demo) · If this project helped you, leave a ⭐

</div>