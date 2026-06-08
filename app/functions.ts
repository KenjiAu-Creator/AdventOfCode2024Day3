import * as fs from 'node:fs';

export function UncorruptMul(filePath: string): number {
    let result: number = 0;
    const regex = /mul\(\d{1,3},\d{1,3}\)/g;
    const parsedInput: Buffer = fs.readFileSync(filePath);
    const string = parsedInput.toString();
    const arr = string.match(regex);

    if (arr) {
        for (const eq of arr) {
            result += multiply(eq);
        }
    }

    return result;
}

function multiply(equation: string): number {
    const eq = equation.replace(/mul\(/, "").replace(/\)/, "");
    const nums: string[] = eq.split(",");
    return Number.parseInt(nums[0]) * Number.parseInt(nums[1]);
}

export function DoDontUncorruptMul(filePath: string): number {
    let result: number = 0;
    const regex = /(mul\(\d{1,3},\d{1,3}\))|(do\(\))|(don\'t\(\))/g;
    const parsedInput: Buffer = fs.readFileSync(filePath);
    const string: string = parsedInput.toString();
    const arr = string.match(regex);
    let operation = true;

    if (arr) {
        for (const eq of arr) {
            if (eq === ("don't()")) {
                operation = false;
            } else if (eq === ("do()")) {
                operation = true
            } else {
                if (operation) {
                    result += multiply(eq);
                }
            }
        }
    }

    return result;
}