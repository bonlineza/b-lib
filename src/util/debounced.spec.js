import debounced from './debounced';

describe('debounced', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('restarts the delay and uses the last arguments and receiver', () => {
    const schedule = debounced(100);
    const first = jest.fn();
    const last = jest.fn(function() {
      return this;
    });
    const receiver = { schedule };

    schedule(first, 'old');
    jest.advanceTimersByTime(75);
    receiver.schedule(last, 'new', 42);
    jest.advanceTimersByTime(99);
    expect(first).not.toHaveBeenCalled();
    expect(last).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1);
    expect(last).toHaveBeenCalledTimes(1);
    expect(last).toHaveBeenCalledWith('new', 42);
    expect(last.mock.results[0].value).toBe(receiver);
  });

  it('keeps timers independent across instances', () => {
    const callback = jest.fn();
    const fast = debounced(10);
    const slow = debounced(20);

    fast(callback, 'first');
    slow(callback, 'second');
    jest.advanceTimersByTime(10);
    expect(callback.mock.calls).toEqual([['first']]);
    jest.advanceTimersByTime(10);
    expect(callback.mock.calls).toEqual([['first'], ['second']]);
  });
});
