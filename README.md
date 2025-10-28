


## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

       --- README ---

      ## 📖 How the App Works
      This is a simple and elegant web application designed to help users find recipe ideas. Users can input a single ingredient (like "chicken" or "eggs"), and the app will fetch and display a list of recipes from TheMealDB API that use that ingredient. Clicking on any recipe card opens a detailed modal view with instructions, a full ingredient list, and a video tutorial if available. There's also a "Random Recipe" button for spontaneous culinary inspiration.

      ## 🚀 How to Run Locally
      1.  **Prerequisites:** You need to have Node.js and a package manager (like npm or yarn) installed.
      2.  **Setup:** The project is set up as a standard React application. Assuming the files are in a directory, navigate to it in your terminal.
      3.  **Install Dependencies:** Run `npm install` to install the required packages (React, ReactDOM, etc.).
      4.  **Start the Development Server:** Run `npm run dev` (for Vite) or `npm start` (for Create React App).
      5.  **View the App:** Open your web browser and navigate to the local URL provided in the terminal (usually `http://localhost:5173` or `http://localhost:3000`).

      ## 🌐 API Endpoints Used
      The application interacts with the public API from TheMealDB.
      -   **Search by Ingredient:** `https://www.themealdb.com/api/json/v1/1/filter.php?i={ingredient}`
          -   Used to get a list of meals containing the specified ingredient.
      -   **Lookup Full Meal Details:** `https://www.themealdb.com/api/json/v1/1/lookup.php?i={meal-id}`
          -   Used to get complete details for a specific meal after a user clicks on a recipe card.
      -   **Lookup a Single Random Meal:** `https://www.themealdb.com/api/json/v1/1/random.php`
          -   Used for the "Random Recipe" feature.

      ## ✨ Design Decisions
      -   **Tech Stack:** Built with React and TypeScript for a robust, type-safe, and modern development experience. State is managed with React Hooks (`useState`, `useCallback`) to keep the application lightweight without external state management libraries.
      -   **Styling:** Tailwind CSS was chosen for its utility-first approach, enabling rapid development of a clean, responsive, and modern UI without writing custom CSS. The color palette is intentionally minimal (light background with amber and green accents) to keep the focus on the recipe content.
      -   **User Experience (UX):**
          -   **Mobile-First:** The layout is fully responsive, using a grid for larger screens that stacks into a single column on mobile devices.
          -   **Feedback:** Loading indicators are shown during API calls to inform the user that something is happening. Clear error messages are displayed if the API call fails or if no recipes are found.
          -   **Modal for Details:** A modal is used to display recipe details, which keeps the user in the context of the search results page without navigating away. The modal is dismissible by clicking the overlay, a close button, or pressing the 'Escape' key.
      -   **Component Structure:** The code is organized into reusable components (`SearchBar`, `RecipeCard`, `RecipeModal`) and a dedicated service file (`recipeService.ts`) for API logic. This separation of concerns makes the codebase easier to read, maintain, and test.
      