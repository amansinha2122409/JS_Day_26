// Day 26 - JS Learning Series
// Practicing Array Methods in JavaScript

// 1. map() - transform each element
const numbers = [1, 2, 3, 4, 5];
const squared = numbers.map(num => num * num);
console.log("Squares:", squared);

// 2. filter() - filter elements based on condition
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log("Even Numbers:", evenNumbers);

// 3. reduce() - accumulate values
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log("Sum:", sum);

// 4. forEach() - iterate over array
console.log("Numbers:");
numbers.forEach(num => console.log(num));

// 5. some() - check if at least one element matches
const hasEven = numbers.some(num => num % 2 === 0);
console.log("Has Even Number:", hasEven);

// 6. every() - check if all elements match condition
const allPositive = numbers.every(num => num > 0);
console.log("All Positive:", allPositive);

// 7. find() - get the first element that matches
const firstEven = numbers.find(num => num % 2 === 0);
console.log("First Even:", firstEven);

// 8. includes() - check if array contains a value
console.log("Includes 3?", numbers.includes(3));

// 9. sort() - sort elements (ascending order)
const sorted = [...numbers].sort((a, b) => a - b);
console.log("Sorted Numbers:", sorted);

// 10. reverse() - reverse elements
const reversed = [...numbers].reverse();
console.log("Reversed Numbers:", reversed);

