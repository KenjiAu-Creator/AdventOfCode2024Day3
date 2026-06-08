import * as fs from 'node:fs';

export function UncorruptMul(filePath: string): number {
    let result: number = 0;
    let regex = /mul\(\d{1,3},\d{1,3}\)/g;
    const parsedInput: Buffer = fs.readFileSync(filePath);
    const string = parsedInput.toString();
    const arr = string.match(regex);


    function multiply(equation: string): number {
        const eq = equation.replace(/mul\(/, "").replace(/\)/, "");
        const nums: string[] = eq.split(",");
        return Number.parseInt(nums[0]) * Number.parseInt(nums[1]);
    }

    if (arr) {
        for (const eq of arr) {
            result += multiply(eq);
        }
    }

    return result;
}
