/* ===============================
   THAI TRANSLATION MAP (FOOD5CHECK)
================================= */

export const THAI_MAP = {

  // ---------- Carbohydrate ----------
  rice: "ข้าว",
  corn: "ข้าวโพด",
  bread: "ขนมปัง",
  potato: "มันฝรั่ง",
  "rice noodles": "เส้นก๋วยเตี๋ยว",
  "mung bean noodles": "วุ้นเส้น",
  "fermented rice noodles": "ขนมจีน",

  // ---------- Protein ----------
  bacon: "เบคอน",
  beef: "เนื้อวัว",
  chicken: "ไก่",
  pork: "หมู",
  "pork belly": "หมูสามชั้น",
  "pork liver": "ตับหมู",
  shrimp: "กุ้ง",
  squid: "ปลาหมึก",
  fish: "ปลา",
  salmon: "แซลมอน",
  sausage: "ไส้กรอก",
  meatballs: "ลูกชิ้น",
  tofu: "เต้าหู้",
  cheese: "ชีส",
  peanut: "ถั่วลิสง",
  almond: "อัลมอนด์",
  egg: "ไข่",
  "boiled egg": "ไข่ต้ม",
  "fried egg": "ไข่ดาว",
  omelet: "ไข่เจียว",
  "scrambled eggs": "ไข่คน",

  "chicken blood": "เลือดไก่",
  "chinese sausage": "กุนเชียง",
  "imitation crab": "ปูอัด",
  "dried shrimp": "กุ้งแห้ง",

  // ---------- Vegetable ----------
  cabbage: "กะหล่ำปลี",
  carrot: "แครอท",
  broccoli: "บรอกโคลี",
  cauliflower: "ดอกกะหล่ำ",
  kale: "ผักคะน้า",
  lettuce: "ผักกาดหอม",
  celery: "ขึ้นฉ่าย",
  cucumber: "แตงกวา",
  tomato: "มะเขือเทศ",
  onion: "หอมหัวใหญ่",
  garlic: "กระเทียม",
  mushroom: "เห็ด",

  "baby corn": "ข้าวโพดอ่อน",
  "bamboo shoots": "หน่อไม้",
  "mung bean sprouts": "ถั่วงอก",
  "snow peas": "ถั่วลันเตา",
  "yardlong beans": "ถั่วฝักยาว",
  pumpkin: "ฟักทอง",
  radish: "หัวไชเท้า",
  daikon: "หัวไชเท้า",
  "chili pepper" : "พริก",

  "thai eggplant": "มะเขือเปราะ",
  "sponge gourd": "บวบ",

  "water spinach": "ผักบุ้ง",
  "chinese flowering cabbage": "ผักกวางตุ้ง",
  "chinese chives": "กุยช่าย",

  basil: "โหระพา",
  "holy basil": "กะเพรา",
  mint: "สะระแหน่",
  cilantro: "ผักชี",
  "green onion": "ต้นหอม",
  "lime leaves": "ใบมะกรูด",

  // ---------- Fruit ----------
  apple: "แอปเปิ้ล",
  banana: "กล้วย",
  mango: "มะม่วง",
  papaya: "มะละกอ",
  pineapple: "สับปะรด",
  watermelon: "แตงโม",
  strawberry: "สตรอว์เบอร์รี่",
  blueberry: "บลูเบอร์รี่",
  blackberry: "แบล็กเบอร์รี่",
  raspberry: "ราสเบอร์รี่",
  cherry: "เชอร์รี่",
  kiwi: "กีวี่",
  grapes: "องุ่น",
  orange: "ส้ม",
  pomelo: "ส้มโอ",
  pomegranate: "ทับทิม",
  rambutan: "เงาะ",
  mangosteen: "มังคุด",
  lychee: "ลิ้นจี่",
  guava: "ฝรั่ง",
  avocado: "อะโวคาโด",
  coconut: "มะพร้าว",
  "cantaloupe melon": "แคนตาลูป",
  pitaya: "แก้วมังกร",
  "rose apple": "ชมพู่",
  salak: "สละ",
  lime: "มะนาว",

  // ---------- Groups ----------
  carbohydrate: "คาร์โบไฮเดรต",
  protein: "โปรตีน",
  vegetable: "ผัก",
  fruit: "ผลไม้",
  fat: "ไขมัน",
  unknown: "ไม่ระบุ"
};

// ฟังก์ชันแปล
export const translate = (text) => THAI_MAP[text] || text;