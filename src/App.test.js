import { render, screen } from '@testing-library/react';
import App from './App';

test('renders employee data table heading', () => {
  render(<App />);
  const heading = screen.getByRole('heading', { name: /employee data table/i });
  expect(heading).toBeInTheDocument();
});
