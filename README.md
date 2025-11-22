# GalleryApp

A simple React-based image gallery application that fetches random images from the Picsum API and displays them in a grid layout with pagination controls.

## Features

- Fetches images from Picsum API
- Displays images in a responsive grid
- Includes Prev and Next buttons for pagination
- Built with React and styled with Tailwind CSS

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd GalleryApp
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173` (or the port shown in the terminal).

## Usage

- The app will load 10 images from Picsum API on initial load.
- Use the Prev and Next buttons to navigate through pages (though currently, pagination logic may need implementation for full functionality).
- Images are displayed with author names below each image.

## Technologies Used

- React 19.2.0
- Vite 7.2.4
- Tailwind CSS 4.0.0
- Axios 1.13.2

## Scripts

- `npm run dev`: Start the development server
- `npm run build`: Build the project for production
- `npm run lint`: Run ESLint
- `npm run preview`: Preview the production build

## Contributing

Feel free to submit issues and pull requests.

## License

This project is private.
