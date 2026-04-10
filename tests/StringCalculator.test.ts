import {describe, expect, it} from "vitest";
import {StringCalculator} from "../src/StringCalculator";

describe ('StringCalculator', () => {
    it.each([
        ['', 0],
        ['1', 1],
        ['1,2', 3],
        ['1,2,3', 6],
        ['1,2,3,4,5', 15],
        [undefined as any, 0],
        ['7,',7]
    ] as [string, number][])('add("%s") retourne %d', (input, expected) => {
        const calculator = new StringCalculator();
        const result = calculator.add(input);
        expect(result).toBe(expected);
    });

    it('add - nombre negatif leve une erreur', () => {
        const calculator = new StringCalculator();
        expect(() => calculator.add('1,-2,3')).toThrow(Error);
        expect(() => calculator.add('1,-2,3')).toThrow('-2')
    });

    it('add - //;\n1;2 renvoie 3', () => {
        const calculator = new StringCalculator();
        const result = calculator.add("//;\n1;2")
        expect(result).toBe(3);
    });

    it('add - //|\n4|5|6 retourne 15', () => {
        const calculator = new StringCalculator();
        const result = calculator.add("//|\n4|5|6")
        expect(result).toBe(15);
    });
})