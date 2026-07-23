# ⌨️ ASCII Key Tracker

A simple React mini project that displays the **ASCII code** of any key pressed on the keyboard in real time.

## 🚀 Features

- Detects keyboard key presses
- Displays the pressed key instantly
- Shows the corresponding ASCII value
- Handles special keys like:
  - Spacebar
  - Enter
  - Backspace
  - Tab
  - Escape
  - Delete
- Uses JavaScript `charCodeAt()` for character ASCII conversion
- Responsive UI built with Tailwind CSS

---

## 🛠️ Built With

- React.js
- JavaScript (ES6+)
- Tailwind CSS
- React Hooks (`useState`, `useEffect`)

---

## 📸 Preview

> Press any key on your keyboard and the application will display:

- Pressed Key
- ASCII Code

Example:

| Key | ASCII |
|-----|------:|
| A | 65 |
| a | 97 |
| 5 | 53 |
| @ | 64 |
| Space | 32 |
| Enter | 13 |

---

## 📂 Project Structure

```
src/
│── App.jsx
│── KeyTracker.jsx
```

---

## 💡 How It Works

- Listens for keyboard events using `keydown`.
- Special keys are mapped manually.
- Printable characters use JavaScript's built-in `charCodeAt()` method to calculate their ASCII values.
- Updates the UI instantly using React state.

---

## ▶️ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/ascii-key-tracker.git
```

Go to the project folder:

```bash
cd ascii-key-tracker
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

---

## 📚 Concepts Practiced

- React Components
- useState
- useEffect
- Event Listeners
- Cleanup Function
- Keyboard Events
- Conditional Rendering
- JavaScript `charCodeAt()`

---

## 🎯 Learning Goal

This project was built as a React practice exercise to improve understanding of:

- React Hooks
- Keyboard Events
- State Management
- Event Listeners
- JavaScript String Methods

---

## 👨‍💻 Author

**Rizwan Ali**

GitHub: https://github.com/RizCodes2
