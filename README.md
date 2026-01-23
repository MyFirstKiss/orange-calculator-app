# Orange Calculator App with Price Scraper

แอปพลิเคชันจัดการข้อมูลผลส้มและคำนวณราคา พร้อมระบบ scrape ราคาจริงจากตลาด

## โครงสร้างโปรเจกต์

```
orange-calculator-app/
├── app/                    # Next.js frontend
│   ├── page.tsx           # หน้าแรก
│   ├── prices/            # ราคาจากตลาด (ใหม่)
│   ├── specs/             # ข้อมูลทางเทคนิค
│   ├── oranges/           # รายการส้ม
│   └── documentation/     # เอกสาร
├── components/            # React components
├── lib/                   # Utilities และ data
└── ...

orange-scraper-backend/    # Python FastAPI backend
├── main.py               # FastAPI app
├── scraper.py            # Scraping logic
├── requirements.txt      # Python dependencies
└── README.md             # Backend documentation
```

## การติดตั้งและรัน

### 1. Frontend (Next.js)

```bash
cd orange-calculator-app
pnpm install
pnpm dev
```

Frontend จะรันที่: http://localhost:3000

### 2. Backend (Python FastAPI)

```bash
cd ../orange-scraper-backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

Backend จะรันที่: http://localhost:8000

## ฟีเจอร์

### Frontend
- 📱 **Android Emulator**: จำลองหน้าจอแอปมือถือ
- 🧮 **คำนวณราคา**: คำนวณราคาจากน้ำหนัก
- 📊 **ข้อมูลทางเทคนิค**: ตารางมิติและปริมาตรส้ม
- 🆕 **ราคาจากตลาด**: ข้อมูลราคาจริงจาก talaadthai.com

### Backend
- 🕷️ **Web Scraping**: Scrape ราคาส้มจาก talaadthai.com
- 🚀 **FastAPI**: REST API ที่รวดเร็ว
- 🔄 **CORS**: รองรับการเรียกจาก React
- 🛡️ **Error Handling**: จัดการข้อผิดพลาดต่างๆ

## API Endpoints

### GET `/api/oranges`
```json
{
  "success": true,
  "data": [
    {
      "name": "ส้มสายน้ำผึ้ง",
      "grade": "A",
      "low": 40,
      "high": 50,
      "average": 45,
      "unit": "บาท/กก."
    }
  ],
  "count": 3,
  "source": "talaadthai.com"
}
```

## การใช้งาน

1. รัน backend และ frontend พร้อมกัน
2. เข้าถึง http://localhost:3000
3. คลิก "ราคาจากตลาด 🆕" เพื่อดูราคาจริง
4. ใช้ปุ่ม "รีเฟรชข้อมูล" เพื่ออัปเดตราคา

## การปรับแต่ง Scraper

หากโครงสร้างเว็บไซต์เปลี่ยน ให้แก้ไข `scraper.py`:

```python
def _extract_orange_data(self, soup: BeautifulSoup) -> List[Dict]:
    # ปรับ selector ให้ตรงกับโครงสร้างใหม่
    # ...
```

## หมายเหตุ

- Scraper ถูกออกแบบเพื่อการศึกษาเท่านั้น
- กรุณาปฏิบัติตาม terms of service ของเว็บไซต์
- หาก scrape ไม่ได้ จะแสดงข้อมูล fallback