# My Portfolio Project

This project serves as my personal portfolio to showcase my skills and projects in web development. You can explore my work, learn about my expertise, and see examples of my projects on [my website jan-holtschke.de](https://jan-holtschke.de).

## Project Description

This portfolio demonstrates my full-stack web development skills through a diverse range of projects. It includes the development of interactive web applications such as a Video streaming platform, a Kanban board and a Slack clone, as well as a 2D game. The main technologies used are Angular, TypeScript, and JavaScript for the frontend, and Python with Django and Firebase for the backend.
This portfolio includes the following projects:

### Videoflix

* **Technologies:** Angular, Django REST Framework, PostgreSQL, Redis, Docker, SCSS
* **Description:** Complete video streaming platform demonstrating end-to-end development. The project covers the entire architecture: a dedicated REST API, database management, and a modern, reactive frontend. Focus was on robust user authentication and media asset processing.
* **Live Demo:** [videoflix.jan-holtschke.de](https://videoflix.jan-holtschke.de/)
* **GitHub Frontend:** [BigOzzyOz/videoflix](https://github.com/BigOzzyOz/videoflix)
* **GitHub Backend:** [BigOzzyOz/be_videoflix](https://github.com/BigOzzyOz/be_videoflix)

### Join

* **Technologies:** JavaScript, Django, Django REST Framework, HTML, CSS
* **Description:** Join is an object-oriented Kanban board with a custom backend, designed for efficient task management. It offers an intuitive interface to organize tasks, track progress, and support collaborative teamwork.
* **Live Demo:** [join.jan-holtschke.de](https://join.jan-holtschke.de/)
* **GitHub Frontend:** [BigOzzyOz/join](https://github.com/BigOzzyOz/join)
* **GitHub Backend:** [BigOzzyOz/be_join](https://github.com/BigOzzyOz/be_join)

### DA Bubble

* **Technologies:** Angular, TypeScript, Firebase
* **Description:** DA Bubble is a Slack clone that provides a platform for communication and collaboration within teams. With features such as messaging, channels, and file sharing, DA Bubble enables efficient and user-friendly interaction among team members.
* **Live Demo:** [da-bubble.jan-holtschke.de](https://da-bubble.jan-holtschke.de/)
* **GitHub:** [BigOzzyOz/da-bubble](https://github.com/BigOzzyOz/da-bubble)

### Coderr

* **Technologies:** Python, Django, Django REST Framework
* **Description:** Coderr is a freelancer platform inspired by Fiverr. The backend was developed using Django and Django REST Framework and supports features such as creating offers, handling orders, and submitting reviews.
* **Live Demo:** [coderr.jan-holtschke.de](https://coderr.jan-holtschke.de/)
* **GitHub:** [BigOzzyOz/be-coderr](https://github.com/BigOzzyOz/be-coderr)

### Sharkie

* **Technologies:** JavaScript, HTML, CSS
* **Description:** Sharkie is a 2D side-scroller game where players must collect coins and poison to defeat the Orca. Along the way, they must avoid jellyfish and pufferfish to reach their goal.
* **Live Demo:** [sharkie.jan-holtschke.de](https://sharkie.jan-holtschke.de/)
* **GitHub:** [BigOzzyOz/sharkie_game](https://github.com/BigOzzyOz/sharkie_game)

## Tech Stack

* Angular 22 with signals
* TypeScript
* SCSS
* Node.js
* Vitest
* Sentry
* GitHub Actions

## My Skills

* Angular
* Django
* JavaScript
* TypeScript
* Python
* HTML
* CSS
* Sass
* REST API
* PostgreSQL
* SQL
* Git
* Scrum
* Firebase
* Material Design

## Prerequisites

* Node.js 24

## Setup and Installation

1. Clone the repository: `git clone https://github.com/BigOzzyOz/portfolio.git`
2. Navigate to the project directory: `cd portfolio`
3. Install dependencies: `npm ci`
4. Install playwright with chromium: `npx playwright install chromium`

## Development Server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `npm test -- --watch=false --coverage` to execute the unit tests via [Vitest](https://vitest.dev/) with coverage reporting.

## Deployment

Automatically deploy the project using GitHub Actions after successful builds and tests merged into the prod branch. The branch workflow ``Feature Branch -> dev -> master -> prod`` should be followed for consistent and controlled deployments. For my CI/CD setup, certain GitHub Secrets need to be configured.

### Required GitHub Secrets

The following GitHub Secrets need to be configured for the CI/CD setup:

* `SENTRY_AUTH_TOKEN` - Authentication token for Sentry.
* `FTP_USERNAME` - Username for FTP deployment.
* `FTP_PASSWORD` - Password for FTP deployment.
* `FTP_HOST` - Hostname for FTP deployment.
