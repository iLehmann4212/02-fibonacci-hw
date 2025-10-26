import {Fibonacci} from '../model/fibonacci.js';
import {describe, test, expect} from '@jest/globals';

describe('Fibonacci Iterator', () => {

    test('should return correct first 8 Fibonacci numbers', () => {
        const fib8 = new Fibonacci(8);
        const result = Array.from(fib8);
        const expected = [1, 1, 2, 3, 5, 8, 13, 21];
        expect(result).toEqual(expected);
    });

    test('should return correct first Fibonacci number', () => {
        const fib = new Fibonacci(1);
        const result = Array.from(fib);
        const expected = [1];
        expect(result).toEqual(expected);
    });


    test('should return correct length of Fibonacci sequence', () => {
        const fib5 = new Fibonacci(5);
        const result = Array.from(fib5);
        expect(result.length).toBe(5);
    });

});
