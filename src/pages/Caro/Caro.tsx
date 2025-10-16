// Complete Caro.tsx
import React, { useState } from 'react';
import './Caro.scss';

type Player = 'X' | 'O' | null;
type Board = Player[];

const Caro = () => {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
  const [scores, setScores] = useState({ X: 0, O: 0 });
  const [winner, setWinner] = useState<'X' | 'O' | 'Draw' | null>(null);
  const [gameOver, setGameOver] = useState(false);

  const checkWinner = (board: Board): 'X' | 'O' | 'Draw' | null => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
      [0, 4, 8], [2, 4, 6],            // Diagonals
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
        const newScores = { ...scores };
        newScores[result]++;
        setScores(newScores);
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

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setScores({ X: 0, O: 0 });
    setWinner(null);
    setGameOver(false);
  };

  // Check if someone won overall game (2 points)
  const overallWinner = scores.X >= 2 ? 'X' : scores.O >= 2 ? 'O' : null;

  return (
    <div className="caro-game">
      <h1 className="game-title">Tic-Tac-Toe</h1>
      
      {/* Scoreboard */}
      <div className="scoreboard">
        <div className="score-item">
          <span className="player-label">Player X</span>
          <span className="score">{scores.X}</span>
        </div>
        <div className="score-divider">-</div>
        <div className="score-item">
          <span className="player-label">Player O</span>
          <span className="score">{scores.O}</span>
        </div>
      </div>

      {/* Overall Winner */}
      {overallWinner && (
        <div className="overall-winner">
          🏆 Player {overallWinner} Wins the Game!
        </div>
      )}

      {/* Current Turn */}
      {!gameOver && !overallWinner && (
        <div className="current-turn">
          Current Turn: <span className="player">{currentPlayer}</span>
        </div>
      )}

      {/* Round Winner */}
      {winner && !overallWinner && (
        <div className="round-result">
          {winner === 'Draw' ? "It's a Draw!" : `Player ${winner} Won This Round!`}
        </div>
      )}

      {/* Game Board */}
      <div className="board">
        {board.map((cell, index) => (
          <div
            key={index}
            className={`cell ${cell ? 'filled' : ''} ${cell === 'X' ? 'x' : cell === 'O' ? 'o' : ''}`}
            onClick={() => handleCellClick(index)}
          >
            {cell}
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="game-controls">
        {gameOver && !overallWinner && (
          <button className="btn-primary" onClick={resetRound}>
            Next Round
          </button>
        )}
        {overallWinner && (
          <button className="btn-primary" onClick={resetGame}>
            New Game
          </button>
        )}
        <button className="btn-secondary" onClick={resetGame}>
          Reset All
        </button>
      </div>
    </div>
  );
};

export default Caro;