# Simple React and Full-Stack Viva Preparation

These are short answers to help you revise. Say them in your own words.

## Introduce your project

> My project is a React time zone converter. The user selects a local date and
> time, then clicks **Convert time** to see the matching time in GMT and
> Pacific Time. The results stay hidden until the button is clicked. The
> browser handles the timezone conversion, including daylight saving time.
> This is a frontend-only project; it does not have its own backend or database.

## Questions about this project

**What does your project do?**  
It converts a date and time from my device's local time zone to GMT and Pacific
Time.

**How do I use it?**  
I select a date and time, then click **Convert time**. The app displays the
results only after I click the button.

**Why are the results hidden when I change the input?**  
When the input changes, the app clears the old results. I click **Convert
time** to calculate and display results for the new selection.

**What happens if the date and time field is empty?**  
The **Convert time** button is disabled, so I cannot convert an empty value.

**Where does the conversion happen in the code?**  
In the `convertTimes` function in `src/App.jsx`. It makes a JavaScript `Date`
from the input, then formats that date for GMT and Pacific Time.

**Which JavaScript functions format the converted time?**  
`toLocaleTimeString()` formats the time and `toLocaleDateString()` formats the
date. Both receive a time-zone name.

**How does the app know which time zones to use?**  
It uses `Etc/GMT` for GMT and `America/Los_Angeles` for Pacific Time.

**How does the app handle PST and PDT?**  
The browser uses the selected date and the `America/Los_Angeles` time zone to
apply the correct offset, including daylight saving time. The card displays
the general label **PT**.

**How does it show my local time zone?**  
`Intl.DateTimeFormat().resolvedOptions().timeZone` gets the time zone set on
the user's device.

**What are the main parts of `src/App.jsx`?**

- `convertTimes` calculates the GMT and Pacific date and time.
- `TimeZoneCard` displays one result card. It receives its text through props.
- `App` displays the input and button, stores state, and shows the results.

## React basics

**What is React?**  
React is a JavaScript library for building user interfaces.

**What is a component?**  
A component is a reusable part of an interface. `App` is the main page and
`TimeZoneCard` displays a converted time.

**What is JSX?**  
JSX lets us write HTML-like elements inside JavaScript to describe the page.

**What are props?**  
Props are values passed to a component. `TimeZoneCard` receives its title,
description, time, date, and badge label as props.

**What is state?**  
State is information React remembers while the app is running. This app uses
state for the selected date and time and for the converted results.

**What does `useState` do here?**  
It stores the input value and converted results. When those values change,
React updates the page.

**What is an event handler?**  
It is a function that runs after an action. The input's `onChange` updates the
selected date and hides old results. The button's `onClick` converts the
selected date.

**What is a controlled input?**  
It is an input whose displayed value comes from React state. Here, the
`datetime-local` input uses `localDateTime` as its value.

**What is conditional rendering?**  
It means showing something only when a condition is true. The result cards
appear only when `convertedTimes` contains results.

## Full-stack basics

**What does full stack mean?**  
It means building the frontend, backend, and data storage parts of an
application.

**What is the frontend?**  
It is the part the user sees and interacts with in the browser. The React
converter is a frontend.

**Does this project have a backend or a database?**  
No. The browser does the time conversion, so this project does not need its
own backend or database.

**What is a backend?**  
A backend is software that runs on a server. It can handle requests, business
rules, accounts, and data.

**What is a database?**  
A database stores information for an application, such as user accounts or
saved records.

**What is an API?**  
An API lets different programs communicate. For example, a frontend can ask a
backend API for data.

**What is HTTP?**  
HTTP is a common way for browsers and servers to send requests and responses.

**What do common HTTP methods do?**  
`GET` reads data, `POST` creates data, `PUT` or `PATCH` changes data, and
`DELETE` removes data.

**What is JSON?**  
JSON is a text format often used to send data between a frontend and backend.

**What does CRUD mean?**  
CRUD means Create, Read, Update, and Delete—the common actions for managing
data.

**What is authentication?**  
Authentication checks who a user is, often through a login.

**What is authorization?**  
Authorization checks what a user is allowed to do.

**What is validation?**  
Validation checks that information is acceptable before the app uses or saves
it.

## Tools used

**What is Vite?**  
Vite runs the project during development and builds it for release.

**What does `npm install` do?**  
It installs the packages the project needs.

**What does `npm run dev` do?**  
It starts a local server so I can open the project in a browser.

**What does `npm run build` do?**  
It creates optimized files for deploying the website.

## Quick revision

- The user selects a local date and time, then clicks **Convert time**.
- `useState` stores the selected value and the conversion results.
- `convertTimes` uses `Date`, `toLocaleTimeString()`, and
  `toLocaleDateString()`.
- `America/Los_Angeles` automatically handles Pacific daylight saving time.
- This project has a React frontend, but no custom backend or database.
