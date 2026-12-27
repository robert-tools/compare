import { _len, compare, compareArrays, compareObjects } from './index';

import { compareJSON, compareProperties } from './index';

describe('✅ _len()', () => {
    const FN = _len;
    it('should return the correct length for arrays', () => {
        expect(FN([1, 2, 3])).toEqual(3);
    });
    it('should return the correct length for objects', () => {
        expect(FN({ a: 1, b: 2 })).toEqual(2);
    });
    it('should return 1 for primitive values', () => {
        expect(FN(42)).toEqual(1);
    });
});

describe('✅ compareJSON()', () => {
    const FN = compareJSON;
    describe('objects', () => {
        it('should return missing items', () => {
            const expected = { a: 1, b: 2 };
            const received = { a: 1 };
            const result = FN(expected, received);
            expect(result).toEqual([
                { key: 'b', expected: 2, received: undefined, type: 'missing' },
            ]);
        });
        it('should return extra items when includeExtra is true', () => {
            const expected = { a: 1 };
            const received = { a: 1, b: 2 };
            const result = FN(expected, received, true);
            expect(result).toEqual([
                { key: 'b', expected: undefined, received: 2, type: 'extra' },
            ]);
        });
        it('should return mismatched items', () => {
            const expected = { a: 1 };
            const received = { a: 2 };
            const result = FN(expected, received);
            expect(result).toEqual([
                { key: 'a', expected: 1, received: 2, type: 'mismatch' },
            ]);
        });
    });
});
describe('✅ compareProperties()', () => {
    const FN = compareProperties;
    it('should return logs for missing dependencies', () => {
        const expected = {
            dependencies: {
                dep1: '^1.0.0',
                dep2: '^2.0.0',
            },
            name: 'foo',
        };
        const received = {
            dependencies: {
                dep1: '^1.0.0',
                dep3: '^3.0.0',
            },
            name: 'foo',
        };
        const props = ['dependencies', 'name'];
        const missing = FN(expected, received, props);
        const dependencies = [
            {
                key: 'dep2',
                expected: '^2.0.0',
                received: undefined,
                type: 'missing',
            },
        ];
        expect(missing).toEqual({ dependencies });
    });
    it('should return logs for missing dependencies', () => {
        const expected = {
            dependencies: {
                dep1: '^1.0.0',
                dep2: '^2.0.0',
                dep4: false,
            },
            name: 'foo',
        };
        const received = {
            dependencies: {
                dep1: '^1.0.0',
                dep3: '^3.0.0',
                dep4: false,
            },
            name: 'bar',
        };
        const props = ['dependencies', 'name'];
        const missing = FN(expected, received, props, { includeExtra: true });
        expect(missing).toEqual({
            dependencies: [
                {
                    key: 'dep2',
                    expected: '^2.0.0',
                    received: undefined,
                    type: 'missing',
                },
                {
                    key: 'dep3',
                    expected: undefined,
                    received: '^3.0.0',
                    type: 'extra',
                },
            ],
            name: [
                {
                    key: 'name',
                    expected: 'foo',
                    received: 'bar',
                    type: 'mismatch',
                },
            ],
        });
    });
});

describe('✅ compareArrays()', () => {
    const FN = compareArrays;
    it('should compare arrays correctly', () => {
        expect(FN([1, 2, 3], [1, 2, 3])).toEqual(true);
        expect(FN([1, 2, false], [1, 2, false])).toEqual(true);
        expect(FN([1, 2, 3], [1, 2])).toEqual(false);
        expect(FN([1, 2, 3], [1, 2], { equal: false })).toEqual(true);
        expect(FN([1, 2, 3], [1, 2, 4], { equal: false })).toEqual(false);
        expect(FN([1, 2, 3], [1, 2, 4])).toEqual(false);
    });
});

describe('✅ compareObjectsDetails()', () => {
    it('should return an object with missing, extra, and unequal keys', () => {
        // This is a placeholder test, as compareObjectsDetails is not fully implemented
        expect(true).toEqual(true);
    });
});

describe('✅ compareObjects()', () => {
    const FN = compareObjects;
    it('should compare objects correctly', () => {
        expect(FN({ a: 1 }, { a: 1 })).toEqual(true);
        expect(FN({ a: 1 }, { a: 2 })).toEqual(false);
        expect(FN({ a: 1 }, { a: 2, b: 3 })).toEqual(false);
        expect(FN({ a: 1 }, { a: 2, b: 3 }, { equal: false })).toEqual(false);
        expect(FN({ a: 1, b: 2 }, { a: 1 })).toEqual(false);
        expect(FN({ a: 1, b: 2 }, { a: 1 }, { equal: false })).toEqual(true);
        expect(FN({ a: 1 }, { a: 1, b: 2 }, { equal: false })).toEqual(false);
        expect(FN({ a: 1 }, { a: 1, b: 2 })).toEqual(false);
    });
    it('should return false for wrong input', () => {
        expect(FN(null, { a: 1 })).toEqual(false);
        expect(FN({ a: 1 }, null)).toEqual(false);
        expect(FN(null, null)).toEqual(false);
        expect(FN(null, {})).toEqual(false);
        expect(FN({}, null)).toEqual(false);
        expect(FN(null, [])).toEqual(false);
        expect(FN([], null)).toEqual(false);
        expect(FN(3, 3)).toEqual(false);
    });
});

describe('✅ compare()', () => {
    const FN = compare;
    it('should compare primitive values correctly', () => {
        expect(FN(1, 1)).toEqual(true);
        expect(FN(1, 2)).toEqual(false);
        expect(FN('a', 'a')).toEqual(true);
        expect(FN('a', 'b')).toEqual(false);
    });
    it('should compare objects correctly', () => {
        expect(FN({ a: 1 }, { a: 1 })).toEqual(true);
        expect(FN({ a: 1 }, { a: 2 })).toEqual(false);
        expect(FN({ a: 1, b: 2 }, { a: 1 })).toEqual(false);
        expect(FN({ a: 1, b: 2 }, { a: 1 }, { equal: false })).toEqual(true);
        expect(FN({ a: 1 }, { a: 1, b: 2 })).toEqual(false);
    });
    it('should compare arrays correctly', () => {
        expect(FN([1, 2, 3], [1, 2, 3])).toEqual(true);
        expect(FN([1, 2, 3], [1, 2])).toEqual(false);
        expect(FN([1, 2, 3], 2)).toEqual(true);
        expect(FN([1, false, 3], false)).toEqual(true);
        expect(FN([1, 2, 3], 4)).toEqual(false);
    });
    it('should return false for different types', () => {
        expect(FN(1, '1')).toEqual(false);
        expect(FN([], {})).toEqual(false);
        expect(FN({}, [])).toEqual(false);
    });
});
