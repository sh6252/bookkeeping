import React from 'react';
import { render, screen } from '@testing-library/react';

test('smoke test: renders simple div', () => {
  render(<div>hello</div>);
  expect(screen.getByText('hello')).toBeInTheDocument();
});
