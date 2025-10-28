
import React from 'react';
import { Meal } from '../types';

interface RecipeCardProps {
  recipe: Meal;
  onSelect: (id: string) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onSelect }) => {
  return (
    <div
      className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out cursor-pointer group"
      onClick={() => onSelect(recipe.idMeal)}
    >
      <div className="relative">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-white text-lg font-semibold">View Recipe</p>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg text-slate-800 truncate" title={recipe.strMeal}>
          {recipe.strMeal}
        </h3>
      </div>
    </div>
  );
};

export default RecipeCard;
