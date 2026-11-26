# Time Zone Converter

A small React app that converts a date and time entered in your device's local
time zone to Greenwich Mean Time and Pacific Time.

The scenic full-page background is bundled locally in `public/`.

Pacific Time uses the `America/Los_Angeles` time zone, so the displayed PST/PDT
offset adjusts automatically for daylight saving time. Conversions use the
browser's built-in `Date` and `Intl.DateTimeFormat` APIs.

## Run locally

```sh
npm install
npm run dev
```

To create a production build:

```sh
npm run build
```
