# 🧮 CÔNG THỨC TOÁN HỌC ĐẶT TÊN

Để tôi cho bạn **framework tư duy có hệ thống** - như một công thức toán học để nghĩ ra tên!

---

## **🎯 CÔNG THỨC TỔNG QUÁT**

```
TÊN = [CONTEXT] + [TYPE] + [CORE] + [STATE/ACTION]

Trong đó:
- CONTEXT: Phạm vi, ngữ cảnh (optional)
- TYPE: Loại dữ liệu hint (optional)
- CORE: Từ chính (bắt buộc)
- STATE/ACTION: Trạng thái hoặc hành động (optional)
```

---

## **📐 FRAMEWORK TƯ DUY: 5 BƯỚC**

### **BƯỚC 1: XÁC ĐỊNH LOẠI (Function hay Variable?)**

```
┌─────────────────────────────────┐
│  Nó LÀM GÌ hay nó LÀ GÌ?       │
└─────────────────────────────────┘
           ↓
    ┌──────┴──────┐
    │             │
  LÀM GÌ        LÀ GÌ
    ↓             ↓
 FUNCTION      VARIABLE
```

**Ví dụ:**
```typescript
// LÀM GÌ? → Xử lý click → FUNCTION
handleClick()

// LÀ GÌ? → Tên user → VARIABLE
const userName = 'John'
```

---

### **BƯỚC 2: ÁP DỤNG CÔNG THỨC THEO LOẠI**

## **A. CÔNG THỨC CHO FUNCTIONS**

```
FUNCTION = [PREFIX] + [OBJECT] + [SUFFIX]
```

### **2.1: Chọn PREFIX (Tiền tố)**

Dựa vào **MỤC ĐÍCH** của function:

```typescript
┌─────────────────────────────────────────────────┐
│  Function này DÙNG ĐỂ LÀM GÌ?                   │
└─────────────────────────────────────────────────┘
                    ↓
        ┌───────────┼───────────┐
        ↓           ↓           ↓
     XỬ LÝ SỰ    LẤY DỮ     THAY ĐỔI DỮ 
      KIỆN        LIỆU        LIỆU
        ↓           ↓           ↓
     handle      get/fetch   set/update
                check         add/remove
                is/has        delete
                validate      toggle
                             reset
```

**Decision Tree:**

```
CÂU HỎI 1: Function có được gọi từ UI event không?
├─ YES → handle + [Action]
│   ├─ handleClick
│   ├─ handleSubmit
│   └─ handleChange
│
└─ NO → Tiếp câu hỏi 2

CÂU HỎI 2: Function có trả về boolean không?
├─ YES → is/has/can/should + [State]
│   ├─ isValid
│   ├─ hasData
│   ├─ canEdit
│   └─ shouldUpdate
│
└─ NO → Tiếp câu hỏi 3

CÂU HỎI 3: Function có lấy dữ liệu không?
├─ YES → get/fetch + [Resource]
│   ├─ getUser (sync)
│   └─ fetchUsers (async)
│
└─ NO → Tiếp câu hỏi 4

CÂU HỎI 4: Function có thay đổi state/data không?
├─ YES → set/update/add/remove/delete/toggle + [Resource]
│   ├─ setUser
│   ├─ updateProfile
│   ├─ addItem
│   ├─ removeItem
│   └─ toggleMenu
│
└─ NO → Tiếp câu hỏi 5

CÂU HỎI 5: Function có kiểm tra/validate không?
├─ YES → validate/check/verify + [What]
│   ├─ validateEmail
│   └─ checkPermission
│
└─ NO → Tiếp câu hỏi 6

CÂU HỎI 6: Function có transform/format dữ liệu không?
├─ YES → format/transform/calculate + [What]
│   ├─ formatDate
│   ├─ calculateTotal
│   └─ transformData
│
└─ NO → Dùng động từ mô tả hành động
    ├─ navigateToHome
    ├─ showModal
    └─ closeDialog
```

### **2.2: Chọn OBJECT (Đối tượng)**

```
CÂU HỎI: Function tác động VÀO CÁI GÌ?
```

**Ví dụ:**
```typescript
// Tác động vào User
handleUserClick
getUser
setUser

// Tác động vào Form
handleFormSubmit
validateForm
resetForm

// Tác động vào Cell (tic-tac-toe)
handleCellClick
```

### **2.3: CÔNG THỨC ĐẦY ĐỦ**

```
┌──────────────────────────────────────────────┐
│  PREFIX + OBJECT + SUFFIX                    │
│                                              │
│  handle  +  Cell  +  Click                  │
│    ↓        ↓        ↓                      │
│  Xử lý   Ô cờ    Sự kiện click              │
│                                              │
│  = handleCellClick                           │
└──────────────────────────────────────────────┘
```

---

## **B. CÔNG THỨC CHO VARIABLES**

```
VARIABLE = [MODIFIER] + [TYPE_HINT] + [CORE_NOUN]
```

### **2.1: Chọn CORE_NOUN (Từ chính)**

```
CÂU HỎI: Biến này LÀ GÌ? Chứa CÁI GÌ?

┌─────────────────────────────┐
│  Biến này mô tả CÁI GÌ?     │
└─────────────────────────────┘
            ↓
    ┌───────┼───────┐
    ↓       ↓       ↓
  NGƯỜI   ĐỒ VẬT  TRẠNG THÁI
    ↓       ↓       ↓
  user  product  loading
```

### **2.2: Chọn TYPE_HINT (Gợi ý kiểu dữ liệu)**

```
CÂU HỎI: Biến này CHỨA KIỂU DỮ LIỆU GÌ?

┌─────────────────────────────────────────┐
│  Kiểu dữ liệu là gì?                    │
└─────────────────────────────────────────┘
                 ↓
    ┌────────────┼────────────┐
    ↓            ↓            ↓
 BOOLEAN       ARRAY       OBJECT
    ↓            ↓            ↓
 is/has/can   [plural]   [singular]
    ↓            ↓            ↓
 isLoading     users        user
```

**Decision Tree cho TYPE_HINT:**

```
CÂU HỎI 1: Biến có phải boolean không?
├─ YES → Dùng is/has/can/should
│   ├─ Trạng thái hiện tại? → is + [State]
│   │   └─ isActive, isLoading, isVisible
│   ├─ Sở hữu/chứa gì? → has + [Thing]
│   │   └─ hasError, hasData, hasChildren
│   ├─ Khả năng làm gì? → can + [Action]
│   │   └─ canEdit, canDelete, canSubmit
│   └─ Điều kiện nên làm? → should + [Action]
│       └─ shouldUpdate, shouldRender
│
└─ NO → Tiếp câu hỏi 2

CÂU HỎI 2: Biến có phải array không?
├─ YES → Dùng số nhiều (plural)
│   └─ users, products, items, tasks
│
└─ NO → Tiếp câu hỏi 3

CÂU HỎI 3: Biến có phải object không?
├─ YES → Dùng số ít (singular)
│   └─ user, product, config, settings
│
└─ NO → Tiếp câu hỏi 4

CÂU HỎI 4: Biến có phải number không?
├─ YES → Thêm Count/Total/Index/Max/Min
│   └─ userCount, totalPrice, currentIndex
│
└─ NO → Tiếp câu hỏi 5

CÂU HỎI 5: Biến có phải string không?
├─ YES → Thêm Name/Text/Message
│   └─ userName, errorMessage, titleText
│
└─ NO → Tiếp câu hỏi 6

CÂU HỎI 6: Biến có phải date không?
└─ YES → Thêm Date/Time/At
    └─ createdAt, startDate, endTime
```

### **2.3: Chọn MODIFIER (Bổ nghĩa - optional)**

```
CÂU HỎI: Biến này có ĐẶC ĐIỂM GÌ? TRẠNG THÁI NÀO?

┌────────────────────────────────┐
│  Biến này thuộc về ai/cái gì?  │
│  Biến này ở trạng thái nào?    │
└────────────────────────────────┘
            ↓
    ┌───────┼───────┐
    ↓       ↓       ↓
 current  active  filtered
    ↓       ↓       ↓
 current  active  filtered
  User     Users    Tasks
```

**Các modifier phổ biến:**

```typescript
// Thời gian
current, previous, next, last, first
currentUser, previousValue, nextPage

// Trạng thái
active, inactive, pending, completed
activeUsers, pendingTasks

// Xử lý
filtered, sorted, grouped, transformed
filteredItems, sortedProducts

// Tính toán
total, sum, max, min, average
totalPrice, maxAttempts

// Vị trí
selected, hovered, focused
selectedItem, hoveredElement
```

### **2.4: CÔNG THỨC ĐẦY ĐỦ**

```
┌──────────────────────────────────────────────┐
│  MODIFIER + TYPE_HINT + CORE_NOUN            │
│                                              │
│  current  +   (X)    +  User                │
│    ↓          ↓         ↓                   │
│  Hiện tại  Object   Người dùng              │
│                                              │
│  = currentUser                               │
└──────────────────────────────────────────────┘

┌──────────────────────────────────────────────┐
│  MODIFIER + TYPE_HINT + CORE_NOUN            │
│                                              │
│  active   +  [plural] +  User                │
│    ↓          ↓          ↓                   │
│  Đang hoạt Array    Người dùng              │
│   động                                       │
│  = activeUsers                               │
└──────────────────────────────────────────────┘

┌──────────────────────────────────────────────┐
│  MODIFIER + TYPE_HINT + CORE_NOUN            │
│                                              │
│   (X)     +   is     +  Loading              │
│               ↓          ↓                   │
│            Boolean   Đang tải                │
│                                              │
│  = isLoading                                 │
└──────────────────────────────────────────────┘
```

---

## **🎲 CÔNG CỤ: TÊN GENERATOR**

Dùng bảng này như máy tính:

### **Function Name Generator:**

```
┌─────────┬────────────┬────────────┬─────────┐
│ PREFIX  │   OBJECT   │   SUFFIX   │  RESULT │
├─────────┼────────────┼────────────┼─────────┤
│ handle  │   Cell     │   Click    │ handleCellClick
│ handle  │   Form     │   Submit   │ handleFormSubmit
│ get     │   User     │   (X)      │ getUser
│ fetch   │   Users    │   (X)      │ fetchUsers
│ is      │   Valid    │   (X)      │ isValid
│ has     │   Data     │   (X)      │ hasData
│ set     │   User     │   (X)      │ setUser
│ update  │   Profile  │   (X)      │ updateProfile
│ validate│   Email    │   (X)      │ validateEmail
│ check   │   Winner   │   (X)      │ checkWinner
│ format  │   Date     │   (X)      │ formatDate
│ calculate│  Total    │   (X)      │ calculateTotal
└─────────┴────────────┴────────────┴─────────┘
```

### **Variable Name Generator:**

```
┌──────────┬───────────┬───────────┬──────────────┐
│ MODIFIER │ TYPE_HINT │ CORE_NOUN │    RESULT    │
├──────────┼───────────┼───────────┼──────────────┤
│ current  │   (X)     │   User    │ currentUser
│ active   │ [plural]  │   User    │ activeUsers
│ (X)      │   is      │  Loading  │ isLoading
│ (X)      │   has     │   Error   │ hasError
│ total    │ (number)  │   Price   │ totalPrice
│ (X)      │ [plural]  │   User    │ users
│ filtered │ [plural]  │   Task    │ filteredTasks
│ (X)      │ (string)  │ userName  │ userName
│ created  │   At      │   (X)     │ createdAt
│ max      │ (number)  │ Attempts  │ maxAttempts
└──────────┴───────────┴───────────┴──────────────┘
```

---

## **🎯 VÍ DỤ THỰC TẾ: TIC-TAC-TOE**

### **Áp dụng công thức từng bước:**

#### **Ví dụ 1: Đặt tên cho "function xử lý click vào ô cờ"**

```
BƯỚC 1: Xác định loại
→ "Xử lý click" → LÀM GÌ → FUNCTION

BƯỚC 2.1: Chọn PREFIX
→ Decision Tree:
   CÂU 1: Từ UI event? → YES
   → PREFIX = handle

BƯỚC 2.2: Chọn OBJECT  
→ Tác động vào gì? → Ô cờ (Cell)
   → OBJECT = Cell

BƯỚC 2.3: Chọn SUFFIX
→ Event gì? → Click
   → SUFFIX = Click

KẾT QUẢ: handle + Cell + Click = handleCellClick ✅
```

#### **Ví dụ 2: Đặt tên cho "biến lưu người chơi hiện tại"**

```
BƯỚC 1: Xác định loại
→ "Người chơi" → LÀ GÌ → VARIABLE

BƯỚC 2.1: Chọn CORE_NOUN
→ Là gì? → Người chơi (Player)
   → CORE = Player

BƯỚC 2.2: Chọn TYPE_HINT
→ Decision Tree:
   CÂU 1: Boolean? → NO
   CÂU 2: Array? → NO
   CÂU 3: Object? → NO (là string 'X' hoặc 'O')
   → TYPE_HINT = (X) không cần

BƯỚC 2.3: Chọn MODIFIER
→ Người chơi nào? → Hiện tại (Current)
   → MODIFIER = current

KẾT QUẢ: current + Player = currentPlayer ✅
```

#### **Ví dụ 3: Đặt tên cho "biến kiểm tra game đã kết thúc chưa"**

```
BƯỚC 1: Xác định loại
→ "Kiểm tra đã ... chưa" → LÀ GÌ (boolean) → VARIABLE

BƯỚC 2.1: Chọn CORE_NOUN
→ Là gì? → Game kết thúc (Game Over)
   → CORE = GameOver

BƯỚC 2.2: Chọn TYPE_HINT
→ Decision Tree:
   CÂU 1: Boolean? → YES
   → Trạng thái hiện tại? → YES
   → TYPE_HINT = is

BƯỚC 2.3: Chọn MODIFIER
→ MODIFIER = (X) không cần

KẾT QUẢ: is + GameOver = isGameOver ✅
```

#### **Ví dụ 4: Đặt tên cho "function kiểm tra ai thắng"**

```
BƯỚC 1: Xác định loại
→ "Kiểm tra" → LÀM GÌ → FUNCTION

BƯỚC 2.1: Chọn PREFIX
→ Decision Tree:
   CÂU 1: UI event? → NO
   CÂU 2: Return boolean? → NO (return 'X'|'O'|'Draw'|null)
   CÂU 3: Lấy dữ liệu? → NO
   CÂU 4: Thay đổi state? → NO
   CÂU 5: Kiểm tra/validate? → YES
   → PREFIX = check (hoặc validate)

BƯỚC 2.2: Chọn OBJECT
→ Kiểm tra gì? → Người thắng (Winner)
   → OBJECT = Winner

KẾT QUẢ: check + Winner = checkWinner ✅
```

#### **Ví dụ 5: Đặt tên cho "biến lưu danh sách user đang active"**

```
BƯỚC 1: Xác định loại
→ "Danh sách" → LÀ GÌ → VARIABLE

BƯỚC 2.1: Chọn CORE_NOUN
→ Là gì? → Người dùng (User)
   → CORE = User

BƯỚC 2.2: Chọn TYPE_HINT
→ Decision Tree:
   CÂU 1: Boolean? → NO
   CÂU 2: Array? → YES (danh sách)
   → TYPE_HINT = số nhiều (Users)

BƯỚC 2.3: Chọn MODIFIER
→ Users nào? → Đang active
   → MODIFIER = active

KẾT QUẢ: active + Users = activeUsers ✅
```

---

## **🔄 WORKFLOW THỰC TẾ**

```
┌─────────────────────────────────────┐
│  1. TÔI CẦN ĐẶT TÊN CHO CÁI GÌ?    │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│  2. NÓ LÀ FUNCTION HAY VARIABLE?    │
└─────────────────────────────────────┘
              ↓
        ┌─────┴─────┐
        ↓           ↓
    FUNCTION    VARIABLE
        ↓           ↓
┌───────────┐  ┌──────────┐
│ Trả lời   │  │ Trả lời  │
│ 3 câu hỏi │  │ 3 câu hỏi│
└───────────┘  └──────────┘
        ↓           ↓
┌─────────────────────────────────────┐
│  3. GHÉP THEO CÔNG THỨC             │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│  4. KIỂM TRA LẠI                    │
│  - Đọc có tự nhiên không?           │
│  - Có nhầm với function/variable?   │
│  - Có consistent với code khác?     │
└─────────────────────────────────────┘
```

---

## **📝 CHEAT SHEET 1 TRANG**

```typescript
// ============================================
//           TÊN GENERATOR
// ============================================

// FUNCTIONS
// Pattern: PREFIX + OBJECT + SUFFIX
// ────────────────────────────────────────
handle + Object + Event    → handleCellClick
get/fetch + Resource       → getUser, fetchUsers
is/has/can + State        → isValid, hasData
set/update + Resource     → setUser, updateProfile
add/remove + Resource     → addItem, removeItem
validate/check + What     → validateEmail, checkWinner
format/calculate + What   → formatDate, calculateTotal

// VARIABLES  
// Pattern: MODIFIER + TYPE_HINT + CORE_NOUN
// ────────────────────────────────────────
is/has/can + State        → isLoading, hasError
(plural) + Noun           → users, products
(singular) + Noun         → user, product
modifier + Noun           → currentUser, activeUsers
noun + Count/Total        → userCount, totalPrice
noun + At/Date            → createdAt, startDate

// 3 CÂU HỎI VÀNG
// ────────────────────────────────────────
1. Nó LÀ GÌ hay LÀM GÌ?    → Function/Variable
2. Nó CHỨA/TÁC ĐỘNG GÌ?    → Core noun
3. Nó Ở TRẠNG THÁI NÀO?    → Modifier/Prefix
```

---

## **💪 BÀI TẬP LUYỆN CÔNG THỨC**

Áp dụng công thức 3 bước cho các trường hợp sau:

```typescript
// 1. Function reset toàn bộ game
// Bước 1: Function hay Variable? → 
// Bước 2: Chọn PREFIX? → 
// Bước 3: Chọn OBJECT? → 
// Kết quả: 

// 2. Biến lưu điểm số
// Bước 1: Function hay Variable? → 
// Bước 2: TYPE_HINT? → 
// Bước 3: CORE_NOUN? → 
// Kết quả: 

// 3. Function format giá tiền thành USD
// Bước 1: Function hay Variable? → 
// Bước 2: PREFIX? → 
// Bước 3: OBJECT? → 
// Kết quả: 

// 4. Biến kiểm tra có quyền admin
// Bước 1: Function hay Variable? → 
// Bước 2: TYPE_HINT? → 
// Bước 3: CORE_NOUN? → 
// Kết quả: 
```

---

## **🎓 KẾT LUẬN**

**Công thức tổng quát:**

```
┌──────────────────────────────────────────┐
│                                          │
│  FUNCTION = PREFIX + OBJECT + SUFFIX     │
│                                          │
│  VARIABLE = MODIFIER + TYPE + CORE       │
│                                          │
└──────────────────────────────────────────┘
```

**3 bước tư duy:**

1. **NÓ LÀ GÌ?** → Xác định Function/Variable
2. **CHỌN THÀNH PHẦN** → Dùng Decision Tree
3. **GHÉP LẠI** → Theo pattern

**Nhớ:** Đặt tên không cần hoàn hảo ngay lần đầu. Code xong có thể refactor! Quan trọng là **CONSISTENCY** (nhất quán) hơn là tên "đẹp"! 🎯