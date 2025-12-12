"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultConditions = void 0;
exports.defaultConditions = {
    greaterThan: (record, cond) => record[cond.field] > cond.value,
    lessThan: (record, cond) => record[cond.field] < cond.value,
    equals: (record, cond) => record[cond.field] === cond.value,
    notEquals: (record, cond) => record[cond.field] !== cond.value,
    fieldExists: (record, cond) => record[cond.field] !== undefined,
    fieldNull: (record, cond) => record[cond.field] == null,
    inList: (record, cond) => Array.isArray(cond.value) && cond.value.includes(record[cond.field]),
    notInList: (record, cond) => Array.isArray(cond.value) && !cond.value.includes(record[cond.field]),
    matchesRegex: (record, cond) => new RegExp(cond.value).test(record[cond.field]),
    expression: (record, cond) => {
        if (!cond.expression)
            return true;
        const expr = cond.expression.replace(/{{(.*?)}}/g, (_, field) => {
            const value = field.split('.').reduce((obj, key) => obj?.[key], record);
            return JSON.stringify(value);
        });
        return Function('"use strict"; return (' + expr + ')')();
    },
};
