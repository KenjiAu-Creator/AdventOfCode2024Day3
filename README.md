# Advent of Code 2024 - Day 3: Mull It Over
# Part 1
## Problem Constraints
The goal of the program is to multiply some numbers. Invalid characters should be ignored.

For example, consider the following section of corrupted memory:

x**mul(2,4)**%&mul[3,7]!@^do_not_**mul(5,5)**+mul(32,64]then(**mul(11,8)****mul(8,5)**)
Only the four highlighted sections are real mul instructions. Adding up the result of each instruction produces 161 (2*4 + 5*5 + 11*8 + 8*5)

## Design Decisions
- Initial thought is to check each element in the string to find the **mul** to know where to begin parsing numbers.
- Second thought is that the string should be able to be split into an array
- Lastly landed on using Regular Expressions to target the desired string patterns.

# Part 2
There are two new instructions you'll need to handle:

- The do() instruction enables future mul instructions.
- The don't() instruction disables future mul instructions.

Initially consider all multiplies as do until we hit a don't().
Do not add any of the products until we have another do().

For example:
x**mul(2,4)**&mul[3,7]!^**don't()**_mul(5,5)+mul(32,64](mul(11,8)un**do()**?**mul(8,5)**)
This time, the sum of the results is 48 (2 * 4 + 8 * 5)

## Design Decisions
## Complexity
### Part 1
- Time complexity: **O(2 ^ N)** since we are using the built in String.match function any we are using a complex Regex pattern. At best we have **O(n)**

### Part 2
- Time complexity: Same as part 1 as we are adding another pattern

## Lessons learned
- This problem served as a good refresher on Regex
- The resource for Regex used: https://www.rexegg.com/regex-quickstart.php

## Problem Link
The core problem and information can be found at: https://adventofcode.com/2024/day/3

## Installation
To run this repo simply clone it down to your machine.

Then run:
`npm install`

Next to initiate the testing run:
`npm test`