import { curriedAdd } from './curriedAdd.js';
import { curriedDomain } from './curriedDomain.js';
import { modifyFunction, originalFunction } from './modifyFunction.js';
import { createCounter, recursiveSum } from './nestedFunctions.js';

// 1. Карроване додавання
console.log(curriedAdd(1)(2)(3)); // 6

// 2. Карроване формування домену
console.log(curriedDomain('https')('example')('com')); // 'https://example.com'

// 3. Модифікація функції
console.log(modifyFunction(originalFunction, 3)(4)); // 48

// 4. Незалежні лічильники (замикання)
const counterA = createCounter(0);
const counterB = createCounter(10);

console.log(counterA()); // 1
console.log(counterA()); // 2
console.log(counterB()); // 11

// 5. Рекурсивна сума та базовий випадок
console.log(recursiveSum(5)); // 15
console.log(recursiveSum(0)); // 0




