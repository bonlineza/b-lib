import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import { usePrevious } from './usePrevious';

describe('usePrevious', () => {
  let container;
  let previous;

  function Probe({ value }) {
    previous = usePrevious(value);
    return null;
  }

  function render(value) {
    act(() => {
      ReactDOM.render(<Probe value={value} />, container);
    });
  }

  beforeEach(() => {
    container = document.createElement('div');
  });

  afterEach(() => {
    act(() => {
      ReactDOM.unmountComponentAtNode(container);
    });
  });

  it('starts undefined and returns the last committed value by reference', () => {
    const initial = { id: 1 };
    render(initial);
    expect(previous).toBeUndefined();
    render({ id: 2 });
    expect(previous).toBe(initial);
  });

  it('remembers falsy values across updates', () => {
    render(false);
    render(0);
    expect(previous).toBe(false);
    render(null);
    expect(previous).toBe(0);
    render('');
    expect(previous).toBeNull();
  });
});
