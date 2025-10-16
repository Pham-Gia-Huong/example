# 🎯 NGUYÊN TẮC SẮP XẾP THỨ TỰ TEST BLOCKS

## **🔑 NGUYÊN TẮC VÀNG**

```
✅ TEST THEO USER FLOW (User Journey)
❌ KHÔNG TEST THEO CODE STRUCTURE
```

### **Tại sao?**

```
Code structure  = Developer perspective
User flow       = User perspective ✅

Test phải giống cách user dùng app!
```

---

## **📐 QUY TẮC SẮP XẾP: "FIRST-THEN-FINALLY"**

### **Template chuẩn:**

```typescript
describe('Component Name', () => {
  // 1. FIRST - User nhìn thấy gì đầu tiên?
  describe('Initial Render', () => {})

  // 2. THEN - User làm gì tiếp theo? (theo thứ tự tự nhiên)
  describe('Feature A', () => {})   // Feature user dùng đầu tiên
  describe('Feature B', () => {})   // Feature user dùng tiếp theo
  describe('Feature C', () => {})   // Feature user dùng sau

  // 3. FINALLY - Trường hợp đặc biệt
  describe('Edge Cases', () => {})
});
```

---

## **🎬 WORKFLOW: CODE → TEST**

### **BƯỚC 1: PHÂN TÍCH USER JOURNEY**

Đọc component, tưởng tượng user sẽ làm gì:

```
User mở Counter:
1. Nhìn thấy count = 0          → Initial Render
2. Click increment              → Increment Feature
3. Click increment nhiều lần    → Increment (multiple)
4. Click decrement              → Decrement Feature
5. Click reset                  → Reset Feature
6. Test đạt max/min             → Edge Cases
```

**→ Đây là THỨ TỰ viết test!**

---

### **BƯỚC 2: VẼ FLOWCHART**

```
START
  ↓
RENDER COMPONENT (Initial State)
  ↓
USER ACTION 1 (Most common)
  ↓
USER ACTION 2 (Next common)
  ↓
USER ACTION 3 (Less common)
  ↓
EDGE CASES (Special scenarios)
  ↓
END
```

---

### **BƯỚC 3: VIẾT TEST THEO FLOWCHART**

```typescript
// ❌ SAI - Theo code structure
describe('Counter', () => {
  describe('State Management', () => {})      // Code thinking
  describe('Event Handlers', () => {})        // Code thinking
  describe('Render Methods', () => {})        // Code thinking
});

// ✅ ĐÚNG - Theo user flow
describe('Counter', () => {
  describe('Initial Render', () => {})        // User opens
  describe('Increment', () => {})             // User clicks +
  describe('Decrement', () => {})             // User clicks -
  describe('Reset', () => {})                 // User resets
  describe('Edge Cases', () => {})            // Special cases
});
```

---

## **📋 DECISION TREE: THỨ TỰ NÀO?**

### **Rule 1: Initial Render luôn đầu tiên**

```
CÂU HỎI: User nhìn thấy gì khi mở component?
→ VIẾT TEST "Initial Render" TRƯỚC TIÊN

describe('Initial Render', () => {
  it('should render with default state')
  it('should show all UI elements')
  it('should have correct initial values')
});
```

---

### **Rule 2: Features theo frequency (tần suất dùng)**

```
CÂU HỎI: User làm gì NHIỀU NHẤT?
→ VIẾT TEST CHO FEATURE ĐÓ TIẾP THEO

Ví dụ Counter:
- Increment: Dùng nhiều nhất  → Test đầu tiên
- Decrement: Dùng tiếp theo   → Test thứ 2
- Reset: Dùng ít hơn          → Test thứ 3
```

---

### **Rule 3: Features theo dependency (phụ thuộc)**

```
CÂU HỎI: Feature A phụ thuộc vào Feature B?
→ TEST Feature B TRƯỚC Feature A

Ví dụ Todo List:
- Add Todo: Độc lập           → Test trước
- Delete Todo: Cần có todo    → Test sau Add
- Edit Todo: Cần có todo      → Test sau Add
- Filter: Cần có todos        → Test sau Add
```

---

### **Rule 4: Edge Cases luôn cuối cùng**

```
CÂU HỎI: Đây có phải happy path không?
→ NO: Để vào Edge Cases (cuối cùng)

describe('Edge Cases', () => {
  it('should handle empty data')
  it('should handle max value')
  it('should handle errors')
});
```

---

## **🎯 VÍ DỤ CỤ THỂ**

### **Example 1: Counter**

#### **Bước 1: Phân tích user flow**

```
User Journey:
1. Mở app → Thấy count = 0
2. Click + → Count tăng
3. Click + nhiều → Count tăng đến max
4. Click - → Count giảm
5. Click Reset → Về 0
6. Test limit max/min
```

#### **Bước 2: Sắp xếp test**

```typescript
describe('Counter', () => {
  // 1. FIRST - Mở app
  describe('Initial Render', () => {
    it('should show count 0')
    it('should show all buttons')
    it('should have decrement disabled')
  });

  // 2. THEN - Action phổ biến nhất
  describe('Increment Functionality', () => {
    it('should increment when clicked')
    it('should increment multiple times')
    it('should stop at max')
  });

  // 3. THEN - Action phổ biến thứ 2
  describe('Decrement Functionality', () => {
    it('should decrement when clicked')
    it('should stop at min')
  });

  // 4. THEN - Action ít dùng hơn
  describe('Reset Functionality', () => {
    it('should reset to 0')
  });

  // 5. FINALLY - Special cases
  describe('Edge Cases', () => {
    it('should handle rapid clicks')
    it('should maintain state')
  });
});
```

---

### **Example 2: Login Form**

#### **Bước 1: User journey**

```
1. Mở form → Thấy email/password inputs
2. Nhập email → Validate
3. Nhập password → Validate
4. Click submit → Kiểm tra
5. Thấy error/success
```

#### **Bước 2: Sắp xếp test**

```typescript
describe('Login Form', () => {
  // 1. User mở form
  describe('Initial Render', () => {
    it('should show email and password inputs')
    it('should show submit button disabled')
  });

  // 2. User nhập email (làm đầu tiên)
  describe('Email Input', () => {
    it('should accept valid email')
    it('should show error for invalid email')
    it('should clear error when corrected')
  });

  // 3. User nhập password (làm tiếp theo)
  describe('Password Input', () => {
    it('should accept password')
    it('should show error for short password')
    it('should hide/show password')
  });

  // 4. User submit (làm cuối)
  describe('Form Submission', () => {
    it('should enable submit when valid')
    it('should disable submit when invalid')
    it('should submit with valid data')
    it('should show error on failure')
  });

  // 5. Edge cases
  describe('Edge Cases', () => {
    it('should handle network errors')
    it('should prevent double submission')
  });
});
```

---

### **Example 3: Todo List**

#### **Bước 1: User journey**

```
1. Mở app → Thấy empty list
2. Add todo → Nhập text
3. Xem todos
4. Mark complete
5. Delete todo
6. Filter todos
```

#### **Bước 2: Sắp xếp test**

```typescript
describe('Todo List', () => {
  // 1. Mở app
  describe('Initial Render', () => {
    it('should show empty list')
    it('should show add input')
  });

  // 2. Add (Làm đầu tiên, dependency cho các feature khác)
  describe('Add Todo', () => {
    it('should add todo when submitted')
    it('should clear input after adding')
    it('should not add empty todo')
  });

  // 3. Display (Xem todos sau khi add)
  describe('Display Todos', () => {
    it('should show all todos')
    it('should show todo count')
  });

  // 4. Toggle (Thao tác phổ biến)
  describe('Toggle Complete', () => {
    it('should mark as complete')
    it('should unmark complete')
    it('should apply strikethrough')
  });

  // 5. Delete (Ít dùng hơn)
  describe('Delete Todo', () => {
    it('should remove todo')
    it('should update count')
  });

  // 6. Filter (Feature nâng cao)
  describe('Filter Todos', () => {
    it('should show all')
    it('should show active only')
    it('should show completed only')
  });

  // 7. Edge cases
  describe('Edge Cases', () => {
    it('should handle long text')
    it('should handle many todos')
  });
});
```

---

## **📊 TEMPLATE DECISION MATRIX**

```
THỨ TỰ | CRITERIA | VÍ DỤ
-------|----------|-------
1      | Initial state | "Initial Render"
2      | Most frequent action | "Add item", "Search"
3      | Required for others | "Login" (before dashboard)
4      | Primary features | "Edit", "Delete"
5      | Secondary features | "Filter", "Sort"
6      | Edge cases | "Empty state", "Max limit"
```

---

## **🎨 QUY TRÌNH VIẾT TEST - STEP BY STEP**

### **STEP 1: Đọc component JSX**

```typescript
// Counter.tsx
return (
  <div>
    <h1>Count: {count}</h1>           // 1. User thấy đầu tiên
    <button onClick={increment}>+</button>  // 2. Action
    <button onClick={decrement}>-</button>  // 3. Action
    <button onClick={reset}>Reset</button>  // 4. Action
  </div>
);
```

---

### **STEP 2: Vẽ user flow**

```
📱 User opens app
   ↓
👀 Sees count = 0
   ↓
👆 Clicks increment (+)
   ↓
👀 Sees count = 1
   ↓
👆 Clicks decrement (-)
   ↓
👀 Sees count = 0
   ↓
👆 Clicks reset
```

---

### **STEP 3: List features theo priority**

```
PRIORITY 1 (Must have):
- Initial render
- Increment
- Decrement

PRIORITY 2 (Important):
- Reset
- Min/Max validation

PRIORITY 3 (Edge cases):
- Rapid clicks
- State persistence
```

---

### **STEP 4: Tạo describe structure**

```typescript
describe('Counter', () => {
  describe('Initial Render', () => {})     // Priority 1
  describe('Increment', () => {})          // Priority 1
  describe('Decrement', () => {})          // Priority 1
  describe('Reset', () => {})              // Priority 2
  describe('Edge Cases', () => {})         // Priority 3
});
```

---

### **STEP 5: Viết test cases từng block**

```typescript
describe('Increment', () => {
  // Happy path đầu tiên
  it('should increment when clicked')
  
  // Variations tiếp theo
  it('should increment multiple times')
  
  // Edge cases cuối cùng
  it('should not exceed max')
});
```

---

## **💡 ANTI-PATTERNS - TRÁNH**

### **❌ SAI - Theo code structure**

```typescript
describe('Counter', () => {
  describe('useState', () => {})           // Code thinking
  describe('useEffect', () => {})          // Code thinking
  describe('handleIncrement', () => {})    // Implementation detail
  describe('handleDecrement', () => {})    // Implementation detail
});
```

### **❌ SAI - Không theo user flow**

```typescript
describe('Counter', () => {
  describe('Edge Cases', () => {})         // Sao edge case lại đầu tiên?
  describe('Reset', () => {})              // Reset trước increment?
  describe('Increment', () => {})
  describe('Initial Render', () => {})     // Cuối cùng mới render?
});
```

### **❌ SAI - Quá chi tiết implementation**

```typescript
describe('Counter', () => {
  describe('count state', () => {})        // Testing state (internal)
  describe('setCount function', () => {})  // Testing implementation
  describe('render optimization', () => {}) // Testing React internals
});
```

---

## **✅ CHECKLIST - TỰ KIỂM TRA**

```
□ Initial Render ở đầu tiên?
□ Features sắp xếp theo user flow tự nhiên?
□ Dependencies được test trước dependents?
□ Edge Cases ở cuối cùng?
□ Không test implementation details?
□ Tên describe blocks mô tả behavior, không phải code?
□ Đọc test như đọc user manual?
```

---

## **📝 TÓM TẮT - CÔNG THỨC**

```
BƯỚC 1: Phân tích user journey
   ↓
BƯỚC 2: List features theo priority
   ↓
BƯỚC 3: Sắp xếp theo template:
   1. Initial Render
   2. Most frequent action
   3. Less frequent actions
   4. Edge cases
   ↓
BƯỚC 4: Viết test từng block theo AAA
```

---

## **🎯 GOLDEN RULE**

```
"Đọc test suite như đọc user manual,
 không phải như đọc source code"

Nếu developer mới đọc test của bạn,
họ phải hiểu được:
1. Component làm gì
2. User dùng nó như thế nào
3. Các trường hợp đặc biệt là gì
```

**Follow template này, bạn sẽ có test suite clean & maintainable!** 🚀