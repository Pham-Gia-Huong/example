# 🎯 HƯỚNG DẪN STEP-BY-STEP HOÀN CHỈNH: TỪ 0 ĐẾN XONG

Tôi sẽ hướng dẫn bạn code lại **Tic-Tac-Toe từ đầu**, từng bước một, không bỏ sót chi tiết nào!

---

## **📋 PHASE 0: PLANNING (5-10 phút)**

### **Bước 0.1: Viết Requirements trên giấy**

```
TIC-TAC-TOE REQUIREMENTS:
========================

CHỨC NĂNG:
- 2 người chơi (X và O) 
- Chơi luân phiên
- Click vào ô để đánh dấu
- Kiểm tra thắng thua (3 ô liên tiếp)
- Đếm điểm qua các vòng
- Reset game

UI CẦN:
- Bàn cờ 3x3
- Hiển thị lượt chơi hiện tại
- Hiển thị điểm số
- Button Reset
```

### **Bước 0.2: Vẽ Mockup (trên giấy hoặc Figma)**

```
┌─────────────────────────────┐
│     Tic-Tac-Toe Game        │
├─────────────────────────────┤
│   Player X: 0 - 0 :Player O │
├─────────────────────────────┤
│    Current Turn: X          │
├─────────────────────────────┤
│   ┌───┬───┬───┐            │
│   │   │   │   │            │
│   ├───┼───┼───┤            │
│   │   │ X │   │            │
│   ├───┼───┼───┤            │
│   │   │   │ O │            │
│   └───┴───┴───┘            │
├─────────────────────────────┤
│      [Reset Game]           │
└─────────────────────────────┘
```

### **Bước 0.3: Liệt kê States cần thiết**

```typescript
// Cần những state gì?
- board: Player[]           // Bàn cờ 9 ô
- currentPlayer: 'X' | 'O'  // Lượt chơi
- scores: { X: 0, O: 0 }    // Điểm số
- winner: ... | null        // Người thắng
- gameOver: boolean         // Trạng thái kết thúc
```

---

## **🚀 PHASE 1: SETUP & SKELETON (5 phút)**

### **STEP 1: Tạo file component**

```bash
# Tạo folder và files
src/pages/CaroTest/
  ├── CaroTest.tsx
  └── CaroTest.scss
```

### **STEP 2: Code cơ bản nhất - Version 0.1**

**File: `CaroTest.tsx`**
```typescript
import React from 'react';
import './CaroTest.scss';

const CaroTest = () => {
  return (
    <div className="caro-test">
      <h1>Tic-Tac-Toe</h1>
    </div>
  );
};

export default CaroTest;
```

**File: `CaroTest.scss`**
```scss
.caro-test {
  max-width: 500px;
  margin: 0 auto;
  padding: 32px;
  text-align: center;
  
  h1 {
    font-size: 32px;
    margin-bottom: 24px;
  }
}
```

**✅ TEST:** Chạy app, xem có hiện "Tic-Tac-Toe" không?

---

## **🎨 PHASE 2: BUILD UI SKELETON (10 phút)**

### **STEP 3: Thêm bàn cờ hardcode - Version 0.2**

**Update `CaroTest.tsx`:**
```typescript
import React from 'react';
import './CaroTest.scss';

const CaroTest = () => {
  return (
    <div className="caro-test">
      <h1>Tic-Tac-Toe</h1>
      
      {/* Bàn cờ hardcode */}
      <div className="board">
        <div className="cell">1</div>
        <div className="cell">2</div>
        <div className="cell">3</div>
        <div className="cell">4</div>
        <div className="cell">5</div>
        <div className="cell">6</div>
        <div className="cell">7</div>
        <div className="cell">8</div>
        <div className="cell">9</div>
      </div>
    </div>
  );
};

export default CaroTest;
```

**✅ TEST:** Xem có 9 số từ 1-9 hiển thị không?

---

### **STEP 4: Style bàn cờ thành Grid 3x3 - Version 0.2.1**

**Update `CaroTest.scss`:**
```scss
.caro-test {
  max-width: 500px;
  margin: 0 auto;
  padding: 32px;
  text-align: center;
  
  h1 {
    font-size: 32px;
    margin-bottom: 24px;
  }
  
  // THÊM MỚI: Board styling
  .board {
    display: grid;
    grid-template-columns: repeat(3, 1fr);  // 3 cột
    grid-template-rows: repeat(3, 1fr);     // 3 hàng
    gap: 8px;                               // Khoảng cách
    max-width: 300px;
    margin: 0 auto;
  }
}
```

**✅ TEST:** Xem có thành lưới 3x3 không?

---

### **STEP 5: Style từng ô cờ - Version 0.2.2**

**Update `CaroTest.scss`:**
```scss
.caro-test {
  // ... existing code ...
  
  .board {
    // ... existing code ...
    
    // THÊM MỚI: Cell styling
    .cell {
      aspect-ratio: 1;              // Vuông
      display: flex;
      align-items: center;
      justify-content: center;
      
      background: white;
      border: 2px solid #ddd;
      border-radius: 8px;
      
      font-size: 48px;
      font-weight: bold;
      
      cursor: pointer;
      transition: all 0.2s;
      
      &:hover {
        background: #f5f5f5;
        border-color: #2196f3;
      }
    }
  }
}
```

**✅ TEST:** Hover vào các ô, xem có đổi màu không?

---

## **⚙️ PHASE 3: ADD DATA & BASIC LOGIC (15 phút)**

### **STEP 6: Thay hardcode bằng state - Version 0.3**

**Update `CaroTest.tsx`:**
```typescript
import React, { useState } from 'react';
import './CaroTest.scss';

type Player = 'X' | 'O' | null;
type Board = Player[];

const CaroTest = () => {
  // THÊM MỚI: State
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  
  return (
    <div className="caro-test">
      <h1>Tic-Tac-Toe</h1>
      
      {/* THAY ĐỔI: Dùng map thay vì hardcode */}
      <div className="board">
        {board.map((cell, index) => (
          <div key={index} className="cell">
            {cell || index + 1}  {/* Hiện X/O hoặc số thứ tự */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaroTest;
```

**✅ TEST:** Vẫn thấy số 1-9 như cũ (vì board đang toàn null)

---

### **STEP 7: Thêm click handler cơ bản - Version 0.4**

**Update `CaroTest.tsx`:**
```typescript
import React, { useState } from 'react';
import './CaroTest.scss';

type Player = 'X' | 'O' | null;
type Board = Player[];

const CaroTest = () => {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  
  // THÊM MỚI: Click handler
  const handleCellClick = (index: number) => {
    console.log('Clicked cell:', index);  // Debug
    
    const newBoard = [...board];
    newBoard[index] = 'X';  // Tạm thời luôn đánh X
    setBoard(newBoard);
  };
  
  return (
    <div className="caro-test">
      <h1>Tic-Tac-Toe</h1>
      
      <div className="board">
        {board.map((cell, index) => (
          <div 
            key={index} 
            className="cell"
            onClick={() => handleCellClick(index)}  {/* THÊM onClick */}
          >
            {cell || ''}  {/* Hiện X hoặc trống */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaroTest;
```

**✅ TEST:** Click vào ô → Thấy chữ X xuất hiện

---

### **STEP 8: Thêm luân phiên X-O - Version 0.5**

**Update `CaroTest.tsx`:**
```typescript
import React, { useState } from 'react';
import './CaroTest.scss';

type Player = 'X' | 'O' | null;
type Board = Player[];

const CaroTest = () => {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');  // THÊM MỚI
  
  const handleCellClick = (index: number) => {
    // THÊM: Kiểm tra ô đã đánh chưa
    if (board[index]) {
      console.log('Cell already filled!');
      return;
    }
    
    const newBoard = [...board];
    newBoard[index] = currentPlayer;  // THAY ĐỔI: Dùng currentPlayer
    setBoard(newBoard);
    
    // THÊM MỚI: Đổi lượt
    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
  };
  
  return (
    <div className="caro-test">
      <h1>Tic-Tac-Toe</h1>
      
      {/* THÊM MỚI: Hiển thị lượt chơi */}
      <div className="current-turn">
        Current Turn: <span>{currentPlayer}</span>
      </div>
      
      <div className="board">
        {board.map((cell, index) => (
          <div 
            key={index} 
            className="cell"
            onClick={() => handleCellClick(index)}
          >
            {cell || ''}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaroTest;
```

**Update `CaroTest.scss`:**
```scss
.caro-test {
  // ... existing code ...
  
  // THÊM MỚI: Current turn styling
  .current-turn {
    font-size: 18px;
    margin-bottom: 16px;
    color: #666;
    
    span {
      font-weight: bold;
      color: #2196f3;
    }
  }
  
  // ... existing board code ...
}
```

**✅ TEST:** 
- Click ô đầu → Thấy X
- Click ô khác → Thấy O
- Text "Current Turn" đổi X→O→X

---

### **STEP 9: Style cho X và O khác màu - Version 0.5.1**

**Update `CaroTest.tsx`:**
```typescript
// ... existing code ...

<div className="board">
  {board.map((cell, index) => (
    <div 
      key={index} 
      className={`cell ${cell === 'X' ? 'x' : cell === 'O' ? 'o' : ''}`}  // THÊM class
      onClick={() => handleCellClick(index)}
    >
      {cell || ''}
    </div>
  ))}
</div>
```

**Update `CaroTest.scss`:**
```scss
.caro-test {
  .board {
    .cell {
      // ... existing code ...
      
      // THÊM MỚI: Màu sắc cho X và O
      &.x {
        color: #2196f3;  // Xanh
      }
      
      &.o {
        color: #f44336;  // Đỏ
      }
    }
  }
}
```

**✅ TEST:** X màu xanh, O màu đỏ

---

## **🏆 PHASE 4: WIN/LOSE LOGIC (20 phút)**

### **STEP 10: Thêm function kiểm tra thắng - Version 0.6**

**Update `CaroTest.tsx`:**
```typescript
import React, { useState } from 'react';
import './CaroTest.scss';

type Player = 'X' | 'O' | null;
type Board = Player[];

const CaroTest = () => {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
  
  // THÊM MỚI: Function kiểm tra thắng
  const checkWinner = (board: Board): 'X' | 'O' | 'Draw' | null => {
    // Các đường thắng
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],  // Hàng ngang
      [0, 3, 6], [1, 4, 7], [2, 5, 8],  // Hàng dọc
      [0, 4, 8], [2, 4, 6],             // Đường chéo
    ];
    
    // Kiểm tra từng đường
    for (let line of lines) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];  // Trả về 'X' hoặc 'O'
      }
    }
    
    // Kiểm tra hòa
    if (board.every(cell => cell !== null)) {
      return 'Draw';
    }
    
    return null;  // Game còn tiếp tục
  };
  
  const handleCellClick = (index: number) => {
    if (board[index]) return;
    
    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);
    
    // THÊM MỚI: Kiểm tra kết quả
    const result = checkWinner(newBoard);
    console.log('Result:', result);  // Debug
    
    if (result) {
      alert(`Game Over! ${result === 'Draw' ? 'Draw!' : `Winner: ${result}`}`);
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };
  
  return (
    <div className="caro-test">
      <h1>Tic-Tac-Toe</h1>
      
      <div className="current-turn">
        Current Turn: <span>{currentPlayer}</span>
      </div>
      
      <div className="board">
        {board.map((cell, index) => (
          <div 
            key={index} 
            className={`cell ${cell === 'X' ? 'x' : cell === 'O' ? 'o' : ''}`}
            onClick={() => handleCellClick(index)}
          >
            {cell || ''}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaroTest;
```

**✅ TEST:** 
- Đánh 3 ô liên tiếp → Alert hiện "Winner: X"
- Đánh đầy bàn cờ không ai thắng → Alert "Draw!"

---

### **STEP 11: Thay alert bằng UI đẹp hơn - Version 0.7**

**Update `CaroTest.tsx`:**
```typescript
const CaroTest = () => {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
  const [winner, setWinner] = useState<'X' | 'O' | 'Draw' | null>(null);  // THÊM MỚI
  const [gameOver, setGameOver] = useState(false);  // THÊM MỚI
  
  // ... checkWinner function ...
  
  const handleCellClick = (index: number) => {
    if (gameOver || board[index]) return;  // THAY ĐỔI: Thêm check gameOver
    
    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);
    
    const result = checkWinner(newBoard);
    
    if (result) {
      setWinner(result);      // THAY ĐỔI: Set state thay vì alert
      setGameOver(true);
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };
  
  return (
    <div className="caro-test">
      <h1>Tic-Tac-Toe</h1>
      
      {/* THAY ĐỔI: Hiện current turn khi chưa game over */}
      {!gameOver && (
        <div className="current-turn">
          Current Turn: <span>{currentPlayer}</span>
        </div>
      )}
      
      {/* THÊM MỚI: Hiện kết quả */}
      {winner && (
        <div className="result">
          {winner === 'Draw' ? "It's a Draw!" : `Player ${winner} Wins!`}
        </div>
      )}
      
      <div className="board">
        {/* ... existing board code ... */}
      </div>
    </div>
  );
};
```

**Update `CaroTest.scss`:**
```scss
.caro-test {
  // ... existing code ...
  
  // THÊM MỚI: Result styling
  .result {
    font-size: 24px;
    font-weight: bold;
    color: #4caf50;
    margin-bottom: 16px;
    padding: 16px;
    background: #e8f5e9;
    border-radius: 8px;
  }
}
```

**✅ TEST:** Khi thắng → Thấy box xanh hiện "Player X Wins!"

---

### **STEP 12: Thêm nút Reset - Version 0.8**

**Update `CaroTest.tsx`:**
```typescript
const CaroTest = () => {
  // ... existing states ...
  
  // THÊM MỚI: Reset function
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setGameOver(false);
  };
  
  return (
    <div className="caro-test">
      <h1>Tic-Tac-Toe</h1>
      
      {!gameOver && (
        <div className="current-turn">
          Current Turn: <span>{currentPlayer}</span>
        </div>
      )}
      
      {winner && (
        <div className="result">
          {winner === 'Draw' ? "It's a Draw!" : `Player ${winner} Wins!`}
        </div>
      )}
      
      <div className="board">
        {board.map((cell, index) => (
          <div 
            key={index} 
            className={`cell ${cell === 'X' ? 'x' : cell === 'O' ? 'o' : ''}`}
            onClick={() => handleCellClick(index)}
          >
            {cell || ''}
          </div>
        ))}
      </div>
      
      {/* THÊM MỚI: Reset button */}
      <button className="btn-reset" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
};
```

**Update `CaroTest.scss`:**
```scss
.caro-test {
  // ... existing code ...
  
  // THÊM MỚI: Button styling
  .btn-reset {
    margin-top: 24px;
    padding: 12px 32px;
    font-size: 16px;
    font-weight: 600;
    background: #2196f3;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
    
    &:hover {
      background: #1976d2;
    }
    
    &:active {
      transform: scale(0.98);
    }
  }
}
```

**✅ TEST:** Click Reset → Game về trạng thái ban đầu

---

## **📊 PHASE 5: ADD SCOREBOARD (15 phút)**

### **STEP 13: Thêm điểm số - Version 0.9**

**Update `CaroTest.tsx`:**
```typescript
const CaroTest = () => {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
  const [winner, setWinner] = useState<'X' | 'O' | 'Draw' | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [scores, setScores] = useState({ X: 0, O: 0 });  // THÊM MỚI
  
  const handleCellClick = (index: number) => {
    if (gameOver || board[index]) return;
    
    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);
    
    const result = checkWinner(newBoard);
    
    if (result) {
      setWinner(result);
      setGameOver(true);
      
      // THÊM MỚI: Cập nhật điểm
      if (result !== 'Draw') {
        setScores(prev => ({
          ...prev,
          [result]: prev[result] + 1
        }));
      }
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };
  
  // THAY ĐỔI: Reset chỉ reset vòng, không reset điểm
  const resetRound = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setGameOver(false);
  };
  
  // THÊM MỚI: Reset cả điểm
  const resetAll = () => {
    resetRound();
    setScores({ X: 0, O: 0 });
  };
  
  return (
    <div className="caro-test">
      <h1>Tic-Tac-Toe</h1>
      
      {/* THÊM MỚI: Scoreboard */}
      <div className="scoreboard">
        <div className="score-item">
          <span className="label">Player X</span>
          <span className="score">{scores.X}</span>
        </div>
        <div className="divider">-</div>
        <div className="score-item">
          <span className="label">Player O</span>
          <span className="score">{scores.O}</span>
        </div>
      </div>
      
      {!gameOver && (
        <div className="current-turn">
          Current Turn: <span>{currentPlayer}</span>
        </div>
      )}
      
      {winner && (
        <div className="result">
          {winner === 'Draw' ? "It's a Draw!" : `Player ${winner} Wins!`}
        </div>
      )}
      
      <div className="board">
        {/* ... existing board code ... */}
      </div>
      
      {/* THAY ĐỔI: 2 buttons */}
      <div className="controls">
        {gameOver && (
          <button className="btn-primary" onClick={resetRound}>
            Next Round
          </button>
        )}
        <button className="btn-secondary" onClick={resetAll}>
          Reset All
        </button>
      </div>
    </div>
  );
};
```

**Update `CaroTest.scss`:**
```scss
.caro-test {
  // ... existing code ...
  
  // THÊM MỚI: Scoreboard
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
      gap: 4px;
      
      .label {
        font-size: 14px;
        color: #666;
      }
      
      .score {
        font-size: 32px;
        font-weight: bold;
        color: #333;
      }
    }
    
    .divider {
      font-size: 32px;
      font-weight: bold;
      color: #999;
    }
  }
  
  // THAY ĐỔI: Controls với nhiều buttons
  .controls {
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

**✅ TEST:** 
- Chơi và thắng → Điểm tăng lên
- Click "Next Round" → Bàn cờ reset, điểm giữ nguyên
- Click "Reset All" → Cả bàn cờ và điểm đều reset

---

## **✨ PHASE 6: POLISH & UX (10 phút)**

### **STEP 14: Thêm animation và effects - Version 1.0**

**Update `CaroTest.scss`:**
```scss
.caro-test {
  // ... existing code ...
  
  .board {
    .cell {
      // ... existing code ...
      
      // THÊM MỚI: Disable khi game over
      &.disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }
      
      // CẢI THIỆN: Hover chỉ khi ô trống
      &:hover:not(.filled) {
        background: #f5f5f5;
        border-color: #2196f3;
        transform: scale(1.05);
      }
      
      // THÊM MỚI: Animation khi filled
      &.filled {
        animation: pop 0.3s ease;
      }
    }
  }
}

// THÊM MỚI: Keyframe animation
@keyframes pop {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}
```

**Update `CaroTest.tsx`:**
```typescript
<div className="board">
  {board.map((cell, index) => (
    <div 
      key={index} 
      className={`cell 
        ${cell === 'X' ? 'x' : cell === 'O' ? 'o' : ''} 
        ${cell ? 'filled' : ''}
        ${gameOver ? 'disabled' : ''}
      `}
      onClick={() => handleCellClick(index)}
    >
      {cell || ''}
    </div>
  ))}
</div>
```

**✅ TEST:** Click ô → Có animation phóng to nhỏ

---

## **📦 CODE HOÀN CHỈNH CUỐI CÙNG**

### **File: `CaroTest.tsx`**

```typescript
import React, { useState } from 'react';
import './CaroTest.scss';

type Player = 'X' | 'O' | null;
type Board = Player[];

const CaroTest = () => {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
  const [winner, setWinner] = useState<'X' | 'O' | 'Draw' | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [scores, setScores] = useState({ X: 0, O: 0 });

  const checkWinner = (board: Board): 'X' | 'O' | 'Draw' | null => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];

    for (let line of lines) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }

    if (board.every(cell => cell !== null)) {
      return 'Draw';
    }

    return null;
  };

  const handleCellClick = (index: number) => {
    if (gameOver || board[index]) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const result = checkWinner(newBoard);

    if (result) {
      setWinner(result);
      setGameOver(true);

      if (result !== 'Draw') {
        setScores(prev => ({ ...prev, [result]: prev[result] + 1 }));
      }
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  const resetRound = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setGameOver(false);
  };

  const resetAll = () => {
    resetRound();
    setScores({ X: 0, O: 0 });
  };

  return (
    <div className="caro-test">
      <h1>Tic-Tac-Toe</h1>

      <div className="scoreboard">
        <div className="score-item">
          <span className="label">Player X</span>
          <span className="score">{scores.X}</span>
        </div>
        <div className="divider">-</div>
        <div className="score-item">
          <span className="label">Player O</span>
          <span className="score">{scores.O}</span>
        </div>
      </div>

      {!gameOver && (
        <div className="current-turn">
          Current Turn: <span>{currentPlayer}</span>
        </div>
      )}

      {winner && (
        <div className="result">
          {winner === 'Draw' ? "It's a Draw!" : `Player ${winner} Wins!`}
        </div>
      )}

      <div className="board">
        {board.map((cell, index) => (
          <div
            key={index}
            className={`cell 
              ${cell === 'X' ? 'x' : cell === 'O' ? 'o' : ''} 
              ${cell ? 'filled' : ''}
              ${gameOver ? 'disabled' : ''}
            `}
            onClick={() => handleCellClick(index)}
          >
            {cell || ''}
          </div>
        ))}
      </div>

      <div className="controls">
        {gameOver && (
          <button className="btn-primary" onClick={resetRound}>
            Next Round
          </button>
        )}
        <button className="btn-secondary" onClick={resetAll}>
          Reset All
        </button>
      </div>
    </div>
  );
};

export default CaroTest;
```

### **File: `CaroTest.scss`**

```scss
.caro-test {
  max-width: 500px;
  margin: 0 auto;
  padding: 32px;
  text-align: center;

  h1 {
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 24px;
    color: #333;
  }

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
      gap: 4px;

      .label {
        font-size: 14px;
        color: #666;
      }

      .score {
        font-size: 32px;
        font-weight: bold;
        color: #333;
      }
    }

    .divider {
      font-size: 32px;
      font-weight: bold;
      color: #999;
    }
  }

  .current-turn {
    font-size: 18px;
    margin-bottom: 16px;
    color: #666;

    span {
      font-weight: bold;
      color: #2196f3;
    }
  }

  .result {
    font-size: 24px;
    font-weight: bold;
    color: #4caf50;
    margin-bottom: 16px;
    padding: 16px;
    background: #e8f5e9;
    border-radius: 8px;
  }

  .board {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: 8px;
    max-width: 300px;
    margin: 24px auto;

    .cell {
      aspect-ratio: 1;
      display: flex;
      align-items: center;
      justify-content: center;

      background: white;
      border: 2px solid #ddd;
      border-radius: 8px;

      font-size: 48px;
      font-weight: bold;

      cursor: pointer;
      transition: all 0.2s;

      &:hover:not(.filled):not(.disabled) {
        background: #f5f5f5;
        border-color: #2196f3;
        transform: scale(1.05);
      }

      &.filled {
        animation: pop 0.3s ease;
      }

      &.disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }

      &.x {
        color: #2196f3;
      }

      &.o {
        color: #f44336;
      }
    }
  }

  .controls {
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

      &:active {
        transform: scale(0.98);
      }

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

@keyframes pop {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}
```

---

## **📋 TỔNG KẾT QUY TRÌNH**

```
PHASE 0: PLANNING (5-10 min)
├─ Viết requirements
├─ Vẽ mockup
└─ Liệt kê states

PHASE 1: SETUP (5 min)
├─ Tạo files
└─ Code skeleton + title

PHASE 2: UI SKELETON (10 min)
├─ Hardcode HTML
├─ Style container
├─ Style grid
└─ Style cells

PHASE 3: BASIC LOGIC (15 min)
├─ Thêm state
├─ Map qua state
├─ Thêm click handler
├─ Thêm luân phiên
└─ Style X/O khác màu

PHASE 4: GAME LOGIC (20 min)
├─ Function checkWinner
├─ Integrate vào click handler
├─ UI hiển thị kết quả
└─ Button reset

PHASE 5: SCORING (15 min)
├─ State điểm số
├─ UI scoreboard
├─ Cập nhật điểm
└─ Phân biệt reset round vs reset all

PHASE 6: POLISH (10 min)
├─ Animation
├─ Hover effects
└─ Edge cases

TOTAL: ~75 phút
```

---

## **🎯 KEY TAKEAWAYS**

1. **Luôn test sau mỗi bước nhỏ**
2. **Hardcode trước, dynamic sau**
3. **UI trước, logic sau**
4. **Simple trước, complex sau**
5. **Console.log là bạn của bạn**
6. **Không nhảy bước!**

Bạn thử làm theo từng bước này xem! Nếu gặp lỗi ở bước nào, hỏi tôi ngay! 🚀