// ข้อมูลเริ่มต้น (งานตามแผน + paper 6 เรื่อง) ใช้เฉพาะตอนเปิดหน้าเว็บนอก claude.ai
window.SEED = {
 "tasks": {
  "r01": {
   "due": "2026-12-20",
   "group": "A อ่าน paper",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "อ่านเต็ม ScriptIOC-Bench แล้วจดตามแม่แบบ (ปัญหา/วิธี/ข้อมูล/ตัวชี้วัด/ผล/ข้อจำกัด)"
  },
  "r02": {
   "due": "2026-12-21",
   "group": "A อ่าน paper",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "อ่านเต็ม IoC Recovery (2605.06910)"
  },
  "r03": {
   "due": "2026-12-22",
   "group": "A อ่าน paper",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "อ่านเต็ม Cisco Obfuscation SLM (2408.02637)"
  },
  "r04": {
   "due": "2026-12-23",
   "group": "A อ่าน paper",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "PowerPeeler: อ่านส่วนที่ค้าง (footnote 4, 6.2, 6.4, 5.5, 5.7, time limit)"
  },
  "r05": {
   "due": "2026-12-24",
   "group": "A อ่าน paper",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "อ่านผ่าน Emotet Deobfuscation + PowerDrive"
  },
  "r06": {
   "due": "2027-01-08",
   "group": "A อ่าน paper",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "หา paper เพิ่มที่เกี่ยวกับ Bash / การจำแนกชนิดการพราง"
  },
  "r07": {
   "due": "2026-12-25",
   "group": "B กำหนดปัญหา",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "ร่าง layer taxonomy v1 (ชนิดการพราง: base64, hex, rev, gzip, string-split ฯลฯ)"
  },
  "r08": {
   "due": "2026-12-30",
   "group": "B กำหนดปัญหา",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "นิยาม IOC ที่จะกู้ (URL, IP, port) และเกณฑ์ “กู้ถูกต้อง”"
  },
  "r09": {
   "due": "2027-01-06",
   "group": "B กำหนดปัญหา",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "คำถามวิจัย + เกณฑ์ความสำเร็จเป็นตัวเลข + ขอบเขต (ไม่รันคำสั่งอันตราย, เฉพาะ Bash)"
  },
  "r10": {
   "due": "2026-12-25",
   "group": "C dataset",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "เช็กการเข้าถึง dataset จริง (MalwareBazaar มี Bash เท่าไร, corpus ของ Mandiant, D-Script ต้องอีเมลขอ) + license"
  },
  "r11": {
   "due": "2027-01-08",
   "group": "C dataset",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "ตัวสร้างข้อมูลสังเคราะห์ต้นแบบ (Bash ปกติ + ฝัง IOC + พราง 1–4 ชั้น)"
  },
  "r12": {
   "due": "2027-01-08",
   "group": "C dataset",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "เก็บตัวอย่างจริงชุดเล็ก + ติด label ด้วยมือ (ทำใน VM แยก ไม่รัน)"
  },
  "r13": {
   "due": "2027-01-30",
   "group": "C dataset",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "เอกสาร dataset (ที่มา, label schema, จำนวน, license)"
  },
  "r14": {
   "due": "2027-02-12",
   "group": "C dataset",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "dataset เต็ม + แบ่ง train/val/test (test มีเทคนิคที่ train ไม่เคยเห็น)"
  },
  "r15": {
   "due": "2027-02-12",
   "group": "D baselines",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "baseline: rule-based decoder (แนว PowerDrive)"
  },
  "r16": {
   "due": "2027-02-12",
   "group": "D baselines",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "baseline: LLM รอบเดียว (แนว ScriptIOC-Bench)"
  },
  "r17": {
   "due": "2027-02-19",
   "group": "D baselines",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "ML classifier จำแนกชั้น (ตัวหลักของงาน)"
  },
  "r18": {
   "due": "2027-02-26",
   "group": "E เครื่องมือ",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "เครื่องมือต้นแบบ: จำแนก → ถอดโดยไม่รัน → วนซ้ำ → ดึง IOC → log พร้อมแฮช"
  },
  "r19": {
   "due": "2027-01-12",
   "group": "F ประเมินผล",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "วาด Proposed Framework (แผนภาพ)"
  },
  "r20": {
   "due": "2027-01-13",
   "group": "F ประเมินผล",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "แผนประเมินผลเบื้องต้น (F1 ต่อชนิดชั้น, อัตราสำเร็จทั้งสาย, IOC precision/recall)"
  },
  "r21": {
   "due": "2027-03-01",
   "group": "F ประเมินผล",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "ประเมินผลเต็ม: เทียบ ML vs rule-based vs LLM, ablation ตามความลึกของชั้น"
  },
  "t01": {
   "due": "2026-12-18",
   "group": "ส่งงานรายสัปดาห์",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "ส่ง Comparison Table ฉบับที่ 1 (4–6 งาน)"
  },
  "t02": {
   "due": "2026-12-25",
   "group": "ส่งงานรายสัปดาห์",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "สไลด์ 5 หน้า นำเสนอรอบที่ 1"
  },
  "t03": {
   "due": "2026-12-25",
   "group": "ส่งงานรายสัปดาห์",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "รายงานความก้าวหน้า ฉบับที่ 1 (1–2 หน้า)"
  },
  "t04": {
   "due": "2027-01-08",
   "group": "ส่งงานรายสัปดาห์",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "บทคัดย่อขยาย 1 หน้า + คำถามวิจัย"
  },
  "t05": {
   "due": "2027-01-15",
   "group": "ส่งงานรายสัปดาห์",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "สอบกลางภาค: สไลด์ 15 นาที + Comparison Table ฉบับที่ 2"
  },
  "t06": {
   "due": "2027-01-22",
   "group": "ส่งงานรายสัปดาห์",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "โครงร่างข้อเสนอโครงงาน (+แผนจริยธรรมถ้าเกี่ยวข้อง)"
  },
  "t07": {
   "due": "2027-01-29",
   "group": "ส่งงานรายสัปดาห์",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "เอกสารข้อกำหนดความต้องการ (1–2 หน้า) + use case diagram"
  },
  "t08": {
   "due": "2027-02-05",
   "group": "ส่งงานรายสัปดาห์",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "ER diagram + data dictionary หรือ state diagram"
  },
  "t09": {
   "due": "2027-02-12",
   "group": "ส่งงานรายสัปดาห์",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "สถาปัตยกรรม + ร่าง API + รายงานความก้าวหน้า ฉบับที่ 2"
  },
  "t10": {
   "due": "2027-02-19",
   "group": "ส่งงานรายสัปดาห์",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "แผนทดสอบระบบ + กรณีทดสอบ"
  },
  "t11": {
   "due": "2027-02-26",
   "group": "ส่งงานรายสัปดาห์",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "repo + ทะเบียนความเสี่ยง + ทดสอบอัตโนมัติเบื้องต้น"
  },
  "t12": {
   "due": "2027-03-05",
   "group": "ส่งงานรายสัปดาห์",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "แบบจำลองหน้าจอ 5–8 จอ + สคริปต์ทดสอบการยอมรับ"
  },
  "t13": {
   "due": "2027-03-12",
   "group": "ส่งงานรายสัปดาห์",
   "link": "",
   "owner": "—",
   "reviewed": false,
   "reviewer": "—",
   "status": "ยังไม่ทำ",
   "title": "ส่งฉบับสมบูรณ์ + นำเสนอปลายภาค 20 นาที"
  }
 },
 "papers": {
  "p1": {
   "dataset": "สคริปต์จริง 634 ตัวอย่าง",
   "lang": "ไม่ระบุ (ไม่มี Bash)",
   "limit": "ไม่มี Bash; ไม่จำแนกชนิดการพราง",
   "method": "วัด LLM ดึง IOC เทียบกฎ",
   "ord": 1,
   "read": "ยังไม่อ่าน",
   "ref": "2609.06149",
   "result": "",
   "title": "ScriptIOC-Bench"
  },
  "p2": {
   "dataset": "ยังไม่ได้ตรวจ",
   "lang": "JavaScript",
   "limit": "เฉพาะ JS; ไม่มีกฎเทียบ; ไม่แยกชั้น",
   "method": "วัด LLM กู้ IoC เมื่อพรางและเข้ารหัสซ้อนชั้น",
   "ord": 2,
   "read": "ยังไม่อ่าน",
   "ref": "2605.06910",
   "result": "",
   "title": "IoC Recovery"
  },
  "p3": {
   "dataset": "ยังไม่ได้ตรวจ",
   "lang": "PowerShell",
   "limit": "เฉพาะ PowerShell และเฉพาะ URL",
   "method": "ทดสอบ GPT-4 ถอด PowerShell",
   "ord": 3,
   "read": "ยังไม่อ่าน",
   "ref": "2404.19715",
   "result": "GPT-4 ได้ URL ถูก 69.56%",
   "title": "Emotet Deobfuscation"
  },
  "p4": {
   "dataset": "ชุด PA (PaloAlto) + VT (VirusTotal) ตามตาราง dataset เบื้องต้น ต้องเช็กการเข้าถึง",
   "lang": "PowerShell",
   "limit": "เฉพาะ PowerShell; กฎรับมือแบบใหม่ยาก",
   "method": "ถอดหลายชั้นแบบวนซ้ำด้วยกฎและรันสคริปต์",
   "ord": 4,
   "read": "ยังไม่อ่าน",
   "ref": "1904.10270",
   "result": "",
   "title": "PowerDrive"
  },
  "p5": {
   "dataset": "command-line telemetry ของ Cisco (น่าจะเป็นข้อมูลส่วนตัว ยังไม่ได้ตรวจ)",
   "lang": "command line (ยังไม่ระบุภาษา)",
   "limit": "ตรวจพราง/ไม่พราง ไม่ถอดหรือแยกชั้น",
   "method": "โมเดลภาษาขนาดเล็กตรวจว่าคำสั่งถูกพรางหรือไม่",
   "ord": 5,
   "read": "ยังไม่อ่าน",
   "ref": "2408.02637",
   "result": "",
   "title": "Cisco Obfuscation SLM"
  },
  "p6": {
   "dataset": "D-Script 4,264 ไฟล์ + D-Cmdline 381 ตัวอย่าง (ต้องอีเมลขอ)",
   "lang": "PowerShell",
   "limit": "เฉพาะ PowerShell; ผลบนตัวอย่างพรางสังเคราะห์; GPT-4 รุ่นปลายปี 2023",
   "method": "ถอดการพราง PowerShell เทียบ PSD/PDR/PDC/LWD/IVD/GPT-4 (ดูโน้ต P1)",
   "ord": 6,
   "read": "อ่านผ่าน",
   "ref": "10.1145/3658644.3670310 (arXiv 2406.04027)",
   "result": "Table 2: GPT-4 ถูก 17/100, PowerPeeler 95/100 (พรางสังเคราะห์); semantic consistency 97.1%/99.7% vs GPT-4 60.7%/79.3%",
   "title": "PowerPeeler (CCS '24)"
  }
 }
};
