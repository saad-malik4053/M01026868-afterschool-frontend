# Afterschool Club - Frontend (Vue.js)

**Student ID:** M01026868  
**Module:** CST3144 Full Stack Development

## Project Overview
This repository contains the frontend architecture for the Afterschool Club web application. It is a single-page application built using the Vue.js 3 framework. The application allows users to browse after-school lessons, sort and search for specific activities, filter by teacher, manage a shopping cart, and complete a secure checkout process.

## Live Links
*   **Live Frontend Application:** [https://saad-malik4053.github.io/M01026868-afterschool-frontend/](https://saad-malik4053.github.io/M01026868-afterschool-frontend/)
*   **Live Backend API (Lessons Route):** [https://m01026868-afterschool.onrender.com/lessons](https://m01026868-afterschool.onrender.com/lessons)
*   **Backend Repository:** [https://github.com/saad-malik4053/M01026868-afterschool-backend](https://github.com/saad-malik4053/M01026868-afterschool-backend)

## Features
*   **Lesson Display:** Renders 12 distinct after-school lessons using `v-for` directives, including Font Awesome icons, locations, prices, and live availability.
*   **Sorting:** Users can sort lessons by subject, location, price, or available spaces in both ascending and descending order.
*   **Shopping Cart:** Dynamic cart state management that updates available spaces in real-time. Allows item removal and dynamically calculates the total price.
*   **Checkout Validation:** Client-side validation using JavaScript Regular Expressions to ensure names contain only letters and phone numbers contain only digits.
*   **Backend Integration:** Data fetching is handled exclusively using the native `fetch` API with Promises.

### Challenge Task Implementations
1.  **Backend Search:** Connects to the Express API to search across multiple attributes (topic, location, price, and space) simultaneously.
2.  **Teacher Filter:** Interacts with the `/teachers` endpoints to allow users to filter lessons based on the instructor.
3.  **Enrolment Tracking:** Features a toggleable UI element that fetches and displays the total number of purchased slots for a specific lesson.

## Technologies Used
*   Vue.js 3 (via CDN)
*   HTML5 / CSS3
*   Bootstrap 5
*   Font Awesome
*   Fetch API (Promises)

## Local Setup
As this application uses Vue.js via CDN and does not require a Node.js build process, it can be run locally by simply opening the `index.html` file in any modern web browser, or by using a local development server such as the Live Server extension in Visual Studio Code.
