# TripleTen: Around The U.S.

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![BEM](https://img.shields.io/badge/BEM-000000?style=for-the-badge&logo=bem&logoColor=white)

## 📌 Project Description

**Around The U.S.** is a responsive, interactive web app for sharing and exploring photos of places across the United States. It is part of the **TripleTen** Web Development program.

The app loads profile and card data from an API. Users can add places, like or unlike cards, delete cards with confirmation, edit their profile and avatar, and open photos in an enlarged preview.

---

## 🚀 Main Features

- **Responsive design:** Layout adapts to mobile phones, tablets, and desktop screens.
- **Editable profile:** Update the user's name, description, and avatar.
- **Interactive card gallery:** Add cards, like or unlike them, and preview their photos.
- **Confirmation popups:** Confirm card deletion before sending the request.
- **Form validation:** Show field errors, disable invalid submissions, and check that image URLs load a valid image.
- **API integration:** Load and update profile and card data using asynchronous HTTP requests.
- **Modular CSS:** Use **BEM (Block, Element, Modifier)** naming and organized stylesheets.
- **CSS Grid and Flexbox:** Arrange the gallery and page layout.

---

## 🛠️ Technologies and Tools

- **React:** Build the interface from reusable components.
- **TypeScript:** Add static types to components, data, and handlers.
- **React Hooks:** Use `useState`, `useEffect`, and `useContext` to manage component state, load initial data, and share global user data and actions.
- **Render optimizations:** Use `React.memo` for `Card`, `Header`, and `Footer`; use `useCallback` for stable event handlers and `useMemo` for the context value.
- **Reusable form validation:** The `useFormValidation` hook uses native input constraints and verifies that image URLs use HTTP or HTTPS and load an image.
- **Fetch API and async/await:** Communicate with the Around API and process responses.
- **CSS3:** Build responsive layouts with Grid, Flexbox, and media queries.
- **React DevTools:** Inspect the component tree, props, state, and renders during development.
- **Codex:** Use as a coding assistant to discuss implementation, inspect code, and support development and documentation.
- **Continuous Deployment with GitHub Actions:** The workflow **Build->Deploy** in `.github/workflows/deploy.yml` runs when changes are pushed to the `main` branch, and it can also be started manually from the **Actions** tab.

---

## 📚 React Migration Highlights

- Rebuilt the interface with reusable React components and TypeScript.
- Moved shared user data and profile actions into `CurrentUserContext`.
- Added reusable validation for popup forms, including asynchronous image URL checks before submitting cards or avatar updates.
- Applied `React.memo`, `useCallback`, and `useMemo` to reduce avoidable renders.
- Used React DevTools to inspect component behavior and Codex as a development support tool.

---

## 📸 Screenshots

|                        Desktop View                        |                       Mobile View                        |
| :--------------------------------------------------------: | :------------------------------------------------------: |
| _![Screen_1024](./docs/images/Screenshot_screen_1024.png)_ | _![Screen_320](./docs/images/Screenshot_screen_320.png)_ |

---

## 🔗 Project Links

- **GitHub Repo:** [DuverneyCM/web_project_around](https://github.com/DuverneyCM/web_project_around_react)
- **Live Page ( [GitHub Pages](https://duverneycm.github.io/web_project_around_react) ):**

---

## 🚀 Installation and setup

Make sure Node.js and npm are installed.

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Other available commands:

```bash
npm run build    # Create a production build
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## 🗂️ Project structure

```text
src/
├── components/   # React components and popups
├── contexts/     # Current user context
├── hooks/        # Reusable hooks, including form validation
├── images/       # Images and icons
├── interfaces/   # TypeScript interfaces and types
├── blocks/       # Stylesheets organized by block
├── utils/        # API client
└── main.tsx      # React entry point
```

## 🤝 Development tools

React DevTools was used to inspect the component tree and understand renders during development. Codex was used as a support tool to review code, discuss implementation questions, and make improvements to components, hooks, and documentation.

## 👤 Author

- **[DuverneyCM, M.Eng](https://github.com/DuverneyCM)** - _Web Development, SoC-FPGA & Embedded Systems_
