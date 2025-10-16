import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from './Counter';

// ============================================
//          COUNTER COMPONENT TESTS
// ============================================

describe('Counter Component', () => {
  // ==========================================
  //           1. INITIAL RENDER
  // ==========================================
  describe('Initial Render', () => {
    it('should render with initial count of 0', () => {
      // Arrange
      render(<Counter />);

      // Assert
      const heading = screen.getByRole('heading', { name: /count: 0/i });
      expect(heading).toBeInTheDocument();
    });

    it('should render all three buttons', () => {
      // Arrange
      render(<Counter />);

      // Assert
      expect(screen.getByRole('button', { name: /increment/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /decrement/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /reset/i })).toBeInTheDocument();
    });

    it('should have decrement button disabled at initial state', () => {
      // Arrange
      render(<Counter />);

      // Assert
      const decrementBtn = screen.getByRole('button', { name: /decrement/i });
      expect(decrementBtn).toBeDisabled();
    });

    it('should have increment button enabled at initial state', () => {
      // Arrange
      render(<Counter />);

      // Assert
      const incrementBtn = screen.getByRole('button', { name: /increment/i });
      expect(incrementBtn).toBeEnabled();
    });
  });

  // ==========================================
  //       2. INCREMENT FUNCTIONALITY
  // ==========================================
  describe('Increment Functionality', () => {
    it('should increment count when increment button is clicked', async () => {
      // Arrange
      const user = userEvent.setup();
      render(<Counter />);
      const incrementBtn = screen.getByRole('button', { name: /increment/i });

      // Act
      await user.click(incrementBtn);

      // Assert
      expect(screen.getByRole('heading', { name: /count: 1/i })).toBeInTheDocument();
    });

    it('should increment multiple times', async () => {
      // Arrange
      const user = userEvent.setup();
      render(<Counter />);
      const incrementBtn = screen.getByRole('button', { name: /increment/i });

      // Act
      await user.click(incrementBtn);
      await user.click(incrementBtn);
      await user.click(incrementBtn);

      // Assert
      expect(screen.getByRole('heading', { name: /count: 3/i })).toBeInTheDocument();
    });

    it('should disable increment button when max count (10) is reached', async () => {
      // Arrange
      const user = userEvent.setup();
      render(<Counter />);
      const incrementBtn = screen.getByRole('button', { name: /increment/i });

      // Act - Click 10 times to reach max
      for (let i = 0; i < 10; i++) {
        await user.click(incrementBtn);
      }

      // Assert
      expect(screen.getByRole('heading', { name: /count: 10/i })).toBeInTheDocument();
      expect(incrementBtn).toBeDisabled();
    });

    it('should not increment beyond max count (10)', async () => {
      // Arrange
      const user = userEvent.setup();
      render(<Counter />);
      const incrementBtn = screen.getByRole('button', { name: /increment/i });

      // Act - Try to click 11 times
      for (let i = 0; i < 11; i++) {
        await user.click(incrementBtn);
      }

      // Assert - Should stay at 10
      expect(screen.getByRole('heading', { name: /count: 10/i })).toBeInTheDocument();
    });
  });

  // ==========================================
  //       3. DECREMENT FUNCTIONALITY
  // ==========================================
  describe('Decrement Functionality', () => {
    it('should enable decrement button after incrementing', async () => {
      // Arrange
      const user = userEvent.setup();
      render(<Counter />);
      const incrementBtn = screen.getByRole('button', { name: /increment/i });
      const decrementBtn = screen.getByRole('button', { name: /decrement/i });

      // Act
      await user.click(incrementBtn);

      // Assert
      expect(decrementBtn).toBeEnabled();
    });

    it('should decrement count when decrement button is clicked', async () => {
      // Arrange
      const user = userEvent.setup();
      render(<Counter />);
      const incrementBtn = screen.getByRole('button', { name: /increment/i });
      const decrementBtn = screen.getByRole('button', { name: /decrement/i });

      // Act
      await user.click(incrementBtn); // Count: 1
      await user.click(incrementBtn); // Count: 2
      await user.click(decrementBtn); // Count: 1

      // Assert
      expect(screen.getByRole('heading', { name: /count: 1/i })).toBeInTheDocument();
    });

    it('should disable decrement button when reaching min count (0)', async () => {
      // Arrange
      const user = userEvent.setup();
      render(<Counter />);
      const incrementBtn = screen.getByRole('button', { name: /increment/i });
      const decrementBtn = screen.getByRole('button', { name: /decrement/i });

      // Act
      await user.click(incrementBtn); // Count: 1
      await user.click(decrementBtn); // Count: 0

      // Assert
      expect(screen.getByRole('heading', { name: /count: 0/i })).toBeInTheDocument();
      expect(decrementBtn).toBeDisabled();
    });

    it('should not decrement below min count (0)', async () => {
      // Arrange
      const user = userEvent.setup();
      render(<Counter />);
      const decrementBtn = screen.getByRole('button', { name: /decrement/i });

      // Act - Try to decrement from 0 (button is disabled)
      await user.click(decrementBtn);

      // Assert - Should stay at 0
      expect(screen.getByRole('heading', { name: /count: 0/i })).toBeInTheDocument();
    });
  });

  // ==========================================
  //         4. RESET FUNCTIONALITY
  // ==========================================
  describe('Reset Functionality', () => {
    it('should reset count to 0 when reset button is clicked', async () => {
      // Arrange
      const user = userEvent.setup();
      render(<Counter />);
      const incrementBtn = screen.getByRole('button', { name: /increment/i });
      const resetBtn = screen.getByRole('button', { name: /reset/i });

      // Act
      await user.click(incrementBtn);
      await user.click(incrementBtn);
      await user.click(incrementBtn); // Count: 3
      await user.click(resetBtn);

      // Assert
      expect(screen.getByRole('heading', { name: /count: 0/i })).toBeInTheDocument();
    });

    it('should enable decrement button to be disabled after reset', async () => {
      // Arrange
      const user = userEvent.setup();
      render(<Counter />);
      const incrementBtn = screen.getByRole('button', { name: /increment/i });
      const decrementBtn = screen.getByRole('button', { name: /decrement/i });
      const resetBtn = screen.getByRole('button', { name: /reset/i });

      // Act
      await user.click(incrementBtn); // Count: 1, decrement enabled
      await user.click(resetBtn);     // Count: 0

      // Assert
      expect(decrementBtn).toBeDisabled();
    });

    it('should enable increment button after reset from max', async () => {
      // Arrange
      const user = userEvent.setup();
      render(<Counter />);
      const incrementBtn = screen.getByRole('button', { name: /increment/i });
      const resetBtn = screen.getByRole('button', { name: /reset/i });

      // Act - Reach max
      for (let i = 0; i < 10; i++) {
        await user.click(incrementBtn);
      }
      await user.click(resetBtn);

      // Assert
      expect(screen.getByRole('heading', { name: /count: 0/i })).toBeInTheDocument();
      expect(incrementBtn).toBeEnabled();
    });
  });

  // ==========================================
  //         5. EDGE CASES
  // ==========================================
  describe('Edge Cases', () => {
    it('should handle rapid clicks on increment', async () => {
      // Arrange
      const user = userEvent.setup();
      render(<Counter />);
      const incrementBtn = screen.getByRole('button', { name: /increment/i });

      // Act - Rapid clicks
      await user.tripleClick(incrementBtn);

      // Assert
      expect(screen.getByRole('heading', { name: /count: 3/i })).toBeInTheDocument();
    });

    it('should handle alternating increment and decrement', async () => {
      // Arrange
      const user = userEvent.setup();
      render(<Counter />);
      const incrementBtn = screen.getByRole('button', { name: /increment/i });
      const decrementBtn = screen.getByRole('button', { name: /decrement/i });

      // Act
      await user.click(incrementBtn); // 1
      await user.click(incrementBtn); // 2
      await user.click(decrementBtn); // 1
      await user.click(incrementBtn); // 2
      await user.click(incrementBtn); // 3

      // Assert
      expect(screen.getByRole('heading', { name: /count: 3/i })).toBeInTheDocument();
    });

    it('should maintain correct state through full workflow', async () => {
      // Arrange
      const user = userEvent.setup();
      render(<Counter />);
      const incrementBtn = screen.getByRole('button', { name: /increment/i });
      const decrementBtn = screen.getByRole('button', { name: /decrement/i });
      const resetBtn = screen.getByRole('button', { name: /reset/i });

      // Act - Complex workflow
      await user.click(incrementBtn); // 1
      await user.click(incrementBtn); // 2
      await user.click(incrementBtn); // 3
      await user.click(decrementBtn); // 2
      await user.click(resetBtn);     // 0
      await user.click(incrementBtn); // 1

      // Assert
      expect(screen.getByRole('heading', { name: /count: 1/i })).toBeInTheDocument();
      expect(decrementBtn).toBeEnabled();
      expect(incrementBtn).toBeEnabled();
    });
  });
});