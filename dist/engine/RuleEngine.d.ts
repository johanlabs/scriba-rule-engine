export declare type Condition = {
    type?: string;
    field?: string;
    value?: any;
    valueFrom?: string;
    expression?: string;
    and?: Condition[];
    or?: Condition[];
    not?: Condition;
};
export declare type ActionPayload = Record<string, any>;
export declare type ActionFn = (params: {
    record: any;
    payload: ActionPayload;
}) => Promise<void> | void;
export declare type Rule = {
    conditions: Condition | Condition[];
    actions: Array<{
        type: string;
    } & ActionPayload>;
    priority?: number;
};
export declare class RuleEngine {
    private conditions;
    private actions;
    constructor({ conditions, actions, }?: {
        conditions?: Record<string, (record: any, cond: Condition) => boolean>;
        actions?: Record<string, ActionFn>;
    });
    registerCondition(name: string, fn: (record: any, cond: Condition) => boolean): void;
    registerAction(name: string, fn: ActionFn): void;
    private resolveExpression;
    evaluateCondition(cond: Condition, record: any): boolean;
    executeActions(record: any, actions: Array<{
        type: string;
    } & ActionPayload>): Promise<void>;
    applyRule(record: any, rule: Rule): Promise<void>;
    applyRules(record: any, rules: Rule[]): Promise<void>;
}
