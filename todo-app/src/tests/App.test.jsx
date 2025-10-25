import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { beforeEach } from 'vitest';

beforeEach(() => {
  localStorage.clear();
});

test('shows empty state then allows adding a task', async () => {
  render(<App />);
  expect(screen.getByText(/No tasks yet/i)).toBeInTheDocument();

  await userEvent.type(screen.getByPlaceholderText(/Add a new task/i), 'Buy milk');
  await userEvent.click(screen.getByRole('button', { name: /Add/i }));

  expect(screen.queryByText(/No tasks yet/i)).not.toBeInTheDocument();
  expect(screen.getByText('Buy milk')).toBeInTheDocument();
});
