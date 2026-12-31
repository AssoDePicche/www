import { describe, expect, test } from 'vitest';

import { formatLocalDate } from './formatters';

describe('Date Formatters', () => {
    test('formatLocalDate', () => {
        const date: Date = new Date(2004, 6, 27);

        const expected: string = '27 de julho de 2004';

        const actual: string = formatLocalDate(date);

        expect(actual).toBe(expected);
    });
});
