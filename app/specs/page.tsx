import React from 'react'
import { orangeTypes } from '../../lib/orange-data'
import { cn, calculateVolume } from '../../lib/utils'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table'

export default function Page() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold mb-6">ข้อมูลทางเทคนิคของส้ม</h1>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[200px]">ชื่อ</TableHead>
              <TableHead>ราคา/กก. (฿)</TableHead>
              <TableHead>ความสูง (ซม.)</TableHead>
              <TableHead>รัศมี (ซม.)</TableHead>
              <TableHead>เส้นผ่านศูนย์กลาง (ซม.)</TableHead>
              <TableHead>ปริมาตรโดยประมาณ (ซม³)</TableHead>
              <TableHead>สี</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orangeTypes.map((orange) => (
              <TableRow key={orange.id}>
                <TableCell className="font-medium">{orange.name}</TableCell>
                <TableCell>{orange.pricePerKg}</TableCell>
                <TableCell>{orange.height}</TableCell>
                <TableCell>{orange.radius}</TableCell>
                <TableCell>{orange.diameter}</TableCell>
                <TableCell>{calculateVolume(parseFloat(orange.radius)).toFixed(2)}</TableCell>
                <TableCell>
                  <div className={cn('w-8 h-8 rounded-full bg-gradient-to-r', orange.color)} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <p className="mt-4 text-sm text-gray-600">
        * ปริมาตรคำนวณโดยสมมติเป็นทรงกลม โดยใช้รัศมีที่กำหนด
      </p>
    </main>
  )
}