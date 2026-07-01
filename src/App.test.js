import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Sentinel compliance dashboard shell', () => {
  render(<App />);

  expect(screen.getByText(/Sentinel Compliance Center/i)).toBeInTheDocument();
  expect(screen.getByText(/Log finding/i)).toBeInTheDocument();
});
