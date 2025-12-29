import { render, screen, fireEvent } from '@testing-library/react';
import StartButton from '../../components/StartButton';

describe('StartButton', () => {
  it('renders the button with correct text', () => {
    render(<StartButton onClick={() => {}} />);
    expect(screen.getByText('Start Tracking')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const mockOnClick = jest.fn();
    render(<StartButton onClick={mockOnClick} />);
    fireEvent.click(screen.getByText('Start Tracking'));
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });
});