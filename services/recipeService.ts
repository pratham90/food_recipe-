
import { Meal, MealDetails } from '../types';

const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1/';  //fetch recipe on basis of ingredients


export const searchByIngredient = async (ingredient: string): Promise<Meal[] | null> => {
  try {
    const response = await fetch(`${API_BASE_URL}filter.php?i=${ingredient}`);  //fetching
    if (!response.ok) {
      throw new Error('Network response was not ok');  // not fetched
    }
    const data = await response.json();
    return data.meals;   // returning the fetched data to recipe card to to show recipe of ingridients
  } catch (error) {
    console.error("Failed to fetch recipes by ingredient:", error);
    throw error;
  }
};

export const getRecipeDetails = async (id: string): Promise<MealDetails | null> => {
  try {
    const response = await fetch(`${API_BASE_URL}lookup.php?i=${id}`); // details of recipe
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    return data.meals ? data.meals[0] : null; // if meal is true then send first meal else null
  } catch (error) {
    console.error("Failed to fetch recipe details:", error);
    throw error;
  }
};


export const getRandomRecipe = async (): Promise<MealDetails | null> => {
  try {
    const response = await fetch(`${API_BASE_URL}random.php`); // getting random recipe without any specific ingredient
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    return data.meals ? data.meals[0] : null;
  } catch (error) {
    console.error("Failed to fetch random recipe:", error);
    throw error;
  }
};
