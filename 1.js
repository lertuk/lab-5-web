// Вправа 2. Знайти суму цифр числа, що знаходяться між першою та останньою цифрою.
function sumMiddleDigits(num) {
    const strNum = Math.abs(num).toString();
    if (strNum.length <= 2) return 0; // Немає цифр між першою і останньою
    
    let sum = 0;
    for (let i = 1; i < strNum.length - 1; i++) {
        sum += parseInt(strNum[i], 10);
    }
    return sum;
}

// Вправа 3. Вивести всі точні квадрати натуральних чисел, що не перевищують числа N.
function printPerfectSquares(N) {
    const squares = [];
    for (let i = 1; i * i <= N; i++) {
        squares.push(i * i);
    }
    console.log(`Точні квадрати до ${N}:`, squares.join(", "));
}

// Вправа 6. Квадрат числа з підтвердженням продовження циклу (для виконання у браузері).
function calculateSquareInteractive() {
    do {
        let input = prompt("Введіть число для обчислення його квадрату:");
        if (input === null) break; // Вихід, якщо натиснуто "Скасувати"
        
        let num = parseFloat(input);
        if (!isNaN(num)) {
            alert(`Квадрат числа ${num} дорівнює ${num * num}`);
        } else {
            alert("Будь ласка, введіть коректне число.");
        }
    } while (confirm("Бажаєте продовжити введення?"));
}

// Вправа 28. Визначити, чи є дане число N простим.
function isPrime(N) {
    if (N <= 1) return false;
    for (let i = 2; i <= Math.sqrt(N); i++) {
        if (N % i === 0) return false;
    }
    return true;
}

// Вправа 29. Дано ціле число N (> 1). Знайти найменше ціле число K, при якому 3^K > N.
function findMinK(N) {
    if (N <= 1) return 1; 
    let K = 0;
    while (Math.pow(3, K) <= N) {
        K++;
    }
    return K;
}
