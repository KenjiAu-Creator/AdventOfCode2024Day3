import { describe, expect, test } from '@jest/globals';
import { DoDontUncorruptMul } from '../functions';

test('Example', () => {
    expect(DoDontUncorruptMul('./app/tests/Example2.txt')).toBe(48);
});

test('Part2', () => {
    expect(DoDontUncorruptMul('./app/tests/Part1.txt')).toBe(83595109);
});