import { CustomdatePipe } from './customdate.pipe';

describe('CustomdatePipe', () => {
  const pipe = new CustomdatePipe();

  it('formats a date object as year/month/day', () => {
    expect(pipe.transform({ year: 2080, month: 4, day: 15 })).toBe('2080/4/15');
  });

  it.each([null, undefined, ''])('returns nothing for an empty value (%p)', (value) => {
    expect(pipe.transform(value)).toBeUndefined();
  });
});
