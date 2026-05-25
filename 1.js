// 6. Квадрат числа з виходом
function task6() {
    while (true) {
        let num = prompt("Введіть число (або 'exit' для виходу):");
        if (num === 'exit') break;
        alert("Квадрат числа: " + (Number(num) ** 2));
    }
}

// 18. Числа від 20 до 50, які діляться на 3, але не на 5
function task18() {
    for (let i = 20; i <= 50; i++) {
        if (i % 3 === 0 && i % 5 !== 0) console.log(i);
    }
}

// 20. Сума чисел від 1 до 50, що діляться на 5
function task20() {
    let sum = 0;
    for (let i = 1; i <= 50; i++) {
        if (i % 5 === 0) sum += i;
    }
    console.log("Сума:", sum);
}

// 28. Чи є число простим
function task28(n) {
    for (let i = 2, s = Math.sqrt(n); i <= s; i++)
        if (n % i === 0) return false;
    return n > 1;
}

// 30. Сума чисел до > 100
function task30() {
    let sum = 0, count = 0;
    while (sum <= 100) {
        sum += Number(prompt("Введіть число:"));
        count++;
    }
    alert("Введено чисел: " + count);
}
