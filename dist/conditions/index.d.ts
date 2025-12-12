import { Condition } from "../engine/RuleEngine";
export declare const defaultConditions: {
    greaterThan: (record: any, cond: Condition) => boolean;
    lessThan: (record: any, cond: Condition) => boolean;
    equals: (record: any, cond: Condition) => boolean;
    notEquals: (record: any, cond: Condition) => boolean;
    fieldExists: (record: any, cond: Condition) => boolean;
    fieldNull: (record: any, cond: Condition) => boolean;
    inList: (record: any, cond: Condition) => boolean;
    notInList: (record: any, cond: Condition) => boolean;
    matchesRegex: (record: any, cond: Condition) => boolean;
    expression: (record: any, cond: Condition) => any;
};
