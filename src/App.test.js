// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders SpecflowSekuwa title', () => {
    render(<App />);
    const titleElement = screen.getByText(/SpecflowSekuwa/i);
    expect(titleElement).toBeInTheDocument();
});
