
import React, { useState, useCallback } from 'react';
import { Meal, MealDetails } from './types';
import { searchByIngredient, getRecipeDetails, getRandomRecipe } from './services/recipeService';
import SearchBar from './components/SearchBar';
import RecipeCard from './components/RecipeCard';
import RecipeModal from './components/RecipeModal';
import { FoodIcon } from './components/Icons';
import HomePage from './components/Home'
function App() {

  const [recipes, setRecipes] = useState<Meal[] | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<MealDetails | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);


  const handleSearch = useCallback(async (ingredient: string) => {
    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    try {
      const results = await searchByIngredient(ingredient);
      if (results) {
        setRecipes(results);
      } else {
        setRecipes([]); // Set to empty array for "not found" message
        setError(`No recipes found for "${ingredient}". Try another ingredient!`);
      }
    } catch (err) {
      setError('Failed to fetch recipes. Please check your connection and try again.');
      setRecipes([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Callback to handle selecting a recipe to view its details
  const handleSelectRecipe = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const details = await getRecipeDetails(id);
      setSelectedRecipe(details);
    } catch (err) {
      setError('Failed to fetch recipe details. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Callback to fetch a random recipe
  const handleRandomRecipe = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setHasSearched(false); // Reset search state
    setRecipes(null);
    try {
        const random = await getRandomRecipe();
        setSelectedRecipe(random);
    } catch (err) {
        setError('Failed to fetch a random recipe. Please try again.');
    } finally {
        setIsLoading(false);
    }
  }, []);

  // Callback to close the recipe detail modal
  const handleCloseModal = () => {
    setSelectedRecipe(null);
  };

  // Renders the main content area based on the current state
  const renderContent = () => {
    if (isLoading && !selectedRecipe) {
      return (
        <div className="text-center p-10">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mx-auto"></div>
          <p className="mt-4 text-slate-600">loading recipes...</p>
        </div>
      );
    }

    if (error && (!recipes || recipes.length === 0)) {
        return <p className="text-center p-10 text-red-500 bg-red-50 rounded-lg">{error}</p>;
    }

    if (hasSearched && recipes && recipes.length > 0) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} onSelect={handleSelectRecipe} />
          ))}
        </div>
      );
    }
    
    // Initial state before any search is performed
    return (
        <div className="text-center py-16 px-4">
            <FoodIcon className="h-24 w-24 mx-auto text-amber-300" />
            <h2 className="mt-6 text-2xl font-bold text-slate-700">Welcome to Recipe Ideas!</h2>
            <p className="mt-2 text-lg text-slate-500">
                Discover delicious meals you can make with the ingredients you already have.
            </p>
            <p className="mt-2 text-lg text-slate-500">
                Enter an ingredient above or get a random recipe to start.
            </p>
        </div>
    );
  };


  return (
    <>
   
      <div className="min-h-screen bg-slate-50 font-sans">
        <header className="py-8 bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">
              Recipe Ideas
            </h1>
            <p className="mt-2 max-w-2xl mx-auto text-lg text-slate-500">
              Find your next favorite meal.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <SearchBar onSearch={handleSearch} isLoading={isLoading} />
              <button
                onClick={handleRandomRecipe}
                disabled={isLoading}
                className="w-full sm:w-auto flex-shrink-0 px-6 py-3 bg-green-500 text-white font-semibold rounded-full hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
              >
                Random Recipe
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          {renderContent()}
        </main>
      </div>

      <RecipeModal recipe={selectedRecipe} onClose={handleCloseModal} />
      
     
    </>
  );
}

export default App;
