import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App';

describe('Portal de Ocupación y Capacidad H3', () => {
  it('debe renderizar correctamente el encabezado institucional', () => {
    render(<App />);
    const elementos = screen.getAllByText(/Ocupación/i);
    expect(elementos.length).toBeGreaterThan(0);
  });
});