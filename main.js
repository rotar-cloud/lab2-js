'use strict';

/**
 * Проверяет, что первый аргумент действительно массив.
 * Это защита от ситуации, когда кто-то передал строку, число или объект.
 * @param {*} array - Проверяемое значение.
 * @throws {TypeError} Если значение не является массивом.
 */
function validateArray(array) {
  if (!Array.isArray(array)) {
    throw new TypeError('Первый аргумент должен быть массивом.');
  }
}

/**
 * Проверяет, что callback действительно функция.
 * Без этой проверки программа упадёт в момент callback(...).
 * @param {*} callback - Проверяемое значение.
 * @throws {TypeError} Если значение не является функцией.
 */
function validateCallback(callback) {
  if (typeof callback !== 'function') {
    throw new TypeError('Callback должен быть функцией.');
  }
}

/**
 * Выводит элементы массива в подробном формате.
 * @param {Array} array - Массив для вывода.
 * @returns {undefined}
 */
function printArray(array) {
  validateArray(array);

  // i - это индекс. Индексы массива начинаются с 0.
  for (let i = 0; i < array.length; i++) {
    console.log(`Element ${i}: value ${array[i]}`);
  }
}

/**
 * Выводит элементы массива в коротком формате.
 * @param {Array} array - Массив для вывода.
 * @returns {undefined}
 */
function printArray1(array) {
  validateArray(array);

  for (let i = 0; i < array.length; i++) {
    console.log(`${i}:  ${array[i]}`);
  }
}

/**
 * Аналог Array.prototype.forEach.
 * Выполняет callback для каждого элемента массива и ничего не возвращает.
 * @param {Array} array - Исходный массив.
 * @param {Function} callback - Функция обратного вызова.
 * @returns {undefined}
 */
function forEach(array, callback) {
  validateArray(array);
  validateCallback(callback);

  for (let i = 0; i < array.length; i++) {
    // Передаём элемент, индекс и весь массив, как это делает настоящий forEach.
    callback(array[i], i, array);
  }
}

/**
 * Аналог Array.prototype.map.
 * Создаёт новый массив из результатов callback.
 * @param {Array} array - Исходный массив.
 * @param {Function} callback - Функция преобразования.
 * @returns {Array} Новый массив.
 */
function map(array, callback) {
  validateArray(array);
  validateCallback(callback);

  const result = [];

  for (let i = 0; i < array.length; i++) {
    // Старый массив не меняем. Результат callback кладём в новый массив.
    result.push(callback(array[i], i, array));
  }

  return result;
}

/**
 * Аналог Array.prototype.filter.
 * Возвращает новый массив только из подходящих элементов.
 * @param {Array} array - Исходный массив.
 * @param {Function} callback - Функция проверки.
 * @returns {Array} Отфильтрованный массив.
 */
function filter(array, callback) {
  validateArray(array);
  validateCallback(callback);

  const result = [];

  for (let i = 0; i < array.length; i++) {
    // Если callback вернул true, элемент подходит и добавляется в result.
    if (callback(array[i], i, array)) {
      result.push(array[i]);
    }
  }

  return result;
}

/**
 * Аналог Array.prototype.find.
 * Возвращает первый подходящий элемент или undefined.
 * @param {Array} array - Исходный массив.
 * @param {Function} callback - Функция проверки.
 * @returns {*} Первый найденный элемент или undefined.
 */
function find(array, callback) {
  validateArray(array);
  validateCallback(callback);

  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      // Как только нашли первый подходящий элемент, сразу возвращаем его.
      return array[i];
    }
  }

  // Если ничего не найдено, по условию возвращаем undefined.
  return undefined;
}

/**
 * Аналог Array.prototype.some.
 * Проверяет, есть ли хотя бы один подходящий элемент.
 * @param {Array} array - Исходный массив.
 * @param {Function} callback - Функция проверки.
 * @returns {boolean} true, если хотя бы один элемент подходит.
 */
function some(array, callback) {
  validateArray(array);
  validateCallback(callback);

  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      // Одного совпадения достаточно, дальше идти уже не нужно.
      return true;
    }
  }

  return false;
}

/**
 * Аналог Array.prototype.every.
 * Проверяет, все ли элементы подходят под условие.
 * @param {Array} array - Исходный массив.
 * @param {Function} callback - Функция проверки.
 * @returns {boolean} true, если все элементы подходят.
 */
function every(array, callback) {
  validateArray(array);
  validateCallback(callback);

  for (let i = 0; i < array.length; i++) {
    if (!callback(array[i], i, array)) {
      // Если хотя бы один элемент не подходит, результат уже false.
      return false;
    }
  }

  return true;
}

/**
 * Аналог Array.prototype.reduce.
 * Сводит массив к одному значению через аккумулятор.
 * @param {Array} array - Исходный массив.
 * @param {Function} callback - Функция обработки аккумулятора.
 * @param {*} [initialValue] - Начальное значение аккумулятора.
 * @returns {*} Итоговое значение аккумулятора или undefined.
 */
function reduce(array, callback, initialValue) {
  validateArray(array);
  validateCallback(callback);

  // Если массив пустой и initialValue нет, вернуть нечего.
  if (array.length === 0 && arguments.length < 3) {
    return undefined;
  }

  let accumulator;
  let startIndex;

  if (arguments.length >= 3) {
    // Если initialValue передан, начинаем с него и обрабатываем массив с нулевого элемента.
    accumulator = initialValue;
    startIndex = 0;
  } else {
    // Если initialValue не передан, первым аккумулятором становится первый элемент массива.
    accumulator = array[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < array.length; i++) {
    accumulator = callback(accumulator, array[i], i, array);
  }

  return accumulator;
}

// Ниже идут обычные проверки работы функций.
const numbers = [1, 2, 3, 4, 5];

console.log('printArray:');
printArray(numbers);

console.log('printArray1:');
printArray1(numbers);

console.log('forEach:');
forEach(numbers, (element, index) => console.log(`Element: ${element}, Index: ${index}`));

console.log('map squares:', map(numbers, element => element * element));
console.log('filter even:', filter(numbers, element => element % 2 === 0));
console.log('find first even:', find(numbers, element => element % 2 === 0));
console.log('some even:', some(numbers, element => element % 2 === 0));
console.log('every even:', every(numbers, element => element % 2 === 0));
console.log('reduce sum:', reduce(numbers, (accumulator, element) => accumulator + element, 0));

// Пример проверки ошибки: специально передаём не массив.
try {
  map('not array', element => element);
} catch (error) {
  console.log('Ошибка:', error.message);
}
