
import '@testing-library/jest-dom';

// Mock problematic MUI components for jsdom/testing
jest.mock('@mui/material/Portal', () => {
  return ({ children }) => children;
});
jest.mock('@mui/material/Slide', () => {
  return ({ children }) => children;
});
jest.mock('@mui/material/Snackbar', () => {
  return ({ children, ...props }) => <div {...props}>{children}</div>;
});
jest.mock('@mui/material/Tooltip', () => {
  return ({ children }) => children;
});
jest.mock('@mui/material/Alert', () => {
  return ({ children, ...props }) => <div {...props}>{children}</div>;
});

