import { render, screen } from '@testing-library/react';
import Login from './components/Login';

jest.mock('react-router-dom', () => ({ useNavigate: () => jest.fn() }), {
  virtual: true,
});

test('exibe o formulário de login e o link para cadastro', () => {
  render(<Login />);

  expect(screen.getByRole('heading', { name: /Clínica Anaesthetic/i })).toBeInTheDocument();
  expect(screen.getByPlaceholderText('E-mail')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('Senha')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Entrar' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Registrar-se' })).toHaveAttribute('href', '/registro');
});
