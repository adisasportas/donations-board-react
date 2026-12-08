# Donations Board (React)

A React multi-page web app for posting and searching donations, built as a course project.

**Live demo:** [https://adisasportas.github.io/donations-board-react](https://adisasportas.github.io/donations-board-react/)

![Search donations](docs/screenshots/donations-board-search.png)

<details>
<summary>More screenshots</summary>

![Home page](docs/screenshots/donations-board-home.png)
![Add a donation](docs/screenshots/donations-board-add.png)

</details>

## Pages

- Home
- About me
- Add a donation
- Search donations
- Contact us

Donations are kept in the browser (`localStorage`), so the board works without a server.

## Tech stack

React, React Router 6, Bootstrap 5.

## Getting started

```bash
npm install
npm start
```

The app opens at http://localhost:3000.

| Command         | What it does                 |
| --------------- | ---------------------------- |
| `npm start`     | Run in development mode      |
| `npm test`      | Run the tests                |
| `npm run build` | Production build in `build/` |
