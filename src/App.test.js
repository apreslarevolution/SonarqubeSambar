// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders SonarqubeSambar title', () => {
    render(<App />);
    const titleElement = screen.getByText(/SonarqubeSambar/i);
    expect(titleElement).toBeInTheDocument();
});
