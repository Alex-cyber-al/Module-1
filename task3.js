// Використовуємо спосіб оголошення Function Declaration
function isPalindrome(str) {
  // 1. Попередньо готуємо рядок: приводимо до нижнього регістру
  let lowerStr = str.toLowerCase();
  let cleanStr = "";

  // 2. Очищуємо від пробілів за допомогою циклу (базова логіка ітерації)
  for (let i = 0; i < lowerStr.length; i++) {
    if (lowerStr[i] !== " ") {
      cleanStr += lowerStr[i];
    }
  }

  // 3. Перевіряємо на паліндром через цикл for (як у прикладі power на стор. 6)
  let n = cleanStr.length;
  for (let i = 0; i < n / 2; i++) {
    // Порівнюємо символи з обох кінців
    if (cleanStr[i] !== cleanStr[n - 1 - i]) {
      return false; // Повертаємо результат, якщо знайшли розбіжність (стор. 2)
    }
  }

  // Якщо весь цикл пройшов успішно — це паліндром
  return true;
}

console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("Hello"));   // false
console.log(isPalindrome("A man a plan a canal Panama")); // true