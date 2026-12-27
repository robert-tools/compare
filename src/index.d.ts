export type OBJECT = Record<string, unknown>;
export type OPTS = {
    equal?: boolean;
};
export type COMPARE_ITEM = {
    key: string;
    expected: any;
    received: any;
    type: 'missing' | 'extra' | 'mismatch';
};
