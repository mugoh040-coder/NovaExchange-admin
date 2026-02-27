# MongoDB O'rnatish Qo'llanmasi (Windows)

## Windows'ta MongoDB O'rnatish

### Step 1: Installer Yuklab Olish
1. [mongodb.com/try/download/community](https://mongodb.com/try/download/community)
2. **Windows** tanlang
3. **msi** file yuklab oling (latest version)

### Step 2: O'rnatish
1. Downloaded MSI faylni double-click qiling
2. Setup wizard-ni follow qiling
3. **Complete Installation** tanlang
4. **Install MongoDB Compass** (optional, lekin foydali)

### Step 3: Service o'rnatish
1. Setup automatik MongoDB Windows Service o'rnatib quyadi
2. Tekshirish: `Services.msc` da "MongoDB" qidirish

### Step 4: Test Qilish
Terminal'da:
```bash
mongosh
```

Bu qo'llanma:
```
test>
```

Agar bu ko'rsa, MongoDB ishlayotgan! ✅

### Step 5: Database yaratish
```bash
# Terminal'da
npx ts-node scripts/seed-packages.ts
npx ts-node scripts/seed-demo-users.ts
```

---

## Agar O'rnatishni Xoxlamasa: Variant 2 (Bepul Online)

### MongoDB Atlas (Cloud) Foydalanish:
1. [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. **Try Free** -> Account yaratish
3. **Build a database** -> **Free Tier**
4. Connection string olish
5. `.env` faylini yangilash:
```env
DB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/crypto-referral?retryWrites=true&w=majority
```

---

## Tezkor Fix: Demo OTa'chirish (Testing)

Agar hozir test qilmoqchi bo'lsangiz, mock data bilan:
```bash
# Backend restart
npm start
```

Serverda mock data'lar avtomatik yuklanadi.
