# Project explained simply

This website takes a date and time from your device and shows what that same
moment is in two other time zones:

- GMT
- Pacific Time (PST or PDT)

## How to use it

1. The date and time field starts at your current local time.
2. Choose another date and time, or press **Use now**.
3. Read the matching GMT and Pacific Time below.

## How the code works

Most of the app is in `src/App.jsx`:

- **`localInputValue(date)`** changes a JavaScript date into the format needed
  by the date-and-time input.
- **`formatTimeZone(date, timeZone)`** asks the browser to format that date for
  a requested time zone. The browser also works out whether Pacific Time is
  PST or PDT on that date.
- **`TimeZoneCard`** is a reusable piece of the page. The app uses it once for
  GMT and once for Pacific Time.
- **`App`** is the main page. React's `useState` remembers the selected date and
  time. When it changes, React updates the results.
- **`new Date()`** gets the current moment. **`Intl.DateTimeFormat`** converts
  and formats that moment for GMT or Pacific Time.

`src/main.jsx` starts the React app and displays `App`.

## Other files

- `src/App.css` styles the converter.
- `src/index.css` sets basic page styles.
- `public/timezone-background.jpg` is the local background photo.

## Run the website

Open a terminal in the project folder and run these commands:

```sh
npm install
npm run dev
```

Then open the address shown in the terminal.
