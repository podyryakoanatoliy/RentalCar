# RentDrive — Car Rental Service

**RentDrive** — це сучасний веб-додаток для оренди автомобілів, побудований на базі Next.js. Проєкт
дозволяє користувачам переглядати каталог транспортних засобів, фільтрувати їх за ключовими
параметрами, додавати в "Обране" та бронювати авто через інтерактивну форму.

## 🚀 Жива демо-версія

Переглянути проєкт: [Посиланння]

---

## 🛠 Технологічний стек

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **State Management:** Zustand (з підтримкою persist для збереження обраного)
- **Data Fetching:** TanStack Query (React Query) + Axios
- **Styling:** CSS Modules
- **Forms:** Formik + Yup
- **UI Components:** React Datepicker, React Hot Toast
- **Icons:** SVG Sprites

---

## ✨ Основні функції

- **Каталог автомобілів:** Повноцінний список авто з пагінацією (Load More).
- **Фільтрація:** Пошук за брендом, ціною за годину та пробігом (виконується на стороні бекенду).
- **Детальна сторінка:** Повна інформація про технічні характеристики, аксесуари та умови оренди
  конкретного авто.
- **Обране:** Можливість зберігати автомобілі в особистий список (дані зберігаються в LocalStorage).
- **Форма бронювання:** Валідована форма з вибором дати (заборона минулих дат) та сповіщенням про
  успіх.
- **Програмна навігація:** Автоматичне перенаправлення до каталогу після вдалого бронювання.

---

## 📦 Інсталяція та запуск

1.  **Клонуйте репозиторій:**

    ```bash
    git clone [https://github.com/podyryakoanatoliy/RentalCar.git](https://github.com/podyryakoanatoliy/RentalCar.git)
    cd https://github.com/podyryakoanatoliy/RentalCar.git
    ```

2.  **Встановіть залежності:**

    ```bash
    npm install
    ```

3.  **Налаштуйте змінні оточення:** Створіть файл `.env.local` у корені проєкту та додайте базовий
    URL вашого API:

    ```env
      NEXT_PUBLIC_API_BASE_URL=[https://car-rental-api.goit.global](https://car-rental-api.goit.global)
    ```

4.  **Запустіть сервер для розробки:**
    ```bash
    npm run dev
    ```
    Відкрийте [http://localhost:3000](http://localhost:3000) у вашому браузері.

---

## 🏗 Структура проєкту

- `/src/app` — маршрутизація та сторінки (Home, Catalog, Detail).
- `/src/components` — перевикористовувані UI-компоненти.
- `/src/lib/store` — глобальний стан Zustand.
- `/src/lib/api` — конфігурація Axios та функції запитів.
- `/src/types` — описи інтерфейсів TypeScript.
- `/public` — статичні ресурси та SVG спрайти.

---
