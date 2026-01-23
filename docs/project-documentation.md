# เอกสารออกแบบระบบแอปพลิเคชันจัดการข้อมูลผลส้ม
## Orange Information & Price Calculator Application

---

## 1. ความต้องการทั้งหมด (Requirements)

### 1.1 อธิบายความต้องการ

ระบบแอปพลิเคชันจัดการข้อมูลผลส้มและคำนวณราคา เป็นแอปพลิเคชันบนระบบ Android ที่พัฒนาขึ้นเพื่อช่วยในการ:

1. **จัดเก็บและแสดงข้อมูลผลส้ม** - แสดงข้อมูลรายละเอียดของผลส้มแต่ละชนิด รวมถึงคุณสมบัติพิเศษและประโยชน์
2. **จัดการข้อมูลการวัด** - บันทึกและแสดงข้อมูลมิติของผลส้มแต่ละชนิด ประกอบด้วย ความสูง รัศมี และเส้นผ่านศูนย์กลาง
3. **คำนวณราคา** - ช่วยให้ลูกค้าสามารถเลือกชนิดผลส้มและกรอกน้ำหนักเพื่อคำนวณราคาที่ต้องจ่าย

**กลุ่มเป้าหมาย:**
- เจ้าของร้านขายผลไม้ที่ต้องการคำนวณราคาอย่างรวดเร็ว
- ลูกค้าที่ต้องการทราบราคาก่อนซื้อ
- ผู้จัดการคลังสินค้าที่ต้องการจัดเก็บข้อมูลผลส้ม

**ชนิดผลส้มที่รองรับ:**
1. ส้มสายน้ำผึ้ง (Sweet Orange) - ราคา 45 บาท/กิโลกรัม
2. ส้มเขียวหวาน (Green Sweet Orange) - ราคา 35 บาท/กิโลกรัม
3. ส้มแมนดาริน (Mandarin Orange) - ราคา 55 บาท/กิโลกรัม

### 1.2 วิเคราะห์ความต้องการเป็นฟังก์ชัน

#### ฟังก์ชันหลัก (Main Functions):

1. **ฟังก์ชันแสดงข้อมูลผลส้ม (Display Orange Information)**
   - แสดงรายการผลส้มทั้ง 3 ชนิด
   - แสดงรายละเอียดแต่ละชนิด (ชื่อ, คำอธิบาย, คุณสมบัติ)
   - แสดงราคาต่อกิโลกรัมของแต่ละชนิด

2. **ฟังก์ชันจัดการข้อมูลการวัด (Measurement Data Management)**
   - เลือกชนิดผลส้มเพื่อดูข้อมูล
   - แสดงข้อมูลมิติ: ความสูง (Height), รัศมี (Radius), เส้นผ่านศูนย์กลาง (Diameter)
   - สลับการแสดงผลระหว่างชนิดผลส้มต่างๆ

3. **ฟังก์ชันคำนวณราคา (Price Calculator)**
   - เลือกชนิดผลส้ม
   - กรอกน้ำหนัก (กิโลกรัม)
   - คำนวณราคารวม = น้ำหนัก × ราคาต่อกิโลกรัม
   - แสดงผลราคาที่คำนวณได้

4. **ฟังก์ชันนำทาง (Navigation)**
   - นำทางระหว่างหน้าจอต่างๆ
   - แสดงสถานะหน้าจอปัจจุบัน

#### สิ่งที่เกี่ยวข้องในรายวิชา:

**1. การออกแบบ UI/UX:**
- Android Activity Design
- Material Design Components
- User Interface Navigation
- Responsive Layout

**2. การจัดการข้อมูล:**
- Data Structure (TypeScript/JavaScript Objects)
- State Management (React Hooks - useState)
- Data Persistence (Database)

**3. การพัฒนาแอปพลิเคชัน:**
- React Component Architecture
- Event Handling
- Form Validation
- Dynamic Content Rendering

**4. ฐานข้อมูล:**
- Database Design
- Data Modeling
- Query Operations (CRUD)

---

## 2. ออกแบบแอป (Application Design)

### 2.1 ไดอะแกรม (Diagrams)

#### 2.1.1 Use Case Diagram

```mermaid
graph TB
    User((ผู้ใช้งาน<br/>User))
    
    subgraph "Orange Information System"
        UC1[ดูข้อมูลผลส้ม<br/>View Orange Info]
        UC2[ดูข้อมูลการวัด<br/>View Measurements]
        UC3[คำนวณราคา<br/>Calculate Price]
        UC4[เลือกชนิดผลส้ม<br/>Select Orange Type]
        UC5[กรอกน้ำหนัก<br/>Enter Weight]
    end
    
    User --> UC1
    User --> UC2
    User --> UC3
    
    UC2 --> UC4
    UC3 --> UC4
    UC3 --> UC5
```

**คำอธิบาย Use Case:**
- **ผู้ใช้งาน** สามารถดูข้อมูลผลส้ม, ดูข้อมูลการวัด, และคำนวณราคา
- การดูข้อมูลการวัดและคำนวณราคา ต้องเลือกชนิดผลส้มก่อน
- การคำนวณราคาต้องกรอกน้ำหนักด้วย

#### 2.1.2 Class Diagram

```mermaid
classDiagram
    class OrangeType {
        +string id
        +string name
        +string englishName
        +string description
        +string color
        +number pricePerKg
        +string features
        +string benefits
        +getMeasurements()
        +calculatePrice(weight)
    }
    
    class Measurements {
        +number height
        +number radius
        +number diameter
        +string unit
        +getFormattedData()
    }
    
    class PriceCalculator {
        +OrangeType selectedOrange
        +number weight
        +number totalPrice
        +selectOrange(orangeType)
        +setWeight(weight)
        +calculateTotal()
        +getFormattedPrice()
    }
    
    class NavigationController {
        +string currentScreen
        +navigateToHome()
        +navigateToData()
        +navigateToCalculator()
    }
    
    class UIComponent {
        +string screenName
        +render()
        +handleUserInput()
    }
    
    OrangeType "1" --> "1" Measurements : has
    PriceCalculator "1" --> "1" OrangeType : uses
    NavigationController "1" --> "*" UIComponent : controls
    UIComponent "1" --> "*" OrangeType : displays
```

**คำอธิบาย Class:**
- **OrangeType**: เก็บข้อมูลผลส้มแต่ละชนิด
- **Measurements**: เก็บข้อมูลมิติการวัด
- **PriceCalculator**: จัดการการคำนวณราคา
- **NavigationController**: ควบคุมการนำทาง
- **UIComponent**: ส่วนประกอบ UI ต่างๆ

#### 2.1.3 Activity Diagram - การคำนวณราคา

```mermaid
graph TD
    Start([เริ่มต้น]) --> OpenCalc[เปิดหน้าคำนวณราคา]
    OpenCalc --> SelectType{เลือกชนิดผลส้ม}
    
    SelectType -->|ส้มสายน้ำผึ้ง| SetPrice1[กำหนดราคา 45 บาท/กก.]
    SelectType -->|ส้มเขียวหวาน| SetPrice2[กำหนดราคา 35 บาท/กก.]
    SelectType -->|ส้มแมนดาริน| SetPrice3[กำหนดราคา 55 บาท/กก.]
    
    SetPrice1 --> EnterWeight[กรอกน้ำหนัก]
    SetPrice2 --> EnterWeight
    SetPrice3 --> EnterWeight
    
    EnterWeight --> Validate{ตรวจสอบ<br/>น้ำหนัก}
    Validate -->|ไม่ถูกต้อง| ShowError[แสดงข้อผิดพลาด]
    ShowError --> EnterWeight
    
    Validate -->|ถูกต้อง| Calculate[คำนวณราคา<br/>ราคารวม = น้ำหนัก × ราคา/กก.]
    Calculate --> DisplayResult[แสดงผลราคา]
    DisplayResult --> End([สิ้นสุด])
```

#### 2.1.4 Sequence Diagram - การคำนวณราคา

```mermaid
sequenceDiagram
    participant U as ผู้ใช้
    participant UI as Calculator Screen
    participant PC as PriceCalculator
    participant OT as OrangeType
    
    U->>UI: เปิดหน้าคำนวณราคา
    UI->>PC: สร้าง Instance
    
    U->>UI: เลือกชนิดผลส้ม
    UI->>PC: selectOrange(orangeType)
    PC->>OT: ดึงข้อมูลผลส้ม
    OT-->>PC: ส่งคืนข้อมูล (ราคา/กก.)
    PC-->>UI: อัพเดท UI
    UI-->>U: แสดงชนิดที่เลือก
    
    U->>UI: กรอกน้ำหนัก (เช่น 2.5 กก.)
    UI->>PC: setWeight(2.5)
    PC->>PC: ตรวจสอบความถูกต้อง
    
    alt น้ำหนักถูกต้อง
        PC->>PC: calculateTotal()
        PC->>OT: getPrice()
        OT-->>PC: ราคา/กก.
        PC->>PC: totalPrice = weight × price
        PC-->>UI: ส่งคืนราคารวม
        UI-->>U: แสดงผลราคา
    else น้ำหนักไม่ถูกต้อง
        PC-->>UI: ส่งคืน Error
        UI-->>U: แสดงข้อความผิดพลาด
    end
```

#### 2.1.5 State Diagram - สถานะของแอปพลิเคชัน

```mermaid
stateDiagram-v2
    [*] --> HomeScreen: เปิดแอป
    
    HomeScreen --> DataScreen: กดดูข้อมูลการวัด
    HomeScreen --> CalculatorScreen: กดคำนวณราคา
    
    DataScreen --> HomeScreen: กดกลับ
    DataScreen --> DataScreen: เลือกชนิดผลส้มอื่น
    
    CalculatorScreen --> HomeScreen: กดกลับ
    CalculatorScreen --> SelectingOrange: เลือกชนิดผลส้ม
    
    SelectingOrange --> EnteringWeight: เลือกแล้ว
    EnteringWeight --> Calculating: กรอกน้ำหนัก
    Calculating --> ShowingResult: คำนวณเสร็จ
    ShowingResult --> EnteringWeight: กรอกน้ำหนักใหม่
    ShowingResult --> SelectingOrange: เลือกชนิดใหม่
    ShowingResult --> CalculatorScreen: รีเซ็ต
    
    HomeScreen --> [*]: ปิดแอป
```

### 2.2 ออกแบบหน้าจอ (Screen Design)

#### หน้าจอที่ 1: Home Screen (หน้าแสดงข้อมูลผลส้ม)

**วัตถุประสงค์:** แสดงข้อมูลรายละเอียดของผลส้มทั้ง 3 ชนิด

**องค์ประกอบ:**
- Header: ชื่อแอป "Orange Info"
- Card สำหรับแต่ละชนิดผลส้ม (3 cards)
  - รูปภาพผลส้ม
  - ชื่อภาษาไทยและอังกฤษ
  - คำอธิบาย
  - ราคาต่อกิโลกรัม
  - คุณสมบัติและประโยชน์
- Navigation Bar ด้านล่าง

**สี:**
- Background: ไล่เฉดสีส้ม
- Cards: พื้นขาวโปร่งแสง
- Text: สีเข้มอ่านง่าย

#### หน้าจอที่ 2: Data Screen (หน้าข้อมูลการวัด)

**วัตถุประสงค์:** แสดงข้อมูลมิติของผลส้มแต่ละชนิด

**องค์ประกอบ:**
- Header: "ข้อมูลการวัด"
- Selector สำหรับเลือกชนิดผลส้ม (Dropdown/Tabs)
- รูปภาพผลส้มชนิดที่เลือก
- ตารางข้อมูลการวัด:
  - ความสูง (Height)
  - รัศมี (Radius)
  - เส้นผ่านศูนย์กลาง (Diameter)
- หน่วยการวัด (เซนติเมตร)
- Navigation Bar

**การโต้ตอบ:**
- เลือกชนิดผลส้ม → ข้อมูลเปลี่ยนแปลงตามชนิดที่เลือก

#### หน้าจอที่ 3: Calculator Screen (หน้าคำนวณราคา)

**วัตถุประสงค์:** คำนวณราคาจากน้ำหนักที่กรอก

**องค์ประกอบ:**
- Header: "คำนวณราคา"
- Selector สำหรับเลือกชนิดผลส้ม
- แสดงราคาต่อกิโลกรัมของชนิดที่เลือก
- Input field สำหรับกรอกน้ำหนัก (กิโลกรัม)
- ปุ่ม "คำนวณ"
- แสดงผลราคารวม (ขนาดตัวอักษรใหญ่, เด่นชัด)
- Navigation Bar

**การโต้ตอบ:**
1. เลือกชนิดผลส้ม → แสดงราคา/กก.
2. กรอกน้ำหนัก → เปิดใช้งานปุ่มคำนวณ
3. กดคำนวณ → แสดงราคารวม
4. Validation: น้ำหนักต้อง > 0

### 2.3 อธิบายความสัมพันธ์ของหน้าจอกับ Design

#### ความสัมพันธ์กับ Use Case Diagram:
- **Home Screen** → UC1 (ดูข้อมูลผลส้ม)
- **Data Screen** → UC2 (ดูข้อมูลการวัด) และ UC4 (เลือกชนิดผลส้ม)
- **Calculator Screen** → UC3 (คำนวณราคา), UC4 (เลือกชนิดผลส้ม), UC5 (กรอกน้ำหนัก)

#### ความสัมพันธ์กับ Class Diagram:
- **Home Screen** ใช้ Class `OrangeType` เพื่อแสดงข้อมูลผลส้มทั้งหมด
- **Data Screen** ใช้ Class `OrangeType` และ `Measurements` เพื่อแสดงข้อมูลมิติ
- **Calculator Screen** ใช้ Class `PriceCalculator` และ `OrangeType` ในการคำนวณ
- **Navigation Bar** ใช้ Class `NavigationController` ในการสลับหน้าจอ

#### ความสัมพันธ์กับ Activity Diagram:
- Activity Diagram แสดงขั้นตอนการทำงานของ **Calculator Screen**
- ผู้ใช้ต้องเลือกชนิดผลส้มก่อน → กรอกน้ำหนัก → คำนวณ → แสดงผล
- มีการ Validation ข้อมูล (น้ำหนักต้องถูกต้อง)

#### ความสัมพันธ์กับ Sequence Diagram:
- Sequence Diagram แสดงการสื่อสารระหว่าง UI Components และ Logic Classes
- แสดงลำดับการทำงานเมื่อผู้ใช้ใช้งาน Calculator Screen
- แสดง Error Handling เมื่อข้อมูลไม่ถูกต้อง

#### ความสัมพันธ์กับ State Diagram:
- State Diagram แสดงสถานะต่างๆ ของแอปพลิเคชัน
- แต่ละหน้าจอคือ State หนึ่ง
- แสดง Transition ระหว่างหน้าจอผ่าน Navigation
- Calculator Screen มี Sub-states (Selecting, Entering, Calculating, Showing)

---

## 3. ออกแบบฐานข้อมูล (Database Design)

### 3.1 โครงสร้างฐานข้อมูล

#### ตารางที่ 1: orange_types (ข้อมูลชนิดผลส้ม)

| Field Name | Data Type | Constraints | Description |
|------------|-----------|-------------|-------------|
| id | VARCHAR(50) | PRIMARY KEY | รหัสชนิดผลส้ม (เช่น "honey", "green", "mandarin") |
| name | VARCHAR(100) | NOT NULL | ชื่อภาษาไทย |
| english_name | VARCHAR(100) | NOT NULL | ชื่อภาษาอังกฤษ |
| description | TEXT | | คำอธิบาย |
| color | VARCHAR(50) | | สีของผลส้ม (hex code) |
| price_per_kg | DECIMAL(10,2) | NOT NULL | ราคาต่อกิโลกรัม |
| features | TEXT | | คุณสมบัติพิเศษ |
| benefits | TEXT | | ประโยชน์ |
| image_url | VARCHAR(255) | | URL รูปภาพ |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | วันที่สร้างข้อมูล |
| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | วันที่แก้ไขล่าสุด |

**ตัวอย่างข้อมูล:**
```sql
INSERT INTO orange_types VALUES
('honey', 'ส้มสายน้ำผึ้ง', 'Sweet Orange', 'หวานฉ่ำ น้ำหนักดี', '#FF8C00', 45.00, 
 'รสชาติหวานฉ่ำ, เนื้อเยื่อแน่น', 'อุดมไปด้วยวิตามินซี', '/images/honey-orange.jpg',
 NOW(), NOW());
```

#### ตารางที่ 2: orange_measurements (ข้อมูลการวัด)

| Field Name | Data Type | Constraints | Description |
|------------|-----------|-------------|-------------|
| measurement_id | INT | PRIMARY KEY AUTO_INCREMENT | รหัสการวัด |
| orange_type_id | VARCHAR(50) | FOREIGN KEY → orange_types(id) | รหัสชนิดผลส้ม |
| height | DECIMAL(5,2) | NOT NULL | ความสูง (cm) |
| radius | DECIMAL(5,2) | NOT NULL | รัศมี (cm) |
| diameter | DECIMAL(5,2) | NOT NULL | เส้นผ่านศูนย์กลาง (cm) |
| unit | VARCHAR(20) | DEFAULT 'cm' | หน่วยการวัด |
| measured_date | DATE | | วันที่วัด |
| notes | TEXT | | หมายเหตุ |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | วันที่บันทึก |

**ตัวอย่างข้อมูล:**
```sql
INSERT INTO orange_measurements (orange_type_id, height, radius, diameter, measured_date) VALUES
('honey', 7.50, 3.75, 7.50, '2024-01-15'),
('green', 6.20, 3.10, 6.20, '2024-01-15'),
('mandarin', 5.80, 2.90, 5.80, '2024-01-15');
```

#### ตารางที่ 3: price_calculations (ประวัติการคำนวณราคา) - Optional

| Field Name | Data Type | Constraints | Description |
|------------|-----------|-------------|-------------|
| calculation_id | INT | PRIMARY KEY AUTO_INCREMENT | รหัสการคำนวณ |
| orange_type_id | VARCHAR(50) | FOREIGN KEY → orange_types(id) | รหัสชนิดผลส้ม |
| weight_kg | DECIMAL(10,3) | NOT NULL | น้ำหนัก (กิโลกรัม) |
| price_per_kg | DECIMAL(10,2) | NOT NULL | ราคาต่อกิโลกรัม ณ ขณะนั้น |
| total_price | DECIMAL(10,2) | NOT NULL | ราคารวม |
| calculated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | วันที่คำนวณ |

**วัตถุประสงค์:** เก็บประวัติการคำนวณเพื่อการวิเคราะห์และรายงาน

### 3.2 ความสัมพันธ์ระหว่างตาราง (Entity Relationship)

```mermaid
erDiagram
    orange_types ||--o{ orange_measurements : has
    orange_types ||--o{ price_calculations : used_in
    
    orange_types {
        varchar id PK
        varchar name
        varchar english_name
        text description
        decimal price_per_kg
        varchar color
        text features
        text benefits
    }
    
    orange_measurements {
        int measurement_id PK
        varchar orange_type_id FK
        decimal height
        decimal radius
        decimal diameter
        varchar unit
        date measured_date
    }
    
    price_calculations {
        int calculation_id PK
        varchar orange_type_id FK
        decimal weight_kg
        decimal price_per_kg
        decimal total_price
        timestamp calculated_at
    }
```

**ความสัมพันธ์:**
- **1:N** ระหว่าง `orange_types` กับ `orange_measurements` - ผลส้ม 1 ชนิดมีหลายครั้งของการวัด
- **1:N** ระหว่าง `orange_types` กับ `price_calculations` - ผลส้ม 1 ชนิดมีหลายครั้งของการคำนวณ

### 3.3 อธิบายความสัมพันธ์กับหน้าจอและ Design

#### ความสัมพันธ์กับหน้าจอ:

**1. Home Screen ↔ orange_types table**
- **Query:** `SELECT * FROM orange_types`
- แสดงข้อมูลทั้งหมดจากตาราง orange_types
- แสดง: name, english_name, description, price_per_kg, features, benefits
- ไม่มีการแก้ไขข้อมูล (Read-only)

**2. Data Screen ↔ orange_types + orange_measurements tables**
- **Query:** 
  ```sql
  SELECT m.*, o.name, o.english_name 
  FROM orange_measurements m
  JOIN orange_types o ON m.orange_type_id = o.id
  WHERE m.orange_type_id = ?
  ```
- เมื่อเลือกชนิดผลส้ม → ดึงข้อมูลจาก JOIN ระหว่าง 2 ตาราง
- แสดง: height, radius, diameter, unit
- สามารถเพิ่มข้อมูลการวัดใหม่ได้ (INSERT)

**3. Calculator Screen ↔ orange_types + price_calculations tables**
- **Query สำหรับดึงราคา:** 
  ```sql
  SELECT id, name, price_per_kg 
  FROM orange_types
  ```
- **Insert การคำนวณ:**
  ```sql
  INSERT INTO price_calculations 
  (orange_type_id, weight_kg, price_per_kg, total_price)
  VALUES (?, ?, ?, ?)
  ```
- เมื่อเลือกชนิด → ดึง price_per_kg
- เมื่อคำนวณเสร็จ → บันทึกลง price_calculations (ถ้าต้องการเก็บประวัติ)

#### ความสัมพันธ์กับ Class Diagram:

**OrangeType Class ↔ orange_types table**
- Properties ของ Class สอดคล้องกับ Columns ในตาราง
- Method `getMeasurements()` → Query จาก orange_measurements
- Method `calculatePrice(weight)` → คำนวณและอาจบันทึกลง price_calculations

**Measurements Class ↔ orange_measurements table**
- Properties (height, radius, diameter) = Columns
- Method `getFormattedData()` → ดึงข้อมูลจากฐานข้อมูลและจัดรูปแบบ

**PriceCalculator Class ↔ price_calculations table**
- Method `calculateTotal()` → คำนวณและบันทึก
- Properties เก็บข้อมูลชั่วคราวก่อน Insert

#### ความสัมพันธ์กับ Use Cases:

- **UC1 (ดูข้อมูลผลส้ม)** → SELECT จาก orange_types
- **UC2 (ดูข้อมูลการวัด)** → SELECT จาก orange_measurements JOIN orange_types
- **UC3 (คำนวณราคา)** → SELECT price จาก orange_types, INSERT ลง price_calculations

### 3.4 SQL Scripts สำหรับสร้างตาราง

```sql
-- สร้างตารางชนิดผลส้ม
CREATE TABLE orange_types (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    english_name VARCHAR(100) NOT NULL,
    description TEXT,
    color VARCHAR(50),
    price_per_kg DECIMAL(10,2) NOT NULL,
    features TEXT,
    benefits TEXT,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- สร้างตารางข้อมูลการวัด
CREATE TABLE orange_measurements (
    measurement_id INT PRIMARY KEY AUTO_INCREMENT,
    orange_type_id VARCHAR(50) NOT NULL,
    height DECIMAL(5,2) NOT NULL,
    radius DECIMAL(5,2) NOT NULL,
    diameter DECIMAL(5,2) NOT NULL,
    unit VARCHAR(20) DEFAULT 'cm',
    measured_date DATE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (orange_type_id) REFERENCES orange_types(id) ON DELETE CASCADE
);

-- สร้างตารางประวัติการคำนวณ
CREATE TABLE price_calculations (
    calculation_id INT PRIMARY KEY AUTO_INCREMENT,
    orange_type_id VARCHAR(50) NOT NULL,
    weight_kg DECIMAL(10,3) NOT NULL,
    price_per_kg DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    calculated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (orange_type_id) REFERENCES orange_types(id) ON DELETE CASCADE
);

-- สร้าง Index เพื่อเพิ่มประสิทธิภาพ
CREATE INDEX idx_measurements_orange ON orange_measurements(orange_type_id);
CREATE INDEX idx_calculations_orange ON price_calculations(orange_type_id);
CREATE INDEX idx_calculations_date ON price_calculations(calculated_at);
```

---

## สรุป

เอกสารนี้ครอบคลุมการออกแบบระบบแอปพลิเคชันจัดการข้อมูลผลส้มและคำนวณราคาอย่างครบถ้วน ประกอบด้วย:

1. **ความต้องการและฟังก์ชัน** - อธิบายวัตถุประสงค์และความสามารถของระบบ
2. **Design Diagrams** - Use Case, Class, Activity, Sequence, และ State Diagrams
3. **การออกแบบหน้าจอ** - ทั้ง 3 หน้าจอพร้อมอธิบายความสัมพันธ์
4. **ฐานข้อมูล** - 3 ตารางที่สัมพันธ์กันพร้อม SQL Scripts

ระบบนี้พร้อมสำหรับการพัฒนาจริงและสามารถขยายความสามารถเพิ่มเติมได้ในอนาคต
