// Вправа 2. Функція, яка за номером місяця повертає пору року.
const getSeason = (month) => {
    if (month < 1 || month > 12) return "Некоректний номер місяця";
    if (month === 12 || month <= 2) return "Зима";
    if (month >= 3 && month <= 5) return "Весна";
    if (month >= 6 && month <= 8) return "Літо";
    return "Осінь";
};

// Вправа 6. Функція, яка для заданих чисел знаходить кількість парних.
// Використано Rest параметри, щоб можна було передавати будь-яку кількість аргументів.
const countEvenNumbers = (...numbers) => {
    return numbers.filter(n => n % 2 === 0).length;
};

// Вправа 10. Функція, яка для 4 чисел знаходить середнє арифметичне.
const averageOfFour = (a, b, c, d) => (a + b + c + d) / 4;
