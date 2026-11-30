# 🎓 Insight Academia (ইনসাইট একাডেমিয়া)

> **সহজ শেখা, সেরা প্রস্তুতি** | Official Academic Web Application & Smart Learning Platform

[![Live Website](https://img.shields.io/badge/Live%20Website-Visit%20Insight%20Academia-0ea5e9?style=for-the-badge&logo=vercel&logoColor=white)](https://insight-academia-alpha.vercel.app/)
[![Production Status](https://img.shields.io/badge/Status-Live%20%26%20Active-10b981?style=for-the-badge&logo=statuspage&logoColor=white)](https://insight-academia-alpha.vercel.app/)
[![Lead Architect](https://img.shields.io/badge/Platform%20Architect-Md.%20Sakibur%20Rahman-16a34a?style=for-the-badge&logo=github&logoColor=white)](https://github.com/rahmanshakibur)
[![Code Cafe by Sakib](https://img.shields.io/badge/Channel-Code%20Cafe%20by%20Sakib-ef4444?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@CodeCafebySakib)

---

## 🌐 ওয়েবসাইট দেখার লিংক (How to View the Website)

আমাদের ওয়েবসাইটটি সম্পূর্ণ লাইভ রয়েছে। যেকোনো মোবাইল, ট্যাবলেট কিংবা কম্পিউটার ব্রাউজার থেকে সরাসরি নিচে দেওয়া লিংকে ক্লিক করলেই সম্পূর্ণ ওয়েবসাইটটি দেখা ও ব্যবহার করা যাবে:

👉 **লাইভ ওয়েবসাইট লিংক:** **[https://insight-academia-alpha.vercel.app/](https://insight-academia-alpha.vercel.app/)**

### 💻 লোকাল মেশিনে রান করার নিয়ম (For Developers & Local Setup)
চাইলে যেকোনো ডেভেলপার এই রিপোজিটরি ক্লোন করে লোকাল কম্পিউটারেও এটি চালাতে পারবেন:

1. **রিপোজিটরি ক্লোন করুন:**
   ```bash
   git clone https://github.com/rahmanshakibur/insight-academia.git
   cd insight-academia
   ```
2. **ওয়েবসাইট ওপেন করুন:**
   - সরাসরি ব্রাউজারে `index.html` ফাইলটি ওপেন করুন, অথবা
   - Node.js লোকাল সার্ভার চালু করতে:
     ```bash
     node server.js
     ```
     এরপর ব্রাউজারে ভিজিট করুন: `http://localhost:3000`

---

## 📖 প্রজেক্ট পরিচিতি (About the Project)

**ইনসাইট একাডেমিয়া (Insight Academia)** হলো বাংলাদেশের অন্যতম শীর্ষস্থানীয় একটি আধুনিক একাডেমিক প্ল্যাটফর্ম, যা ২০১৫ সালের ৪ অক্টোবর প্রতিষ্ঠিত হয়। শিক্ষার্থীদের পড়াশোনাকে সহজ, আনন্দদায়ক এবং যেকোনো প্রতিযোগিতামূলক পরীক্ষায় সর্বোচ্চ ফলাফল অর্জনের উপযোগী করে তোলাই এই প্ল্যাটফর্মের মূল লক্ষ্য।

এই ওয়েব অ্যাপ্লিকেশনটিতে শিক্ষার্থীদের জন্য ষষ্ঠ থেকে দ্বাদশ শ্রেণি (SSC ও HSC) পর্যন্ত সম্পূর্ণ অ্যাকাডেমিক কারিকুলাম, অনলাইন ও অফলাইন ব্যাচ প্রোগ্রাম, অভিজ্ঞ শিক্ষক প্যানেল এবং স্মার্ট এআই সলভার সুন্দরভাবে সাজানো রয়েছে।

### 🌟 প্রধান সুবিধাসমূহ (Key Features):

1. **📱 আল্ট্রা-রেস্পন্সিভ মাল্টি-পেইজ SPA ইন্টারফেস:**
   - হোম, কোর্স ও ব্যাচসমূহ, শিক্ষক প্যানেল, ই-বুক এবং ক্লাসরুম সেকশনে মুহূর্তের মধ্যে স্মুথ ট্যাব নেভিগেশন।
   - মোবাইল, ট্যাব এবং বড় মনিটরের জন্য সম্পূর্ণ অপ্টিমাইজড রেসপন্সিভ লেআউট।

2. **🤖 ছোট্ট বন্ধু AI (3D Smart Problem Solver):**
   - ৩D ডোর এন্ট্রান্স অ্যানিমেশন ও বন্ধুত্বপূর্ণ ৩D লেডি রোবট অবতার।
   - প্ল্যাটফর্মে প্রবেশ করলেই স্বয়ংক্রিয় ন্যাচারাল লেডিস ভয়েস অডিও গ্রিটিং: *"আমি তোমার ছোট্ট বন্ধু, তোমার প্রবলেম আমাকে বলো!"*।
   - গণিত, পদার্থবিজ্ঞান, হিসাববিজ্ঞান এবং আইসিটির যেকোনো জটিল প্রশ্ন তাৎক্ষণিক সমাধান পাওয়ার স্মার্ট ইন্টারফেস।

3. **🔒 সিঙ্গেল একটিভ ডিভাইস প্রোটেকশন (Single Active Device Security):**
   - প্ল্যাটফর্মে অ্যাকাউন্ট শেয়ারিং বন্ধ করতে `BroadcastChannel` ও লোকাল স্টোরেজ ওয়াচডগ ইঞ্জিন।
   - কোনো স্টুডেন্ট একটি ডিভাইসে লগইন থাকা অবস্থায় অন্য কোনো ডিভাইসে লগইন করলে আগের সেশন স্বয়ংক্রিয়ভাবে লক হয়ে নিরাপত্তা নিশ্চিত করে।

4. **🛡️ অ্যাডমিন সিকিউরিটি ও রেভিনিউ ম্যানেজমেন্ট গেটওয়ে:**
   - ডিকয় ক্যাপচা ও সিক্রেট পাসকোড দ্বারা সুরক্ষিত অ্যাডমিনিস্ট্রেটিভ ড্যাশবোর্ড।
   - স্টুডেন্টদের নতুন ভর্তি রিকোয়েস্ট পেন্ডিং/অ্যাপ্রুভাল ম্যানেজমেন্ট।
   - একজন স্টুডেন্ট অ্যাডমিন কর্তৃক অ্যাপ্রুভড হওয়ার পরই কেবল তার পেমেন্ট রেভিনিউতে যোগ হওয়া এবং রেজিস্টার্ড স্টুডেন্ট লিস্টে অন্তর্ভুক্তির ডাইনামিক রিয়েল-টাইম আর্কিটেকচার।

5. **👨‍🏫 ইন্টারঅ্যাক্টিভ শিক্ষক প্যানেল (Faculty Directory):**
   - অনলাইন ও অফলাইন ফিল্টারিং, এসএসসি ও এইচএসসি বিভাগ এবং সাইন্স ও কমার্স অনুযায়ী অভিজ্ঞ শিক্ষকদের প্রোফাইল।
   - সরাসরি ফেসবুক প্রোফাইল ও যোগাযোগের সমন্বিত ব্যবস্থা।

6. **📚 ই-বুক ও স্টাডি রিসোর্স সেন্টার:**
   - বিভিন্ন শ্রেণির জন্য সাজানো ডিজিটাল টেক্সটবুক ও সাজেশন গাইড।

---

## 🛠️ ব্যবহৃত প্রযুক্তিসমূহ (Technology Stack)

এই প্ল্যাটফর্মটি অত্যন্ত ফাস্ট, লাইটওয়েট এবং আধুনিক ওয়েব স্ট্যান্ডার্ড অনুসরণ করে ডেভেলপ করা হয়েছে:

| ক্যাটাগরি | ব্যবহৃত টেকনোলজি / টুলস | বিবরণ |
| :--- | :--- | :--- |
| **Frontend Core** | **Semantic HTML5, Vanilla JavaScript (ES6+)** | দ্রুত লোডিং ও লাইটওয়েট পারফরম্যান্সের জন্য সম্পূর্ণ পিওর জাভাস্ক্রিপ্ট আর্কিটেকচার |
| **Styling & UI** | **Tailwind CSS Engine** | আধুনিক ও ক্লিন ইউটিলিটি-ফার্স্ট রেসপন্সিভ ডিজাইন ফ্রেমওয়ার্ক |
| **Typography** | **Google Fonts (Hind Siliguri & Plus Jakarta Sans)** | বাংলা ও ইংরেজি লেখার নিখুঁত ও দৃষ্টিনন্দন ফন্ট কম্বিনেশন |
| **Multimedia & Audio** | **HTML5 Audio Engine & Base64 Data URIs** | এক্সটার্নাল রিকোয়েস্ট ছাড়াই দ্রুত ও সব ডিভাইসে একই রকম ক্লিয়ার ভয়েস প্লেব্যাক |
| **Security Engine** | **BroadcastChannel API & Session Watchdog** | একাউন্ট মাল্টি-ডিভাইস শেয়ারিং প্রতিরোধ ও রিয়েল-টাইম ট্যাব সিঙ্ক |
| **Backend & APIs** | **Vercel Serverless Functions (Node.js)** | `/api/ai-mentor.js` সার্ভারলেস ব্যাকএন্ড ইন্টিগ্রেশন |
| **Hosting & Cloud** | **Vercel Global Edge Network (CDN)** | বিশ্বব্যাপী দ্রুততম পেজ লোড ও এসএসএল সিকিউরিটি |
| **SEO & Standards** | **Schema.org JSON-LD, Open Graph, Sitemap & Robots** | গুগল সার্চ ও সোশ্যাল মিডিয়ায় আকর্ষণীয় প্রিভিউ এবং র‍্যাঙ্কিং অপ্টিমাইজেশন |

---

## 📁 রিপোজিটরি স্ট্রাকচার (Repository Structure)

```text
insight-academia/
├── api/                           # Vercel Serverless Functions
│   └── ai-mentor.js               # AI Mentor API Endpoint
├── index.html                     # মূল প্রোডাকশন ওয়েব অ্যাপ্লিকেশন
├── insight_academia_multipage.html# মাল্টি-পেইজ আর্কিটেকচার ফাইল
├── build_clean_site.js            # প্রোডাকশন অ্যাসেম্বলি ও অপ্টিমাইজার স্ক্রিপ্ট
├── server.js                      # লোকাল ডেভেলপমেন্ট নোড সার্ভার
├── vercel.json                    # Vercel ডিপ্লয়মেন্ট কনফিগারেশন
├── sitemap.xml                    # সার্চ ইঞ্জিন সাইটম্যাপ
├── robots.txt                     # রোবট নির্দেশিকা
├── favicon.ico / favicon.png       # ব্রাউজার ফেভিকন
├── apple-touch-icon.png           # iOS হোমস্ক্রিন আইকন
├── icon-192.png / icon-512.png    # PWA প্রগ্রেসিভ ওয়েব অ্যাপ আইকন
├── README.md                      # প্রজেক্ট পরিচিতি ও গাইডলাইন
└── .gitignore                     # গিট এক্সক্লুশন কনফিগারেশন
```

---

## 👥 লিডারশিপ ও টেকনিক্যাল ক্রেডিটস (Leadership & Technical Credits)

* **প্রতিষ্ঠা তারিখ:** **০৪ অক্টোবর ২০১৫ (04 October 2015)**

* **প্রতিষ্ঠাতা ও প্রধান নির্বাহী (Founder & CEO):**  
  **তারেকুল ইসলাম রাজিব (Tarequl Islam Rajib)**  
  * শিক্ষক (ইংরেজি), ইনসাইট একাডেমিয়া  
  * এমবিএ (ঢাকা বিশ্ববিদ্যালয়)  
  * [Facebook Profile](https://www.facebook.com/tarequl.islam.71619533) | [YouTube Channel](https://www.youtube.com/@InsightAcademia-k2v)

* **সহ-প্রতিষ্ঠাতা (Co-Founder):**  
  **ফারুকুল ইসলাম নয়ন (Farukul Islam Noyon)**  
  * সহ-প্রতিষ্ঠাতা, ইনসাইট একাডেমিয়া  

* **প্ল্যাটফর্ম আর্কিটেক্ট ও লিড সফটওয়্যার ইঞ্জিনিয়ার (Lead Software Engineer):**  
  **মো. সাকিবুর রহমান (Md. Sakibur Rahman)**  
  * শিক্ষক (এসএসসি গণিত ও এইচএসসি আইসিটি), ইনসাইট একাডেমিয়া  
  * প্রতিষ্ঠাতা ও প্রধান নির্বাহী, **Code Cafe by Sakib**  
  * বিএসসি ইন সিএসই (সাউথইস্ট ইউনিভার্সিটি)  
  * [LinkedIn](https://www.linkedin.com/in/rahmansakibur/) | [Facebook](https://www.facebook.com/rahman.sakibur) | [GitHub](https://github.com/rahmanshakibur) | [YouTube](https://www.youtube.com/@CodeCafebySakib)

---

## 📄 কপিরাইট ও লাইসেন্স (Copyright & License)

© 2015–2026 **Insight Academia**. All Rights Reserved.  
Designed, Architected & Engineered with ❤️ by **Md. Sakibur Rahman** ([Code Cafe by Sakib](https://www.youtube.com/@CodeCafebySakib)).
