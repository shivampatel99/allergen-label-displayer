import React from "react";

export default function RecipeDetails({ recipe }) {
  if (!recipe) return null;

  const ingredients = Object.keys(recipe.flagged_ingredients);

  return (
    <div style={{ flex: 1 }}>
      <h2>Recipe: {recipe.recipe_name}</h2>
      <hr />

      <h3>Ingredients:</h3>
      <ul>
        {ingredients.map((ing) => (
          <li key={ing}>{ing}</li>
        ))}
      </ul>

      <h3>Allergens:</h3>
      <ul>
        {recipe.allergens.length ? (
          recipe.allergens.map((a, i) => <li key={i}>{a}</li>)
        ) : (
          <li>None</li>
        )}
      </ul>

      <h3>Unrecognized Ingredients:</h3>
      <ul>
        {recipe.unrecognized_ingredients.length ? (
          recipe.unrecognized_ingredients.map((i, idx) => (
            <li key={idx}>{i}</li>
          ))
        ) : (
          <li>None</li>
        )}
      </ul>

      <h3>Warnings:</h3>
      <ul>
        {Object.entries(recipe.flagged_ingredients).map(([ing, data]) =>
          data.allergens.map((a, idx) => (
            <li key={`${ing}-${idx}`}>
              {ing} contains {a}, which is a common allergen.
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
