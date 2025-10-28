
import React, { useEffect, useMemo } from 'react';
import { MealDetails } from '../types';
import { CloseIcon } from './Icons';

interface RecipeModalProps {
  recipe: MealDetails | null;
  onClose: () => void;
}

const RecipeModal: React.FC<RecipeModalProps> = ({ recipe, onClose }) => {
  // Effect to handle the 'Escape' key press for closing the modal
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  // Memoize the ingredients list to avoid re-calculating on every render
  const ingredients = useMemo(() => {
    const list = [];
    if (recipe) {
      for (let i = 1; i <= 20; i++) {
        const ingredient = recipe[`strIngredient${i}` as keyof MealDetails] as string;
        const measure = recipe[`strMeasure${i}` as keyof MealDetails] as string;
        if (ingredient && ingredient.trim() !== '') {
          list.push({ ingredient, measure });
        }
      }
    }
    return list;
  }, [recipe]);

  // Function to convert YouTube watch URL to embed URL
  const getYouTubeEmbedUrl = (url: string) => {
    if (!url) return null;
    const videoId = url.split('v=')[1];
    if (!videoId) return null;
    const ampersandPosition = videoId.indexOf('&');
    if (ampersandPosition !== -1) {
      return `https://www.youtube.com/embed/${videoId.substring(0, ampersandPosition)}`;
    }
    return `https://www.youtube.com/embed/${videoId}`;
  };

  const embedUrl = recipe ? getYouTubeEmbedUrl(recipe.strYoutube) : null;

  if (!recipe) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50"
      onClick={onClose} // Close modal on overlay click
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative scrollbar-thin scrollbar-thumb-amber-500 scrollbar-track-amber-100"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 transition-colors z-10"
          aria-label="Close recipe details"
        >
          <CloseIcon className="h-8 w-8 font-red" />
        </button>

        <div className="md:flex">
            <div className="md:w-1/2">
                 <img
                    className="w-full h-64 md:h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-t-none"
                    src={recipe.strMealThumb}
                    alt={recipe.strMeal}
                />
            </div>

            <div className="p-8 md:w-1/2">
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-2">{recipe.strMeal}</h2>
                <div className="flex items-center space-x-4 text-slate-500 mb-6">
                    <span className="bg-amber-100 text-amber-800 text-sm font-medium px-2.5 py-0.5 rounded-full">{recipe.strCategory}</span>
                    <span className="bg-green-100 text-green-800 text-sm font-medium px-2.5 py-0.5 rounded-full">{recipe.strArea}</span>
                </div>
                
                <h3 className="text-xl font-bold text-slate-700 mb-2 border-b-2 border-amber-300 pb-1">Ingredients</h3>
                <ul className="list-disc list-inside space-y-1 mb-6 text-slate-600">
                    {ingredients.map((item, index) => (
                        <li key={index}>
                            <span className="font-semibold">{item.measure}</span> {item.ingredient}
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        <div className="p-8 pt-0">
             <h3 className="text-xl font-bold text-slate-700 mb-2 border-b-2 border-amber-300 pb-1">Instructions</h3>
             <p className="text-slate-600 whitespace-pre-wrap leading-relaxed">{recipe.strInstructions}</p>
        
            {embedUrl && (
            <div className="mt-8">
                <h3 className="text-xl font-bold text-slate-700 mb-4 border-b-2 border-amber-300 pb-1">Video Tutorial</h3>
                <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
                <iframe
                    src={embedUrl}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                ></iframe>
                </div>
            </div>
            )}
        </div>

      </div>
    </div>
  );
};

export default RecipeModal;
