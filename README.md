# 🍜 Thai Food Review Sentiment — Frontend

Vue 3 + Vite + TypeScript frontend สำหรับ WangchanBERTa Sentiment API

## 📦 วิธีติดตั้ง & รัน

```bash
# 1. ติดตั้ง dependencies
npm install

# 2. รัน dev server
npm run dev

# 3. เปิด browser ที่ http://localhost:5173
```

## 🚀 Deploy บน Vercel

```bash
# Build
npm run build

# Deploy (ต้องติดตั้ง Vercel CLI ก่อน)
vercel --prod
```

ไฟล์ `vercel.json` จัดการ SPA routing ให้แล้วอัตโนมัติ

## 📁 โครงสร้างไฟล์

```
frontend/
├── index.html
├── vercel.json
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── main.ts
    ├── types.ts            ← Message & SentimentResult interfaces
    ├── App.vue             ← Main chat interface
    └── components/
        ├── ApiModal.vue    ← ป้อน Ngrok URL + test connection
        ├── ChatBubble.vue  ← Bubble พร้อม sentiment card + probability bars
        └── TypingIndicator.vue
```

## 🔌 API Endpoints ที่ใช้

| Method | Path | หน้าที่ |
|--------|------|---------|
| GET | `/health` | ตรวจสอบว่าเซิร์ฟเวอร์ยังทำงานอยู่ |
| POST | `/predict` | วิเคราะห์ sentiment รีวิวเดียว |

### ตัวอย่าง `/predict` request/response

```json
// Request
{ "text": "อาหารอร่อยมาก บริการดีเยี่ยม" }

// Response
{
  "label": "Positive 😊",
  "label_en": "positive",
  "label_id": 0,
  "confidence": 0.9821,
  "probabilities": {
    "Positive 😊": 0.9821,
    "Neutral 😐": 0.0124,
    "Negative 😠": 0.0055
  }
}
```
