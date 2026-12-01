# Activity

A static app (HTML, CSS, and plain JS only, no framework, no build step) that tracks Walmart activities for pay. Data is stored in the browser's localStorage.

## Run

    npm start

Then open the URL it prints. ES modules need a local server; opening `index.html` directly from disk will not load the JS.

## Layout

    index.html          page shell, mounts the app into #app
    css/style.css       all styles
    js/app.js           entry point
    js/storage/         localStorage load/save
    js/lib/             small helpers (one function per file)
