// 🧩 types
import type { OBJECT, OPTS } from './index.d';

// 🤝 helper functions // TODO: extract to a lib
const _isArray = (value: unknown): boolean => Array.isArray(value) === true;
const _isObject = (value: unknown): boolean =>
    typeof value === 'object' && value !== null && !_isArray(value);

/**
 * 🎯 Returns the length of the given value, considering arrays, objects, and primitives
 * @param {any} value ➡️ the value to get the length of
 * @returns {number} 📤 the detected length
 */
export const _len = (value: any): number => {
    if (_isArray(value)) {
        return (value as unknown[]).length;
    } else if (_isObject(value)) {
        return Object.keys(value as object).length;
    } else {
        return 1;
    }
};

import type { COMPARE_ITEM } from './index.d';
const isObject = (val: any) => val && typeof val === 'object';

/**
 * 🎯 Compares two JSON objects and identifies missing, mismatched, and extra keys
 * @param {any} expectedItems ➡️ the expected JSON object
 * @param {any} receivedItems ➡️ the received JSON object
 * @param {boolean} includeExtra ➡️ whether to include extra keys in the comparison
 * @returns {COMPARE_ITEM[]} 📤 an array of comparison results
 */
export const compareJSON = (
    expectedItems: any,
    receivedItems: any,
    includeExtra = false
): COMPARE_ITEM[] => {
    const items: COMPARE_ITEM[] = [];
    const expectedKeys = Object.keys(expectedItems);
    const receivedKeys = Object.keys(receivedItems);
    for (const key of expectedKeys) {
        const expected = expectedItems[key];
        const received = receivedItems[key];
        if (!receivedItems.hasOwnProperty(key)) {
            items.push({ key, expected, received: undefined, type: 'missing' });
        } else if (expected !== received) {
            items.push({ key, expected, received, type: 'mismatch' });
        }
    }
    if (includeExtra) {
        for (const key of receivedKeys) {
            const expected = expectedItems[key];
            const received = receivedItems[key];
            if (!expectedItems.hasOwnProperty(key)) {
                items.push({ key, expected, received, type: 'extra' });
            }
        }
    }
    return items;
};

/**
 * 🎯 Checks if the dependencies in the current repository match the sample repository's dependencies
 * @param {string[]} names ➡️ a names array
 * @returns {boolean} 📤 a result
 */
export const compareProperties = (
    expectedJSON: any,
    receivedJSON: any,
    props: string[],
    opts: any = {}
) => {
    const result: { [key: string]: COMPARE_ITEM[] } = {};
    const includeExtra = opts.includeExtra;

    for (const key of props) {
        const expected = expectedJSON[key];
        const received = receivedJSON[key];
        if (isObject(expected) && isObject(received)) {
            const items: COMPARE_ITEM[] = compareJSON(
                expected,
                received,
                includeExtra
            );
            if (items.length > 0) {
                result[key] = items;
            }
        } else if (expected !== received) {
            result[key] = [{ key, expected, received, type: 'mismatch' }];
        }
    }
    // TODO: compare JSON structure more deeply, e.g., versions, nested dependencies
    return result;
};

// TODO: check different order in Array with an option

/**
 * 🎯 deep compare two arrays
 * @param {unknown[]} input ➡️ the input array
 * @param {unknown[]} search ➡️ the array to compare against
 * @returns {boolean} 📤 a result
 */
export const compareArrays = (
    input: unknown[],
    search: unknown[],
    opts: OPTS = {}
): boolean => {
    const fullEqual = opts.equal ?? true;
    if (fullEqual) {
        if (input.length !== search.length) {
            return false;
        }
        // recursive check
        return input.every((item, index) => compare(item, search[index]));
    } else {
        for (const item of search) {
            if (!input.some((inputItem) => compare(inputItem, item, opts))) {
                return false;
            }
        }
        return true;
    }
};

/**
 * 🎯 deep compare two objects
 * @param input ➡️ the input object
 * @param search ➡️ the object to compare against
 * @param opts ➡️ comparison options
 * @returns {boolean} 📤 a result
 */
export const compareObjects = (
    input: unknown,
    search: unknown,
    opts: OPTS = {}
): boolean => {
    const fullyEqual = opts.equal ?? true;
    let isEqual = true;
    if (input === null) return false;
    if (search === null) return false;
    if (_isArray(search)) return false;
    if (typeof input !== 'object') return false;

    // sear
    if (fullyEqual) {
        if (_len(input) !== _len(search)) {
            return false;
        }
        return compareJSON(input, search, true).length === 0;
    } else {
        for (const key in search as Record<string, unknown>) {
            const searchValue: unknown = (search as OBJECT)[key];
            if ((input as OBJECT)[key] !== searchValue) {
                isEqual = false;
                break;
            }
        }
    }
    return isEqual;
};

/**
 * 🎯 deep compare two values
 * @param input ➡️ the input value
 * @param search ➡️ the value to compare against
 * @param opts ➡️ comparison options
 * @returns {boolean} 📤 a result
 */
export const compare = (
    input: unknown,
    search: unknown,
    opts: OPTS = {}
): boolean => {
    if (_isArray(input)) {
        if (_isArray(search) === false) {
            let found = false;
            for (const item of input as unknown[]) {
                if (compare(item, search, opts)) {
                    found = true;
                    break;
                }
            }
            return found;
        } else {
            return compareArrays(input as unknown[], search as unknown[], opts);
        }
    } else if (_isObject(input) && search !== null) {
        return compareObjects(input as OBJECT, search as OBJECT, opts);
    }
    if (typeof input !== typeof search) {
        return false;
    }
    // For primitive types, just compare directly
    return input === search;
};
