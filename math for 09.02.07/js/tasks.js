// ============================================================================
// База практических заданий — ISIP 09.02.07
// ============================================================================

const TASKS_ELEMENTARY = [
  { id:"el_count_001", topic:"elementary", subtopic:"Счёт до 20", level:1, text:"Сколько будет 3 + 4?", math:"3 + 4 =", answer:"7", type:"number", solution:"3 + 4 = 7" },
  { id:"el_count_002", topic:"elementary", subtopic:"Счёт до 20", level:1, text:"Сколько будет 6 + 2?", math:"6 + 2 =", answer:"8", type:"number", solution:"6 + 2 = 8" },
  { id:"el_count_003", topic:"elementary", subtopic:"Счёт до 20", level:1, text:"Сколько будет 9 − 5?", math:"9 − 5 =", answer:"4", type:"number", solution:"9 − 5 = 4" },
  { id:"el_count_004", topic:"elementary", subtopic:"Счёт до 20", level:1, text:"Сколько будет 10 − 3?", math:"10 − 3 =", answer:"7", type:"number", solution:"10 − 3 = 7" },
  { id:"el_count_005", topic:"elementary", subtopic:"Счёт до 20", level:1, text:"Какое число идёт после 14?", math:"", answer:"15", type:"number", solution:"После 14 идёт 15" },
  { id:"el_count_006", topic:"elementary", subtopic:"Счёт до 20", level:1, text:"Какое число идёт перед 8?", math:"", answer:"7", type:"number", solution:"Перед 8 идёт 7" },
  { id:"el_count_007", topic:"elementary", subtopic:"Счёт до 20", level:1, text:"Сколько будет 5 + 5?", math:"5 + 5 =", answer:"10", type:"number", solution:"5 + 5 = 10" },
  { id:"el_count_008", topic:"elementary", subtopic:"Счёт до 20", level:1, text:"Сколько будет 7 + 7?", math:"7 + 7 =", answer:"14", type:"number", solution:"7 + 7 = 14" },
  { id:"el_count_009", topic:"elementary", subtopic:"Счёт до 20", level:1, text:"Сколько будет 12 − 4?", math:"12 − 4 =", answer:"8", type:"number", solution:"12 − 4 = 8" },
  { id:"el_count_010", topic:"elementary", subtopic:"Счёт до 20", level:1, text:"Сколько будет 15 − 6?", math:"15 − 6 =", answer:"9", type:"number", solution:"15 − 6 = 9" },
  { id:"el_count_011", topic:"elementary", subtopic:"Счёт до 20", level:1, text:"Сколько будет 8 + 6?", math:"8 + 6 =", answer:"14", type:"number", solution:"8 + 6 = 14" },
  { id:"el_count_012", topic:"elementary", subtopic:"Счёт до 20", level:1, text:"Сколько будет 11 − 2?", math:"11 − 2 =", answer:"9", type:"number", solution:"11 − 2 = 9" },
  { id:"el_count_013", topic:"elementary", subtopic:"Счёт до 20", level:1, text:"Сколько будет 9 + 9?", math:"9 + 9 =", answer:"18", type:"number", solution:"9 + 9 = 18" },
  { id:"el_count_014", topic:"elementary", subtopic:"Счёт до 20", level:1, text:"Сколько будет 17 − 8?", math:"17 − 8 =", answer:"9", type:"number", solution:"17 − 8 = 9" },
  { id:"el_count_016", topic:"elementary", subtopic:"Сравнение чисел", level:2, text:"Какое число больше: 17 или 12?", math:"17 ? 12", answer:"17", type:"number", solution:"17 > 12" },
  { id:"el_count_017", topic:"elementary", subtopic:"Сравнение чисел", level:2, text:"Поставь знак: 23 ___ 35", math:"23 ___ 35", answer:"<", type:"expression", solution:"23 < 35" },
  { id:"el_count_018", topic:"elementary", subtopic:"Сравнение чисел", level:2, text:"Поставь знак: 40 ___ 40", math:"40 ___ 40", answer:"=", type:"expression", solution:"40 = 40" },
  { id:"el_count_019", topic:"elementary", subtopic:"Сравнение чисел", level:2, text:"Поставь знак: 56 ___ 48", math:"56 ___ 48", answer:">", type:"expression", solution:"56 > 48" },
  { id:"el_count_020", topic:"elementary", subtopic:"Сравнение чисел", level:2, text:"Какое число меньше: 29 или 31?", math:"29 ? 31", answer:"29", type:"number", solution:"29 < 31" },
  { id:"el_count_021", topic:"elementary", subtopic:"Сравнение чисел", level:2, text:"Упорядочи по возрастанию: 15, 3, 27, 9", math:"", answer:"3, 9, 15, 27", type:"expression", solution:"3 < 9 < 15 < 27" },
  { id:"el_count_022", topic:"elementary", subtopic:"Сравнение чисел", level:2, text:"Сколько десятков в числе 46?", math:"", answer:"4", type:"number", solution:"46 = 4 десятков и 6 единиц" },
  { id:"el_count_023", topic:"elementary", subtopic:"Сравнение чисел", level:2, text:"Сколько единиц в числе 46?", math:"", answer:"6", type:"number", solution:"46 = 4 десятков и 6 единиц" },
  { id:"el_count_024", topic:"elementary", subtopic:"Сравнение чисел", level:2, text:"Запиши число: 3 десятка и 7 единиц", math:"", answer:"37", type:"number", solution:"3·10 + 7 = 37" },
  { id:"el_count_025", topic:"elementary", subtopic:"Сравнение чисел", level:2, text:"Какое число между 50 и 52?", math:"", answer:"51", type:"number", solution:"Число между 50 и 52 — 51" }
];
  { id:"el_add_026", topic:"elementary", subtopic:"Сложение до 100", level:2, text:"25 + 13 = ?", math:"25 + 13 =", answer:"38", type:"number", solution:"25 + 13 = 38" },
  { id:"el_add_027", topic:"elementary", subtopic:"Сложение до 100", level:2, text:"47 + 22 = ?", math:"47 + 22 =", answer:"69", type:"number", solution:"47 + 22 = 69" },
  { id:"el_add_028", topic:"elementary", subtopic:"Сложение до 100", level:2, text:"58 + 34 = ?", math:"58 + 34 =", answer:"92", type:"number", solution:"58 + 34 = 92" },
  { id:"el_add_029", topic:"elementary", subtopic:"Вычитание до 100", level:2, text:"63 − 21 = ?", math:"63 − 21 =", answer:"42", type:"number", solution:"63 − 21 = 42" },
  { id:"el_add_030", topic:"elementary", subtopic:"Вычитание до 100", level:2, text:"84 − 35 = ?", math:"84 − 35 =", answer:"49", type:"number", solution:"84 − 35 = 49" },
  { id:"el_add_031", topic:"elementary", subtopic:"Сложение до 100", level:3, text:"76 + 19 = ?", math:"76 + 19 =", answer:"95", type:"number", solution:"76 + 19 = 95" },
  { id:"el_add_032", topic:"elementary", subtopic:"Сложение до 100", level:3, text:"89 + 8 = ?", math:"89 + 8 =", answer:"97", type:"number", solution:"89 + 8 = 97" },
  { id:"el_add_033", topic:"elementary", subtopic:"Вычитание до 100", level:3, text:"91 − 47 = ?", math:"91 − 47 =", answer:"44", type:"number", solution:"91 − 47 = 44" },
  { id:"el_add_034", topic:"elementary", subtopic:"Сложение до 100", level:3, text:"54 + 38 = ?", math:"54 + 38 =", answer:"92", type:"number", solution:"54 + 38 = 92" },
  { id:"el_add_035", topic:"elementary", subtopic:"Вычитание до 100", level:3, text:"73 − 29 = ?", math:"73 − 29 =", answer:"44", type:"number", solution:"73 − 29 = 44" }
];
  { id:"el_count_015", topic:"elementary", subtopic:"Счёт до 20", level:1, text:"Запиши число: восемнадцать", math:"", answer:"18", type:"number", solution:"Восемнадцать — это 18" }
];