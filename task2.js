function createStudent(name, grades) {
  let sum = 0;
  
  // Використовуємо звичайний цикл for для суми
  for (let i = 0; i < grades.length; i++) {
    sum += grades[i];
  }

  // Рахуємо середній бал
  let avg = sum / grades.length;
  
  // Округляємо до 2 знаків
  let average = Number(avg.toFixed(2));

  // Використовуємо тернарний оператор для визначення статусу (склав/не склав)
  let isPassed = average >= 60 ? true : false;

  // Повертаємо об'єкт
  return {
    name: name,
    grades: grades,
    average: average,
    isPassed: isPassed
  };
}
console.log(createStudent("Alex", [85, 90, 78]));
console.log(createStudent("Tom", [55, 60, 58]));