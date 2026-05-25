// Вправа 1. Оцінки студента та категорія
const determineStudentCategory = (grades) => {
    if (grades.some(grade => grade <= 2)) return "Двійочник";
    if (grades.some(grade => grade === 3)) return "Трійочник";
    if (grades.every(grade => grade === 5)) return "Відмінник";
    return "Хорошист";
};

// Вправа 2. Аналіз відвідувачів магазину протягом тижня (масив із 7 елементів)
const analyzeStoreVisitors = (visitors) => {
    const minVisitors = Math.min(...visitors);
    const maxVisitors = Math.max(...visitors);
    
    const lessThan20 = [];
    const minDays = [];
    const maxDays = [];
    let workDaysSum = 0;
    let weekendSum = 0;

    visitors.forEach((count, index) => {
        const dayNumber = index + 1; // Дні тижня від 1 до 7
        
        if (count < 20) lessThan20.push(dayNumber);
        if (count === minVisitors) minDays.push(dayNumber);
        if (count === maxVisitors) maxDays.push(dayNumber);
        
        if (dayNumber <= 5) {
            workDaysSum += count;
        } else {
            weekendSum += count;
        }
    });

    console.log("Дні з кількістю відвідувачів < 20:", lessThan20);
    console.log("Дні з мінімальною кількістю:", minDays);
    console.log("Дні з максимальною кількістю:", maxDays);
    console.log("Загальна кількість клієнтів у робочі дні:", workDaysSum);
    console.log("Кількість клієнтів на вихідних:", weekendSum);
};

// Вправа 3. Пошук кількості збігів імені в масиві
const countSpecificName = (namesArray, searchName) => {
    const count = namesArray.filter(name => name.toLowerCase() === searchName.toLowerCase()).length;
    console.log(`Ім'я "${searchName}" зустрічається ${count} раз(ів).`);
    return count;
};

// Приклад використання:
const studentsGroup = ["Ілля", "Юрій", "Даша", "Іван", "Юрій", "Діма"];
countSpecificName(studentsGroup, "Юрій");


// Вправа 4. Інтерактивна гра з масивом виграшних сум (запускати у браузері)
function playGame() {
    // Генеруємо 10 випадкових значень від -500 до 500
    const prizes = Array.from({length: 10}, () => Math.floor(Math.random() * 1001) - 500);
    const usedIndexes = new Set();
    let totalScore = 0;

    while (usedIndexes.size < prizes.length) {
        const availableIndexes = [...Array(prizes.length).keys()].filter(i => !usedIndexes.has(i));
        
        const input = prompt(
            `Доступні комірки: ${availableIndexes.join(", ")}\n` +
            `Ваш поточний баланс: ${totalScore}\n` +
            `Введіть номер комірки від 0 до ${prizes.length - 1} (або натисніть Скасувати для виходу):`
        );

        if (input === null) break; 

        const index = parseInt(input, 10);

        if (isNaN(index) || index < 0 || index >= prizes.length) {
            alert("Некоректний номер. Спробуйте ще раз.");
            continue;
        }

        if (usedIndexes.has(index)) {
            alert("Цю комірку вже було відкрито!");
            continue;
        }

        usedIndexes.add(index);
        const currentPrize = prizes[index];
        totalScore += currentPrize;
        
        alert(`У цій комірці було: ${currentPrize}.\nЗагальна сума: ${totalScore}`);
    }

    alert(`Гру завершено! Ваш остаточний результат: ${totalScore}`);
}
