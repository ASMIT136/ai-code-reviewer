import { render, screen } from '@testing-library/react';
import App from './App';

test('renders auth heading', () => {
  render(<App />);
  const heading = screen.getByText(/ship cleaner code with fast ai reviews and saved history/i);
  expect(heading).toBeInTheDocument();
});
