
const developer = {
    name: "Сагынбек",
    position: "Начинающий веб-разработчик",
    age: 15,
    projectCount: 2,
    monthsLearning: 4,
    isAvailable: true,
};
console.log("Имя:", developer.name);
console.log("Профессия:", developer.position);


console.log(typeof developer.name);         // "string"  — значение в кавычках
console.log(typeof developer.age);          // "number"  — число без кавычек
console.log(typeof developer.projectCount); // "number"  — тоже число
console.log(typeof developer.isAvailable);  // "boolean" — true или false

developer.contacts = {
    email: "sagyn.demo@example.com",
    phone: "+996 700 000 000",
    city: "Бишкек",
};
console.log("Email:", developer.contacts.email);
console.log("Телефон:", developer.contacts.phone);
console.log("Город:", developer.contacts.city);


console.log(developer["name"]);
console.log(developer["contacts"]["city"]);

console.log("Прежняя профессия:", developer.position);
developer.position = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 1;       // 2 -> 3
developer["monthsLearning"] = developer["monthsLearning"] + 2;   // 4 -> 6
console.log("Новая профессия:", developer.position);
console.log("Проектов:", developer.projectCount);
console.log("Месяцев обучения:", developer.monthsLearning);


developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";
console.log(developer.status);
console.log(developer.contacts.telegram);


console.log("name" in developer);               // true
console.log("portfolioUrl" in developer);       // false
console.log("contacts" in developer);           // true
console.log("email" in developer.contacts);     // true

developer.middleName = undefined;
developer.contacts.telegram = null;
console.log("middleName" in developer, developer.middleName === undefined);       // true true
console.log("telegram" in developer.contacts, developer.contacts.telegram === null); // true true

developer.tempNote = "временная заметка";
delete developer.tempNote;
console.log("tempNote" in developer); // false — ключа больше нет
console.log(developer.tempNote);       // undefined — чтение несуществующего
// null — ключ остаётся и хранит «ничего»; delete убирает сам ключ.


developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];
console.log(developer.skills);
console.log(typeof developer.skills); // "object" — массив это объект

// ЛАБ. 9, задание 3. Индексы
console.log(developer.skills[0]);                          // HTML
console.log(developer.skills[2]);                          // JavaScript
console.log(developer.skills[developer.skills.length - 1]); // Figma
// skills[5] не пятый элемент: индексы идут с 0, пятый — skills[4].


const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Было:", oldSkill, "Стало:", developer.skills[2]);
developer.skills[2] = "JavaScript"; // возвращаем для дальнейших заданий


developer.services = [
    {icon: "◈", value: "landing", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой."},
    {icon: "▦", value: "responsive", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера."},
    {icon: "⌘", value: "interactive", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript."},
];
console.log(developer.services[0].title, developer.services.length);
// developer.services.title === undefined: title есть у элементов, а не у массива.


// Задание 11. Имя в .hero (id="developer-name")
document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";

// Задание 12. Профессия после описания в .hero
document.querySelector("#developer-position").textContent = developer.position;

// Задание 13. Город и email в существующей .about-panel
document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;

// Задание 14. Статистика (#statistics)
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;

// Задание 15. Статус через if/else (для проверки второго состояния
// поменяйте isAvailable на false в объекте и обновите страницу)
const availability = document.querySelector("#developer-availability");
if (developer.isAvailable === true) {
    availability.textContent = "Открыт к новым проектам";
    availability.classList.add("is-open");
} else {
    availability.textContent = "Сейчас не принимаю проекты";
    availability.classList.add("is-closed");
}

// ---------------------------------------------------------------------
// ЛАБ. 9, задания 5–7. length, push(), pop()
// ---------------------------------------------------------------------
const skillsCount = document.querySelector("#skills-count");
skillsCount.textContent = developer.skills.length;            // 5

const newLength = developer.skills.push("React");             // push возвращает НОВУЮ ДЛИНУ
console.log("push вернул длину:", newLength, "добавлено:", developer.skills[newLength - 1]); // 6, React
skillsCount.textContent = developer.skills.length;            // 6

const removedSkill = developer.skills.pop();                  // pop возвращает удалённый элемент
console.log("pop удалил:", removedSkill);                     // React
skillsCount.textContent = developer.skills.length;            // снова 5
// pop() для пустого массива вернёт undefined.

// ---------------------------------------------------------------------
// ЛАБ. 9, задание 8. Цикл for
// ---------------------------------------------------------------------
for (let i = 0; i < developer.skills.length; i++) {
    console.log("for:", i, developer.skills[i]);
}
// При i <= length последняя итерация даст skills[5] === undefined.

// ЛАБ. 9, задание 9. while и for...of
let w = 0;
while (w < developer.skills.length) {
    console.log("while:", w, developer.skills[w]);
    w++; // без этого цикл станет бесконечным и повесит вкладку
}
for (const skill of developer.skills) {
    console.log("for...of:", skill);
}

// ---------------------------------------------------------------------
// ЛАБ. 9, задание 10. Навыки на странице через for + createElement
// ---------------------------------------------------------------------
const skillsList = document.querySelector("#skills-list");
for (let i = 0; i < developer.skills.length; i++) {
    const span = document.createElement("span");
    span.textContent = developer.skills[i];
    span.classList.add("skill");
    skillsList.appendChild(span);
}
// Третья карточка статистики — количество навыков
document.querySelector("#stat-skills").textContent = developer.skills.length;

// ---------------------------------------------------------------------
// ЛАБ. 9, задание 14. Четвёртая услуга через push() — ДО цикла генерации
// ---------------------------------------------------------------------
developer.services.push({
    icon: "⚙",
    value: "webapp",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений.",
});
// Если вызвать push() после цикла, карточка сама не появится:
// DOM не следит за массивом, код отрисовки нужно запускать заново.

// ---------------------------------------------------------------------
// ЛАБ. 9, задание 13. Карточки услуг циклом (контейнер #services-list)
// ---------------------------------------------------------------------
const servicesList = document.querySelector("#services-list");
for (let i = 0; i < developer.services.length; i++) {
    const service = developer.services[i];

    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(i + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    // Все пять элементов добавляем в card (а не друг в друга),
    // чтобы они были соседями: icon, number, h3, p, arrow
    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(arrow);

    servicesList.appendChild(card);
}

// =====================================================================
// ЛАБОРАТОРНАЯ №10. ФУНКЦИИ В JAVASCRIPT
// =====================================================================

// ---------------------------------------------------------------------
// Задание 1. Function Declaration без параметров
// ---------------------------------------------------------------------
function sayHello() {
    console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

// ---------------------------------------------------------------------
// Задание 2. Параметр (name) и аргументы ("Айбек", "Алина")
// ---------------------------------------------------------------------
function greet(name) {
    console.log("Привет, " + name);
}
greet("Айбек");
greet("Алина");

// ---------------------------------------------------------------------
// Задание 3. Два параметра, результат возвращается через return
// ---------------------------------------------------------------------
function calculateTotal(price, quantity) {
    return price * quantity;
}
const total = calculateTotal(500, 3);
console.log("calculateTotal:", total); // 1500

// ---------------------------------------------------------------------
// Задание 4. Цена после скидки
// ---------------------------------------------------------------------
function calculateDiscount(price, percent) {
    return price - price * percent / 100;
}
const discountedPrice = calculateDiscount(1000, 15);
console.log("calculateDiscount:", discountedPrice); // 850

// ---------------------------------------------------------------------
// Задание 5. console.log() против return
// ---------------------------------------------------------------------
function printNumber() {
    console.log(10);
}
function returnNumber() {
    return 10;
}
const printResult = printNumber();   // в консоль выведет 10, но вернёт undefined
const returnResult = returnNumber(); // ничего не выводит, но вернёт 10
console.log(printResult);  // undefined
console.log(returnResult); // 10

// ---------------------------------------------------------------------
// Задание 6. Область видимости
// ---------------------------------------------------------------------
function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name; // developer — внешняя переменная
    return info;                                    // info — локальная
}
console.log(getDeveloperInfo());
// console.log(info); // ReferenceError: info is not defined

// ---------------------------------------------------------------------
// Задание 7. Function Expression
// ---------------------------------------------------------------------
const getProjectCount = function () {
    return developer.projectCount;
};
console.log("Проектов:", getProjectCount());

// ---------------------------------------------------------------------
// Задание 8. Arrow Function
// ---------------------------------------------------------------------
const getExperience = () => developer.monthsLearning;
console.log("Месяцев обучения:", getExperience());

// ---------------------------------------------------------------------
// Задание 9. Три способа объявления функции
// ---------------------------------------------------------------------
function first() {
    return "JavaScript";
}
const second = function () {
    return "JavaScript";
};
const third = () => "JavaScript";
console.log(first(), second(), third());
// first() можно вызвать до объявления (hoisting); second и third — нельзя:
// до строки с const они недоступны (ReferenceError).

// ---------------------------------------------------------------------
// Задание 10. Массив как аргумент
// ---------------------------------------------------------------------
function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log("showSkills:", skills[i]);
    }
}
showSkills(developer.skills);

// ---------------------------------------------------------------------
// Задание 11. Создаёт и возвращает один тег навыка (на страницу не добавляет)
// ---------------------------------------------------------------------
function createSkillTag(skill) {
    const tag = document.createElement("span");
    tag.classList.add("skill");
    tag.textContent = skill;
    return tag;
}

// ---------------------------------------------------------------------
// Задание 12. Выводит все навыки в #skills-list без дубликатов
// ---------------------------------------------------------------------
function renderSkills(skills) {
    const container = document.querySelector("#skills-list");
    container.replaceChildren();
    for (let i = 0; i < skills.length; i++) {
        container.appendChild(createSkillTag(skills[i]));
    }
}

// ---------------------------------------------------------------------
// Задание 13. Создаёт и возвращает карточку услуги
// ---------------------------------------------------------------------
function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    // ЛАБ. 13, задание 14: кнопка «Заказать»; значение услуги лежит в data-service
    const orderButton = document.createElement("button");
    orderButton.type = "button";
    orderButton.classList.add("service-order");
    orderButton.dataset.service = service.value;
    orderButton.textContent = "Заказать";
    orderButton.setAttribute("aria-label", "Заказать услугу: " + service.title);

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(orderButton);
    card.appendChild(arrow);

    return card;
}

// ---------------------------------------------------------------------
// Задание 14. Выводит все карточки в #services-list без дубликатов
// ---------------------------------------------------------------------
function renderServices(services) {
    const container = document.querySelector("#services-list");
    container.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        container.appendChild(createServiceCard(services[i], i));
    }
}

// ---------------------------------------------------------------------
// Задание 15. Четвёртая услуга уже добавлена push() в лабе №9,
// поэтому повторно не добавляем; запускаем вывод.
// ---------------------------------------------------------------------
renderSkills(developer.skills);
renderServices(developer.services);

// Проверка обновления: поменять title и вызвать renderServices() ещё раз.
// developer.services[0].title = "Лендинги под ключ";
// renderServices(developer.services);

// =====================================================================
// ЛАБОРАТОРНАЯ №11. СОБЫТИЯ И ИНТЕРАКТИВНОСТЬ
// innerHTML и inline-обработчики onclick не используются.
// =====================================================================

// ---------------------------------------------------------------------
// Задание 02. Находим кнопку темы через querySelector()
// ---------------------------------------------------------------------
const themeButton = document.querySelector(".theme-toggle");
console.log("Кнопка темы:", themeButton); // не null — элемент найден

// ---------------------------------------------------------------------
// Задания 03–05. Событие click, classList.toggle(), иконка и aria-атрибуты
// ---------------------------------------------------------------------
themeButton.addEventListener("click", (event) => {
    // Задание 03: данные о событии
    console.log(event.type, event.target); // "click" и сам элемент

    // Задание 04: переключаем класс dark у body
    document.body.classList.toggle("dark");

    // Задание 05: синхронизируем кнопку с текущей темой
    const isDark = document.body.classList.contains("dark");
    themeButton.textContent = isDark ? "☀" : "☾";
    themeButton.setAttribute("aria-pressed", String(isDark));
    themeButton.setAttribute(
        "aria-label",
        isDark ? "Включить светлую тему" : "Включить тёмную тему"
    );
});

// ---------------------------------------------------------------------
// Задание 06. Находим все вопросы FAQ
// ---------------------------------------------------------------------
const faqQuestions = document.querySelectorAll(".faq-question");
console.log("Вопросов в FAQ:", faqQuestions.length); // 3
for (const question of faqQuestions) {
    console.log("Вопрос:", question.textContent.trim());
}

// ---------------------------------------------------------------------
// Задания 07–10. FAQ-аккордеон
// Разметка: button.faq-question[aria-controls] -> div.faq-answer[id]
// ---------------------------------------------------------------------
const faqItems = document.querySelectorAll(".faq-item");

// Задание 10: знак и aria-expanded всегда берём из состояния .active
function updateFaqItem(item) {
    const button = item.querySelector(".faq-question");
    const isActive = item.classList.contains("active");
    button.setAttribute("aria-expanded", String(isActive));
    button.querySelector("span").textContent = isActive ? "−" : "＋";
}

for (const button of faqQuestions) {
    button.addEventListener("click", () => {
        // Задание 08: родительский блок вопроса
        const currentItem = button.closest(".faq-item");
        const wasActive = currentItem.classList.contains("active");

        // Задание 09: закрываем все вопросы...
        for (const item of faqItems) {
            item.classList.remove("active");
            updateFaqItem(item);
        }

        // ...и открываем текущий, если он был закрыт
        // (если был открыт — он остаётся закрытым: повторный клик закрывает)
        if (!wasActive) {
            currentItem.classList.add("active");
            updateFaqItem(currentItem);
        }
    });
}

// ---------------------------------------------------------------------
// Задание 11. Массив отзывов (учебные, вымышленные)
// ---------------------------------------------------------------------
const reviews = [
    {
        text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»",
        author: "Алина М.",
        rating: 5,
    },
    {
        text: "«Понятная структура и чистый код. Хорошо видно, как проект растёт от лекции к лекции.»",
        author: "Бекзат К.",
        rating: 4,
    },
    {
        text: "«Тёмная тема и FAQ работают удобно. Было бы здорово увидеть больше проектов в портфолио.»",
        author: "Айгерим С.",
        rating: 5,
    },
];
let currentIndex = 0;
console.log("Первый отзыв:", reviews[currentIndex]);

// ---------------------------------------------------------------------
// Задание 12. renderSlide() — показывает отзыв reviews[currentIndex]
// ---------------------------------------------------------------------
const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector(".review-stars");
const reviewAvatar = document.querySelector(".review-avatar");
const reviewCounter = document.querySelector("#review-counter");

function renderSlide() {
    const review = reviews[currentIndex];

    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;
    reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    reviewStars.setAttribute("aria-label", "Оценка: " + review.rating + " из 5");

    // инициалы из имени автора: «Алина М.» -> «АМ»
    reviewAvatar.textContent = review.author
        .split(" ")
        .map((word) => word[0])
        .join("");

    // счётчик в формате 01 / 03
    reviewCounter.textContent =
        String(currentIndex + 1).padStart(2, "0") + " / " +
        String(reviews.length).padStart(2, "0");
}

// ---------------------------------------------------------------------
// Задание 13. nextSlide() — вперёд по кругу: 0 -> 1 -> 2 -> 0
// ---------------------------------------------------------------------
function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

// ---------------------------------------------------------------------
// Задание 14. prevSlide() — назад по кругу: 0 -> 2 -> 1 -> 0
// + reviews.length, чтобы при currentIndex = 0 не получить -1
// ---------------------------------------------------------------------
function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

// ---------------------------------------------------------------------
// Задание 15. Подключение кнопок и первый вывод
// ---------------------------------------------------------------------
document.querySelector("#prev-review").addEventListener("click", prevSlide);
document.querySelector("#next-review").addEventListener("click", nextSlide);
renderSlide();

// =====================================================================
// ЛАБОРАТОРНАЯ №12. МЕТОДЫ МАССИВОВ И ДИНАМИЧЕСКОЕ ПОРТФОЛИО
// innerHTML, Rest-параметры, поле поиска и сторонние библиотеки не используются.
// =====================================================================

// ---------------------------------------------------------------------
// Задание 01. Массив из 12 проектов: по 4 лендинга, магазина и приложения.
// React есть только в одном магазине и двух приложениях — не во всех категориях.
// ---------------------------------------------------------------------
const projects = [
    {id: 1, title: "Creative Studio", description: "Лендинг для креативного агентства с крупными блоками и анимацией.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2025, image: "images/project-01.svg"},
    {id: 2, title: "Digital Space", description: "Портфолио-лендинг веб-дизайнера с адаптивной сеткой.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2024, image: "images/project-02.svg"},
    {id: 3, title: "Fit Start", description: "Одностраничный сайт фитнес-студии с расписанием занятий.", category: "landing", technologies: ["HTML", "CSS"], rating: 3, year: 2023, image: "images/project-03.svg"},
    {id: 4, title: "Travel Kyrgyzstan", description: "Туристический лендинг с маршрутами по Кыргызстану.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2026, image: "images/project-04.svg"},
    {id: 5, title: "Tech Market", description: "Интернет-магазин электроники с каталогом и корзиной.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/project-05.svg"},
    {id: 6, title: "Book Corner", description: "Магазин книг с категориями и карточками товаров.", category: "shop", technologies: ["HTML", "CSS"], rating: 3, year: 2024, image: "images/project-06.svg"},
    {id: 7, title: "Sneaker Drop", description: "Магазин кроссовок с быстрым поиском размера и фильтрами.", category: "shop", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "images/project-07.svg"},
    {id: 8, title: "Eco Store", description: "Магазин экотоваров с избранным и сравнением товаров.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2023, image: "images/project-08.svg"},
    {id: 9, title: "Task Planner", description: "Приложение-планировщик задач с приоритетами и статусами.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "images/project-09.svg"},
    {id: 10, title: "Weather Now", description: "Приложение погоды с прогнозом на несколько дней.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/project-10.svg"},
    {id: 11, title: "Budget Tracker", description: "Учёт доходов и расходов с итоговой статистикой.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 4, year: 2024, image: "images/project-11.svg"},
    {id: 12, title: "Habit Quest", description: "Трекер привычек с игровыми наградами и сериями.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 3, year: 2023, image: "images/project-12.svg"},
];
console.log("Проектов в массиве:", projects.length); // 12

// ---------------------------------------------------------------------
// Задание 04. map(): новый массив названий (исходные объекты не меняются)
// ---------------------------------------------------------------------
const projectTitles = projects.map(project => project.title);
console.log("Названия проектов:", projectTitles);
console.log("Длины совпадают:", projectTitles.length === projects.length); // true

// ---------------------------------------------------------------------
// Задание 05. find(): проект по ID. Для отсутствующего ID вернётся undefined.
// ---------------------------------------------------------------------
const foundProject = projects.find(project => project.id === 7);
console.log("Найден проект:", foundProject);
const missingProject = projects.find(project => project.id === 999);
console.log("Отсутствующий ID:", missingProject); // undefined
// missingProject.title вызвал бы TypeError: у undefined нет свойств,
// поэтому результат find() сначала проверяем условием.
if (missingProject) {
    console.log(missingProject.title);
} else {
    console.log("Проект с ID 999 не найден");
}

// ---------------------------------------------------------------------
// Задание 06. some() + includes(): есть ли проект с технологией
// ---------------------------------------------------------------------
const hasReact = projects.some(project => project.technologies.includes("React"));
const hasVue = projects.some(project => project.technologies.includes("Vue"));
console.log("Есть React:", hasReact); // true
console.log("Есть Vue:", hasVue);     // false

// ---------------------------------------------------------------------
// Задание 07. Одна функция создаёт одну карточку и возвращает article
// ---------------------------------------------------------------------
function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.classList.add("project-image");
    image.src = project.image;
    image.alt = project.title;
    image.width = 600;
    image.height = 400;

    const body = document.createElement("div");
    body.classList.add("project-body");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.classList.add("project-description");
    description.textContent = project.description;

    // теги технологий берутся из массива
    const tags = document.createElement("div");
    tags.classList.add("project-tags");
    project.technologies.forEach(technologyName => {
        const tag = document.createElement("span");
        tag.classList.add("project-tag");
        tag.textContent = technologyName;
        tags.appendChild(tag);
    });

    const info = document.createElement("div");
    info.classList.add("project-info");

    const rating = document.createElement("span");
    rating.classList.add("project-rating");
    rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);
    rating.setAttribute("aria-label", "Рейтинг: " + project.rating + " из 5");

    const year = document.createElement("span");
    year.textContent = project.year;

    info.appendChild(rating);
    info.appendChild(year);

    body.appendChild(title);
    body.appendChild(description);
    body.appendChild(tags);
    body.appendChild(info);

    card.appendChild(image);
    card.appendChild(body);

    return card;
}

// ---------------------------------------------------------------------
// Задание 08. Вывод первых limit карточек; контейнер очищается textContent,
// поэтому повторный вызов не дублирует карточки.
// ---------------------------------------------------------------------
const projectsList = document.querySelector("#projects-list");

function renderProjects(projects, limit = 4) {
    projectsList.textContent = "";
    const visibleProjects = projects.slice(0, limit);
    visibleProjects.forEach(project => {
        projectsList.appendChild(createProjectCard(project));
    });
}

// ---------------------------------------------------------------------
// Задание 09. Фильтр по категории (оригинальный массив не меняется)
// ---------------------------------------------------------------------
function filterProjects(projects, category = "all") {
    if (category === "all") {
        return [...projects];
    }
    return projects.filter(project => project.category === category);
}

// ---------------------------------------------------------------------
// Задание 10. Фильтр по технологии (includes — точное совпадение элемента)
// ---------------------------------------------------------------------
function filterByTechnology(projects, technology = "all") {
    if (technology === "all") {
        return [...projects];
    }
    return projects.filter(project => project.technologies.includes(technology));
}

// ---------------------------------------------------------------------
// Задание 11. Сортировка копии массива (Spread — поверхностная копия)
// ---------------------------------------------------------------------
function sortProjects(projects, sortBy = "default") {
    const sortedProjects = [...projects];
    switch (sortBy) {
        case "title-asc":
            sortedProjects.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case "title-desc":
            sortedProjects.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case "rating":
            sortedProjects.sort((a, b) => b.rating - a.rating);
            break;
        case "year":
            sortedProjects.sort((a, b) => b.year - a.year);
            break;
        default:
            // исходный порядок: ничего не сортируем
            break;
    }
    return sortedProjects;
}

// ---------------------------------------------------------------------
// Задание 12. Счётчик: найдено из общего числа и отображается сейчас
// ---------------------------------------------------------------------
const countElement = document.querySelector("#count");

function updateCounter(count) {
    const displayed = Math.min(count, limit);
    countElement.textContent =
        "Найдено: " + count + " из " + projects.length + " · Показано: " + displayed;
}

// ---------------------------------------------------------------------
// Задание 14. Empty State и кнопка «Показать ещё»
// ---------------------------------------------------------------------
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");

function updateEmptyState(projects) {
    emptyState.classList.toggle("hidden", projects.length > 0);
    showMoreButton.classList.toggle("hidden", limit >= projects.length);
}

// ---------------------------------------------------------------------
// ЛАБ. 13, задания 03–04. Поиск по title, description и technologies.
// filter() возвращает новый массив, исходный не меняется;
// пустой запрос ("" после trim) подходит всем — includes("") всегда true.
// ---------------------------------------------------------------------
function searchProjects(projects, query = "") {
    query = query.trim().toLowerCase();
    return projects.filter(project =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some(tech => tech.toLowerCase().includes(query))
    );
}

// ---------------------------------------------------------------------
// Задание 15. Единое состояние и единое обновление интерфейса
// ---------------------------------------------------------------------
let query = "";            // ЛАБ. 13: текст поиска
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;

function updateProjects() {
    // каждый этап получает результат предыдущего: поиск → категория → технология → сортировка
    const bySearch = searchProjects(projects, query);
    const byCategory = filterProjects(bySearch, category);
    const byTechnology = filterByTechnology(byCategory, technology);
    const sortedProjects = sortProjects(byTechnology, sortBy);
    renderProjects(sortedProjects, limit);
    updateCounter(sortedProjects.length);
    updateEmptyState(sortedProjects);
}

// ---------------------------------------------------------------------
// Задание 13. showMore(): лимит 4 → 8 → 12; при смене фильтров он сбрасывается
// ---------------------------------------------------------------------
function showMore() {
    limit += 4;
    updateProjects();
}

// Обработчики: категории (click), технология и сортировка (change), «Показать ещё»
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        category = button.dataset.category;
        limit = 4;
        categoryButtons.forEach(item => {
            const isActive = item === button;
            item.classList.toggle("active", isActive);
            item.setAttribute("aria-pressed", String(isActive));
        });
        updateProjects();
    });
});

techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
});

sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    updateProjects();
});

showMoreButton.addEventListener("click", showMore);

// ЛАБ. 13, задание 02: поле поиска и кнопка очистки
const searchInput = document.querySelector("#project-search");
const searchClearButton = document.querySelector("#search-clear");

searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    updateProjects();
});

searchClearButton.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects(); // программное изменение value не вызывает input — обновляем вручную
    searchInput.focus();
});

// браузер может восстановить значения select после перезагрузки — синхронизируем с состоянием
techSelect.value = technology;
sortSelect.value = sortBy;
searchInput.value = query;

// начальный вызов после подключения событий
updateProjects();

// =====================================================================
// ЛАБОРАТОРНАЯ №13. ФОРМЫ, REGEXP, ВАЛИДАЦИЯ, ПОИСК
// innerHTML, таймеры, Storage, Promise и Fetch не используются:
// данные никуда не отправляются, всё происходит локально.
// =====================================================================

// ---------------------------------------------------------------------
// Задание 06. Ссылки на элементы формы
// ---------------------------------------------------------------------
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const nameError = document.querySelector("#name-error");
const emailInput = document.querySelector("#contact-email");
const emailError = document.querySelector("#email-error");
const phoneInput = document.querySelector("#contact-phone");
const phoneError = document.querySelector("#phone-error");
const serviceSelect = document.querySelector("#contact-service");
const serviceError = document.querySelector("#service-error");
const messageInput = document.querySelector("#contact-message");
const messageError = document.querySelector("#message-error");
const messageCounter = document.querySelector("#message-counter");
const agreementInput = document.querySelector("#contact-agreement");
const agreementError = document.querySelector("#agreement-error");
const formFeedback = document.querySelector("#form-feedback");

// Регулярные выражения (флаг u нужен для \p{L} — любая буква любого алфавита)
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

// Показ результата проверки: текст ошибки, классы invalid/valid, aria-invalid.
// Возвращает true, если ошибки нет.
function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

// ---------------------------------------------------------------------
// Задание 08. Имя: trim, длина 2–50, только буквы, пробел и дефис
// ---------------------------------------------------------------------
function validateName() {
    const value = nameInput.value.trim();
    let message = "";
    if (value === "") {
        message = "Введите имя";
    } else if (value.length < 2 || value.length > 50) {
        message = "Имя должно содержать от 2 до 50 символов";
    } else if (!nameRe.test(value)) {
        message = "Имя может содержать только буквы, пробел и дефис";
    }
    return showResult(nameInput, nameError, message);
}

// ---------------------------------------------------------------------
// Задание 09. Email (учебный формат, на существование не проверяется)
// ---------------------------------------------------------------------
function validateEmail() {
    const value = emailInput.value.trim();
    let message = "";
    if (value === "") {
        message = "Введите email";
    } else if (!emailRe.test(value)) {
        message = "Введите корректный email, например student@example.com";
    }
    return showResult(emailInput, emailError, message);
}

// ---------------------------------------------------------------------
// Задание 10. Телефон: убираем пробелы, скобки и дефисы, затем +996 и 9 цифр
// ---------------------------------------------------------------------
function validatePhone() {
    const raw = phoneInput.value.trim();
    const phone = raw.replace(/[\s()-]/g, "");
    let message = "";
    if (raw === "") {
        message = "Введите номер телефона";
    } else if (!phoneRe.test(phone)) {
        message = "Введите номер в формате +996 (700) 123-456";
    }
    return showResult(phoneInput, phoneError, message);
}

// ---------------------------------------------------------------------
// Задание 11. Маска телефона +996 (700) 123-456
// Строка всегда строится заново из цифр, поэтому вставка полного номера
// не дублирует код страны, а лишние символы отбрасываются.
// ---------------------------------------------------------------------
let previousPhoneDigits = "";

function getPhoneDigits(value) {
    let digits = value.replace(/\D/g, "");
    if (digits.startsWith("996")) {
        digits = digits.slice(3); // код страны не входит в национальную часть
    }
    return digits.slice(0, 9);
}

function formatPhone(digits) {
    let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}

phoneInput.addEventListener("input", event => {
    let digits = getPhoneDigits(phoneInput.value);
    // Backspace на разделителе: цифр не стало меньше, значит удалили только символ маски —
    // тогда убираем последнюю цифру, иначе маска вернёт разделитель и курсор «застрянет».
    const isDeleting = event.inputType && event.inputType.startsWith("delete");
    if (isDeleting && digits === previousPhoneDigits && digits.length > 0) {
        digits = digits.slice(0, -1);
    }
    phoneInput.value = formatPhone(digits); // пустые цифры → поле полностью очищено
    previousPhoneDigits = digits;
});

// ---------------------------------------------------------------------
// Задание 12. Услуга, сообщение, согласие, счётчик символов
// ---------------------------------------------------------------------
function validateService() {
    const message = serviceSelect.value === "" ? "Выберите услугу" : "";
    return showResult(serviceSelect, serviceError, message);
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    let message = "";
    if (length < 10) {
        message = "Сообщение должно содержать минимум 10 символов";
    } else if (length > 500) {
        message = "Сообщение не должно быть длиннее 500 символов";
    }
    return showResult(messageInput, messageError, message);
}

function validateAgreement() {
    const message = agreementInput.checked ? "" : "Необходимо согласие на обработку данных";
    return showResult(agreementInput, agreementError, message);
}

function updateMessageCounter() {
    messageCounter.textContent = messageInput.value.length + " / 500";
}

messageInput.addEventListener("input", updateMessageCounter);

// Проверка «на лету»: при уходе из поля (blur) и при вводе — только если поле уже с ошибкой,
// чтобы не ругаться на человека, который ещё не закончил писать.
function bindLiveValidation(input, validate) {
    input.addEventListener("blur", validate);
    input.addEventListener("input", () => {
        if (input.classList.contains("invalid")) {
            validate();
        }
    });
}
bindLiveValidation(nameInput, validateName);
bindLiveValidation(emailInput, validateEmail);
bindLiveValidation(phoneInput, validatePhone);   // подключён после маски — видит уже отформатированное значение
bindLiveValidation(messageInput, validateMessage);
serviceSelect.addEventListener("change", validateService);
agreementInput.addEventListener("change", validateAgreement);

// ---------------------------------------------------------------------
// Задание 13 (+ 07). Один обработчик submit: общая проверка и локальная «отправка»
// ---------------------------------------------------------------------
function clearFormState() {
    const fields = [
        [nameInput, nameError], [emailInput, emailError], [phoneInput, phoneError],
        [serviceSelect, serviceError], [messageInput, messageError], [agreementInput, agreementError],
    ];
    fields.forEach(([input, error]) => {
        error.textContent = "";
        input.classList.remove("invalid", "valid");
        input.removeAttribute("aria-invalid");
    });
    updateMessageCounter(); // после reset() значение пустое → 0 / 500
    previousPhoneDigits = "";
}

contactForm.addEventListener("submit", event => {
    event.preventDefault();
    formFeedback.textContent = "";
    formFeedback.classList.remove("form-success");

    // Все шесть проверок вызываются отдельно (не через &&-цепочку), чтобы ошибки
    // показались одновременно; и только потом объединяются.
    const a = validateName(), b = validateEmail();
    const c = validatePhone(), e = validateService();
    const f = validateMessage(), g = validateAgreement();
    if (!(a && b && c && e && f && g)) {
        const firstInvalid = contactForm.querySelector(".invalid");
        if (firstInvalid) firstInvalid.focus();
        return; // форма не очищается
    }

    // Задание 07: данные по name-ключам; невыбранный checkbox в FormData не попадает
    const data = Object.fromEntries(new FormData(contactForm));
    console.log("Данные формы (тестовые):", data);

    const serviceLabel = serviceSelect.selectedOptions[0].textContent;
    contactForm.reset();
    clearFormState();

    formFeedback.textContent =
        `Спасибо, ${data.name.trim()}! Заявка на услугу «${serviceLabel}» принята (учебная отправка без сервера).`;
    formFeedback.classList.add("form-success");
});

// ---------------------------------------------------------------------
// Задание 14. Кнопки «Заказать»: выбираем услугу, прокручиваем к форме, фокус на имя.
// Делегирование: карточки пересоздаются в renderServices(), поэтому слушаем контейнер.
// ---------------------------------------------------------------------
servicesList.addEventListener("click", event => {
    const button = event.target.closest(".service-order");
    if (!button) return;

    serviceSelect.value = button.dataset.service; // совпадает с option.value
    validateService();
    contactForm.scrollIntoView({behavior: "smooth", block: "start"});
    nameInput.focus({preventScroll: true});        // иначе focus() прервёт плавную прокрутку
});
