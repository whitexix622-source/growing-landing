// =====================================================================
// Growing Landing — js/about.js (about.html)
// Часть 1: лекция №6 — переменные, числа, строки (профиль и статистика)
// Часть 2: лабораторная работа №7 — условия и логические операторы
// Пользовательские функции, циклы и addEventListener не используются.
// =====================================================================

// ---------------------------------------------------------------------
// ЛЕКЦИЯ №6. Данные профиля (учебные)
// ---------------------------------------------------------------------
const userName = "Сагынбек";
const profession = "Веб-разработчик";
const city = "Бишкек";
const age = 18;               // используется и в лабораторной №7
const isStudent = true;
const projectName = "Growing Landing";

document.querySelector("#profile-title").textContent = "Привет, я " + userName;
document.querySelector("#profile-description").textContent =
    "Я " + profession.toLowerCase() + " из города " + city + ". Эта страница собрана на JavaScript.";
document.querySelector("#profile-name").textContent = userName;
document.querySelector("#profile-profession").textContent = profession;
document.querySelector("#profile-city").textContent = city;
document.querySelector("#profile-age").textContent = age;
document.querySelector("#profile-student").textContent = isStudent ? "Да" : "Нет";
document.querySelector("#project-name").textContent = projectName;

// Статистика (арифметика)
const doneProjects = 12;
const newProjects = 3;
const totalProjects = doneProjects + newProjects;      // 15
const monthsCount = 6;
const avgPerMonth = totalProjects / monthsCount;       // 2.5
const restOfTwo = totalProjects % 2;                   // 1
const hoursPerWeek = 8;
const weeksCount = 24;
const totalHours = hoursPerWeek * weeksCount;          // 192
let finalProjects = totalProjects;
finalProjects += 2;                                    // дописал 2 проекта
finalProjects -= 1;                                    // один убрал из учёта
const stringPlusNumber = Number("5") + 2;              // 7 (строка стала числом)
const numberToString = String(2026);                   // "2026" (число стало строкой)

document.querySelector("#stat-done").textContent = doneProjects;
document.querySelector("#stat-new").textContent = newProjects;
document.querySelector("#stat-total").textContent = totalProjects;
document.querySelector("#stat-avg").textContent = avgPerMonth;
document.querySelector("#stat-rest").textContent = restOfTwo;
document.querySelector("#stat-hours").textContent = totalHours;
document.querySelector("#stat-final").textContent = finalProjects;
document.querySelector("#stat-string").textContent = stringPlusNumber;
document.querySelector("#stat-number-to-string").textContent = numberToString;

// Два способа собрать текст
document.querySelector("#sentence-concat").textContent =
    "Меня зовут " + userName + ", мне " + age + " лет, я живу в городе " + city + ".";
document.querySelector("#sentence-template").textContent =
    `Меня зовут ${userName}, мне ${age} лет, я живу в городе ${city}.`;
document.querySelector("#project-upper").textContent = projectName.toUpperCase();
document.querySelector("#name-length").textContent = userName.length;
document.querySelector("#profession-lower").textContent = profession.toLowerCase();

// =====================================================================
// ЛАБОРАТОРНАЯ №7
// Наборы данных для проверки (меняйте переменные и обновляйте страницу):
//   1) успешный:  projectsCount = 5,  age = 20, experience = 8,
//                 userRole = "student", isRegistered = true, basePrice = 10000
//   2) запрет:    age = 16 (или isRegistered = false / userRole = "guest")
//   3) ошибочный: projectsCount = -3, basePrice = -500
// =====================================================================

// ---------------------------------------------------------------------
// ЗАДАНИЕ 1. Уровень разработчика
// ---------------------------------------------------------------------
const projectsCount = 5;   // число проектов
const experience = 8;      // опыт в месяцах (age объявлен выше)

let level;
if (projectsCount < 0) {
    level = "Ошибка: количество проектов не может быть отрицательным";
} else if (projectsCount === 0) {
    level = "Нет проектов";
} else if (projectsCount <= 2) {
    level = "Новичок";
} else if (projectsCount <= 5) {
    level = "Начинающий разработчик";
} else if (projectsCount <= 10) {
    level = "Продвинутый разработчик";
} else {
    level = "Опытный разработчик";
}

const isAdult = age >= 18;
const ageStatus = isAdult ? "Совершеннолетний" : "Несовершеннолетний";

// Junior: возраст >= 18 И опыт >= 6 мес. И минимум 3 проекта
const canBeJunior = age >= 18 && experience >= 6 && projectsCount >= 3;
let juniorStatus;
if (projectsCount < 0) {
    juniorStatus = "Невозможно определить: ошибочные данные";
} else if (canBeJunior) {
    juniorStatus = "Может претендовать на Junior";
} else {
    juniorStatus = "Пока не может претендовать на Junior";
}

document.querySelector("#level-projects").textContent = projectsCount;
document.querySelector("#level-age").textContent = age;
document.querySelector("#level-experience").textContent = experience;
document.querySelector("#level-result").textContent = level;
document.querySelector("#age-status").textContent = ageStatus;
document.querySelector("#junior-status").textContent = juniorStatus;

if (projectsCount < 0) {
    document.querySelector("#level-result").classList.add("result-error");
} else {
    document.querySelector("#level-result").classList.add("result-ok");
}
document.querySelector("#junior-status").classList.add(canBeJunior && projectsCount >= 0 ? "result-ok" : "result-warn");

// ---------------------------------------------------------------------
// ЗАДАНИЕ 2. Доступ и скидки
// ---------------------------------------------------------------------
const userRole = "student";    // student | teacher | guest
const isRegistered = true;
const basePrice = 10000;       // сом

// Доступ: зарегистрирован && совершеннолетний && (student || teacher)
const hasAccess = isRegistered && age >= 18 && (userRole === "student" || userRole === "teacher");
let accessText;
if (!isRegistered) {
    accessText = "Доступ закрыт: пользователь не зарегистрирован";
} else if (age < 18) {
    accessText = "Доступ закрыт: пользователь несовершеннолетний";
} else if (hasAccess) {
    accessText = "Доступ разрешён";
} else {
    accessText = "Доступ закрыт: для роли «" + userRole + "» доступ не предусмотрен";
}

// Скидка по статусу
let discountPercent;
switch (userRole) {
    case "student":
        discountPercent = 30;
        break;
    case "teacher":
        discountPercent = 20;
        break;
    default: // guest и любые другие
        discountPercent = 0;
}

// Расчёт (если цена отрицательная — ошибка вместо расчёта)
const priceError = basePrice < 0;
let discountAmount = 0;
let finalPrice = 0;
if (!priceError) {
    discountAmount = basePrice * discountPercent / 100;
    finalPrice = basePrice - discountAmount;
}

document.querySelector("#access-role").textContent = userRole;
document.querySelector("#access-registered").textContent = isRegistered ? "Да" : "Нет";
document.querySelector("#access-result").textContent = accessText;
document.querySelector("#access-result").classList.add(hasAccess ? "result-ok" : "result-error");

if (priceError) {
    document.querySelector("#price-base").textContent = "Ошибка: цена не может быть отрицательной";
    document.querySelector("#price-base").classList.add("result-error");
    document.querySelector("#price-percent").textContent = "—";
    document.querySelector("#price-discount").textContent = "—";
    document.querySelector("#price-final").textContent = "—";
} else {
    document.querySelector("#price-base").textContent = basePrice + " сом";
    document.querySelector("#price-percent").textContent = discountPercent + "%";
    document.querySelector("#price-discount").textContent = discountAmount + " сом";
    document.querySelector("#price-final").textContent = finalPrice + " сом";
}

// ---------------------------------------------------------------------
// ЗАДАНИЕ 3. Категория проекта через switch
// ---------------------------------------------------------------------
const selectedType = document.querySelector("#projectType").value;
let categoryName;
let categoryDescription;
let categoryExample;
switch (selectedType) {
    case "web":
        categoryName = "Веб-сайт";
        categoryDescription = "Сайты и веб-сервисы, работающие в браузере.";
        categoryExample = "Интернет-магазин";
        break;
    case "mobile":
        categoryName = "Мобильное приложение";
        categoryDescription = "Приложения для смартфонов и планшетов.";
        categoryExample = "Приложение доставки";
        break;
    case "game":
        categoryName = "Игра";
        categoryDescription = "Интерактивные развлекательные проекты с игровой механикой.";
        categoryExample = "2D-платформер";
        break;
    case "design":
        categoryName = "UX/UI дизайн";
        categoryDescription = "Проектирование интерфейсов и пользовательского опыта.";
        categoryExample = "Макет в Figma";
        break;
    case "other":
        categoryName = "Другое";
        categoryDescription = "Проекты, не относящиеся к основным категориям.";
        categoryExample = "Собственный проект";
        break;
    default:
        categoryName = "Категория не найдена";
        categoryDescription = "—";
        categoryExample = "—";
}

document.querySelector("#category-name").textContent = categoryName;
document.querySelector("#category-description").textContent = categoryDescription;
document.querySelector("#category-example").textContent = categoryExample;

// ---------------------------------------------------------------------
// ЗАДАНИЕ 4. Итоговая карточка (только уже вычисленные переменные)
// ---------------------------------------------------------------------
// Условие завершённости выбрано самостоятельно: проект считается
// завершённым, если у разработчика 6 и более проектов (уровень
// «Продвинутый» и выше); иначе проект ещё «В разработке».
const projectStatus = projectsCount >= 6 ? "Завершён" : "В разработке";

document.querySelector("#card-name").textContent = userName;
document.querySelector("#card-age").textContent = age;
document.querySelector("#card-adult").textContent = ageStatus;

document.querySelector("#card-projects").textContent = projectsCount;
document.querySelector("#card-level").textContent = level;
document.querySelector("#card-experience").textContent = experience + " мес.";
document.querySelector("#card-junior").textContent = juniorStatus;

document.querySelector("#card-category").textContent = categoryName;
document.querySelector("#card-description").textContent = categoryDescription;
document.querySelector("#card-example").textContent = categoryExample;

document.querySelector("#card-access").textContent = accessText;

if (priceError) {
    document.querySelector("#card-price-base").textContent = "Ошибка цены";
    document.querySelector("#card-price-discount").textContent = "—";
    document.querySelector("#card-price-final").textContent = "—";
} else {
    document.querySelector("#card-price-base").textContent = basePrice + " сом";
    document.querySelector("#card-price-discount").textContent = discountPercent + "% (" + discountAmount + " сом)";
    document.querySelector("#card-price-final").textContent = finalPrice + " сом";
}

document.querySelector("#card-project-status").textContent = projectStatus;
