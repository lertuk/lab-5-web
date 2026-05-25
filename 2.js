// 3. Добуток 4 чисел
function productOfFour(a, b, c, d) { return a * b * c * d; }

// 7. Сантиметри у дюйми
function cmToInch(cm) { return (cm / 2.54).toFixed(2); }

// 10. Середнє арифметичне (Стрілочна функція)
const average = (a, b, c, d) => (a + b + c + d) / 4;

console.log(average(10, 20, 30, 40)); // Результат: 25