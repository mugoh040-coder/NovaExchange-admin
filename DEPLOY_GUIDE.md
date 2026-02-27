# 🚀 Crypto Referral Platform - To'liq Publikatsiya Qo'llanmasi

## 1️⃣ MongoDB Atlas Setup (Bepul)

### Step 1: MongoDB Atlas Account Yaratish
1. [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas) ga boring
2. **"Try Free"** ni bosing
3. Email bilan ro'yxatga oling
4. Verification emailni tasdiqlang

### Step 2: Database Yaratish
1. **Create a Deployment** -> **FREE TIER** ni tanlang
2. Provider: **AWS**, Region: **Frankfurt** (yaqinroq)
3. Cluster nomini: `crypto-referral` qilib o'tkazing
4. **Create Deployment** bosing (5-10 minut kutish)

### Step 3: Connection String Olish
1. **Connect** tugmasini bosing
2. **Drivers** tanlang
3. NodeJS driver ko'rsatiladi
4. Connection String nusxala qiling (misol):
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

### Step 4: .env Fayli Yangilash
**`.env` faylingizni quyidagicha o'zgarting:**
```
PORT=5000
DB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/crypto-referral?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_change_this
GMAIL_CLIENT_ID=dummy
GMAIL_CLIENT_SECRET=dummy
GMAIL_REDIRECT_URI=http://localhost:5000/auth/callback
GMAIL_REFRESH_TOKEN=dummy
```

**Eslatma:** `username:password` ni o'zgarting!

---

## 2️⃣ Demo Data Seed Qilish

### Qadam 1: Package larni Seed Qilish
```bash
npx ts-node scripts/migrate.ts
```

### Qadam 2: Demo Userlar Yaratish
```bash
npx ts-node scripts/seed-demo-users.ts
```

### Qadam 3: Test Qilish
```bash
npm start
```

**[http://localhost:5000/](http://localhost:5000/)** ochib test qiling:
- Username: `demo`
- Password: `demo123`

---

## 3️⃣ GitHub Setup (Render Deploy uchun)

### Step 1: GitHub Repository Yaratish
1. [github.com/new](https://github.com/new) ga boring
2. Repository nomini: `crypto-referral-platform` qilib o'tkazing
3. **Public** tanlang
4. **Create repository** bosing

### Step 2: Code Push Qilish
```bash
# GitHub bilan sync qilish (kompyuteringizda)
git init
git add .
git commit -m "Initial commit: crypto referral platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/crypto-referral-platform.git
git push -u origin main
```

---

## 4️⃣ Render.com da Deploy Qilish (Bepul)

### Step 1: Render Account Yaratish
1. [render.com](https://render.com) ga boring
2. GitHub bilan sign up qiling
3. Authorization berish

### Step 2: New Web Service Yaratish
1. **New +** -> **Web Service**
2. GitHub repository tanlang: `crypto-referral-platform`
3. **Connect** bosing

### Step 3: Deploy Settings
**Build Command:**
```
npm install
```

**Start Command:**
```
npm start
```

### Step 4: Environment Variables Qo'shish
1. **Environment** bo'limiga o'ting
2. Quyida shu variablalarni qo'shish:

```
PORT=5000
DB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/crypto-referral?retryWrites=true&w=majority
JWT_SECRET=crypto_referral_secret_key_2026
GMAIL_CLIENT_ID=dummy
GMAIL_CLIENT_SECRET=dummy
GMAIL_REDIRECT_URI=https://your-render-url.onrender.com/auth/callback
GMAIL_REFRESH_TOKEN=dummy
```

### Step 5: Deploy!
1. Barcha sozlamalarni tekshirib ko'ring
2. **Create Web Service** bosing
3. **Deploy** qilish 3-5 minut kutish

### Step 6: Renders URL Olish
1. Deploy tugaganda, URL **ko'rinadi**: 
```
https://crypto-referral-platform-xxxxx.onrender.com
```

2. **Bu sizning vebsaytingiz!** ✅

---

## 5️⃣ Dashboard Links (Deployment Keyin)

**Foydalanuvchilar uchun:**
```
https://crypto-referral-platform-xxxxx.onrender.com/
```

**Admin Dashboard:**
```
https://crypto-referral-platform-xxxxx.onrender.com/dashboard.html
```

---

## ⚠️ Muhim Eslatmalar

### MongoDB Atlas Security
- ✅ **IP Whitelist** qo'shish kerak:
  1. MongoDB Atlas -> **Network Access**
  2. **ADD IP ADDRESS**
  3. `0.0.0.0/0` kiritish (hammasi uchun)
  4. **Confirm** bosing

### Render Cold Start
- ✅ Bepul plan **15 minutdan ko'p ishlasa**, server avtomatik to'xtaydi
- ✅ Yangi request kelsa, qayta ishga tushadı (30 sekund kutish)
- ℹ️ Pro plan ($7/month) aylanib turadigan serverga almashadi

### Email Qo'shish (Keyinroq)
- Gmail oauth qo'shish uchun `src/backend/utils/gmail-oauth.ts` ni sozlanishi kerak
- Hozircha dummy qiymat bilan ishlaydi

---

## 🔍 Debug Qilish

**Server logs ko'rish (Render):**
```
Render dashboard -> Logs tab
```

**Local test:**
```bash
npm start
```

**MongoDB connection test:**
```bash
# Terminal da
mongosh "mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/crypto-referral"
```

---

## ✅ Tekshirish Ro'yhati

- [ ] MongoDB Atlas account yaratilgan
- [ ] .env faylida DB_URI yangilangan
- [ ] Local demo users seed qilindi
- [ ] Local test: `npm start` ishladi
- [ ] GitHub repository yaratilgan va code push qilindi
- [ ] Render account yaratilgan
- [ ] Environment variables qo'shilgan
- [ ] Deploy tugagan
- [ ] `https://your-url.onrender.com/` ochildi ✅

---

## 📞 Agar Xato Bo'lsa

**Render logs da ko'ring:**
```
Error: listen EADDRINUSE -> Port alloc xatosi
Xal: PORT env variable to'g'ri sozlang (5000 yoki yuqori)

Database connection failed -> MongoDB URI xato
Xal: Connection string va password to'g'ri ekanligini tekshiring

Cannot GET /dashboard.html -> Static files yuklomadi
Xal: npm start output tekshiring
```

---

## 🎉 Muvaffaqiyat!

Agar hamma to'g'ri bo'lsa, **3-5 minut ichida** sizning vebsayt live bo'ladi!

**Demo Test:**
- User: `demo`
- Pass: `demo123`
- Balance: `$5000`

🚀 **Loyihangizni dunoga jo'nating!**
