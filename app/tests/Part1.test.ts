import { describe, expect, test } from '@jest/globals';
import { UncorruptMul } from '../functions';

test('Example', () => {
    expect(UncorruptMul('./app/tests/Example.txt')).toBe(161);
});

test('Part1', () => {
    expect(UncorruptMul('./app/tests/Part1.txt')).toBe(161289189);
});