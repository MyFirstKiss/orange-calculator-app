export interface OrangeType {
  id: string
  name: string
  pricePerKg: number
  height: string
  radius: string
  diameter: string
  color: string
  description: string
}

export const orangeTypes: OrangeType[] = [
  {
    id: "tangerine",
    name: "ส้มสายน้ำผึ้ง",
    pricePerKg: 45,
    height: "7.5",
    radius: "3.8",
    diameter: "7.6",
    color: "#fb923c",
    description: "รสชาติหวานฉ่ำ เนื้อนุ่ม น้ำมาก",
  },
  {
    id: "green-sweet",
    name: "ส้มเขียวหวาน",
    pricePerKg: 35,
    height: "8.2",
    radius: "4.1",
    diameter: "8.2",
    color: "#4ade80",
    description: "หวานกรอบ สดชื่น ไม่เปรี้ยว",
  },
  {
    id: "mandarin",
    name: "ส้มแมนดาริน",
    pricePerKg: 55,
    height: "6.8",
    radius: "3.5",
    diameter: "7.0",
    color: "#fbbf24",
    description: "หวานหอม ปอกง่าย เนื้อละเอียด",
  },
]
