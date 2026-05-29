# VideoBelajar React - Mission Advanced Front End 2

Aplikasi website VideoBelajar berbasis React yang melanjutkan mission
sebelumnya. Data CRUD yang sebelumnya memakai array static sudah dipindahkan ke
API MockAPI dengan Axios, custom hooks, dan Redux Toolkit.

## Fitur

- Homepage responsif desktop dan mobile
- Login dan register dengan komponen reusable
- CRUD Course dari API: GET, ADD, UPDATE, DELETE, filter kategori, loading, dan
  error state
- CRUD Learning Planner dari API: GET, ADD, UPDATE status, EDIT, DELETE, dan
  ringkasan progress
- Axios instance dengan interceptor untuk logging request dan error handling
- State management dengan Redux Toolkit dan React Redux
- Base URL dan endpoint API disimpan di `.env`

## Kesesuaian Mission Instruction

- Step 3: Redux Toolkit dan React Redux terpasang sebagai state management.
- Step 3: konfigurasi store tersedia di `src/store/redux/store.js`.
- Step 3: reducer/slice data API tersedia di `src/store/redux/courseSlice.js`.
- Step 3: `Provider` dipasang di root aplikasi melalui `src/main.jsx`.
- Step 4: fungsi `getData`, `addData`, `editData`, dan `deleteData` tersedia dari
  folder `src/services/api`.
- Step 4: data course ditampilkan di komponen `ListView` menggunakan
  `useSelector` dari Redux.
- Step 4: Add, Edit, dan Delete memakai fungsi API dari folder `services/api`.

## Konfigurasi MockAPI.io

Base URL:

```env
VITE_API_BASE_URL=https://6a195bfa489e47157519d769.mockapi.io
```

Buka project di MockAPI.io, lalu masuk ke menu resource/schema dan buat
resource berikut.

Buat dua resource di dashboard MockAPI.io:

```txt
courses
learning-plans
```

Schema resource `courses`:

```txt
title, instructor, role, category, price, image, avatar, rating
```

Schema resource `learning-plans`:

```txt
title, category, day, duration, status, priority
```

Jika nama resource berbeda, ubah `.env`:

```env
VITE_COURSES_ENDPOINT=courses
VITE_LEARNING_PLANS_ENDPOINT=learning-plans
```

## Struktur API

```txt
src/services/api/client.js
src/services/api/index.js
src/services/api/courses.js
src/services/api/learningPlans.js
src/components/ListView.jsx
src/hooks/useCourses.js
src/hooks/useLearningPlans.js
src/store/redux/store.js
src/store/redux/courseSlice.js
src/store/redux/learningPlanSlice.js
```

## Menjalankan Project

```bash
npm install
npm run dev
```

Buka `http://127.0.0.1:5173`.

## Seed Data Awal

Setelah resource `courses` dan `learning-plans` dibuat di dashboard MockAPI.io,
jalankan:

```bash
npm run seed:mockapi
```

Script ini akan mengisi data awal dari file static mission sebelumnya. Jika
resource sudah berisi data, script akan melewatinya agar tidak membuat duplikat.

## Build

```bash
npm run build
```
