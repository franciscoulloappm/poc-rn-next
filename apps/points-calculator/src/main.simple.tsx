import './styles.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Calculator from './components/Calculator.simple';

const root = createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <StrictMode>
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '16px' }}>
        Points Calculator
      </h1>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '48px' }}>
        Module Federation POC
      </p>
      <Calculator />
    </div>
  </StrictMode>
);
