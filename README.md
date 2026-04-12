# 📱 ReactStudies

A collection of **React Native + Expo** projects built during mobile development studies. Each sub-project explores a different set of concepts — from simple games to full-stack apps with local databases and REST APIs.

---

## 📦 Projects

### 🎮 Genius
A mobile clone of the classic Simon memory game.

The player must repeat an ever-growing color sequence displayed by the game. Each color has its own sound and visual animation. A countdown timer bar adds pressure — if the player takes too long to respond, it's game over. High scores are persisted locally via `AsyncStorage`.

**Key concepts:** `useState`, `useEffect`, `useRef`, `Animated` API, `expo-av` audio, `AsyncStorage`, React Navigation, vibration feedback.

---

### 🪢 Hangman
A classic hangman word game with a visual gallows that progressively draws as the player makes wrong guesses.

The player taps letters on an on-screen keyboard to guess the hidden word. A hint is shown for each word. After 6 wrong guesses the figure is complete and the game is lost. Words are drawn at random from a built-in list, never repeating the previous one.

**Key concepts:** `useState`, `useEffect`, conditional rendering, image-based progress display, keyboard UI built from a character array.

---

### ❌⭕ TicTacToe
A two-player Tic-Tac-Toe game for a single device.

Players alternate turns tapping cells on a 3×3 grid. The game detects wins across all rows, columns, and diagonals, and also detects draws. The board resets automatically after each result.

**Key concepts:** `useState`, `useEffect`, winner detection algorithm, immutable state updates.

---

### 🛒 Store
A product and inventory management app with a full shopping cart flow, backed by a local SQLite database.

The app is organized into three tabs: **Products** (filterable by category), **Cart** (add items, adjust quantities, remove), and **History** (past purchases). When the user checks out, cart items are moved to the purchase history table via a SQL `INSERT INTO ... SELECT` from the cart join.

**Key concepts:** `expo-sqlite`, bottom tab + stack navigation (`@react-navigation`), multi-table relational SQLite schema (`products`, `categories`, `cart`, `productHistory`), `Ionicons`.

**Schema:** `categories`, `products`, `cart`, `productHistory`

---

### 👤 UsersSqlite
A basic CRUD app for managing users, stored locally in SQLite.

Users have a code, name, email, and password. The app supports listing, adding, editing, and deleting users. The user code is auto-incremented by querying the last inserted code. Input validation is handled in a dedicated `validations.js` utility.

**Key concepts:** `expo-sqlite`, CRUD operations, custom code generation, form validation, component-based UI (`User` component with edit/delete icons).

---

### 🥪 LanchesApp
A full-stack snack authorization system for a school cafeteria, split into a **React Native mobile app** and a **Node.js REST API**.

**Mobile app (`app/poderoso-pratao`):** Manages students (with photo upload), creates snack authorizations by RA and date, and tracks delivered snacks. Three tab screens: Students, Authorization, Delivered Snacks.

**API (`api`):** Express.js server backed by **MongoDB** (via Mongoose). Exposes REST endpoints for student and authorization management. Supports image upload via `multer`. Authorizations track RA, date, quantity, and a `delivered` boolean flag — toggled when a snack is physically handed out.

**Key concepts:** Express.js, Mongoose schemas, `multer` for image upload, REST API consumption from React Native, bottom tab + stack navigation, CRUD with MongoDB.

**API endpoints:**
- `GET /health` — health check
- `/student` — CRUD for students (with photo as `Buffer`)
- `/authorization` — create, update, mark as delivered, delete, list pending/delivered by date

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| React Native | Mobile UI across all projects |
| Expo (SDK 53) | Build tooling, device APIs |
| expo-sqlite | Local SQLite database (Store, UsersSqlite) |
| expo-av | Audio playback (Genius) |
| AsyncStorage | Persistent high score storage (Genius) |
| React Navigation | Stack + bottom tab navigation |
| Node.js + Express | REST API backend (LanchesApp) |
| MongoDB + Mongoose | NoSQL database (LanchesApp API) |
| multer | File/image upload (LanchesApp API) |

---

## 🚀 Running a project

Each sub-project is independent. To run any of them:

```bash
# Navigate to the project folder, e.g.:
cd Genius

# Install dependencies
npm install

# Start with Expo
npx expo start
```

For **LanchesApp**, also start the API:

```bash
cd LanchesApp/api
npm install
npm start   # or: npx nodemon src/index.js
```

> The API runs on `http://localhost:3000`. Update the base URL in the app's fetch calls if running on a physical device.

---

## 👤 Author
