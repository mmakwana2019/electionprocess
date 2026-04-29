import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Home from './Home';

describe('Home Component', () => {
  it('renders the main title', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );
    expect(screen.getByText(/Empowering Citizens Through Education/i)).toBeInTheDocument();
  });

  it('renders the action buttons', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );
    expect(screen.getByText(/Find Polling Location/i)).toBeInTheDocument();
    expect(screen.getByText(/Take Civic Quiz/i)).toBeInTheDocument();
  });
});
