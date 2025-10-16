# 🔍 PHÂN TÍCH: `handleResetClick` MÔ TẢ NHỮNG GÌ?

Để tôi "giải mã" tên này cho bạn thấy nó **descriptive** (mô tả) những thông tin gì:

---

## **PHÂN TÍCH TỪ TRÁI SANG PHẢI**

```typescript
const handleResetClick = () => {}
      ↓      ↓     ↓
      1      2     3
```

### **Thông tin 1: `handle` - LOẠI FUNCTION**

```
handle = "Xử lý" hoặc "Handler"

→ Cho biết: Đây là EVENT HANDLER
→ Mục đích: Xử lý sự kiện từ UI
→ Ngữ cảnh: Function này được gọi từ onClick/onChange/onSubmit...
```

**Người đọc hiểu ngay:**
- ✅ Đây là function xử lý sự kiện
- ✅ Không phải business logic thuần túy
- ✅ Sẽ được gắn vào một event nào đó

---

### **Thông tin 2: `Reset` - MỤC ĐÍCH/ACTION**

```
Reset = "Làm lại" hoặc "Đặt lại"

→ Cho biết: Mục đích là RESET
→ Hành động: Đưa về trạng thái ban đầu
→ Context: Reset cái gì? (Game, form, board...)
```

**Người đọc hiểu ngay:**
- ✅ Function này làm việc liên quan đến "reset"
- ✅ Sẽ đưa gì đó về trạng thái ban đầu
- ✅ Khác với Save, Submit, Delete, Next...

---

### **Thông tin 3: `Click` - SỰ KIỆN**

```
Click = "Nhấp chuột"

→ Cho biết: Sự kiện là CLICK
→ Trigger: Khi user click vào element (button/div/link...)
→ Event type: onClick
```

**Người đọc hiểu ngay:**
- ✅ Function này được gọi khi user CLICK
- ✅ Không phải onChange, onSubmit, onHover...
- ✅ Sẽ dùng trong onClick={...}

---

## **TỔNG HỢP 3 THÔNG TIN**

```typescript
handleResetClick
│     │      │
│     │      └─ 3. Sự kiện: CLICK
│     └──────── 2. Mục đích: RESET
└────────────── 1. Loại: EVENT HANDLER

= "Hàm xử lý sự kiện click để reset"
```

### **Khi đọc tên này, bạn biết ngay:**

1. ✅ **Đây là handler** (không phải business logic)
2. ✅ **Mục đích reset** (không phải save, delete, submit...)
3. ✅ **Trigger bằng click** (không phải change, hover, submit...)

---

## **SO SÁNH VỚI CÁC TÊN KHÁC**

### **Ví dụ 1: Tên ít descriptive hơn**

```typescript
// ❌ handle - Thiếu thông tin 2 và 3
const handle = () => {}
// Câu hỏi: Handle cái gì? Event gì?

// ⚠️ handleClick - Thiếu thông tin 2
const handleClick = () => {}
// Câu hỏi: Click để làm gì? Reset? Submit? Delete?

// ⚠️ handleReset - Thiếu thông tin 3
const handleReset = () => {}
// Câu hỏi: Reset khi nào? Click? Submit? Load?

// ✅ handleResetClick - ĐẦY ĐỦ
const handleResetClick = () => {}
// Trả lời: Handler xử lý sự kiện click để reset
```

---

### **Ví dụ 2: Các handler khác**

```typescript
// handleFormSubmit
//   │      │     │
//   │      │     └─ Sự kiện: SUBMIT
//   │      └───────── Context: FORM
//   └──────────────── Loại: HANDLER
// = "Xử lý sự kiện submit form"

// handleInputChange
//   │      │      │
//   │      │      └─ Sự kiện: CHANGE
//   │      └────────── Context: INPUT
//   └───────────────── Loại: HANDLER
// = "Xử lý sự kiện change của input"

// handleCellClick
//   │     │    │
//   │     │    └─ Sự kiện: CLICK
//   │     └──────── Context: CELL (ô cờ)
//   └────────────── Loại: HANDLER
// = "Xử lý sự kiện click vào ô cờ"

// handleNextRoundClick
//   │      │    │     │
//   │      │    │     └─ Sự kiện: CLICK
//   │      │    └───────── Action: ROUND
//   │      └────────────── Purpose: NEXT
//   └───────────────────── Loại: HANDLER
// = "Xử lý sự kiện click để chuyển vòng tiếp theo"
```

---

## **DESCRIPTIVE = BÁO TRẢ CÂU HỎI**

Một tên **descriptive** phải trả lời được các câu hỏi:

### **5W1H Framework:**

```typescript
const handleResetClick = () => {}

❓ WHAT (Cái gì)?      → Reset
❓ WHEN (Khi nào)?     → Khi Click
❓ WHERE (Ở đâu)?      → Trong UI (event handler)
❓ WHO (Ai gọi)?       → User (qua click)
❓ WHY (Tại sao)?      → Để reset lại trạng thái
❓ HOW (Thế nào)?      → Xử lý event click
```

### **So sánh với tên không descriptive:**

```typescript
const reset = () => {}

❓ WHAT?   → Reset
❓ WHEN?   → ??? (Không biết)
❓ WHERE?  → ??? (Business logic? Handler?)
❓ WHO?    → ??? (Auto? User?)
❓ WHY?    → ??? (Tại sao lại reset?)
❓ HOW?    → ??? (Click? Submit? Auto?)
```

---

## **CẤP ĐỘ DESCRIPTIVE**

```typescript
// Cấp độ 1: ⭐ (Rất mơ hồ)
const reset = () => {}
// Biết: Có liên quan đến reset
// Không biết: Khi nào? Ở đâu? Làm sao?

// Cấp độ 2: ⭐⭐ (Hơi mơ hồ)
const handleReset = () => {}
// Biết: Là handler, liên quan reset
// Không biết: Event gì? Reset cái gì?

// Cấp độ 3: ⭐⭐⭐⭐ (Khá rõ)
const handleClick = () => {}
// Biết: Handler cho click event
// Không biết: Click để làm gì?

// Cấp độ 4: ⭐⭐⭐⭐⭐ (Rất rõ ràng)
const handleResetClick = () => {}
// Biết: Handler, click event, mục đích reset
// Đầy đủ thông tin!
```

---

## **NGUYÊN TẮC DESCRIPTIVE**

### **Rule 1: Mỗi từ thêm vào = 1 thông tin thêm**

```typescript
// 1 từ - 1 thông tin
const reset = () => {}
// → Biết: Action là reset

// 2 từ - 2 thông tin
const resetGame = () => {}
// → Biết: Action là reset + Target là game

// 3 từ - 3 thông tin
const handleResetClick = () => {}
// → Biết: Handler + Reset + Click event
```

---

### **Rule 2: Tên phải trả lời câu hỏi người đọc thường hỏi**

```typescript
// Khi đọc code:
<button onClick={???}>Reset</button>

// Câu hỏi trong đầu:
// 1. Function này làm gì? → Reset
// 2. Nó là handler hay business logic? → Handle
// 3. Event gì trigger nó? → Click

// Tên phải trả lời được:
onClick={handleResetClick}
         ↓      ↓     ↓
         1      2     3  ✅ Trả lời đủ 3 câu
```

---

### **Rule 3: Context quyết định mức độ chi tiết**

```typescript
// Component nhỏ, context rõ ràng → Có thể ngắn hơn
const Modal = () => {
  const handleClose = () => {}  // ✅ OK vì context rõ
  
  return <button onClick={handleClose}>Close</button>
}

// Component lớn, nhiều handlers → Cần chi tiết hơn
const Dashboard = () => {
  const handleModalClose = () => {}      // ✅ Rõ hơn
  const handleDrawerClose = () => {}     // ✅ Phân biệt được
  const handleAlertClose = () => {}      // ✅ Không nhầm lẫn
}
```

---

## **VÍ DỤ THỰC TẾ**

### **Tic-Tac-Toe của bạn:**

```typescript
const CaroTest = () => {
  // ============ DESCRIPTIVE NAMES ============
  
  // ✅ handleCellClick
  // → Handler + Cell context + Click event
  // → Người đọc biết: "Xử lý click vào ô cờ"
  const handleCellClick = (index: number) => {
    // Logic click cell
  };

  // ✅ handleResetClick
  // → Handler + Reset purpose + Click event
  // → Người đọc biết: "Xử lý click để reset"
  const handleResetClick = () => {
    // Logic reset
  };

  // ✅ handleNextRoundClick
  // → Handler + Next Round purpose + Click event
  // → Người đọc biết: "Xử lý click để chơi vòng tiếp"
  const handleNextRoundClick = () => {
    // Logic next round
  };

  // ============ SO SÁNH VỚI TÊN KÉM ============
  
  // ❌ click - Không descriptive
  // → Không biết: Handler hay action? Click gì?
  const click = () => {}

  // ⚠️ handleClick - Thiếu context
  // → Không biết: Click để làm gì?
  const handleClick = () => {}

  // ⚠️ reset - Không rõ loại
  // → Không biết: Handler hay business logic?
  const reset = () => {}

  return (
    <div>
      {/* Khi đọc JSX, tên rõ ràng giúp hiểu ngay */}
      <button onClick={handleResetClick}>Reset</button>
      <button onClick={handleNextRoundClick}>Next</button>
      
      {board.map((cell, index) => (
        <div onClick={() => handleCellClick(index)}>
          {cell}
        </div>
      ))}
    </div>
  );
};
```

---

## **TÓM TẮT**

### **`handleResetClick` descriptive vì:**

| Phần | Mô tả | Thông tin |
|------|-------|-----------|
| `handle` | Loại function | ✅ Event handler |
| `Reset` | Mục đích | ✅ Để reset/đặt lại |
| `Click` | Trigger | ✅ Khi user click |

### **Formula:**

```
DESCRIPTIVE NAME = 
  [LOẠI] + [MỤC ĐÍCH/CONTEXT] + [TRIGGER/EVENT]

Ví dụ:
  handle + Reset + Click     = handleResetClick
  handle + Form + Submit     = handleFormSubmit
  handle + User + Delete     = handleUserDelete (nếu có button "Delete User")
```

---

## **KẾT LUẬN**

**Tên descriptive = Tên trả lời được câu hỏi:**

```
❓ Function này LÀ GÌ?        → Handler
❓ Function này LÀM GÌ?       → Reset
❓ Function này KHI NÀO CHẠY? → Khi click

handleResetClick ✅ Trả lời đủ cả 3!
```

**Nguyên tắc vàng:**
> Người đọc code không nên phải vào function để xem nó làm gì.
> Tên phải nói lên TẤT CẢ!

Bạn hiểu rồi chứ? 😊