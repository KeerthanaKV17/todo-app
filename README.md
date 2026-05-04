# ✓ Todo App — Production-Ready Full Stack

Clean Minimalism UI · React + React Query · Node.js + PostgreSQL + Sequelize

---

## How Everything Connects

```
┌─────────────────────────────────────────────────────────┐
│                     BROWSER                              │
│                                                          │
│  React App (port 3000)                                   │
│  ┌────────────────────────────────────────────────────┐  │
│  │  Context Providers (wrap the whole tree)           │  │
│  │  QueryClientProvider → ThemeProvider →             │  │
│  │  UndoRedoProvider → FiltersProvider                │  │
│  │                                                    │  │
│  │  ┌─────────┐  ┌──────────┐  ┌──────────────────┐  │  │
│  │  │ Sidebar │  │ AppPage  │  │   TodoForm Modal  │  │  │
│  │  │         │  │          │  │                   │  │  │
│  │  │ uses    │  │ StatsBar │  │  useCreateTodo()  │  │  │
│  │  │ useTodos│  │ Toolbar  │  │  useUpdateTodo()  │  │  │
│  │  │ filters │  │ QuickAdd │  │                   │  │  │
│  │  │ context │  │ TodoList │  └──────────────────-┘  │  │
│  │  └─────────┘  │   DnD    │                         │  │
│  │               └──────────┘                         │  │
│  │                    │                               │  │
│  │         ┌──────────▼──────────┐                   │  │
│  │         │  React Query Hooks  │  src/hooks/        │  │
│  │         │  useTodos()         │                    │  │
│  │         │  useCreateTodo()    │  → cache, retry,   │  │
│  │         │  useToggleTodo()    │    optimistic UI,  │  │
│  │         │  useDeleteTodo()    │    stale/fresh     │  │
│  │         │  useReorderTodos()  │                    │  │
│  │         └──────────┬──────────┘                   │  │
│  │                    │                               │  │
│  │         ┌──────────▼──────────┐                   │  │
│  │         │   todoApi.js        │  src/api/          │  │
│  │         │   axiosInstance.js  │                    │  │
│  │         │   axios + /api proxy│                    │  │
│  │         └──────────┬──────────┘                   │  │
│  └────────────────────┼───────────────────────────────┘  │
│                       │ HTTP (proxied to :5000)           │
└───────────────────────┼─────────────────────────────────-┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                   NODE.JS SERVER (port 5000)             │
│                                                          │
│  Express App                                             │
│  ┌────────────────────────────────────────────────────┐  │
│  │  Middleware stack                                  │  │
│  │  helmet → cors → morgan → express.json            │  │
│  │                                                    │  │
│  │  GET  /api/health                                  │  │
│  │  GET  /api/todos          → todoController.js      │  │
│  │  POST /api/todos                                   │  │
│  │  PUT  /api/todos/:id                               │  │
│  │  PATCH /api/todos/:id/toggle                       │  │
│  │  DELETE /api/todos/:id                             │  │
│  │  DELETE /api/todos/bulk                            │  │
│  │  POST /api/todos/reorder                           │  │
│  │  GET  /api/todos/stats                             │  │
│  └────────────────────────────────────────────────────┘  │
│                         │                                │
│  ┌──────────────────────▼─────────────────────────────┐  │
│  │  Sequelize ORM                                     │  │
│  │  Todo.js model → maps JS objects ↔ SQL rows        │  │
│  │  transactions, hooks, validation                   │  │
│  └──────────────────────┬─────────────────────────────┘  │
└─────────────────────────┼───────────────────────────────-┘
                          │ pg driver
                          ▼
┌─────────────────────────────────────────────────────────┐
│               PostgreSQL Database                        │
│                                                          │
│  Table: todos                                            │
│  ┌────────────┬──────────┬──────────────────────────┐   │
│  │ id (UUID)  │ title    │ priority (enum)           │   │
│  │ completed  │ desc     │ due_date                  │   │
│  │ category   │ tags[]   │ position (for DnD)        │   │
│  │ color      │ created  │ updated                   │   │
│  └────────────┴──────────┴──────────────────────────-┘   │
└─────────────────────────────────────────────────────────-┘
```

---

## Project Structure

```
todo-app/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js      ← Sequelize env config (dev/prod)
│   │   │   └── sequelize.js     ← Sequelize instance (singleton)
│   │   ├── models/
│   │   │   └── Todo.js          ← ORM model: columns, hooks, indexes
│   │   ├── migrations/
│   │   │   └── 20240101...js    ← Schema migration (run once)
│   │   ├── seeders/
│   │   │   └── 20240101...js    ← Demo data seeder
│   │   ├── controllers/
│   │   │   └── todoController.js ← All business logic (CRUD + stats)
│   │   ├── routes/
│   │   │   └── todos.js         ← Express router + validation rules
│   │   ├── middleware/
│   │   │   ├── validate.js      ← express-validator error formatter
│   │   │   └── errorHandler.js  ← Global error + 404 handler
│   │   └── server.js            ← App bootstrap, middleware, start
│   ├── package.json
│   ├── .sequelizerc             ← Tells Alembic where folders live
│   └── .env.example
│
└── frontend/
    ├── public/
    │   └── index.html           ← Loads Google Fonts (DM Sans)
    └── src/
        ├── api/
        │   ├── axiosInstance.js ← Axios singleton + error interceptor
        │   ├── todoApi.js       ← All HTTP calls (no React here)
        │   └── queryClient.js   ← QueryClient config + QUERY_KEYS
        ├── hooks/
        │   └── useTodos.js      ← All React Query hooks (read+write)
        ├── context/
        │   ├── ThemeContext.js  ← Dark/light toggle + localStorage
        │   ├── FiltersContext.js ← Filter state shared across tree
        │   └── UndoRedoContext.js ← Action history stack
        ├── utils/
        │   └── helpers.js       ← Constants, date formatting, cn()
        ├── components/
        │   ├── todos/
        │   │   ├── TodoItem.js  ← Single todo (DnD + actions)
        │   │   ├── TodoList.js  ← DnD-kit sortable list wrapper
        │   │   ├── TodoForm.js  ← Create/edit modal
        │   │   ├── TodoSkeleton.js ← Loading state shimmer
        │   │   ├── QuickAdd.js  ← Inline fast-add bar
        │   │   ├── Toolbar.js   ← Search + filters + undo/redo
        │   │   └── StatsBar.js  ← Counts + progress bar
        │   ├── calendar/
        │   │   └── CalendarView.js ← Month/week/day calendar
        │   └── layout/
        │       └── Sidebar.js   ← Nav + category counts
        ├── pages/
        │   └── AppPage.js       ← Main page + keyboard shortcuts
        ├── App.js               ← Provider tree assembly
        ├── index.js             ← ReactDOM.createRoot
        └── index.css            ← Design tokens, dark mode, all styles
```

---

## React Query Flow (step-by-step)

```
User clicks "✓" on a TodoItem
          │
          ▼
toggle(todo.id)           ← from useToggleTodo()
          │
          ▼
onMutate()                ← BEFORE the request
  cancelQueries(['todos'])
  read prev cache snapshot
  setQueriesData() ← optimistically flip `completed` in UI instantly
          │
          ▼
todoApi.toggle(id)        ← PATCH /api/todos/:id/toggle
          │ HTTP request
          ▼
Express route handler
  Todo.findByPk(id)
  todo.update({ completed: !todo.completed })
  model hook: sets completed_at automatically
          │
          ▼
onError()  ← if request fails: roll back cache to snapshot
onSettled() ← always: invalidateQueries(['todos'])
             React Query refetches from server in background
             UI stays snappy because optimistic update already showed
```

---

## Setup & Running

### 1 — PostgreSQL
```bash
psql -U postgres -c "CREATE DATABASE todo_db;"
```

### 2 — Backend
```bash
cd backend
cp .env.example .env          # fill in DB credentials
npm install
npm run migrate               # creates todos table
npm run seed                  # adds demo todos
npm run dev                   # starts on :5000
```

### 3 — Frontend
```bash
cd frontend
npm install
npm start                     # starts on :3000 (proxied to :5000)
```

Open **http://localhost:3000**

---

## API Reference

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/todos` | List todos (filters: search, priority, category, completed, sort_by, due_from, due_to) |
| POST | `/api/todos` | Create todo |
| PUT | `/api/todos/:id` | Update todo |
| DELETE | `/api/todos/:id` | Delete todo |
| PATCH | `/api/todos/:id/toggle` | Toggle completed |
| POST | `/api/todos/reorder` | Drag-and-drop reorder (body: { orderedIds: string[] }) |
| DELETE | `/api/todos/bulk` | Delete completed or specific IDs |
| GET | `/api/todos/stats` | Counts by priority/category |
| GET | `/api/health` | Health check |

---

## Features

| Feature | Implementation |
|---------|----------------|
| Drag & drop | `@dnd-kit/core` + `@dnd-kit/sortable` — saves order to DB |
| Search | Debounced `?search=` → PostgreSQL `ILIKE` on title + description |
| Filters | Priority, category, completion status — all passed as query params |
| Priority | `low / medium / high / urgent` — color-coded dots |
| Due dates | Formatted relatively (Today, Tomorrow, Monday…) with overdue highlighting |
| Calendar | Month/week/day views with `date-fns`, todos plotted by due_date |
| Dark mode | CSS `data-theme` attribute + localStorage persistence |
| Undo/Redo | Action history stack in React context + keyboard shortcuts (Ctrl+Z/Y) |
| Animations | CSS keyframes: slideIn on new items, scaleIn on modal |
| Optimistic UI | React Query `onMutate` pre-applies changes, rolls back on error |
| Keyboard shortcuts | `N` = new task, `Ctrl+Z` = undo, `Ctrl+Y` = redo, `Esc` = close modal |
