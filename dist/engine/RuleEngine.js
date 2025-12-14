"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RuleEngine = void 0;
class RuleEngine {
    constructor({ conditions = {}, actions = {}, } = {}) {
        this.conditions = { ...conditions };
        this.actions = { ...actions };
    }
    registerCondition(name, fn) {
        this.conditions[name] = fn;
    }
    registerAction(name, fn) {
        this.actions[name] = fn;
    }
    resolveExpression(record, expr) {
        if (!expr)
            return undefined;
        const replaced = expr.replace(/{{(.*?)}}/g, (_, field) => {
            const value = field.split('.').reduce((obj, key) => obj?.[key], record);
            return JSON.stringify(value);
        });
        return Function('"use strict"; return (' + replaced + ')')();
    }
    evaluateCondition(cond, record) {
        if (!cond)
            return true;
        if (cond.and)
            return cond.and.every(c => this.evaluateCondition(c, record));
        if (cond.or)
            return cond.or.some(c => this.evaluateCondition(c, record));
        if (cond.not)
            return !this.evaluateCondition(cond.not, record);
        if (cond.expression) {
            return Boolean(this.resolveExpression(record, cond.expression));
        }
        if (cond.type && this.conditions[cond.type]) {
            return this.conditions[cond.type](record, cond);
        }
        return true;
    }
    async executeActions(record, actions) {
        const actionList = Array.isArray(actions) ? actions : [actions];
        for (const act of actionList) {
            const fn = this.actions[act.type];
            if (!fn)
                throw new Error(`Action type "${act.type}" not registered`);
            await fn({ record, payload: act });
        }
    }
    async applyRule(record, rule) {
        const conditions = Array.isArray(rule.conditions) ? rule.conditions : [rule.conditions];
        const allTrue = conditions.every(cond => this.evaluateCondition(cond, record));
        if (!allTrue)
            return;
        await this.executeActions(record, rule.actions);
    }
    async applyRules(record, rules) {
        const sortedRules = [...rules].sort((a, b) => (b.priority || 0) - (a.priority || 0));
        for (const rule of sortedRules) {
            await this.applyRule(record, rule);
        }
    }
}
exports.RuleEngine = RuleEngine;
