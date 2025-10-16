import React, { useState } from "react";
import "./CaroTest.scss";

type Player = "X" | "O";
type Boards = Player[];

const CaroTest = () => {
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");

  const [boards, setBoards] = useState<Boards>(new Array(9).fill(null));

  const [score, setScore] = useState<Record<Player, number>>({ X: 0, O: 0 });

  const [overallWinText, setOverallWinText] = useState<string>("");

  const handleItemClick = (index: number) => {
    if (overallWinText) return;
    const newBoards = [...boards];

    if (!newBoards[index]) {
      newBoards[index] = currentPlayer;
      setBoards(newBoards);
    }

    const winner = checkWin(newBoards);
    if (!winner) {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
  };

  const checkWin = (boards: Boards) => {
    const WINNING_LINES = [
      [0, 1, 2], // row
      [3, 4, 5], // row
      [6, 7, 8], // row
      [0, 3, 6], // col
      [1, 4, 7], // col
      [2, 5, 8], // col
      [0, 4, 8], // diagonal
      [2, 4, 6], // diagonal
    ];

    for (let index = 0; index < WINNING_LINES.length; index++) {
      const [cell1, cell2, cell3] = WINNING_LINES[index];
      if (boards[cell1] && boards[cell1] === boards[cell2] && boards[cell1] === boards[cell3]) {
        setOverallWinText(`Player ${boards[cell1]} win this round`);
        setScore((prev) => ({
          ...prev,
          [currentPlayer]: prev[currentPlayer] + 1,
        }));
        return true;
      }
    }

    const isDraw = boards.every((board) => board);
    if (isDraw) {
      setOverallWinText("Draw");
    }
  };

  const resetBoard = () => {
    setOverallWinText("");
    setBoards(Array(9).fill(null));
  };
  const handleResetClick = () => {
    resetBoard();
    setCurrentPlayer("X");
    setScore({ X: 0, O: 0 });
  };

  const handleNextRoundClick = () => {
    resetBoard();
    setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
  };

  return (
    <div className="caro-test">
      <h1>Caro game</h1>

      <section className="score">
        <span>{`Player X: ${score.X}, Player O: ${score.O}`}</span>
      </section>

      <section className="current-turn">
        <span>{`Current Turn: ${currentPlayer}`}</span>
      </section>

      {overallWinText && (
        <section>
          <span className="overall-winner">Overall Winner: {overallWinText}</span>
        </section>
      )}

      <section className="board">
        {boards.map((board, index) => (
          <div className={`board-item ${board ? board.toLowerCase() : ""}`} onClick={() => handleItemClick(index)}>
            {board}
          </div>
        ))}
      </section>

      <section className="reset-game">
        <button onClick={handleResetClick}>reset game</button>
        <button onClick={handleNextRoundClick}>Next game</button>
      </section>
    </div>
  );
};

export default CaroTest;
