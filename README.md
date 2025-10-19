# YouTube PiP SPA

A simple Single Page Application (SPA) built with React that allows you to watch YouTube videos with Picture-in-Picture support.

## Features

- 🎥 Watch YouTube videos by entering a video ID
- 🔄 Client-side routing with React Router
- 📱 Responsive video player
- 🖼️ Picture-in-Picture mode support
- ⚡ Fast and lightweight

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd youtube-spa
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Usage

1. On the home page, enter a YouTube video ID (e.g., `dQw4w9WgXcQ`)
2. Click "Watch" to navigate to the video page
3. The video will load in an embedded player
4. Use the "Go Back" button to return to the home page

### Getting a YouTube Video ID

The video ID is the string after `v=` in a YouTube URL:
- URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- Video ID: `dQw4w9WgXcQ`

## Available Scripts

### `npm start`

Runs the app in development mode at [http://localhost:3000](http://localhost:3000).

### `npm test`

Launches the test runner in interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.

## Project Structure

```
youtube-spa/
├── src/
│   ├── App.js          # Main app component with routing
│   ├── Home.js         # Home page with video ID input
│   ├── VideoPage.js    # Video player page
│   ├── index.js        # App entry point
│   └── index.css       # Global styles
├── public/
└── package.json
```

## Technologies Used

- React
- React Router DOM
- YouTube Embed API

## License

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).
