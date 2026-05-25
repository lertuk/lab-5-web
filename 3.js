// 1. Оцінки студента
function studentGrade(grades) {
    let avg = grades.reduce((a, b) => a + b) / grades.length;
    if (grades.includes(2)) return "Двійочник";
    if (grades.includes(3)) return "Трійочник";
    if (grades.every(g => g === 5)) return "Відмінник";
    return "Хорошист";
}

// 2. Статистика відвідувачів
function shopStats(visitors) {
    console.log("Менше 20:", visitors.map((v, i) => v < 20 ? i + 1 : null).filter(v => v));
    console.log("Min:", Math.min(...visitors), "Max:", Math.max(...visitors));
    console.log("Робочі дні:", visitors.slice(0, 5).reduce((a, b) => a + b));
}

// 3. Пошук імені
const names = ["Юрій", "Анна", "Юрій", "Іван"];
const countName = (arr, name) => arr.filter(n => n === name).length;
console.log(countName(names, "Юрій"));

// 4. Гра "Виграшна сума"
function game() {
    let money = Array.from({ length: 5 }, () => Math.floor(Math.random() * 1001) - 500);
    let total = 0, chosen = [];
    while (true) {
        let choice = prompt("Оберіть індекс (0-4). Вибрані: " + chosen);
        if (choice === null) break;
        let idx = Number(choice);
        if (!chosen.includes(idx)) {
            total += money[idx];
            chosen.push(idx);
            alert("Виграш: " + total);
        }
    }
}