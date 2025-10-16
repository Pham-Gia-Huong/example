# 🎨 QUY TRÌNH VIẾT SCSS - "OUTSIDE TO INSIDE"

## **NGUYÊN TẮC VÀNG**

```
1. LAYOUT (Bố cục) → Vị trí, kích thước, spacing
2. APPEARANCE (Hình thức) → Màu sắc, border, background
3. TYPOGRAPHY (Typography) → Font, size, weight
4  Interaction -> cursor, transition
4. STATES (Trạng thái) → Hover, active, disabled
5. RESPONSIVE (Đáp ứng) → Mobile, tablet
```

---

## **LAYER BY LAYER - ÁP DỤNG VÀO TIC-TAC-TOE**

### **🎯 Layer 1: Container Layout (Khung chính)**

**Tư duy:** "Component này nằm ở đâu trên màn hình?"

```scss
// CaroTest.scss

.caro-test {
  // LAYOUT - Căn giữa màn hình
  max-width: 500px;         // Giới hạn độ rộng
  margin: 0 auto;           // Căn giữa ngang
  padding: 32px;            // Khoảng cách lề trong
  
  // APPEARANCE - Tùy chọn
  // background: #f9f9f9;   // Nền nhạt (nếu cần)
  // border-radius: 16px;   // Bo góc (nếu cần)
  
  // TYPOGRAPHY
  text-align: center;       // Căn giữa text
}
```

**Kết quả:** Component được căn giữa, không bị dính sát edge

---

### **🎯 Layer 2: Grid Layout (Bàn cờ 3x3)**

**Tư duy:** "Bàn cờ trông như thế nào? 3 hàng x 3 cột"

```scss
.caro-test {
  // ... existing code ...
  
  .boards {
    // LAYOUT - CSS Grid cho 3x3
    display: grid;
    grid-template-columns: repeat(3, 1fr);  // 3 cột bằng nhau
    grid-template-rows: repeat(3, 1fr);     // 3 hàng bằng nhau
    gap: 8px;                               // Khoảng cách giữa các ô
    
    // SIZING
    max-width: 300px;       // Giới hạn kích thước bàn cờ
    margin: 24px auto;      // Căn giữa + khoảng cách trên/dưới
  }
}
```

**Kết quả:** Có bàn cờ 3x3 với khoảng cách đều

---

### **🎯 Layer 3: Cell Styling (Từng ô cờ)**

**Tư duy:** "Mỗi ô trông như nào? Hình vuông, có border"

```scss
.caro-test {
  // ... existing code ...
  
  .boards {
    // ... existing code ...
    
    // Nested selector cho từng ô
    div {  // hoặc dùng class .cell
      // LAYOUT - Ô vuông
      aspect-ratio: 1;              // Tỷ lệ 1:1 (vuông)
      display: flex;                // Dùng flexbox
      align-items: center;          // Căn giữa dọc
      justify-content: center;      // Căn giữa ngang
      
      // APPEARANCE
      background: white;            // Nền trắng
      border: 2px solid #ddd;       // Viền xám nhạt
      border-radius: 8px;           // Bo góc
      
      // TYPOGRAPHY
      font-size: 48px;              // Chữ to
      font-weight: bold;            // Chữ đậm
      
      // INTERACTION
      cursor: pointer;              // Con trỏ chuột dạng pointer
      transition: all 0.2s;         // Animation mượt
    }
  }
}
```

**Kết quả:** Các ô vuông đẹp, có viền, chữ căn giữa

---

### **🎯 Layer 4: Interactive States (Hover, Active)**

**Tư duy:** "Khi user hover/click thì có gì thay đổi?"

```scss
.caro-test {
  .boards {
    div {
      // ... existing code ...
      
      // HOVER STATE
      &:hover {
        background: #f5f5f5;        // Nền xám nhạt khi hover
        border-color: #2196f3;      // Viền xanh khi hover
        transform: scale(1.05);      // Phóng to nhẹ
      }
      
      // ACTIVE STATE (khi click)
      &:active {
        transform: scale(0.95);      // Thu nhỏ khi click
      }
    }
  }
}
```

---

### **🎯 Layer 5: Cell States (X, O, Filled)**

**Tư duy:** "Ô đã đánh và ô trống khác nhau thế nào?"

Trước tiên, update JSX để thêm classes:

```tsx
// CaroTest.tsx
<div className="boards">
  {boards.map((cell, index) => (
    <div 
      key={index}
      className={`cell ${cell ? 'filled' : ''} ${cell === 'X' ? 'x' : cell === 'O' ? 'o' : ''}`}
    >
      {cell}
    </div>
  ))}
</div>
```

Sau đó viết SCSS:

```scss
.caro-test {
  .boards {
    .cell {
      // ... existing code ...
      
      // FILLED STATE (ô đã đánh)
      &.filled {
        cursor: not-allowed;        // Không cho click
        
        &:hover {
          background: white;        // Không đổi màu khi hover
          border-color: #ddd;       // Giữ nguyên border
          transform: none;          // Không phóng to
        }
      }
      
      // X PLAYER
      &.x {
        color: #2196f3;             // Màu xanh
      }
      
      // O PLAYER
      &.o {
        color: #f44336;             // Màu đỏ
      }
    }
  }
}
```

---

### **🎯 Layer 6: Additional UI Elements**

Khi thêm title, scoreboard, buttons, v.v.:

```scss
.caro-test {
  // ... existing code ...
  
  // TITLE
  .game-title {
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 24px;
    color: #333;
  }
  
  // SCOREBOARD
  .scoreboard {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 24px;
    margin-bottom: 24px;
    padding: 16px;
    background: #f5f5f5;
    border-radius: 8px;
    
    .score-item {
      display: flex;
      flex-direction: column;
      gap: 8px;
      
      .player-label {
        font-size: 14px;
        color: #666;
      }
      
      .score {
        font-size: 32px;
        font-weight: bold;
        color: #333;
      }
    }
    
    .score-divider {
      font-size: 32px;
      font-weight: bold;
      color: #999;
    }
  }
  
  // BUTTONS
  .game-controls {
    display: flex;
    gap: 12px;
    justify-content: center;
    margin-top: 24px;
    
    button {
      padding: 12px 24px;
      font-size: 16px;
      font-weight: 600;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
      
      &.btn-primary {
        background: #2196f3;
        color: white;
        
        &:hover {
          background: #1976d2;
        }
      }
      
      &.btn-secondary {
        background: #f5f5f5;
        color: #666;
        
        &:hover {
          background: #e0e0e0;
        }
      }
    }
  }
}
```

---

## **📋 CHECKLIST VIẾT SCSS CHO BẤT KỲ COMPONENT NÀO**

### **Bước 1: Phân tích cấu trúc HTML**
```
.parent
  .child-1
    .grandchild-1
    .grandchild-2
  .child-2
```

### **Bước 2: Viết từ ngoài vào trong**
```scss
// 1. Container chính
.parent {
  // Layout properties
  
  // 2. Children
  .child-1 {
    // Layout properties
    
    // 3. Grandchildren
    .grandchild-1 { }
    .grandchild-2 { }
  }
  
  .child-2 { }
}
```

### **Bước 3: Properties theo thứ tự**
```scss
.element {
  // 1. POSITIONING
  position: relative;
  top: 0;
  left: 0;
  
  // 2. DISPLAY & BOX MODEL
  display: flex;
  width: 100%;
  height: auto;
  margin: 0;
  padding: 16px;
  
  // 3. VISUAL
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  
  // 4. TYPOGRAPHY
  font-size: 16px;
  font-weight: 400;
  color: #333;
  text-align: center;
  
  // 5. MISC
  cursor: pointer;
  transition: all 0.2s;
  
  // 6. PSEUDO-CLASSES
  &:hover { }
  &:active { }
  &:focus { }
  
  // 7. MODIFIERS
  &.active { }
  &.disabled { }
  
  // 8. CHILDREN
  .child { }
}
```

---

## **💡 MẸO HAY KHI VIẾT SCSS**

### **Mẹo 1: Dùng CSS Variables cho màu sắc**
```scss
// _variables.scss
:root {
  --color-primary: #2196f3;
  --color-secondary: #f44336;
  --color-gray-light: #f5f5f5;
  --color-gray-dark: #333;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
}

// Sử dụng
.cell {
  background: var(--color-gray-light);
  padding: var(--spacing-md);
}
```

### **Mẹo 2: Dùng SCSS Variables/Mixins**
```scss
// Variables
$color-primary: #2196f3;
$border-radius: 8px;
$transition: all 0.2s;

// Mixin
@mixin flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

// Sử dụng
.cell {
  @include flex-center;
  border-radius: $border-radius;
  transition: $transition;
}
```

### **Mẹo 3: Mobile-first approach**
```scss
.boards {
  // Mobile (default)
  grid-template-columns: repeat(3, 1fr);
  max-width: 250px;
  gap: 4px;
  
  // Tablet
  @media (min-width: 768px) {
    max-width: 300px;
    gap: 8px;
  }
  
  // Desktop
  @media (min-width: 1024px) {
    max-width: 350px;
    gap: 12px;
  }
}
```

### **Mẹo 4: BEM Naming (nếu thích)**
```scss
// Block
.caro-game { }

// Element
.caro-game__board { }
.caro-game__cell { }
.caro-game__score { }

// Modifier
.caro-game__cell--filled { }
.caro-game__cell--x { }
.caro-game__cell--o { }
```

---

## **🎯 CODE HOÀN CHỈNH CHO CaroTest.scss**

Đây là version hoàn chỉnh bạn có thể copy:

```scss
// src/pages/CaroTest/CaroTest.scss

.caro-test {
  // Container
  max-width: 500px;
  margin: 0 auto;
  padding: 32px;
  text-align: center;
  
  // Title (khi bạn thêm)
  .game-title {
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 24px;
    color: #333;
  }
  
  // Game Board
  .boards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: 8px;
    max-width: 300px;
    margin: 24px auto;
    
    // Cells
    div {
      // Layout
      aspect-ratio: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      
      // Appearance
      background: white;
      border: 2px solid #ddd;
      border-radius: 8px;
      
      // Typography
      font-size: 48px;
      font-weight: bold;
      
      // Interaction
      cursor: pointer;
      transition: all 0.2s;
      
      // Hover state
      &:hover:not(.filled) {
        background: #f5f5f5;
        border-color: #2196f3;
        transform: scale(1.05);
      }
      
      // Active state
      &:active:not(.filled) {
        transform: scale(0.95);
      }
      
      // Filled cells
      &.filled {
        cursor: not-allowed;
      }
      
      // Player X
      &.x {
        color: #2196f3;
      }
      
      // Player O
      &.o {
        color: #f44336;
      }
    }
  }
}
```

---

## **🔥 WORKFLOW THỰC TẾ**

### **Khi code component mới:**

```
1. Viết JSX cơ bản
   → Test trong browser (xấu không sao)

2. Viết SCSS Layer 1 (Container)
   → Refresh → Xem đã căn giữa chưa

3. Viết SCSS Layer 2 (Grid/Layout)
   → Refresh → Xem bố cục đã đúng chưa

4. Viết SCSS Layer 3 (Elements)
   → Refresh → Xem từng phần tử

5. Viết SCSS Layer 4 (States)
   → Test hover, click

6. Adjust & Polish
   → Chỉnh spacing, màu sắc, animation
```

---

## **📚 TÓM TẮT**

**Quy trình viết SCSS:**
1. ✅ Container layout (căn giữa, padding)
2. ✅ Grid/Flex layout (bố cục con)
3. ✅ Element styling (màu, border, font)
4. ✅ Interactive states (hover, active)
5. ✅ Modifiers (filled, x, o)
6. ✅ Polish (animation, responsive)

**Nhớ:**
- Viết từ ngoài vào trong (outside-in)
- Test sau mỗi layer
- Dùng variables cho giá trị lặp lại
- Mobile-first nếu làm responsive

Bạn thử áp dụng vào CaroTest xem! Có thắc mắc gì cứ hỏi nhé! 🎨